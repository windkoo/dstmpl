# ai-tpl index

A static [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin index in
**format 1**. DSH's experimental **Discover** tab reads it, validates it, and installs the
bundles it lists. This repository is the whole server: one JSON file plus whatever it
points at.

```
index.json              the index DSH fetches
bundle/mcp-context7/    a config-only bundle hosted here and pinned by commit
.nojekyll               keep Pages from running Jekyll over the JSON
```

## Use it

1. In DSH, open **Plugins** and switch on **Custom plugin indexes** (Experimental plugins).
2. Open the **Discover** tab, choose **Add index source**, and paste:

   ```
   https://<your-user>.github.io/ai-tpl-index/index.json
   ```

3. Pick a card, read the confirmation (it names the exact package and version, or the Git
   repository, commit and directory), then install.

The index is third-party content: DSH checks the file's format, not the claims inside it.
Read a component before you install it.

## Update it

`index.json` is generated, not hand-written. From the authoring workspace:

```bash
# npm entries only
node scripts/gen-index.mjs --root publish

# add the Git-hosted bundle, pinned to a commit that already contains it
node scripts/gen-index.mjs --root publish \
  --repo https://github.com/<your-user>/ai-tpl-index \
  --commit <40-hex-sha>

# check it with DSH's own validator before publishing
node scripts/validate-index.mjs publish/index.json \
  --base https://<your-user>.github.io/ai-tpl-index/index.json
```

## License

MIT for the index and the bundle in `bundle/`.
