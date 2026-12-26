---
title: "視覚的に隠すコンテンツ"
description: "テキストをスクリーンリーダーに残したまま画面から隠したり、再び表示したりします。"
---

# 視覚的に隠すコンテンツ

`sr-only` は画面から要素を削除しますが、アクセシビリティツリーに残します。スクリーンリーダーがその要素を読み取ります。`not-sr-only` は通常の表示に戻します。ボタンアイコン、セクションのタイトル、デザイン上の表示に見える要素、および読み上げ時の説明に使用します。

## 使用例

画面の最初のボタンには「×」のみが表示され、「ウィンドウを閉じる」というテキストはクラス `sr-only` で非表示です。2番目のボタンでは、同じテキストがクラス `not-sr-only` で画面に再表示されます。

:::example {id="utilities/interactivity/sr-only" label="sr-only と not-sr-only"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-px` | `1px` |

## 使い方

`sr-only` 要素を1ピクセルに収め、その中身を切り取り、フローから外すため、スペースを消費しない。要素はDOMに残り、読み取り順に並ぶ。

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">ウィンドウを閉じます</span>
</button>
```

`not-sr-only` は、同じ要素または `sr-only` を受け取った要素で `sr-only` をキャンセルします。

| 役割 | クラス |
| :--- | :--- |
| 目には表示しないで、スクリーンリーダーに残す | `sr-only` |
| すべてから隠す | [`hidden`](/ja/utilities/layout/display/) または属性 `hidden` |
| スクリーンリーダーから隠す、画面には残す | 属性 `aria-hidden="true"` |

## 制限

- スクリーン幅や状態のプレフィックスは存在しません。 `focus:not-sr-only` です。フォーカス時に表示される「コンテンツへ移動」リンクは、そのルールとして `:focus` です。
- Tabキーで移動できる要素には、クラスで隠さないでください。フォーカスは見えないポイントに移動します。
- クラス `sr-only` は、キャプションを視覚的に非表示にし、内部で `sf-button`：その宣言 `position: absolute !important` は、通常の `position: relative` に比べてルール `.sf-button > *` において優先されます。キャプションはボタンの名前として常に利用可能です。ボタンにテキストキャプションがなければ、属性 `aria-label` に名前を設定してください。

## 関連項目

- [要素の表示形式](/ja/utilities/layout/display/)
- [要素の表示と非表示](/ja/utilities/layout/visibility/)
- [フォーカス](/ja/guide/size-and-type/focus/)
