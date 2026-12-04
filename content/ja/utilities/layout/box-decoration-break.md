---
title: "複数行に分割された要素の装飾"
description: "行内要素が複数行にまたがるとき、背景、枠線、余白、角丸を全体に一度だけ適用するか、行ごとに適用するかを指定します。"
---

# 複数行に分割された要素の装飾

`box-slice` と `box-clone` は `box-decoration-break` を設定します。行内要素が折り返されて複数の断片に分かれたとき、装飾を改行位置で分割するか、各断片に独立して繰り返すかを指定します。背景や枠線が付いた強調テキスト、ラベル、リンクなどに使います。

## 使用例

1つのテキスト要素を、背景、枠、内側のマージン、カーブをもつように分割し、3行にわたって表示します。サンプルの上に表示されるラベルは、その要素に適用されているクラスです。

:::example {id="utilities/layout/box-decoration-break" label="box-slice と box-clone"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

`box-slice` — ブラウザーのデフォルト値：要素がブロックされているように描画され、改行に沿って切り抜かれます。フレームとカーブは最初の行の開始部および最後の行の終了部にのみ存在し、改行内の行の端部には内部マージンが追加されません。

`box-clone` それぞれのフレグメントを別々の要素として構成します。各行には独自の枠、カーブ、内側のマージン、陰影が設定され、各フレグメントに対して背景は再描画されます。

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    複数行にわたるテキスト
  </span>
</p>
```

行要素の垂直間隔は、行を離すことはありません。背景や枠のとき、[`line-loose`](/ja/utilities/typography/line-height/)のようなクラスで行の高さを増やすことで、要素同士が重なるのを防ぎます。

## 制限

- 差は、要素が複数行にわたって分割されている場合にのみ見える。1行に収まる要素については、両方のクラスが同じように見える。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [行の高さ](/ja/utilities/typography/line-height/)
- [パディング](/ja/utilities/indents/padding/)
