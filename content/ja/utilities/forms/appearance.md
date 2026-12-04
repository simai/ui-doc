---
title: "既定スタイルのリセット"
description: "フォーム部品のブラウザーによる既定の装飾を解除し、独自のクラスで外観を設定できるようにします。"
---

# 既定スタイルのリセット

クラス `appearance-none` は `appearance: none` を定義します。ブラウザーがフォームの要素を独自に描画しなくなります——リストに矢印がなく、検索フィールドにシステムの枠がなく、チェックボックスにチェックマークがありません。Frameworkのクラスで完全に要素が表現される場合にこれを使用します。

## 使用例

左側はブラウザーの外観、右側は `appearance-none` および独自の枠付き。チェックボックスのマークが消え、丸が表示されない：チェックは独自の外観でのみ描画されます。

:::example {id="utilities/forms/appearance" label="外観なしのフォーム要素"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

リセット後、要素は通常のブロックとして表示されます：マージン、ボーダー、フォント、テキストの色はそれぞれクラスで設定されます。

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>東京</option>
  <option>大阪</option>
</select>
```

矢印のないリストでは、展開状態のフラグを返す必要があります—for example、フィールドの右側に表示されるアイコン。チェックボックスやスイッチは、リセット後の状態（チェック済み、フォーカス、非利用）にそれぞれ独自のスタイルが必要です。

## 制限

- クラス1はペアを持たず、ブラウザーのフォーマットを返すメソッドも持ち、スクリーンの幅または状態のプレフィックスもありません。
- リセットは状態の見える表現——チェックボックス、点、矢印——を削除します。設定の変更なしでは、ユーザーは選択されたことを認識できません。
- [`accent-*`](/ja/utilities/forms/accent-color/) で指定されたマークの色が、 `appearance-none` の要素に適用されないです。

## 関連項目

- [アクセントカラー](/ja/utilities/forms/accent-color/)
- [入力フィールド](/ja/components/forms/inputs/)
