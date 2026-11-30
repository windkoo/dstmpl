# ai-tpl index

A static [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin index in
**format 1**. DSH's experimental **Discover** tab reads it, validates it, and installs the
bundles it lists. This repository is the whole server: one JSON file plus whatever it points
at — no service, no database, no npm publishing.

```
index.json                    the index DSH fetches (generated, do not edit)
index.html, p/                the shelf site (generated, do not edit)
bundle/mcp-context7/          config-only MCP bundle: one row, no JavaScript
bundle/skills-starter/        skills pack: four skills, declared entirely in YAML
bundle/preset-reviewer/       agent preset: one declaration mounting ten rows
.nojekyll                     keep Pages from running Jekyll over the files
```

The shelf is at <https://windkoo.github.io/dstmpl/>: the same five components the
index lists, with a page per component that renders every shipped file.

## Use it

1. In DSH, open **Plugins** and switch on **Custom plugin indexes** (Experimental plugins).
2. Open the **Discover** tab, choose **Add index source**, and paste:

   ```
   https://windkoo.github.io/dstmpl/index.json
   ```

3. Pick a card, read the confirmation (it names the exact package and version, or the Git
   repository, commit and directory), then install.

The index is third-party content: DSH checks the file's format, not the claims inside it.
Read a component before you install it.

## How the shelf is ordered

DSH's Discover shows an index's array order as its default order, so `index.json`
and the site are sorted by the same rule at generation time:

1. an editorial pin (`dsh.tpl.order` in a bundle's `package.json`), lowest first;
2. the shelf score: no runtime code, a detail document, a Chinese locale, an icon,
   curated here, first-party — in that order of weight;
3. the package name, so the result is deterministic.

There is no install count to rank by: the index is static, so popularity is not a
signal we have. A bundle's page lists the reasons it scored what it did.

## How a bundle is pinned

Every entry is installed from this repository at an exact commit:

```
git+https://github.com/windkoo/dstmpl.git#<sha>&path:/bundle/<name>
```

The SHA belongs to the commit that already contains that bundle directory, so nothing can
resolve to content that does not exist. Each bundle carries its own pin, which is why one
release can move one component without touching the others.

## Release

`index.json` is generated from the bundle directories:

```bash
node scripts/release.mjs --root publish
```

It commits pending bundle changes, regenerates the index against that commit, validates it
with DSH's own parser, pushes, and waits for GitHub Pages to serve the new file. To see what
would be published without pushing, run `gen-index.mjs` and `validate-index.mjs` directly.

## License

MIT for the index and the bundles in `bundle/`.
