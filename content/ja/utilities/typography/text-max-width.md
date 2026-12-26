---
title: "行の長さ"
description: "読みやすい行長になるよう、文字数を基準にテキストブロックの幅を制限します。"
---

# 行の長さ

クラス `measure-*` は、段の幅を記号で 52、80、または 96 と定義した最大幅をブロックに適用します。記事の段落、説明、フォームなどに使用して、幅の大きい画面で行が全幅に伸びないようにします。

## 使用例

### 値

背景はブロックの幅を表示します。

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### 画面幅

表示ウィンドウの幅を変更してください： `lg` 行の幅が広がり始めます。

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:measure`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## 使い方

幅 — ステップの幅は `--sf-measure-*`: 等号で基本テキストサイズの半分（`--sf-measure--char`）に設定され、ステップは N 個の文字。したがって、テキストサイズ、密度、ブラウザー内のフォントサイズが増加するにつれて制限も増加し、行に残る文字数は一定です。

| クラス | 幅 | テキスト16です | 使用箇所 |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | 狭いカラム、サブテキスト、画像の横にテキスト |
| `measure` | `--sf-measure-80` | 640 px | メインのテキスト |
| `measure-wide` | `--sf-measure-96` | 768 px | 補足説明、本文中にテーブル |

その他の段階 — 20、28、36、44 および 64ビット — は [`w-measure-*`、`max-w-measure-*` および `min-w-measure-*`](/ja/utilities/sizes/width/) クラスを使用してブロックの幅を設定します。

```html
<article class="measure">
  <p>記事の段落…</p>
</article>
```

## 制限

- クラスはのみ `max-width`：ブロックが中央に配置されません。中央配置を行うには、外部のマージン `m-inline-auto`または親要素のレイアウトを追加してください。
- 太字で表示されるテキストおよびモノスペースフォントで表示される行において、指定された文字数より多くまたは少なく、文字が含まれる場合があります。

## 関連項目

- [文字サイズ](/ja/utilities/typography/text-size/)
- [最大幅](/ja/utilities/sizes/max-width/)
