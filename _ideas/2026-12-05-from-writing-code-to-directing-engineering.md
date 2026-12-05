# From writing code to directing engineering

Date: 2026-12-05
Status: Editorial staging — not a finished article or a publication request.
Related project: https://github.com/bmantoni/thematic-evolution-ai-video-generator

## Author observations (from mobile conversation)

- I'm talking through ideas on my phone while engineering Codex runs a full upscaling job on my laptop.
- I haven't written any Python code, yet I've been able to use technologies I've long been interested in: PyTorch for upscaling, FLUX generative diffusion models, Pillow and OpenCV for deterministic image processing. The pipeline also uses RIFE and FFmpeg.
- AI did the implementation legwork, but I directed the functionality from a product perspective and introduced technical ideas, including the adaptive denoise envelope.
- My creative goals include a bloom effect at the musical climax and subtle regular visual changes aligned to the musical grid. These are examples of desired behavior, not claims that every feature is complete.
- Codex ran a bloom experiment and assembled a composite before/after video. Manually arranging and synchronizing video comparisons would have taken minutes. Instead I could immediately look, give feedback, change the bloom and run another iteration.
- Cognitive flow is something I absolutely felt: I could continually think about the experience I wanted the user to have without getting sucked down into mapping local paths for CUDA binaries and other environment plumbing.

## Insights developed in discussion

The scarce resource shifts from implementation capacity toward judgment: knowing what to try, recognizing interesting results, diagnosing failure, and deciding what to pursue next.

There are two distinct benefits:
1. AI expands implementation capacity and makes a broader technical vocabulary accessible.
2. Agentic tooling makes limited human judgment time more productive by actively preparing the evidence needed for the next decision.

The agent is not merely implementing a decision; it is constructing the feedback loop through which the engineer exercises judgment. The composite comparison video is a concrete example. Small savings in setup time compound across experiments, but preserving cognitive continuity may be even more valuable.

Traditional loop: formulate idea → implement → execute → collect results → prepare comparison → evaluate.
Agentic loop: human directs → agent implements, executes, collects and prepares evidence → human evaluates and redirects.

This reduces context switching between creative direction, engineering, environment administration and experiment operation. It does not eliminate the need for technical understanding, verification or accountability.

## Proposed article outline

1. Opening scene: mobile reflection while Codex runs upscaling on the laptop.
2. Access to a broader technical vocabulary: concrete tools and the integration friction AI removed.
3. Where the engineer contributes: adaptive denoise, temporal stability versus creativity, musical bloom and grid-aligned visual changes.
4. Economics of experimentation: inexpensive supporting tooling, particularly the composite video.
5. Judgment as the bottleneck: distinguish increased implementation capacity from increased efficiency of judgment.
6. Cognitive flow: sustained attention to the desired user experience rather than CUDA paths and other plumbing.
7. Asynchronous workflow: mobile ChatGPT for ideation, engineering Codex for implementation and execution, blogging Codex for editorial collaboration. GitHub is persistent shared state, with technical artifacts in the visualizer repository and editorial notes in the blog repository.
8. Psychological shift for an experienced engineer: identity as a creator of functional systems rather than exclusively a writer of code. Explore which skills become more valuable and what still requires human verification.
9. Conclusion: optimize not just the time required to implement a decision, but the time and cognitive effort required to make the next one.

## Editorial guidance for blogging Codex

Use this as source material for a collaboratively authored first-person article. Ask the author to refine the argument and wording; do not treat this outline as publication-ready prose. Preserve the distinction between author observations and interpretive framing. Use actual project evidence (including comparison videos where appropriate), verify implementation details against the project repository, and avoid sweeping claims about all software engineering. Do not publish or move this note into posts without author direction.
