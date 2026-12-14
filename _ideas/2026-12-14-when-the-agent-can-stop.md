# What happens when the coding agent stops?

2026-12-14

Editorial idea for a follow-up to [Three AI sessions, Shared State](../_posts/2026-12-05-multi-session-dev-flow.md). Hold for the author's review.

## Opening scene

The last post ended with a question.

> What if Codex at home can start working on it, and ChatGPT lets me know when a test result and PR are ready for review?

Open the follow-up with two words from a [GitHub comment](https://github.com/bmantoni/autonomous-engineering/pull/6#issuecomment-7683078267).

> Double it

By the time I wrote that, the job that asked the question had already exited. What knew what “it” meant? Where did the number live? Who decided that those two words were permission to spend money?

The number was 37,872. The answer was 75,744. The arithmetic was deliberately boring. That made it easy to see whether the machinery around the decision actually worked.

## The argument worth exploring

In the last article, GitHub gave an idea an address that three different sessions could find. This time the record in GitHub was detailed enough for a new process to decide what to do next. A useful test for an autonomous system is whether you can turn off the process at a decision point and still know what happened, what remains uncertain and who can restart it.

There are two different decisions hidden in “Double it.” The owner had already authorized one interpretation within a 24-hour window. The reply selected the operation. The controller checked the author, question, comment and remaining allowance, then recorded the claim before calling Codex. The model interpreted the choice. Ordinary code calculated and verified the result. That separation is what made a two-word reply useful without giving every PR commenter a way to run arbitrary work.

## Suggested narrative

1. **Start with the creative problem.** The visualizer project kept generating engineering questions while I was away from the development machine. [Visualizer issue #24](https://github.com/bmantoni/thematic-evolution-ai-video-generator/issues/24) asked for work I could observe and steer from a phone. The surprise was that the worker could run on GitHub-hosted Linux and disappear between decisions. The laptop at home dropped out of this part of the design.
2. **Show the awkward first version.** “Go ahead and square it” was captured automatically, but someone still had to launch interpretation. Computer Use stopped halfway through that handoff. The reply survived. Contrast that with the later [automatic reply and result](https://github.com/bmantoni/autonomous-engineering/pull/6#issuecomment-7683095542). Explain why changing when the owner grants permission changed the experience.
3. **Follow a real failure.** GitHub created a task branch and saved revision 1, then refused to create the PR with a 403. After the owner enabled the repository permission, the workflow continued from the existing branch. Reapplying the label left [one draft PR](https://github.com/bmantoni/autonomous-engineering/pull/21) at the same commit. This is a concrete definition of safe recovery that a reader can check.
4. **Replace the arithmetic with engineering.** Codex wrote an elapsed-time formatter. A different runner exercised it in an offline container. Only the controller could publish the allowed file and evidence. Then a [two-milestone run](https://github.com/bmantoni/autonomous-engineering/actions/runs/49193787792) built a counter and a progress label on separate runners. The second step tested both together. The software could now describe its own progress as `2/3 verified (66%)`.
5. **End on the human question.** I replied [“Use markdown and include the issue link.”](https://github.com/bmantoni/autonomous-engineering/pull/30#issuecomment-7693204725) Then I wondered whether I had spoiled the experiment by answering both questions at once. That is a useful ending. One reply demonstrated that the system could distinguish a blocking choice from a preference. Remembering a preference through a later clarification is a different experiment.

## Details to make visible

- **Two readers, one record.** Put the [Markdown tracker](https://github.com/bmantoni/autonomous-engineering/blob/287a251e01d084af2f9af5bab6a69b0f7ac7b59d/.autonomous/tasks/owner-bmantoni/repo-autonomous-engineering/issue-25/progress.md) beside the [event history](https://github.com/bmantoni/autonomous-engineering/blob/287a251e01d084af2f9af5bab6a69b0f7ac7b59d/.autonomous/tasks/owner-bmantoni/repo-autonomous-engineering/issue-25/state.json). A person can skim the tracker on a phone. The controller can replay the history and reconstruct the tracker. Show the actual next action and evidence for one milestone.
- **A failed run and a spent call are different facts.** The reusable workflow initially failed to pass the environment secret. The [model step was skipped](https://github.com/bmantoni/autonomous-engineering/actions/runs/49193412599). [The fix](https://github.com/bmantoni/autonomous-engineering/pull/28) allowed recovery from that exact checkpoint. If execution is uncertain, a blind retry risks paying twice. A reservation is deliberately conservative and does not establish the invoice.
- **A green run needs an explanation.** Show the [formatter diff](https://github.com/bmantoni/autonomous-engineering/pull/24/files), the [20 independent cases](https://github.com/bmantoni/autonomous-engineering/actions/runs/49189286561) and the separate owner merge decision. Ask which bugs those examples could still miss.

## Evidence and editorial limits

- [Intake recovery](https://github.com/bmantoni/autonomous-engineering/actions/runs/49186312046) and [repeat delivery](https://github.com/bmantoni/autonomous-engineering/actions/runs/49187275106) are separate runs. The second is evidence that repeating a request did not duplicate the work.
- [Both milestones verified](https://github.com/bmantoni/autonomous-engineering/pull/26#issuecomment-7684903283) on a predefined plan with narrow file permissions. The steering [trial](https://github.com/bmantoni/autonomous-engineering/actions/runs/49250429506) used one of three permitted interpretations and a fixed [review template](https://github.com/bmantoni/autonomous-engineering/blob/26075cbaad47b45640f54c90e43425d80ce07fa8/.autonomous/tasks/owner-bmantoni/repo-autonomous-engineering/issue-29/review.md). These were separate bounded experiments. Avoid implying an arbitrary issue can already run unattended through production.
- Separate-message preference retention, duplicate rejection, budget exhaustion and cancellation have local test coverage. Keep live claims tied to specific runs. GitHub supplied the conversation and evidence. The original idea of proactive ChatGPT notification is still an open thread.
- Use actual PR excerpts and commit links. Capture redacted evidence before log retention expires. Verify with the author which device they used for each reply and what it felt like to step away. Avoid inventing a phone scene, time savings or API costs.
- Source snapshots for drafting: [framework at d450f35](https://github.com/bmantoni/autonomous-engineering/tree/d450f35cf44a1583fb37adf8f6330000991f1cb0), [visualizer context at 0832fa5](https://github.com/bmantoni/thematic-evolution-ai-video-generator/blob/0832fa5e279fcd06357c1d74fd2a43d926e3e9ad/docs/project-context.md), [roadmap](https://github.com/bmantoni/autonomous-engineering/issues/9).

## Where to leave the reader

What would count as evidence for a creative decision? A test can tell me whether an MP4 decodes. It cannot tell me whether the bloom lands at the right moment in the music. The next useful handoff might be a short, synchronized comparison I can watch and redirect from my phone. The checkpoint CLI and the Modal render are future proving tasks at this point in the story.
