---
title: "コンテナーの最大サイズ"
description: "広い画面で、内側のコンテナーにブレークポイントの既定値とは異なる最大幅を指定します。"
---

# コンテナーの最大サイズ

クラス `max-container-{1–8}` を親要素に適用し、その中でクラス [`container`](/ja/utilities/layout/container/) を持つ要素の幅制限を変更します。ページまたはそのセクションが、コンテナーのステップ以上の幅を持つ場合に使用します。

## 使用例

点線 — クラス `max-container-*` の要素、塗りつぶし — 内部の `container m-inline-auto`。幅 `lg` による制限があります：ビューを広く展開してください。より狭い画面では、すべての3つのコンテナーが同じになります。

:::example {id="utilities/layout/max-container" label="container は max-container-1 および max-container-8 の中であります"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; 幅 lg 以上： max-width: var(--sf-container-8--size-max)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-container-1--size-max` | `幅 lg 以上： var(--sf-h5)` |
| `--sf-container-2--size-max` | `幅 lg 以上： var(--sf-h6)` |
| `--sf-container-3--size-max` | `幅 lg 以上： var(--sf-h8)` |
| `--sf-container-4--size-max` | `幅 lg 以上： var(--sf-i0)` |
| `--sf-container-5--size-max` | `幅 lg 以上： var(--sf-i1)` |
| `--sf-container-6--size-max` | `幅 lg 以上： var(--sf-i2)` |
| `--sf-container-7--size-max` | `幅 lg 以上： var(--sf-i3)` |
| `--sf-container-8--size-max` | `幅 lg 以上： var(--sf-i4)` |

## 使い方

### クラスの動作

`max-container-{N}` その要素に対しては何の変更も施さず、すべてのクラス `container` を持つネストされた要素に対して作用する。

- 画面の幅に関わらず `width: 100%`を設定します。
- 幅 `lg` で `max-width: var(--sf-container-{N}--size-max)` を設定し、コンテナーのステップ制限を代用します。

コンテナーの内部マージンは変更されません。コンテナーの幅まで、そのままで進行します。`lg`

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### 値の選び方

数字が大きいほど最大幅が広がります。現在のコンテナーの段階より小さい値では幅が狭まり、大きい値ではその段階の上限を超えて広がります。`max-container-1` は `lg`、`max-container-3` は `xl`、`max-container-4` は `xxl` の上限と同じです。既定値は `1` が 60rem、`2` が 64rem、`3` が 72rem、`4` が 80rem、`5` が 88rem、`6` が 96rem、`7` が 104rem、`8` が 112rem です。プロジェクト全体で変更するには、上表の変数 `--sf-container-{N}--size-max` をテーマに設定します。

## 制限

- クラスはクラス `container` を持つ要素のみを検出します。幅のプレフィックスを持つコンテナー、たとえば `md:container` には作用しません。
- クラスにはスクリーン幅のプレフィックスやステートのプレフィックスはありません。 `md:max-container-4` は存在しません。
- ここでは `lg` はウィンドウの幅であり、親要素の幅ではありません。

## 関連項目

- [コンテナー](/ja/utilities/layout/container/)
- [最大幅](/ja/utilities/sizes/max-width/)
