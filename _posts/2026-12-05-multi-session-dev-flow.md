---
title: Three AI sessions, Shared State
description: How I use multiple agent sessions in a dev workflow.
diagrams: true
tags:
  - ai
  - recursive_visualizer
---
When I make music, I like to build the sounds from scratch, from the kick and hats to the leads and atmospheres. I've always liked understanding software that way, too. I once wrote an [8-bit PIC microcontroller emulator](https://github.com/bmantoni/8bit-microcontroller-emulator) for fun. Adjusting to the new world has been a rollercoaster. But what's really great about how this world of AI tools is shaping up is how customizable they are - you can adapt and compose them to what works for you.

I now work across three sessions. I develop feature ideas in ChatGPT on my phone while on the move, build and test them in a local Codex engineering session, and write about the work in a third session. GitHub issues, a Development Journal and Project Context (md files in repo) give all three a shared record. [Visualizer issue tracker](https://github.com/bmantoni/thematic-evolution-ai-video-generator/issues)

## How the three sessions connect

```mermaid
flowchart TB
    phone["ChatGPT on my phone (using ChatGPT Project 'Instructions' + GitHub connector)"] -->|Refine feature ideas| issues["GitHub issues, Dev Journal/Project Context"]
    issues -->|Provides engineering context| engineering["Local engineering Codex"]
    engineering -->|Implements and tests| code["Project code"]
    issues -->|Provides design intent| writing["Writing Codex"]
    code -->|Shows implementation| writing
```

**ChatGPT on my phone is where I work out what I want.** I can talk through how a feature should feel, what should happen in the visualizer, and which details I still need to decide. Once the idea is concrete enough to hand off, ChatGPT files a GitHub issue.

**The local Codex session is where I build and test it.** I can point the engineering session at the issue and have it work in the repository and run experiments on my machine. When I was tuning the bloom at a musical climax, Codex made a synchronized side-by-side comparison. I could focus on how the glow carried across the cut, give feedback, and ask for another run.

![Side-by-side comparison of bloom during the musical climax](../assets/media/multi-session-dev-flow/bloom-crescendo-persistence-long-poster.png)

*Still from the comparison Codex prepared while I was tuning the bloom afterimage.*

**This Codex session is where I write about the work.** It reads the issues to understand what I was trying to achieve and checks the code to see what was actually implemented. When I write about an experiment, the journal and the output help me explain what I saw and why I made the next change. This post is part of that workflow.

## What stays with the project

The issue gives the idea an address I can return to from any session. I can switch from my phone to the engineering workspace and pick up the feature without reconstructing the conversation. Later, I can start a draft from the same issue and use the implementation to check the details.

That's where I feel the change in how I work. On my phone I can stay with the question of what I want the project to do. When a test comes back, I can spend that attention on whether the result feels right. And when I sit down to write, I have a record of how the idea started and code I can check against it.

## Where I'm headed next

I want to enable my engineering sessions to be able to run autonomously. Say I'm in the car and have an idea and use ChatGPT to create an issue. What if Codex at home can start working on it, and ChatGPT lets me know when a test result and PR are ready for review? That'd be sweet.
