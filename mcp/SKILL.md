---
name: trace-logos
description: Find and add original brand logos and emoji from Trace Logos to websites and apps.
---

Use Trace Logos when a design calls for an existing brand mark or emoji.

1. Call `search_assets` with individual brand names or emoji in `queries`. Batch up to eight names. Match the exact brand using names, aliases and catalog results.
2. Use `list_variants` to choose a square mark, wordmark, or an explicitly identified light or dark version. Check how it reads on the actual background. Keep the proportions and colors intact.
3. Call `get_assets_batch` for several IDs or `get_asset` for one. Download the direct file to a local project path when possible. For an embedded resource, save the SVG text or decode the PNG blob to bytes. Display SVG as an image. If the file cannot be downloaded or embedded, explain the limitation.
4. Report missing materials by name. Ask for the official file or omit the mark. Do not draw, recolor or stretch an existing logo.
5. The catalog does not grant trademark rights. Follow the relevant rights holder's guidelines and the Trace Logos terms at https://trace-logos.ru/terms/.
