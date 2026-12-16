---
title: "ページエディター"
description: "editor セットは、ページをブロック単位で編集する sf-editor を SIMAI Framework に追加します。"
---

# ページエディター

`editor` セットはページのブロックエディター `<sf-editor>` を提供します。レイアウトとテキストを一つの文書として扱い、テキストをクリックして入力し、その周囲をクリックしてブロックを選択します。文書の保存はアプリが担当します。テキストをひと続きに扱う従来のエディター [コンテンツ編集](/ja/pro/editor/editor-content/) の文書もそのまま開けます。

## 組み込み

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="editor"></script>
```

## ページ

- [ページエディター](/ja/sets/editor/editor/) — ページ内のブロックを統一的に編集できる機能：レイアウトとテキストを一つのドキュメントで管理し、深掘りによる操作性を実現します。
- [カスタムブロック](/ja/sets/editor/blocks/) — テンプレート、ジェネレーター、検証を使って、カタログ用の独自ブロックを作る方法。

## セットのリリース

出版物のカタログから収集された情報 `@simai-studio/sets` パスポートのセット。

- バージョン **1.6.3**。リリース `editor-bf638d73f3ea`（2026年11月28日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.43.0`）上でビルド。
- コンポーネント：`sf-editor` 1.6.3
- npm パッケージ：`@simai-studio/editor`。ページ上の指定：`data-sf-sets="editor"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
