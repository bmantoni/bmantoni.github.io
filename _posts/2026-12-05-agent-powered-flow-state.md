---
title: AI enables a new kind of flow
description: Building with agents lets us maintain a higher cognitive abstraction level and a new kind of flow
diagrams: true
tags:
  - ai
  - recursive_visualizer
---

![Side-by-side comparison of bloom during the musical climax](../assets/media/agent-powered-flow-state/bloom-crescendo-persistence-long-poster.png)

*Still from a side-by-side comparison Codex created after experimenting with the afterimage following the bloom. This saved me a ton of time setting up these test runs and comparisons myself.*

In the music I produce I do the FM synthesis for just about everything from scratch: the kick, the hats, the leads, the atmospheres, all synthesized from sine and sawtooth waves, resampled and arranged from the ground up. That's how I've always liked to code - understanding every layer from the `MOV`, `LEA`, and `ADD`s to garbage collection. I wrote an [8bit PIC microcontroller emulator](https://github.com/bmantoni/8bit-microcontroller-emulator) for fun years ago.

The move to AI has been a rollercoaster of emotion - what does it mean for people like me? In this case, I think at its best, it means we maintain a level of cognitive focus on problem solving and idea development that is impossible without it. With this project I was able to use a bunch of things that I've always been interested in like CUDA, Pytorch, pushing local hardware to thermal limits, image processing with OpenCV and Vulcan, to bring to life an idea - with almost none of the hassle that kept me away from them in the past.

I can refine feature ideas on my phone while Codex runs a full upscaling job on my GPU at home. When the test finishes, instead of me opening multiple windows and syncing up videos - it creates a composite side-by-side and lets me know it's ready and I can review it wherever I am, give feedback, and have it kick off a new run.
## Judgment and Problem Solving as the Scare Resource

```mermaid
flowchart TB
    creative["<b>My focus · Creative direction</b><br/>Decide what features to build<br/>Shape the user experience<br/>Assess the creative output"]
    coding["<b>Agents · Implementation</b><br/>Write and revise the code"]
    testing["<b>Agents · Test execution</b><br/>Run experiments and prepare comparisons"]

    creative --> coding --> testing
    testing -. Results for review .-> creative

    classDef author stroke:#8b5cf6,stroke-width:3px
    class creative author
```

*I can stay focused on the experience I want to create while agents implement changes, run tests, and bring me the results for the next decision.*

For the theme changes, watching the output helped me decide where I wanted to give the model more freedom and where I wanted it to settle.

Key features like the storyboard-based design, the adaptive denoise envelope, automating subtle color and brightness changes along a BPM-derived musical grid, and the Bloom climax, were all my ideas. I was also directing the overall creative direction.

The difference is that my attention can stay on those things. I can keep thinking about the experience I wanted someone to have without getting sucked down into mapping local paths for CUDA binaries. I still had to look closely, question what I was seeing, and decide when it was good enough. I get to spend more of my time doing that.
