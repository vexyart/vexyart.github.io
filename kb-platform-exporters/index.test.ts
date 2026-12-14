// this_file: kb-platform-exporters/index.test.ts
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { exportToProperDocs, exportToZensical } from "./index.ts";
import type { ProjectExportBundle } from "./index.ts";

const bundle: ProjectExportBundle = {
	version: 1,
	exportedAt: "2026-10-18T00:00:00Z",
	project: {
		id: "manual",
		slug: "manual",
		name: "Manual",
		isPublic: true,
		isDefault: false,
		createdAt: "",
		updatedAt: "",
	},
	chapters: [{ slug: "start", title: "Getting started", orderIndex: 0 }],
	articles: [
		{
			slug: "welcome",
			title: "Welcome",
			content: "# Welcome\n",
			mediaManifest: [],
			orderIndex: 0,
			chapterSlug: "start",
		},
	],
};

test("ProperDocs exports retain ordered navigation, metadata, topics and plugins", () => {
	const files = unzipSync(exportToProperDocs(bundle));
	const config = strFromU8(files["mkdocs.yml"]);
	for (const plugin of [
		"materialx/search",
		"materialx/meta",
		"materialx/tags",
		"awesome-nav",
		"print-site",
	]) {
		assert.ok(config.includes(plugin), `missing ${plugin}`);
	}
	const nav = strFromU8(files["docs/.nav.yml"]);
	assert.ok(
		nav.indexOf("index.md") < nav.indexOf("start/welcome.md"),
		"chapter order changed",
	);
	assert.ok(nav.includes("topics.md"), "topic listing is not reachable");
	assert.ok(
		strFromU8(files["docs/.meta.yml"]).includes("User manual"),
		"metadata missing",
	);
	assert.ok(
		strFromU8(files["docs/start/.meta.yml"]).includes("Getting started"),
		"chapter metadata missing",
	);
	assert.ok(
		strFromU8(files["docs/topics.md"]).includes("<!-- material/tags -->"),
		"tags listing missing",
	);
	assert.ok(
		strFromU8(files["build.sh"]).includes(
			"--with mkdocs-print-site-plugin==2.9",
		),
		"print dependency missing",
	);
});

test("Zensical retains its original navigation contract", () => {
	const files = unzipSync(exportToZensical(bundle));
	assert.ok(
		strFromU8(files["mkdocs.yml"]).includes("nav:"),
		"Zensical navigation removed",
	);
	assert.equal(
		files["docs/.nav.yml"],
		undefined,
		"ProperDocs-only files leaked into Zensical",
	);
});

test("ProperDocs topic generation preserves an authored topics page", () => {
	const withTopics = {
		...bundle,
		articles: [{ ...bundle.articles[0], slug: "topics", chapterSlug: null }],
	};
	const files = unzipSync(exportToProperDocs(withTopics));
	assert.equal(
		strFromU8(files["docs/topics.md"]),
		"# Welcome\n",
		"authored page was overwritten",
	);
	assert.ok(
		strFromU8(files["docs/topics-2.md"]).includes("<!-- material/tags -->"),
	);
	assert.ok(strFromU8(files["docs/.nav.yml"]).includes("topics-2.md"));
});

test("ProperDocs supplies the article title when the body has no h1", () => {
	const untitled = {
		...bundle,
		articles: [{ ...bundle.articles[0], content: "An article body.\n" }],
	};
	const proper = unzipSync(exportToProperDocs(untitled));
	assert.equal(
		strFromU8(proper["docs/start/welcome.md"]),
		"# Welcome\n\nAn article body.\n",
	);
	const zen = unzipSync(exportToZensical(untitled));
	assert.equal(strFromU8(zen["docs/start/welcome.md"]), "An article body.\n");
});

test("standalone wrapper exports an archive outside the private monorepo", () => {
	const temp = mkdtempSync(join(tmpdir(), "vexy-export-"));
	try {
		writeFileSync(
			join(temp, "fixture.zip"),
			zipSync({
				"project.json": strToU8(JSON.stringify(bundle.project)),
				"manifest.json": strToU8(
					JSON.stringify({
						chapters: bundle.chapters,
						articles: bundle.articles,
					}),
				),
				"articles/start/welcome.md": strToU8("# Welcome\n"),
				"media/icon.svg": strToU8('<svg xmlns="http://www.w3.org/2000/svg"/>'),
			}),
		);
		const wrapper = fileURLToPath(new URL("../flumproj2md", import.meta.url));
		const result = spawnSync(
			"bash",
			[wrapper, "--zip", "fixture.zip", "--properdocs", "out"],
			{ cwd: temp, encoding: "utf8" },
		);
		assert.equal(result.status, 0, result.stdout + result.stderr);
		assert.match(
			readFileSync(join(temp, "out/mkdocs.yml"), "utf8"),
			/materialx\/tags/,
		);
		assert.equal(
			readFileSync(join(temp, "out/docs/start/welcome.md"), "utf8"),
			"# Welcome\n",
		);
		assert.match(
			readFileSync(join(temp, "out/docs/media/icon.svg"), "utf8"),
			/<svg/,
		);
	} finally {
		rmSync(temp, { recursive: true, force: true });
	}
});
