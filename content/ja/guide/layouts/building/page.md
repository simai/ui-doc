---
title: "ページ"
description: "`layout.page` は UI ドキュメントのルート型です。"
---

# ページ

`layout.page` は UI ドキュメントのルート型です。各ドキュメントのルートは一つだけです。画面全体や、固有の URL で公開する独立した記事にはページを使います。既存ページに埋め込む部分にはセクションまたは[ブロック](/ja/guide/layouts/building/block/)を使います。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

`profile` に `ui-layout` を指定すると、このドキュメントは UI を記述します。`default` 配列には表示順に要素を並べます。組み込みのページは `<main>` として出力されます。プロジェクトのページにすでに `<main>` がある場合は、ドキュメントのルートにセクションを使います。

組み込みのページが持つスロットは `default` だけです。Recipe のテンプレートで `header` や `main` などの領域を宣言しても、ビルド時には指定順に `default` の子要素として配置されます。
