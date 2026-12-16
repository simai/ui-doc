---
title: "サイズ変更"
description: "テキストエリアやブロックの角をドラッグしてサイズを変更できるかどうかを指定します。"
---

# サイズ変更

クラス `resize-*` は性質 `resize` を定義します：要素を右下隅で伸ばすことができるかどうか、およびどの方向に伸ばすか。テキスト領域やスクロール可能なブロックに適用してください。

## 使用例

### テキストエリア

右下隅をドラッグしてください。各フィールドの下にはクラスがあります。

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### ブロック

通常のブロックは、 `overflow` が `visible` とは異なる値で指定されている場合にのみ拡大されます。その場合に限り角が存在します。

:::example {id="utilities/forms/resize-block" label="overflow-auto を持つブロックと持たないブロックでの resize の挙動"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 方向 |
| :--- | :--- |
| `resize` | 両軸に |
| `resize-y` | 高さのみ |
| `resize-x` | 幅だけです |
| `resize-none` | 伸ばすことはできません |

フォーム内のテキスト領域は通常、高さに応じて拡大されるように設定されます。幅はフォームのグリッドが決定します。

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

このクラスは選択された値を要素自身の変数 `--sf-resize` に記録し、その値を読み出します。

## 制限

- ブロックには、クラス以外に[`overflow-*`](/ja/utilities/layout/overflow/)が、値として `auto`、`hidden`、または `scroll` で必要です。 `textarea` にはすでにその値があります。
- `resize-x` または `resize` の要素は、親要素よりも幅を広くできるです。幅を制限するには `max-w-*` クラスを使用します。
- マウスで引っ張る際の角度は、すべてのモバイルブラウザーで提供されていません。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
- [入力フィールド](/ja/components/forms/inputs/)
