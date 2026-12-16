---
title: "情報ページ"
description: "一つのページ、一つのセクション、見出し、段落だけで作る最小構成のドキュメントです。"
---

# 情報ページ

最小構成のドキュメントです。一つのページに一つのセクションを置き、見出しと段落を配置します。ツリーは `layout.page → layout.section → content.heading, content.paragraph` です。外部データは使用しません。

会社概要、利用条件、簡単な解説ページなどに適しています。この例から始めて、一つずつセクションを追加し、そのたびにドキュメントを検証してください。

## ブラウザーで試す

例の一覧で「情報ページ」を選択します。検証すると、ドキュメントのフィンガープリントと HTML プレビューが表示されます。「会社概要」の文字列を変更し、「検証して表示」を押してください。JSON はプレビューの上にあり、生成した HTML はその下で展開できます。

:::internal_preview {size="tall" title="動作する例"}
[デモを表示](/ja/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ja.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ja.js" lang="javascript" title="index.js"}
:::
