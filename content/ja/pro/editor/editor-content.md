---
title: "コンテンツエディター"
description: "pro パッケージの sf-editor-content は editor セットのブロックエディター sf-editor に移行しました。旧コンポーネントからの移行方法を説明します。"
---

# コンテンツエディター

`<sf-editor-content>` は、ページをひと続きのテキストとして編集する `pro` パッケージの旧 SIMAI エディターです。2026-11-03 の決定により、[ページエディター](/ja/sets/editor/editor/) `<sf-editor>` に統合され、[`editor` セット](/ja/sets/editor/)で利用できるようになりました。ブロック単位でレイアウトとテキストを一緒に編集できます。旧エディターで作成した文書（`structured-content` プロファイルの Composition Document）はそのまま開けるため、移行時にはタグを変更するだけです。

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // 以前と同じ structured-content 文書
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

従来どおり、要素自身は文書を保存しません。変更のたびに新しい文書を `change` イベントで通知し、アプリケーションが保存します。

`<sf-editor-content>` は、リリースを固定したプロジェクト向けの `pro` パッケージに限り、2027-03-01 まで利用できます（[Pro](/ja/pro/) を参照）。このサイトでは `pro` を読み込まないため、実行可能なデモはありません。

## 関連項目

- [ページエディター](/ja/sets/editor/editor/) — `<sf-editor>` の使用例とリファレンス。
- [カスタムブロック](/ja/sets/editor/blocks/) — ホストが提供するブロックをエディターのカタログに追加する方法。
