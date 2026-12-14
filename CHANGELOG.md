# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project aims
for [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `README.md` describing the site, the `deploy.sh` build pipeline, and the
  private inputs a rebuild requires.
- `CHANGELOG.md` (this file).
- CI workflow (`.github/workflows/ci.yml`) that validates the committed `docs/`
  output — required Pages files, a non-empty page count, and no broken internal
  links — instead of rebuilding from the private source bundle.

### Changed

- `.gitignore` now excludes agent/editor tooling directories (`.codegraph/`,
  `.cursor/`, `.omc/`).

## [1.0.2] - 2026-06-28

### Added

- Landing page and the `lines-zen` / `lines-prd` help portals, deployed to
  `docs/` and served at `vexy.dev`.

## 2026-10-18: documentation plugins

- Use MaterialX search, inherited metadata and a topic index; keep ordered navigation in awesome-nav.
- The documentation wrapper installs the plugins required by this site.
- Strict documentation builds now pass without warnings after source media restoration and print-heading fixes.

### Verified completion

- Restore 223 source images from URLs proven by matching the retained static article export. Keep the original ZIP unchanged and use a derived archive with 1,223 media records and per-file provenance.
- Add the existing article titles to 93 ProperDocs pages for print-site; original article bodies remain byte-identical.
- Preserve chapter metadata, navigation, topic discovery and printing when exporting again. The full restored source archive exports and builds strictly.
- The standalone exporter wrapper uses its own locked npm dependency rather than an absent private monorepo. Five exporter regressions pass.
- All 35 workspace sites pass strict builds; Chrome checks include nine print views, the restored portal images, both search implementations and local edit/save. No publication was performed.
