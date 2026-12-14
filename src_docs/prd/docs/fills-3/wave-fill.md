# Wave

**Wave** fill generates patterns using parallel wavy strokes to produce a smooth, flowing effect. It's ideal for creating organic, dynamic textures while retaining precise control over both wave shape and pattern distribution.

![um-tmpl-wave.svg](../media/doc360/Images/um-tmpl-wave%281%29.svg){width="300"}

## Fill Parameters

![image](../media/image-6Vnnqf.png){width="300"}

![Interval](../media/doc360/Images/sm-interval.svg) **Interval** [units](vb://article/units-of-measurement): Sets the distance between wave strokes. Lower values create denser patterns, while higher values produce lighter ones.

![Randomization](../media/doc360/Images/sm-dispersion.svg) **Randomization** (%): Adds natural variation to the spacing of wave strokes. Useful for avoiding mechanical-looking patterns.

![Shift](../media/doc360/Images/sm-middle.svg) **Shift** (%): Offsets the pattern perpendicular to the stroke direction. Particularly useful when combining multiple fills.

![Angle](../media/doc360/Images/sm-angle.svg) **Angle** (°): Controls the orientation of the waves. Use it to match the natural flow of your design.

![Wave Height](../media/doc360/Images/wave.svg) **Wave Height** ([units](/v1/docs/units)): Defines the amplitude of your waves. A lower value flattens the fill, while a higher value emphasizes the curvature.

![Wave Length](../media/doc360/Images/period.svg) **Wave Length** ([units](/v1/docs/units)): Determines the distance between successive peaks. Larger values produce a more relaxed, extended wave.

![Phase Shift](../media/doc360/Images/phase.svg) **Phase Shift** (%): Adjusts the horizontal position of the waves. This control is essential when aligning multiple wave fills.

![Wave Fading](../media/doc360/Images/fading.svg) **Wave Fading** (%): Gradually reduces wave height to create a smooth transition into a flat line.

![Curviness](../media/doc360/Images/curviness.svg) **Curviness** (%): Modifies the overall shape of the waves, allowing you to shift from angular to more smoothly curved strokes.

## Adjust Wave Fill Parameters

Access these controls via the **Properties** panel in the **WAVE FILL** tab.

### Interval

1. Locate the **Interval** control ![Interval](../media/doc360/Images/sm-interval.svg).
1. Adjust with the slider or type in your preferred value.

> Lower values yield a denser, darker appearance; higher values give a lighter, more open pattern.

| interval: 0.5                                                         | interval: 1                                                                      | interval: 2                                                                      |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(80)-01.png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(81).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(82).png>){width="300"} |

### Randomization

1. Find the **Randomization** ![Randomization](../media/doc360/Images/sm-dispersion.svg) parameter.
1. Adjust the slider or input a value manually.
1. The more you increase randomness, the less predictable the outcome becomes.

| randomization: 10%                                                 | randomization: 50%                                                               | randomization: 100%                                                              |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(88).jpg>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(89).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(90).png>){width="300"} |

### Shift

1. Find the **Shift** ![Shift](../media/doc360/Images/sm-middle.svg) wave parameter.
1. Adjust the slider or input a value manually.
1. The **Shift** parameter alters the phase of the fill pattern, thereby changing the initial position of the stroke in relation to its original placement.

| shift: 25%                                                         | shift: 50%                                                                          | shift: 90%                                                                       |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(91).jpg>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(92)-01.jpg>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(93).jpg>){width="300"} |

### Angle

1. Locate the **Angle** ![Angle](../media/doc360/Images/sm-angle.svg) parameter in the same section.
1. Use the drop-down visual control or manually enter a value to set the rotation angle, such as 26°.

Experiment with different angles to see their effects on your design.

| angle: 0°                                                          | angle: 90°                                                                       | angle: -45°                                                                      |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(85).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(86).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(87).png>){width="300"} |

### Wave Height

1. Look for the **Wave Height** ![Wave Height](../media/doc360/Images/wave.svg) parameter.
1. Adjust its value by choosing from the drop-down slider or directly inputting the desired value.
1. This property determines the height of the waves in your fill. At a value of 0, the waves will become straight lines.

| height: 10                                                          | height: 25                                                                      | height: 40                                                                      |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image%2851%29.png){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(52).png>){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(53).png>){width="300"} |

### Wave Length

1. Locate the **Wave Length** ![Wave Length](../media/doc360/Images/period.svg) parameter.
1. Adjust it using the slider or by manually entering a value.
1. This property determines the distance between neighboring waves. Increasing this value will reduce the number of waves, making your lines smoother. Decreasing it will increase the number of waves, making your fill pattern denser.

| length: 10                                                         | length: 40                                                                       | length: 80                                                                       |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(39).jpg>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(40).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(41).png>){width="300"} |

### Phase Shift

1. Locate the **Phase Shift** ![Phase Shift](../media/doc360/Images/phase.svg) parameter.
1. Adjust it using the slider or by manually entering a value.
1. This property sets the phase shift of the wave, or the horizontal displacement of the wave. This feature can be used to combine different **Wave** fills.

> If you're new to Strokes Maker, think of this as a way to adjust the starting point of your wave pattern.

| shift: 0%                                                          | shift: 25%                                                                       | shift: 50%                                                                       |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(42).jpg>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(44).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(43).png>){width="300"} |

### Wave Fading

1. Locate the **Wave Fading** ![Wave Fading](../media/doc360/Images/fading.svg) parameter.
1. Adjust it using the slider or by manually entering a value.
1. The wave height of your fill will gradually disappear and the fill will become less saturated.

> This means that you can control how quickly your wave pattern fades out. A high fading value will make your waves fade quickly into straight lines, while a lower value will maintain the wave's height for longer.

| fading: 0%                                                          | fading: 50%                                                                     | fading: 100%                                                                    |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image%2863%29.png){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(65).jpg>){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(66).jpg>){width="300"} |

### Curviness

1. Locate the **Curviness** ![Curviness](../media/doc360/Images/curviness.svg) parameter.
1. Adjust it using the slider or by manually entering a value.
1. When increasing the value of this property, the wave will become smoother, while decreasing it will make the wave sharper.

| curviness: 0%                                                         | curviness: 33%                                                                   | curviness: 70%                                                                      |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| ![image.jpeg](<../media/doc360/Images/image(51)-01.png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(50).png>){width="300"} | ![image.jpeg](<../media/external/cdn.document360.io/image(52)-01.png>){width="300"} |

## Additional Properties

**Wave** fill supports these extended properties:

- [Color](vb://article/color-5)
- [Image Threshold](vb://article/image-threshold-2)
- [Stroke Thickness](vb://article/stroke-thickness-2)
- [Dashed Line](vb://article/dashed-line-1)
- [Stroke Caps](vb://article/stroke-caps-1)
- [Emboss](vb://article/emboss-1)
- [Overlap Control](vb://article/overlap)

## Practice File

Experiment with Wave fill parameters using this example file: [UM3-Fills-Wave.lines](https://i.vexy.art/vl/examples/UM3-Fills-Wave.lines)
