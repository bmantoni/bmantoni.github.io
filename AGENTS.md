# Blog workstream

`bmantoni/bmantoni.github.io` is the publishing repository for the generative psychedelic visualizer project. The dedicated ChatGPT project is where the author discusses the visualizer's design and editorial direction. GitHub holds the shared project context, and this repository is where Codex prepares article drafts, publication media, and site edits. Treat the [visualizer repository](https://github.com/bmantoni/thematic-evolution-ai-video-generator) as read-only from this workstream unless the author explicitly requests changes there.

## Idea development and handoff

The author develops blog ideas in a separate ChatGPT session and keeps the resulting notes as Markdown files in `_ideas/`. When an idea is developed enough for drafting, the author brings it to Codex in this repository. A request to pick up the next idea refers to the sole note in `_ideas/` when there is only one.

Start by reading the selected note and checking `_posts/` for a corresponding draft. Use the note as the editorial brief, preserving the author's observations, intended angle, and open questions. Continue an existing draft when it covers the same idea. Otherwise, create a draft in `_posts/` using the conventions below. Keep the idea note for reference and prepare the draft for the author's review. Publishing requires explicit editorial approval.

## Retrieve project context

Read the following files on the visualizer repository's current default branch when starting or resuming work on an article. Record the source commit for claims that depend on a specific revision.

- Use the project context for the creative objective, current architecture, workstreams, and near-term priorities. [Project context](https://github.com/bmantoni/thematic-evolution-ai-video-generator/blob/HEAD/docs/project-context.md)
- Use the README and, where needed, the current source to verify implementation details and separate shipped controls from planned work. [README](https://github.com/bmantoni/thematic-evolution-ai-video-generator/blob/HEAD/README.md)
- Use the development journal as the primary historical source for the first article. Earlier checkpoints describe the renderer at the time of writing. For example, the V3 checkpoint predates integrated RIFE and V5 camera pan. [Development journal](https://github.com/bmantoni/thematic-evolution-ai-video-generator/blob/HEAD/docs/development-journal.md)

## Authoring workflow

1. Draft from the journal's chronology and preserve the author's creative intent, hypotheses, failures, decisions, and observations. Trace the move from WAN clip chaining and accumulated blur to deterministic camera motion and recursive FLUX image-to-image, then cover runaway feedback, blending and chroma matching, and storyboard-driven thematic transitions. Preserve how RIFE's residual semantic wobble motivated the controlled denoise-decay experiment and the later adaptive envelope. Carry forward the limits reported for each experiment.
2. Verify run settings, dates, timings, and visual claims against available original artifacts. Use the starter image, archived storyboard, plan, run configuration, renderer revision, and representative output where available. Attribute qualitative observations, identify hypotheses as such, and distinguish proposed settings from those actually run. Flag evidence gaps in the draft. Never invent results, measurements, or media paths.
3. Use authentic frames, clips, and screenshots from the experiments. Derive contact sheets and web previews from original outputs, retain the run identifiers and frame ranges, and caption each comparison with the settings or changes it shows. Use only media cleared for publication. Never substitute generated illustrations for missing experimental evidence.
4. Prepare drafts and selected media in this repository for the author's review. Obtain explicit editorial approval before publishing.

## Site architecture

Jekyll builds a static site from Markdown and Liquid. `index.html` lists posts. `_layouts/default.html` provides the shared page structure, `_layouts/post.html` provides the article layout, and `assets/css/site.css` handles responsive typography, code, tables, and media. kramdown parses GitHub Flavored Markdown and Rouge highlights fenced code. MathJax and Mermaid load from a CDN only for posts that opt in.

## Writing in Markdown

- Open the repository root as an Obsidian vault. The shared `.obsidian/app.json` configures standard relative Markdown links, automatic link updates, and `assets/media/` as the destination for pastes. Git ignores the other Obsidian settings files. Use ordinary Markdown headings, links, lists, tables, and fenced code with a language label. Start the article body with an H2 when it needs a heading. The layout supplies the H1.
- Write directly in `_posts/YYYY-MM-DD-<slug>.md` with YAML front matter containing `title` and a short `description`. Use today's date when creating the file so Jekyll includes it in the local preview. The post layout is assigned by default. Use a unique lowercase slug with hyphens and keep the one-segment permalink so relative media links resolve in Obsidian and on the site.
- Set `math: true` for posts with math. Write inline math as `$x^2$` and display math between standalone `$$` lines. Set `diagrams: true` for fenced `mermaid` diagrams. Give diagrams a descriptive label or nearby prose and preview them in the browser.
- Keep screenshots, GIFs, MP4s, and poster frames under `assets/media/`. Paste images directly in Obsidian. Subfolders are optional for media imported as a set. Use descriptive alt text, for example `![Frame after the palette reset](../assets/media/palette-reset.png)`. The same syntax works for GIFs. Follow images with captions when needed.
- Embed MP4s with HTML using native controls, inline playback, and deferred video loading. Give the player an accessible label and include a Markdown link below it as a download fallback. Add captions for meaningful audio.

  ```html
  <video controls playsinline preload="none"
         aria-label="Palette transition during the recursive zoom"
         poster="../assets/media/article-slug/transition.png">
    <source src="../assets/media/article-slug/transition.mp4" type="video/mp4">
  </video>
  ```

## Preview and publish

For a YouTube Short, put `{% include youtube-short.html id="VIDEO_ID" title="Descriptive title" %}` on its own line with blank lines around it. Use the ID after `/shorts/` in the YouTube URL. The site places the player beside the text when there is room and inline on narrower screens. Use the Jekyll preview to check the embed.

1. Use the local preview command in [README.md](README.md). Keep unfinished posts and unpublished media in the local working copy.
2. Review the article on desktop and mobile. Check text and captions, links, code overflow, image and GIF loading, video playback, formulas, and diagram rendering in the local preview.
3. After editorial approval, stage the article and its approved media by filename, commit, and push to `main`. The workflow in `.github/workflows/pages.yml` deploys from `main`. Verify the deployment and final article URL.
