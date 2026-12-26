---
title: "ブロックの移動と挿入"
description: "マウス、タッチ、キーボードを使って、キャンバス上のノードを移動し、ライブラリからブロックを挿入します。"
---

# ブロックの移動と挿入

**移動**。ハンドルでノードをドラッグする — パネルのアイコン `drag_indicator`がある場合はそのアイコンで、ない場合は選択されたフレームのサブスクリプトで。キーボードでは、ツリーから：スペースキーで選択、矢印キーで位置を決定、Enterで置き、Escapeでキャンセル。オーバーレイは、新しい親、スロット、位置を含むイベント `sf-editor-overlay-move`で移動を通知します。

**ブロックライブラリ** — これは `<sf-sortable mode="copy">`：カードはライブラリに残され、キャンバスに挿入イベントが発生し、ライブラリのカードが `item` に挿入される。そのカードに挿入するノードかプロジェクトブロック（Recipeテンプレート）かはアプリケーションが決定する。属性 `accepts="blocks"` を持つオーバーレイは、そのポイントにこれらのカードを受ける。

以下は、アプリケーションが改行と挿入を処理する方法を示しています。

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item — ライブラリのカード
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

ご注意ください：`applyAndSave` はアプリケーションに属します。`setDropFilter` はアプリケーションが必ず却下する場所を隠します（たとえば、テンプレートのヘッダー）。最終的な決定はドキュメントの確認および期待されるリビジョンでの保存によって行われます。
