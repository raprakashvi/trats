# T-RATS upload

## Recommended title

How Can a Robot Control Heat It Can’t See?

## Description

Heat keeps spreading after the laser moves. Should the robot turn the power up or down on its next pass?

The goal is to deliver a prescribed thermal dose throughout a target volume while limiting overheating. The camera only measures surface temperature. T-RATS uses those readings to update a 3D heat model, then uses model predictive control (MPC) to choose the next laser power.

At 0:50, we slice open color-changing gel to check the prediction. The predicted and observed regions in cross section had a Dice score of 84.6%.

Then we tested three shapes in porcine brain tissue outside the body. In one test, most of the surface reached the target thermal dose, yet less than half the volume did. With a higher temperature setting and limit, estimated coverage reached 97.5% for that shape. The tradeoff was a local temperature overshoot of up to 4.15 °C.

This is experimental research with gel and ex vivo tissue.

Code → https://github.com/vyw2/t-rats-thermal-control

00:00 Why heat keeps spreading
00:22 What the thermal camera sees
00:38 How the robot adjusts laser power
00:46 Cutting open the color-changing gel
01:02 Testing three shapes in porcine brain tissue
01:18 What changes at 48 °C
01:30 Where the temperature overshot

Paper — T-RATS: MPC for Subsurface Robotic Laser Thermal Therapy
Vincent Y. Wang and Ravi Prakash contributed equally. Coauthors include Arpit Mishra, Pei Zhong, Ryan P. McNabb, Loris Fichera, Patrick J. Codd and L. J. Bridgeman.

#Robotics #ThermalImaging #MedicalRobotics

## Pinned comment

Pause at 1:10 and follow the blue curve. If you could change just one thing to heat the deeper layers without overheating the surface, would you change the laser power, the scan path or the time between passes? Why?

## Before uploading

- Publish and verify https://raprakashvi.github.io/trats/ before sharing. The closing slide already points there. Add the project link and https://raprakashvi.github.io/trats/data/Thermal_RATS.pdf above the code link once both open publicly.
- Use assets/img/thumbnail.jpg and upload data/T-RATS.srt as English subtitles with timing. The chapters and captions match the original 1:52 video.
- For an alternate title, test “How Does a Robot Choose the Right Laser Power?” with the same thumbnail. Compare watch time per impression and first 30-second retention across similar traffic sources.
- For a revised opening, show the laser spot at 0:50 and the cut gel at 0:51 before the title card. Suggested voiceover “The laser moves on, but the heat keeps spreading. How much power should the robot use next?” Move the project name to a small overlay. Retiming the edit requires updating chapters and captions.
- For consistency, use the PDF title on the opening and closing cards if revising the video. The current cards use “GPU-Based Physics-Informed MPC for Robotic Laser Thermal Therapy.”
