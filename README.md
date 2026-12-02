# B. Mantoni's technical blog

Jekyll source for the personal technical blog at `bmantoni.github.io`. See [AGENTS.md](AGENTS.md) for article conventions, evidence handling, and the visualizer source material.

## Local preview

Install Ruby 3.3 and Bundler. On Windows, use RubyInstaller with Devkit and complete its MSYS2 development toolchain setup. [RubyInstaller downloads](https://rubyinstaller.org/downloads/)

```sh
bundle install
bundle exec jekyll serve --drafts --config _config.yml,_config.preview.yml --livereload
```

Open http://127.0.0.1:4000/ and select the draft from the article list. Run the production-equivalent build with `bundle exec jekyll build --strict_front_matter`. The production build excludes drafts and draft media. A public repository still exposes draft files that you commit, so keep private writing and captures in your local working copy.

## GitHub Pages

For initial activation, select **Settings → Pages → Build and deployment → Source → GitHub Actions** in the blog repository. The workflow builds pull requests and deploys successful builds from `main`. It can also be run manually from `main` in the Actions tab. Check the `github-pages` deployment before sharing the site. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
