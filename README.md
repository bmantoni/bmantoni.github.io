# B. Mantoni's technical blog

Jekyll source for the personal technical blog at `bmantoni.github.io`. See [AGENTS.md](AGENTS.md) for article conventions, evidence handling, and the visualizer source material.

## Obsidian vault

Open this repository root as an Obsidian vault. If it is already open, reload it to pick up the shared settings. Obsidian workspace layouts, themes, and plugin settings stay local.

## Start a new article

1. In Obsidian's file explorer, right-click the `_posts` folder and choose **New note**. Name it `YYYY-MM-DD-my-article` using today's date and a short, lowercase slug with hyphens. Obsidian adds the `.md` extension.
2. Start the file with this front matter. Replace the example title and description, then write below the closing `---`. Jekyll uses the title as the page heading, so begin sections with `##`.

   ```markdown
   ---
   title: "My article title"
   description: "A short summary for the article list."
   ---

   Start writing here.
   ```

3. Paste images into the note as you write. Obsidian saves them in `assets/media/` and inserts relative Markdown links such as `![Description](../assets/media/figure.png)`. Add descriptive alt text inside the brackets. The same links work in the vault, local preview, and published article.

## Local preview

Install Ruby 3.3 and Bundler. On Windows, use RubyInstaller with Devkit and complete its MSYS2 development toolchain setup. [RubyInstaller downloads](https://rubyinstaller.org/downloads/)

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open http://127.0.0.1:4000/ and select the article from the list. Check its links and media before publishing.

## Publish an article

1. Keep the post and its images local until you're ready to publish. Leave the Markdown file in `_posts/` and the images in `assets/media/`.
2. From `main`, replace the example post path with your own and stage the entire media directory in one command.

   ```sh
   git status --short
   git add -- "_posts/2026-12-02-my-article.md" assets/media/
   git diff --cached --name-status
   ```

3. Check that the staged list contains only the post and its intended media. If the media directory also contains work for another post, unstage those files with `git restore --staged -- "assets/media/other-image.png"`. This keeps the files on disk. Once the staged list looks right, commit and push.

   ```sh
   git commit -m "Publish my article"
   git push origin main
   ```

4. Check the deployment in the repository's **Actions** tab, then open the article at `https://bmantoni.github.io/my-article/` and verify that its images load.

## GitHub Pages

For initial activation, select **Settings → Pages → Build and deployment → Source → GitHub Actions** in the blog repository. The workflow builds pull requests and deploys successful builds from `main`. It can also be run manually from `main` in the Actions tab. Check the `github-pages` deployment before sharing the site. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
