---
title: "最小幅"
description: "親要素やコンテンツを基準に最小幅を指定したり、フレックスでの自動最小幅を解除したりします。"
---

# 最小幅

最小幅クラスは、プロパティ `min-width`: 要素は広くても、指定された値より広くならないこと。よく使われる `min-w-0`: フレックス要素が長いテキストを省略記号で短縮できるようにする。

## 使用例

### 横方向のフレックスコンテナー内で文字を詰める

デフォルトのフレックス要素は、その中身を自動的に縮小しません。長いファイル名は短縮されず、ラベルが境界を越えて表示されます。 `min-w-0` で要素が縮小され、テキストは省略記号で切り捨てられます。

:::example {id="utilities/sizes/min-width" label="横方向のフレックスコンテナーで min-w-0 を使用する"}
:::

### コンテンツ幅と親要素の幅

点線の枠線 — 親要素。すべてのサンプルの幅は `w-0` で、最小値はその幅を決定する： `min-w-min` — 最も長い単語に基づく、 `min-w-max` — 1行の全幅に基づく（親要素よりも広くても）、 `min-w-fit` — 1行の幅に基づくが、親要素よりも広くならない、 `min-w-full` — 親要素の幅に基づく。

:::example {id="utilities/sizes/min-width-content" label="min-w-min、min-w-max、min-w-fit および min-w-full"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:min-w-min`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## 使い方

### 値の選び方

- テキストが短縮されたり改行されたりする場合のフレックスまたはグリッド要素 — `min-w-0`.
- 改行されないテキストを表示するボタンまたはラベル — `min-w-max`.
- 親要素ではない要素です。たとえば、スクロール可能なラップ内のテーブル — `min-w-full`。

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">非常に長いファイル名.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### 画面幅に応じた下限

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## 制限

- スケールの段階は家族に存在しません：正確な幅は[幅のクラス](/ja/utilities/sizes/width/)で設定します。
- 最小幅は、幅と最大幅よりも優先されます。
- `min-w-max` および `min-w-full` は親要素の外に要素を表示できます。狭い画面ではこれにより水平スクロールが発生します。
- 状態のプレフィックスは存在しません。

## 関連項目

- [幅](/ja/utilities/sizes/width/)
- [最大幅](/ja/utilities/sizes/max-width/)
- [最小の高さ](/ja/utilities/sizes/min-height/)
- [テキストの切り詰め](/ja/utilities/typography/text-overflow/)
- [フレックスアイテムの伸縮](/ja/utilities/flex/flexibility/)
