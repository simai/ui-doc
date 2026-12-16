---
title: "アウトラインのスタイル"
description: "アウトラインの線種を実線、破線、点線、二重線から選ぶか、アウトラインを取り除きます。"
---

# アウトラインのスタイル

クラス `outline-{スタイル}` は `outline-style` — 外部境界線の種類を指定します。必要な境界線の種類を適用するか、境界線を削除する際に使用します。

## 使用例

各サンプルの横にスタイルクラスがあります。色とマージンは `outline-primary outline-offset-2` で設定されます。

:::example {id="utilities/outline/outline-style" label="境界線のスタイル"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | ライン |
| :--- | :--- |
| `outline-solid` | 連続 |
| `outline-dashed` | 線の描画 |
| `outline-dotted` | ポイント |
| `outline-double` | 2行。太さがわかりやすい `outline-3` |
| `outline-none` | 境界が存在しません |

デフォルトの境界線のスタイルは、 `none`: スタイルクラスまたは `outline`: コアの境界線クラスが存在しない場合、境界線が描画されません。

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">挿入場所</div>
```

## 制限

- `outline-hidden` のバージョンでは有効ではありません：プロパティ `outline-style` に対して値 `hidden` は許容されず、ブラウザーは宣言を無視します。コンターを削除するには、 `outline-none` を取得してください。
- フォーカス中の要素に `outline-none` を付けると、フォーカスの輪郭が見えなくなります。別の明確な表示を用意してから輪郭を消してください。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [アウトラインの太さ](/ja/utilities/outline/outline-width/)
- [アウトラインの色](/ja/utilities/outline/outline-color/)
- [フォーカス](/ja/guide/size-and-type/focus/)
