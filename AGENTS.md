# Blog workstream

`bmantoni/bmantoni.github.io` is the publishing repository for the generative psychedelic visualizer project. The dedicated ChatGPT project is where the author discusses the visualizer's design and editorial direction. GitHub holds the shared project context, and this repository is where Codex prepares article drafts, publication media, and site edits. Treat the [visualizer repository](https://github.com/bmantoni/thematic-evolution-ai-video-generator) as read-only from this workstream unless the author explicitly requests changes there.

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

- Open the repository root as an Obsidian vault. In **Files and links**, turn off **Use Wikilinks** and choose **Relative path to file** for new links. Use ordinary Markdown headings, links, lists, tables, and fenced code with a language label. Start the article body with an H2 when it needs a heading. The layout supplies the H1.
- Start in `_drafts/<slug>.md` with YAML front matter containing `title` and a short `description`. The post layout is assigned by default. Use a unique lowercase slug with hyphens and keep the one-segment permalink so relative media links resolve both in Obsidian and on the site.
- Set `math: true` for posts with math. Write inline math as `$x^2$` and display math between standalone `$$` lines. Set `diagrams: true` for fenced `mermaid` diagrams. Give diagrams a descriptive label or nearby prose and preview them in the browser.
- Keep approved screenshots, GIFs, MP4s, and poster frames in `assets/media/<slug>/`. Use descriptive filenames and alt text. A standard image reference looks like `![Frame after the palette reset](../assets/media/<slug>/palette-reset.png)`. The same syntax works for GIFs. Follow images with captions when needed.
- Embed MP4s with HTML using native controls, inline playback, and deferred video loading. Give the player an accessible label and include a Markdown link below it as a download fallback. Add captions for meaningful audio.

  ```html
  <video controls playsinline preload="none"
         aria-label="Palette transition during the recursive zoom"
         poster="../assets/media/article-slug/transition.png">
    <source src="../assets/media/article-slug/transition.mp4" type="video/mp4">
  </video>
  ```

## Preview and publish

1. Use the draft preview command in [README.md](README.md). Store draft-only media under `assets/media/drafts/<slug>/` and use matching relative links. That directory is Git-ignored and included only by the preview configuration. Keep private drafts untracked.
2. Review the article on desktop and mobile. Check text and captions, links, code overflow, image and GIF loading, video playback, formulas, and diagram rendering in the local preview.
3. After editorial approval, move the draft to `_posts/YYYY-MM-DD-<slug>.md`. Move the approved media into `assets/media/<slug>/` and update the links. Build with `bundle exec jekyll build --strict_front_matter` and inspect the article and its media in `_site`.
4. Use a pull request to review the changes. The workflow in `.github/workflows/pages.yml` builds the site in pull requests and deploys from `main` once GitHub Pages uses GitHub Actions as its source. Verify the deployment and final article URL after merging.
