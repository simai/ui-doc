---
title: "ページ上でテキストを直接編集する"
description: "見出しや段落は、ページ上で直接編集できます。"
---

# ページ上でテキストを直接編集する

見出しや段落はページ上で直接編集できます。インラインエディターは[HTML を使わない構造化テキスト](/ja/guide/layouts/content-and-data/structured-text/)と同じモデルを使い、**ノードにそのまま保存できる `content` 配列を返します**。

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // アプリケーションのモデル
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: '段落'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

接続ルール：

- 編集画面では必ず `<sf-editor-inline>`: というタグが存在する必要があります。このタグにより、Loaderは編集用のコードを読み込みます。
- 読み込み前に `startInlineEdit` を呼ぶと、`inline_editor_not_loaded` エラーが発生します。

エディタの機能：

- Ctrl/Cmd+B, I, E — フォントを太字、斜体、コードに。Ctrl/Cmd+K — アドレス検証付きリンク
- 埋め込みコンポーネント（`badge`、`kbd`、`icon`、`button`）は、カーソル操作では一文字分として扱います。矢印キーで前後に移動し、Backspace または Delete で全体を削除できます。コピーして貼り付けると元の形が保たれます（[埋め込みコンポーネント](/ja/guide/layouts/content-and-data/structured-text/#埋め込みコンポーネント)）。
- 編集者が知らない記録は変更されず、そのまま返されます。
- 自らの物語の取消。
- Enter とフォーカスの移動は保持され、Escapeでキャンセルされ、元の構造が復元されます。
- Wordおよびウェブページからの挿入では、許可されたフォーマットと安全なリンクのみが残されます。

セーブ後にキャンセルした場合、ホルストはアプリケーションが描いたHTMLに戻ります。
