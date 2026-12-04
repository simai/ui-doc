---
title: "ウィンドウとパネル"
description: "モーダル、サイドパネル、ポップオーバー、メニュー、ドロップダウン、通知などのレイヤーで共通のスタック、フォーカス管理、閉じる理由、ユーザー確認を説明します。"
---

# ウィンドウとパネル

ウィンドウ、サイドパネル、ポップオーバー、メニュー、ドロップダウン、通知は、ページの手前に描画します。これらはすべて SIMAI Framework の Core が提供する一つのレイヤースタックを共有します。このページではスタック、フォーカス管理、閉じた理由の通知、複合コンポーネントの規則からユーザーに確認する方法を説明します。

## 共通のレイヤースタック

ページ上に描かれる各コンポーネントは、**ドキュメントのレイヤースタック**に登録され、宣言します。

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| フィールド | 意味 |
|:---|:---|
| `kind` | `modal` — ウィンドウ、`panel` — パネル、`surface` — ポップアップ表面、`toast` — 通知 |
| `locks-page` | ページのスクロールをブロッキングします |
| `traps-focus` | 焦点を内部で保持します |

- スタックは、開かれた順にz-indexトークンスケールから一つのスケールに各レイヤーを割り当てます。最後に開かれたものは上に表示されます。
- Escape、外部での押下およびTabは、のみ上層のレイヤーを処理します。下層のレイヤーはこれらに対して反応しません。

## レイヤーを開いた位置の保持

ホストの外で描かれるレイヤー（ポータルを通じて終端 `body` に）は、以下の特性を持ちます：

- 計算された `lang` および `dir` ホスト。
- 親要素のテーマと、そのテーマで;
- ホストが宣言したオープンCSS変数の計算された値

彼はホストの場所に立っているかのように見え、話すこともし、 `locks-page` を宣言した場合、ページをブロッキングします。

## フォーカス

`traps-focus` を持つレイヤーは、次のように動作します。

- 開閉時にフォーカスを内部に移動します。
- 彼が上にあるときは、Tab と Shift+Tab を操作します。
- 閉じたときは、開く前にアクティブだった要素へフォーカスを戻します。その要素がなければ新しく最上位になったレイヤー、ページ内の最寄りのランドマーク、`body` の順に移します。

スタックの奥に重なったレイヤーでは、フォーカスは移動しません。

## 閉じた理由の通知

クローズ前にレイヤーは **拒否されるリクエスト** を `<タグ>-close {reason, unsaved}` として送信し、その後に `<タグ>-closed {reason}` を送信します。

| `reason` | 何が閉じたか |
|:---|:---|
| `close` | レイヤーの閉じる独自ボタン |
| `escape` | エスケープキー |
| `outside` | ベースのクリックまたはレイヤー外 |
| `cancelled` | 明示された削除動作 |
| `api` | ルールまたはスクリプトからのアクション |

- `unsaved` は、レイヤーの `unsaved` 設定の値です。ページで直接指定するか、フォームの変更状態を表すキーにバインドします。
- `dismissible: false` は `escape` および `outside` を削除しますが、明示的な操作は一切ありません。
- パネル内の動詞 `cancel` は `close {reason: cancelled}` になります。

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('閉じますか？ 入力内容は保存されません。')) {
    event.preventDefault();
  }
});
```

## ユーザーへの確認

ルールのステップ `ask` はレイヤーを表示し、その閉じるのを待ちます。答えは `{accepted, reason, value}` です。

- `accepted` はレイヤーの確認アクションにのみ成立します。その階層のロール `confirm` またはボタン `data-sf-action="<id>.confirm"` に対してです。
- 答えはステップのキーに記述され、原因の連鎖を保持します。以降、ルールがそれを検証します。たとえば `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`。

```html
<sf-modal id="ask-delete" heading="レコードを削除しますか？">
  <p slot="content">削除したレコードは復元できません。</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">削除</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">キャンセル</span>
    </button>
  </div>
</sf-modal>
```

## 関連項目

- [適用ルール](/ja/guide/smart-components/rules/)：`ask` を使った例。
- [ページでの使い方](/ja/guide/smart-components/page/)：キャンセル可能な要求と `data-sf-action`。
- [アクセシビリティ](/ja/guide/smart-components/accessibility/)：キー操作とその動作。
