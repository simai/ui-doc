---
title: "文字の装飾線"
description: "文字に下線、上線、取り消し線を付けたり、リンクなどの線を取り除いたりします。"
---

# 文字の装飾線

クラスはテキストの装飾ラインを定義します：下線、テキストの上にライン、破線、またはそのない。リンクの下線を削除したり、マウスオーバー時にのみ表示したり、非効果的な値をマークするために使用します。

## 使用例

### 線の種類

各サンプルの上に、そのサンプルで使用したクラス名を示しています。

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### 状態

プレフィックスは、のみステートでラインを適用します。最初のリンクにマウスを合わせて、フォーカスをタブキーで2番目のリンクに移動させ、3番目のリンクをクリックして保持してください。

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:、focus: および active:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`active:`、`focus:`、`hover:`。例：`active:underline`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

クラスは線の外観をのみ定義します。色、スタイル、太さ、および線のずれはそれぞれ別々のクラスで定義され、すでに線を持つ要素に追加されます。

```html
<a class="decoration-none hover:underline" href="/ru/">ドキュメント</a>
<p class="underline decoration-wavy decoration-error decoration-2">誤字</p>
<span class="line-through color-on-surface-variant">1 990 ₽</span>
```

`decoration-none` 要素自身のラインを削除します。親要素が描いたラインは、子要素のクラスで削除されません。親要素でそのラインを削除してください。

## 制限

- クラス `underline`、`overline` および `line-through` は合成されません：各々は `text-decoration-line` を完全に定義し、カスケードで最後に適用されます。
- アンダーラインはリンクの典型的な特徴です。テキスト内のリンクのアンダーラインを削除し、マウスオーバーまたはフォーカス時に色とアンダーラインを表示してください。

## 関連項目

- [装飾線の色](/ja/utilities/text-formatting/text-decoration-color/)
- [装飾線のスタイル](/ja/utilities/text-formatting/text-decoration-style/)
- [文字の装飾線の太さ](/ja/utilities/text-formatting/text-formatting-thickness/)
- [装飾線のオフセット](/ja/utilities/text-formatting/text-decoration-offset/)
- [リンク](/ja/utilities/links/links-formatting/)
