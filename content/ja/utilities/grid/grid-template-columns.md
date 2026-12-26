---
title: "グリッドの列テンプレート"
description: "グリッドコンテナーを指定数の等幅の列に分けます。"
---

# グリッドの列テンプレート

クラス `grid-col-*` は `grid-template-columns` を定義します：グリッドコンテナーの列数です。列は等しい幅を持ち、要素は左から右へ順に配置されます。[`grid`](/ja/utilities/layout/display/) と共に、カードのグリッド、フォーム、ページレイアウトに使用してください。

## 使用例

### 列数

各サンプルの上にコンテナーのクラス名を示しています。

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：狭い画面では1コラム、幅 `sm` から2コラム、幅 `lg` から4コラムになります。

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### 入れ子のグリッド

`grid-col-subgrid` 親のグリッドからカラムを取得します：ネストされたブロックの要素は、親のカラムに正確に配置されます。

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{値}` | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{値}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{値})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:grid-col-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## 使い方

### 選び方

- `grid-col-1` … `grid-col-12` — 同じ幅のカラム。要素はクラス [`col-span-*`](/ja/utilities/grid/grid-column/) を使用して複数のカラムを占める。
- `grid-col-none` — テンプレートを削除：カラムは自動で生成され、幅はクラス [`auto-cols-*`](/ja/utilities/grid/grid-auto-columns/) で設定されます。
- `grid-col-subgrid` — ネットワーク内のセルに含まれ、複数のカラムを占めるブロック用。

### カードのグリッド

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>カード</article>
  <article>カード</article>
  <article>カード</article>
</div>
```

### 12 列のグリッド

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">パネル</aside>
  <main class="col-span-12 md:col-span-9">コンテンツ</main>
</div>
```

## 制限

- カラムは `minmax(0, 1fr)`: 長い単語または広い画像はカラムを分割せず、その外に出ていく。
- 各カラムの幅を個別に設定しません。すべてのカラムは等しくなります。
- 列は文字の向きに従って配置されます： `dir="rtl"` は右端から最初の列です。

## 関連項目

- [グリッドアイテムが占める列数](/ja/utilities/grid/grid-column/)
- [グリッドの行テンプレート](/ja/utilities/grid/grid-template-rows/)
- [要素間の間隔](/ja/utilities/grid-and-flexbox-utilities/gap/)
- [要素の表示形式](/ja/utilities/layout/display/)
