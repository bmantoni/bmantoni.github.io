---
title: Building a Recursive AI Engine for Psychedelic Visuals
description: How a failed experiment in chaining AI video clips led to a recursive renderer with separate controls for camera motion, visual evolution, and color.
math: true
diagrams: true
---

{% include youtube-short.html id="-mJhwDM-Sj8" title="Abstract Example" %}

I wanted to [create evolving visuals that I could guide with thematic prompt inputs via a storyboard](https://github.com/bmantoni/thematic-evolution-ai-video-generator) json file, using diffusion models on my local GPUs. At first I tried video models (eg Wan) but since they process the whole segment, I found they struggle to take creative leaps and respond well to new prompts in a natural timeline. So I switched to a frame-by-frame approach with Flux. But the interesting parts came when I had to reign in the chaos that is introduced by both feedback and high levels of denoise.

Within the first few iterations of one of my early recursive image-generation tests, a bronze-and-silver spiral descended into a chaos of rainbows. Three seconds in, at frame 12, bands of red, turquoise, yellow, and violet ran through much of the image. The output was striking. But it wasn't under control.

![Four frames of a metallic spiral accumulating bright rainbow bands](../assets/media/recursive-ai-visuals/runaway-feedback.jpg)

My goal is psychedelic visuals that can eventually evolve alongside electronic music I produce. A scene might hold its shape while the camera moves, then change texture or theme on cue. Getting there meant giving motion, creative transformation, and color their own controls. Eventually, adaptive envelope-like mechanisms were needed. It works like this: 

```mermaid
flowchart TD
    accTitle: Recursive visual generation pipeline
    accDescr: The starter image enters the frame loop. Pillow moves the camera, blends the FLUX result with the transformed input, and corrects chroma. Each saved frame feeds the next iteration. RIFE interpolates the completed sequence.
    starter["Starter image"] --> camera
    storyboard["Storyboard<br/>Camera, prompt, denoise, blend, palette"] -.-> camera
    storyboard -.-> flux
    storyboard -.-> blend
    storyboard -.-> color

    subgraph loop["Recursive frame loop"]
        camera["Pillow affine transform<br/>Zoom, rotation, and pan"] --> flux["FLUX image-to-image<br/>via ComfyUI"]
        camera -->|Transformed input| blend["Pillow feedback blend"]
        flux -->|Generated image| blend
        blend --> color["Pillow color coherence<br/>RGB → YCbCr → match reference chroma → RGB"]
        color --> saved["Save processed frame"]
        saved -->|Input to next iteration| camera
    end

    saved -->|Completed sequence| rife["RIFE frame interpolation (optional)"]
    rife --> video["FFmpeg encodes the MP4"]
```

*The starter feeds the first iteration. Every processed frame becomes the next input. RIFE runs after the sequence is generated, so its intermediate frames stay out of the feedback loop.*
## Chaining clips exposed the cost of continuity

I started in ComfyUI with WAN, eventually using WAN 2.2 Fun Camera 14B. A Python script took the final frame of one short clip and fed it into the next, with a storyboard driving prompts and camera controls. But it struggled to introduce radical evolutions, so I changed to a frame-by-frame approach after seeing how strong Flux is at text-to-image. I built a simple ComfyUI workflow that takes in both an image and a text prompt.
## Moving the camera in Python created a different problem

I switched to FLUX image-to-image through ComfyUI. Python and Pillow applied the zoom and rotation to the previous frame. FLUX then received that transformed image along with the current storyboard prompt. I fed the processed result back into the same loop.

That gave me a deterministic camera step and a new failure mode. Every small change the model introduced became part of the next input. In the opening sequence, the spiral's basic structure survives the first few iterations while spurious colors take hold along its edges. Separate early tests with a fixed seed or lower denoise still showed instability. The experiments suggested I needed to control what the loop carried forward.

I added two controls. **Feedback blend** mixes the transformed input with the FLUX output. At 0.50, each contributes half of the image before color correction. **Color coherence** matches the two chroma histograms in YCbCr toward a reference palette. It constrains the distribution of colors while leaving the model free to rearrange the structures that carry them. The corrected RGB frame then goes back into the loop. [Renderer README](https://github.com/bmantoni/thematic-evolution-ai-video-generator/blob/main/README.md)

![Four frames maintaining the bronze-and-silver palette during a recursive zoom](../assets/media/recursive-ai-visuals/stabilized-feedback.jpg)

*Frames 0, 4, 8, and 12 from `coherence_v2_test_Baseline`. The saved plan uses a 1.015× zoom per generated frame, 0.30 denoise, 0.50 feedback blend, and 0.80 color coherence. The bronze-and-silver palette stays recognizable. Several settings differ from the early run, so this is a comparison between configurations.*

The baseline gave me smooth zoom and a relatively steady palette. It also held the visual theme more tightly than I wanted. I needed a way to open up the loop for a transition and then give the new image a chance to settle.
## The model needed a burst, then time to settle

The storyboard let me vary prompt, denoise, blend, and color coherence over time. This lets me tweak how wildly the concepts evolve.

![Frames 79, 81, 83, and 84 compared across the original burst, controlled decay, and adaptive envelope](../assets/media/recursive-ai-visuals/organic-transition.jpg)

*Each row shows the same four frame indices. Top: `recovered_organic_080`, with denoise held at 0.80 during the burst. Middle: `organic_080_three_frame_decay`, where denoise starts falling at frame 83. Bottom: `organic_adaptive_denoise`, where the envelope also changes denoise before the burst.*
## Turning the experiment into a storyboard control

This made me think of how we use ADSR envelopes in audio production, or PID loops. I suggested this idea and ChatGPT helped me work through how to generalize the hand-set decay.

For requested denoise $d$, baseline $b$, threshold $c$, decay rate $k$, exponent $p$, and hold time $h$, the envelope at elapsed time $t$ is:

$$
\begin{aligned}
\lambda(d) &= k\left(\frac{\max(0,d-c)}{1-c}\right)^p \\
d_{\mathrm{eff}}(t) &= b+(d-b)\exp\bigl(-\lambda(d)\max(0,t-h)\bigr)
\end{aligned}
$$

This effectively decouples the *actual* denoise from the *requested* denoise, so the engine can adapt it temporally to improve the changes of a reasonable transition to new creative states.

<video controls playsinline preload="none"
       aria-label="Adaptive denoise render showing a metallic spiral evolving into organic tendrils"
       poster="../assets/media/recursive-ai-visuals/adaptive-render-poster.png">
  <source src="../assets/media/recursive-ai-visuals/adaptive-render.mp4" type="video/mp4">
</video>

*The full 25-second adaptive run, generated at 4 FPS and interpolated with RIFE to 24 FPS. The transition shown in the comparison starts around 20 seconds.* [Download the MP4](../assets/media/recursive-ai-visuals/adaptive-render.mp4)

## What the controls let me direct

Camera motion now lives in an affine transform. The storyboard sets the prompt and how strongly the model may reinterpret an image. Blend governs how much of that reinterpretation enters the next frame, and the palette reference gives the resulting sequence a color anchor. That gives me a way to ask for a sharp change in one part of the image-making process while preserving continuity in another.

The examples here establish what worked on this starter and timeline. Other starters and longer runs still need validation, and synchronization with music remains a goal. What I have now is a way to compose a visual change in time: hold a scene, let it transform, and give the new form room to settle.

[The project is here](https://github.com/bmantoni/thematic-evolution-ai-video-generator)

## Samples - What I've Made So Far

{% include youtube-short.html id="2EUdHfB7-ak" title="Visualizer Short" %}

[Using a surreal human form as the starter and coaxing it to drive more and more abstraction from the facial contours](https://youtube.com/shorts/2EUdHfB7-ak?si=sHCu5Bs9U4vbyWWt)

[First test image, focusing on fractal geometry as the starter](https://youtube.com/shorts/RgcxrQsdZLo?si=mIh5eYbruxfPnL5M)
