---
title: "I Directed an AI Engineering Team from GitHub Comments"
status: idea
date: 2026-12-16
tags: [agentic-development, codex, github-actions, modal, human-in-the-loop]
publication: draft-only
---

# I Directed an AI Engineering Team from GitHub Comments

**Working subtitle:** How GitHub became the shared memory between a human product owner and short-lived autonomous coding agents.

> **Editorial status:** Staging draft only. Do not publish without owner review. The diagram is conceptual, not a literal trace of every current production transition.

![Autonomous engineering sequence diagram](./autonomous-engineering-sequence.svg)

*Suggested LinkedIn graphic: a human lane on the left, ephemeral Codex Action executions on the right, and GitHub's durable plan, progress, decisions and evidence between them. Solid purple line segments represent distinct agent runs; dashed gaps are idle periods, not an agent waiting in memory.*

## The moment it clicked

I started with a creative problem: I wanted to generate intricate, evolving psychedelic visuals synchronized to electronic music. The prototype ran on my own hardware, using a Python storyboard engine, FLUX image generation, ComfyUI, interpolation and video processing. I wanted to move GPU rendering to the cloud, but I also wanted to stop spending my creative time on dependency conflicts, paths and infrastructure wiring.

The more interesting experiment became **how to direct the engineering without becoming the engineering operator**.

I could describe the experience I wanted in a conversation, capture the agreed requirements as a GitHub issue, and let an autonomous coding agent work toward a demonstrable result. GitHub was already the right place for code and issues. What if it also became the agent's durable memory and our conversation channel?

## The pattern: short-lived agents, long-lived intent

The core architecture is surprisingly modest:

- I create an issue and mark it `autonomous`.
- A GitHub event starts an Actions workflow that invokes a Codex-based engineering task.
- The agent creates a task branch and draft pull request, with a milestone plan and progress tracker.
- It commits checkpoints, evidence and blockers so I can inspect progress remotely.
- If it needs a decision, it asks in the PR and stops.
- I answer in ordinary language. A later event can start another agent execution with the issue, branch, plan, prior decisions and new comment as context.
- The finished PR contains code and test evidence for human review.

**The insight:** the agent process doesn't have to stay alive to maintain continuity. The repository and PR discussion carry continuity between executions. The human owns intent and approval; agents own implementation and investigation.

This is the intended interaction contract. Distinguish the implemented intake/planning/comment-review path from any execution or automatic continuation still under development before publishing.

## Why the diagram matters

The two vertical lines tell the story. My line is continuous because responsibility for direction and judgment remains with me. The agent line is intentionally broken: each solid segment is a separate run, started by an event, doing bounded work, and then ending. The documents in the middle—issue, milestone plan, progress report, decisions, artifacts—make the next run possible.

That design avoids inventing a permanent, omniscient agent session. It also means I can supervise from my phone, in a familiar interface, without watching a spinner that says “Thinking.”

Natural-language comments matter. A question about GPU cost, access permissions or deployment strategy cannot be reduced to a predetermined slash command. The LLM interprets my answer against the specific blocker, while deterministic workflow code controls authorization, concurrency and state transitions. An ambiguous comment is not blanket permission to spend money.

## A real proving ground: GPU rendering on Modal

The visualizer gave this architecture a demanding, measurable use case. Rather than treating “build succeeded” as proof, we split validation into distinct gates: source and dependency checks on GitHub's runner, remote image construction on Modal, CPU rehearsal, GPU startup and inference, then artifact retrieval and independent decoding.

The development journal records concrete milestones:

- A Modal image was built successfully, independently of running a GPU worker.
- A CPU sandbox transferred **34,172,222,116 bytes** of model weights directly from upstream into a private Modal Volume, with hashes and a verified receipt—without routing those weights through the laptop or GitHub runner.
- A subsequent private GPU proof passed CUDA discovery, four recursive generation steps, authenticated output retrieval and independent decoding. The journal records a Modal-reported **$0.03** for that proof.
- A separate matched benchmark measured a warm generation average of **7.13 seconds per frame** for its sample. Those measurements are specific to the test and should not be presented as a general performance guarantee.

The failures were as useful as the successes. An early Volume mount check failed before download. Another attempt exposed a Hugging Face permission issue. We improved the checks, kept credentials out of logs, and distinguished the existence of files from verified readiness. These were real engineering problems with traceable evidence—not a demo where the agent merely announced success.

For the proof, Modal holds model weights and generated files in separate private Volumes. GitHub Actions can retrieve the rendered MP4 and attach it to a workflow run so I can inspect the actual output. Longer-term user-facing video storage is a separate product decision.

## What changed in the human role

The most valuable shift was cognitive. I could stay focused on the aesthetic and product outcome—physically convincing geometry, gradual transitions, musical expression—while the engineering workflow dealt with implementation and validation. That doesn't eliminate engineering judgment; it changes when and where I apply it.

I still have to approve access, costs and risky operations. The agent must produce evidence, not just confidence. And GitHub-based progress is a sequence of snapshots, not a real-time stream of every internal thought.

But the collaboration has become much closer to directing a capable asynchronous teammate than operating a code-generation prompt.

## The broader idea

I think of this as a small, practical piece of an **Agentic Development Life Cycle**: product and technical decisions are first-class, acceptance tests define done, and the agent implementation is replaceable. We don't need a bespoke multi-agent framework or a permanent dashboard to get started.

The principle I want to keep is simple: **make the work observable, make decisions reversible, and keep the human in charge of intent.**

## Evidence and links to verify before publication

- [Autonomous engineering workflow issue #24](https://github.com/bmantoni/thematic-evolution-ai-video-generator/issues/24)
- [Visualizer development journal](https://github.com/bmantoni/thematic-evolution-ai-video-generator/blob/main/docs/development-journal.md)
- [Modal model provisioning issue #39](https://github.com/bmantoni/thematic-evolution-ai-video-generator/issues/39)
- [Verified model transfer run](https://github.com/bmantoni/thematic-evolution-ai-video-generator/actions/runs/49758938366)
- [GPU proof run](https://github.com/bmantoni/thematic-evolution-ai-video-generator/actions/runs/49771725567)

## Publishing checklist

- [ ] Confirm which GitHub-comment pause/resume behaviors are actually live versus designed.
- [ ] Review issue/PR screenshots and obtain publication-safe captures.
- [ ] Link a short MP4 proof or GIF only if the artifact is accessible and approved for sharing.
- [ ] Recheck performance/cost numbers and distinguish measurements from projections.
- [ ] Refine graphic for LinkedIn mobile readability and export PNG from the editable SVG.
- [ ] Approve the final text before publishing.

## Suggested LinkedIn caption

I started out building an AI-powered psychedelic visualizer. Along the way, I found myself designing something else: a way to direct autonomous software engineering from GitHub.

The idea is simple: I define intent in an issue. Short-lived Codex agents plan, build and test. They commit milestones, progress and evidence to GitHub. When they need a decision, I can respond in natural language on the PR—and the next agent run can pick up from durable shared state.

No permanent agent session. No custom dashboard. Just GitHub events, reviewable work and a human still responsible for the decisions.

The interesting part isn't how much code the AI writes. It's how much creative attention this workflow gives back to the person directing it.

*Draft caption; confirm the live implementation state before posting.*
