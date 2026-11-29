# Opsvibe Homepage

The dev homepage for [TechLuddite](https://github.com/TechLuddite): a static site of two pages.
`index.html` lists selected public projects and upstream contributions. `notes.html` says how to
support the work and who it owes something to.

**Live:** https://opsvibe.systems/ (the old https://techluddite.github.io/Opsvibe-Homepage/ URL
redirects there)

---

## What it is

Static HTML and CSS with one small script. No framework, no bundler, no `npm install`, nothing to
keep patched. Nothing in this repository generates the HTML. The pages are committed as they are
served, and the site makes no requests to the GitHub API or any other service at load time.

```
index.html          # the home page: project index, upstream pull requests, About, Support, Shout-outs
style.css           # styles for index.html
app.js              # search box and language filter for the project index on index.html
notes.html          # About, Support and Shout-outs as a separate page
styles.css          # styles for notes.html
favicon.svg         # site icon
content/            # the frozen content inputs the pages were built from
evidence/           # GitHub search results and the upstream pull request records behind the lists
```

Open `index.html` through any static server and you have the site:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## The project index

`index.html` lists the projects grouped by first letter, with a bar of letter links that jump to
each group. Each entry is written into the HTML. `app.js` reads those entries and hides the ones
that do not match the search text or the selected language. The search and filter controls carry
the `hidden` attribute in the HTML and `app.js` removes it, so without JavaScript the controls stay
hidden and the full list shows.

## Content and evidence

`content/homepage.json` is the entry point for the content baseline: identity, page copy, projects
and upstream pull requests. `content/sections.html` holds the About, Support and Shout-outs
markup. `content/manifest.json` records the content version, the SHA256 hash of each content
file, and the selection policies. `content/upstream.json` and `content/upstream-manifest.json`
hold the upstream pull request capture used for the Upstream section. `content/README.md` sets the
rules for changing anything in that folder.

`evidence/coverage.json` records the GitHub search query and results from the 2026-10-19 capture.
`evidence/verified-upstream-prs.json` holds the upstream pull request records from that capture.
The current Upstream section uses the later capture in `content/upstream.json`.

The pages show this content as a dated snapshot. They do not fetch live repository data.

## Deployment

`.github/workflows/deploy.yml` publishes the repository root to GitHub Pages on every push to
`main`. It has no build or validation step.

One-time setup: **Settings → Pages → Source → GitHub Actions**.

The site is served at the custom domain https://opsvibe.systems/, configured under
**Settings → Pages → Custom domain** with the DNS record pointed at GitHub Pages. The old
github.io URL redirects there. Every asset path is relative, so the page works at a subpath or a
domain root without changes.

## License

MIT. See [LICENSE](LICENSE).
