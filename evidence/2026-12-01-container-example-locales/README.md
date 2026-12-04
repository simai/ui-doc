# Container examples in Docara 3.20.0

The English and Russian Container pages share the external examples
`utilities/layout/container` and `utilities/layout/container-responsive`.
On both pages, the first preview and its HTML tab say “Контент”. The second
preview and its HTML tab say “До ширины md — без отступов, от md — контейнер”.
The English page's surrounding text and example labels are English.
In headless Chrome, both preview panels showed the Russian text, and clicking
each HTML tab exposed that same text on both routes (eight observations).

## Reproduce

Use an isolated copy of the site and its pinned Docara installation. Start with
a complete build of the site. Rebuild the two pages:

```sh
php -d memory_limit=6G vendor/bin/docara build production --page=/en/utilities/layout/container/
php -d memory_limit=6G vendor/bin/docara build production --page=/ru/utilities/layout/container/
```

Inspect the two example panels and their HTML tabs on both routes. The first
preview renders inline. The second stores its frame document in
`iframe[data-docara-srcdoc]` until it enters the viewport.

To reproduce the acceptance failure in the isolated copy:

1. Copy the two example directories to `examples/en/utilities/layout/` and
   translate the text nodes in their `index.html` files.
2. Prefix the two IDs in `content/en/utilities/layout/container.md` with `en/`.
3. Run the following command:

   ```sh
   php vendor/bin/docara translations accept --locale=en --key=utilities/layout/container.md --dry-run --json
   ```

   Docara reports `TRANSLATION_ACCEPT_TARGET_INVALID` with status
   `structure_mismatch`. The English page cannot be accepted with these IDs.
4. Restore the English Markdown. Replace each external example with a labeled
   inline example containing its translated HTML in a fenced HTML block, and
   omit its ID. The same acceptance command reports `structure_mismatch`.

## Cause

In `src/PortableSite/ProjectExampleRepository.php`, `load()` resolves and
caches the example by ID. `inspect()` reads from the project's `examples/<id>/`.
The consuming page identifies who used the example and does not select a
localized source. Both the preview and its HTML tab render from that source.

In `src/I18n/TranslationStatusService.php`, `structure()` compares directive
IDs literally and includes fenced code languages in the structural hash. It
normalizes localized `src` and `href` addresses, but example IDs are outside that
rule. In `src/PortableSite/PortableMarkdownRenderer.php`, `renderExample()`
explicitly rejects combining an ID with inline source
(`MARKDOWN_EXAMPLE_ID_BODY_CONFLICT`).

An engine change could resolve an external source using both the stable ID
and the consumer's locale, with separate receipts and cache keys for the
resulting variants. Acceptance would then keep the same ID in both pages.
The two translated HTML sources are available in the ui-control commit
`2f3f098c2`.
