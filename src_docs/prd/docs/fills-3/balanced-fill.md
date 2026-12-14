# Balanced Fill

In this filling approach, the behavior is akin to the "Blended" method, but with a key distinction: the fill lines can break and reappear to ensure a consistent fill density. Unlike in "Blended" where lines may converge at narrow points, here they simply disconnect. Moreover, new fill lines are introduced in wider sections to occupy any vacant space, enhancing the uniformity of the fill.

## Enable and Customize a Balanced Fill

![image](../media/image-6ezwjK.png){width="300"}

To enable the "Balanced" mode in the Handmade fill, follow these steps:

1. Make sure that you have selected the Handmade fill type.
1. Go to the "HANDMADE FILL" tab.
1. Activate the blending mode by toggling the "Balanced" button.

| blended                                                              | balanced                                                                           |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image-88UK2KD8.png){width="300"} | ![image.png](../media/external/cdn.document360.io/image-UGB7UGJ1.png){width="300"} |

## Fill Parameters

![image](../media/image-uByTrF.png){width="300"}

![Interval](../media/doc360/Images/sm-interval.svg) **Interval** ([units](/v1/docs/units)): Controls the distance between strokes. Smaller values bring the strokes closer, while larger values space them out.

![Render Even/Odd Strokes](../media/doc360/Images/halftone-both.svg) **Render Even/Odd Strokes**: Add to the fill all the strokes that have an even AND odd ordinal number.

![Render Only Odd/Even Strokes](../media/doc360/Images/halftone-even.svg) **Render Only Odd/Even Strokes**: Add to the fill only the strokes that have an even OR odd ordinal number.

![Smoothness](../media/doc360/Images/wireframe-smooth.svg) **Smoothness**: Use this parameter to refine the flow of lines and curves, eliminating jagged edges for a polished look.

![Extending](../media/doc360/Images/custom-expand.svg) **Extending**: extends the strokes beyond the basic curves.

### Interval

1. Locate the **Interval** ![Interval](../media/doc360/Images/sm-interval.svg) parameter.
1. Use the slider or manually enter a value.

> Decreasing intervals darkens the image, while increasing intervals lightens it.

$~$

| balanced interval: 0.5                                               | balanced interval: 1                                                             | balanced interval:1.5                                                            |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image%28320%29.png){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(321).png>){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(322).png>){width="300"} |

### Render Even/Odd Strokes

1. Navigate to the HALFTONE FILL tab and find the buttons for controlling Even & Odd Strokes ![halftone-both](../media/doc360/Images/halftone-both.svg) ![halftone-even](../media/doc360/Images/halftone-even.svg) modes.
1. These buttons can be toggled on or off based on your preference.
1. Activating these options will either include strokes at both **Even & Odd** positions or restrict them to just **Even** or **Odd** positions.

| even & odd                                                           | odd                                                                              | even                                                                             |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image%28324%29.png){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(325).png>){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(326).png>){width="300"} |

### Smoothness

1. Find the **Smoothness** ![wireframe-smooth](../media/doc360/Images/wireframe-smooth.svg) option in the HANDMADE FILL tab.
1. Modify the smoothness level by sliding the slider or inputting a desired value.
1. Increasing this setting will result in smoother transitions between strokes in the fill.

| smoothness: 0                                                        | smoothness: 15                                                                   | smoothness: 30                                                                   |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image%28266%29.png){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(267).png>){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(268).png>){width="300"} |

### Extending

1. Locate the **Extending** ![Extending](../media/doc360/Images/custom-expand.svg) option in the HANDMADE FILL tab.
1. Activate this feature by toggling the button.
1. When enabled, the strokes in the fill will no longer be restricted by the basic contours and will extend beyond them.

| extending: off                                                       | extending: on                                                                    | extending: on                                                                    |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![image.png](../media/doc360/Images/image%28258%29.png){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(289).png>){width="300"} | ![image.png](<../media/external/cdn.document360.io/image(290).png>){width="300"} |
