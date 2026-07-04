# karpenet.github.io

Personal portfolio site for Kedar Karpe, built with [Jekyll](https://jekyllrb.com/)
and served by GitHub Pages (the classic `github-pages` gem build — pushing to
`main` deploys it).

## Local development

```sh
bundle install                          # once
bundle exec jekyll serve --livereload   # http://localhost:4000
```

The generated site goes to `_site/` (git-ignored — never commit it).

## Layout of the repo

```
_config.yml       Site config, collections, front-matter defaults
_layouts/
  base.html       HTML skeleton (head, nav, footer, scripts) — all others inherit it
  default.html    Homepage: intro tagline + projects feed
  page.html       Plain pages (about, blog index, photography, 404)
  post.html       Blog posts (title/date header, markdown styling)
  project.html    Portfolio projects (MathJax enabled)
_includes/        head / nav / site-header / footer / scripts partials
_projects/        One markdown file per portfolio project (a Jekyll collection)
_posts/           Blog posts, named YYYY-MM-DD-slug.md
_sass/            Stylesheet partials, compiled via assets/css/style.scss
assets/css/       style.scss manifest -> served as /assets/css/style.css
scripts/          Site JS (main.js) + vendored jQuery/imagesLoaded/Modernizr
img/              All images
notes/            Private scratch notes — excluded from the build (_config.yml)
```

## Adding a project

Create `_projects/my-project.md` (the filename becomes the URL,
`/projects/my-project/`):

```yaml
---
title: My Project
desc: One-line description shown on the card and page heading
thumbnail: "/img/my-project.jpg"   # homepage card image (also og:image)
order: 12                          # higher = earlier on the homepage
---
```

The `project` layout is applied automatically (front-matter defaults in
`_config.yml`). Inline `$x$` and display `$$x$$` math render via MathJax.

**Always use absolute image paths** (`/img/...`). Relative paths (`../img/...`)
break in raw HTML tags because project URLs are directories
(`/projects/name/`).

## Adding a blog post

Create `_posts/YYYY-MM-DD-title.md`:

```yaml
---
title: "Post Title"
date: YYYY-MM-DD
description: "Shown on the blog card and in meta tags"
image: /img/cover.jpg   # blog card background (also og:image)
---
```

## Editing styles

Styles live in `_sass/` as one partial per concern (navigation, projects feed,
blog cards, media queries, ...). `assets/css/style.scss` imports them in order —
later partials override earlier ones. Jekyll recompiles on save when serving.

## Gotchas

- The `github-pages` gem pins Jekyll 3.10 and auto-enables plugins like
  `jekyll-optional-front-matter` and `jekyll-titles-from-headings`, so **any
  markdown file without front matter still becomes a published page** unless
  it's in `exclude:` (see `_config.yml`).
- `assets/css/style.scss` also shadows the Primer theme's default stylesheet —
  don't delete it.
- `css/bootstrap.min.css` is still loaded; the homepage cards use `.table` /
  `.table-cell` classes that it also styles, so removing it shifts layout.
