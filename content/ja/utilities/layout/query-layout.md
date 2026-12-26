---
title: "コンテナーのサイズに合わせたレイアウト"
description: "最も近いクエリーコンテナーの幅に合わせて、表示形式、方向、列、整列、間隔を変更します。"
---

# コンテナーのサイズに合わせたレイアウト

prefixes `cq-sm:`, `cq-md:`, `cq-lg:`, および `cq-xl:` は、最も近い [`query-container`](/ja/utilities/layout/query-container/) が指定された幅を超えなくなった状態でのレイアウトクラスを含みます。幅の異なるカラムに埋め込まれたブロックに使用してください。ブロックは自らの位置に応じて再配置され、画面全体ではなくその場所に応じて変化します。

## 使用例

### 方向と列

点線のコンテナーの右下隅をドラッグして縮小してください。コンテナーの幅が `sm` のとき、1行目の要素が並び、グリッドは2つのカラムになります。幅が `md` のとき、4つのカラムになります。

:::example {id="utilities/layout/query-layout" label="cq-sm:flex-row、cq-sm:grid-col-2 および cq-md:grid-col-4"}
:::

### 整列、間隔、非表示

コンテナーを狭くすると、見出しとアクションは縦に並びます。幅 `sm` 以上では両端に分かれ、高さ方向の中央に揃い、間隔が広がります。二行目では幅 `sm` 以上で一方の例が消え、もう一方が現れます。マークアップには `cq-sm:content-main-between` を指定しています。下表に示すスタイルシートのクラス名も `cq-sm:content-main-between` です。Loader はマークアップの記法をこの名前に解決します。

:::example {id="utilities/layout/query-layout-align" label="cq-sm:content-main-between、cq-sm:gap-3 および cq-sm:hidden"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `cq-sm:block` (`.cq-sm:block.cq-sm:block`) | `display: block` | — |
| `cq-sm:inline-block` (`.cq-sm:inline-block.cq-sm:inline-block`) | `display: inline-block` | — |
| `cq-sm:flex` (`.cq-sm:flex.cq-sm:flex`) | `display: flex` | — |
| `cq-sm:inline-flex` (`.cq-sm:inline-flex.cq-sm:inline-flex`) | `display: inline-flex` | — |
| `cq-sm:grid` (`.cq-sm:grid.cq-sm:grid`) | `display: grid` | — |
| `cq-sm:hidden` (`.cq-sm:hidden.cq-sm:hidden`) | `display: none` | — |
| `cq-sm:flex-row` (`.cq-sm:flex-row.cq-sm:flex-row`) | `flex-direction: row` | — |
| `cq-sm:flex-col` (`.cq-sm:flex-col.cq-sm:flex-col`) | `flex-direction: column` | — |
| `cq-sm:flex-row-reverse` (`.cq-sm:flex-row-reverse.cq-sm:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-sm:flex-col-reverse` (`.cq-sm:flex-col-reverse.cq-sm:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-sm:flex-wrap` (`.cq-sm:flex-wrap.cq-sm:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-sm:flex-wrap-reverse` (`.cq-sm:flex-wrap-reverse.cq-sm:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-sm:flex-nowrap` (`.cq-sm:flex-nowrap.cq-sm:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-sm:grid-col-1` (`.cq-sm:grid-col-1.cq-sm:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-sm:grid-col-{値}` (`.cq-sm:grid-col-{値}.cq-sm:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:grid-col-none` (`.cq-sm:grid-col-none.cq-sm:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm:grid-col-subgrid` (`.cq-sm:grid-col-subgrid.cq-sm:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm:col-span-{値}` (`.cq-sm:col-span-{値}.cq-sm:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:col-span-full` (`.cq-sm:col-span-full.cq-sm:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm:col-auto` (`.cq-sm:col-auto.cq-sm:col-auto`) | `grid-column: auto` | — |
| `cq-sm:col-start-{値}` (`.cq-sm:col-start-{値}.cq-sm:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm:order-{値}` (`.cq-sm:order-{値}.cq-sm:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:order-first` (`.cq-sm:order-first.cq-sm:order-first`) | `order: -9999` | — |
| `cq-sm:order-last` (`.cq-sm:order-last.cq-sm:order-last`) | `order: 9999` | — |
| `cq-sm:order-none` (`.cq-sm:order-none.cq-sm:order-none`) | `order: 0` | — |
| `cq-sm:content-main-start` (`.cq-sm:content-main-start.cq-sm:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm:content-main-end` (`.cq-sm:content-main-end.cq-sm:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm:content-main-center` (`.cq-sm:content-main-center.cq-sm:content-main-center`) | `justify-content: center` | — |
| `cq-sm:content-main-{値}` (`.cq-sm:content-main-{値}.cq-sm:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-sm:items-cross-{値}` (`.cq-sm:items-cross-{値}.cq-sm:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm:gap-{値}` (`.cq-sm:gap-{値}.cq-sm:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:row-gap-{値}` (`.cq-sm:row-gap-{値}.cq-sm:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:col-gap-{値}` (`.cq-sm:col-gap-{値}.cq-sm:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:block` (`.cq-sm/sidebar:block.cq-sm/sidebar:block`) | `display: block` | — |
| `cq-sm/sidebar:inline-block` (`.cq-sm/sidebar:inline-block.cq-sm/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-sm/sidebar:flex` (`.cq-sm/sidebar:flex.cq-sm/sidebar:flex`) | `display: flex` | — |
| `cq-sm/sidebar:inline-flex` (`.cq-sm/sidebar:inline-flex.cq-sm/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-sm/sidebar:grid` (`.cq-sm/sidebar:grid.cq-sm/sidebar:grid`) | `display: grid` | — |
| `cq-sm/sidebar:hidden` (`.cq-sm/sidebar:hidden.cq-sm/sidebar:hidden`) | `display: none` | — |
| `cq-sm/sidebar:flex-row` (`.cq-sm/sidebar:flex-row.cq-sm/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-sm/sidebar:flex-col` (`.cq-sm/sidebar:flex-col.cq-sm/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-sm/sidebar:flex-row-reverse` (`.cq-sm/sidebar:flex-row-reverse.cq-sm/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-sm/sidebar:flex-col-reverse` (`.cq-sm/sidebar:flex-col-reverse.cq-sm/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-sm/sidebar:flex-wrap` (`.cq-sm/sidebar:flex-wrap.cq-sm/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-sm/sidebar:flex-wrap-reverse` (`.cq-sm/sidebar:flex-wrap-reverse.cq-sm/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-sm/sidebar:flex-nowrap` (`.cq-sm/sidebar:flex-nowrap.cq-sm/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-sm/sidebar:grid-col-1` (`.cq-sm/sidebar:grid-col-1.cq-sm/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-sm/sidebar:grid-col-{値}` (`.cq-sm/sidebar:grid-col-{値}.cq-sm/sidebar:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:grid-col-none` (`.cq-sm/sidebar:grid-col-none.cq-sm/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm/sidebar:grid-col-subgrid` (`.cq-sm/sidebar:grid-col-subgrid.cq-sm/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm/sidebar:col-span-{値}` (`.cq-sm/sidebar:col-span-{値}.cq-sm/sidebar:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:col-span-full` (`.cq-sm/sidebar:col-span-full.cq-sm/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm/sidebar:col-auto` (`.cq-sm/sidebar:col-auto.cq-sm/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-sm/sidebar:col-start-{値}` (`.cq-sm/sidebar:col-start-{値}.cq-sm/sidebar:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm/sidebar:order-{値}` (`.cq-sm/sidebar:order-{値}.cq-sm/sidebar:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:order-first` (`.cq-sm/sidebar:order-first.cq-sm/sidebar:order-first`) | `order: -9999` | — |
| `cq-sm/sidebar:order-last` (`.cq-sm/sidebar:order-last.cq-sm/sidebar:order-last`) | `order: 9999` | — |
| `cq-sm/sidebar:order-none` (`.cq-sm/sidebar:order-none.cq-sm/sidebar:order-none`) | `order: 0` | — |
| `cq-sm/sidebar:content-main-start` (`.cq-sm/sidebar:content-main-start.cq-sm/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm/sidebar:content-main-end` (`.cq-sm/sidebar:content-main-end.cq-sm/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm/sidebar:content-main-center` (`.cq-sm/sidebar:content-main-center.cq-sm/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-sm/sidebar:content-main-{値}` (`.cq-sm/sidebar:content-main-{値}.cq-sm/sidebar:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-sm/sidebar:items-cross-{値}` (`.cq-sm/sidebar:items-cross-{値}.cq-sm/sidebar:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm/sidebar:gap-{値}` (`.cq-sm/sidebar:gap-{値}.cq-sm/sidebar:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:row-gap-{値}` (`.cq-sm/sidebar:row-gap-{値}.cq-sm/sidebar:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:col-gap-{値}` (`.cq-sm/sidebar:col-gap-{値}.cq-sm/sidebar:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:block` (`.cq-md:block.cq-md:block`) | `display: block` | — |
| `cq-md:inline-block` (`.cq-md:inline-block.cq-md:inline-block`) | `display: inline-block` | — |
| `cq-md:flex` (`.cq-md:flex.cq-md:flex`) | `display: flex` | — |
| `cq-md:inline-flex` (`.cq-md:inline-flex.cq-md:inline-flex`) | `display: inline-flex` | — |
| `cq-md:grid` (`.cq-md:grid.cq-md:grid`) | `display: grid` | — |
| `cq-md:hidden` (`.cq-md:hidden.cq-md:hidden`) | `display: none` | — |
| `cq-md:flex-row` (`.cq-md:flex-row.cq-md:flex-row`) | `flex-direction: row` | — |
| `cq-md:flex-col` (`.cq-md:flex-col.cq-md:flex-col`) | `flex-direction: column` | — |
| `cq-md:flex-row-reverse` (`.cq-md:flex-row-reverse.cq-md:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-md:flex-col-reverse` (`.cq-md:flex-col-reverse.cq-md:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-md:flex-wrap` (`.cq-md:flex-wrap.cq-md:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-md:flex-wrap-reverse` (`.cq-md:flex-wrap-reverse.cq-md:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-md:flex-nowrap` (`.cq-md:flex-nowrap.cq-md:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-md:grid-col-1` (`.cq-md:grid-col-1.cq-md:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-md:grid-col-{値}` (`.cq-md:grid-col-{値}.cq-md:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:grid-col-none` (`.cq-md:grid-col-none.cq-md:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md:grid-col-subgrid` (`.cq-md:grid-col-subgrid.cq-md:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md:col-span-{値}` (`.cq-md:col-span-{値}.cq-md:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:col-span-full` (`.cq-md:col-span-full.cq-md:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md:col-auto` (`.cq-md:col-auto.cq-md:col-auto`) | `grid-column: auto` | — |
| `cq-md:col-start-{値}` (`.cq-md:col-start-{値}.cq-md:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md:order-{値}` (`.cq-md:order-{値}.cq-md:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:order-first` (`.cq-md:order-first.cq-md:order-first`) | `order: -9999` | — |
| `cq-md:order-last` (`.cq-md:order-last.cq-md:order-last`) | `order: 9999` | — |
| `cq-md:order-none` (`.cq-md:order-none.cq-md:order-none`) | `order: 0` | — |
| `cq-md:content-main-start` (`.cq-md:content-main-start.cq-md:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md:content-main-end` (`.cq-md:content-main-end.cq-md:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md:content-main-center` (`.cq-md:content-main-center.cq-md:content-main-center`) | `justify-content: center` | — |
| `cq-md:content-main-{値}` (`.cq-md:content-main-{値}.cq-md:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-md:items-cross-{値}` (`.cq-md:items-cross-{値}.cq-md:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md:gap-{値}` (`.cq-md:gap-{値}.cq-md:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:row-gap-{値}` (`.cq-md:row-gap-{値}.cq-md:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:col-gap-{値}` (`.cq-md:col-gap-{値}.cq-md:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:block` (`.cq-md/sidebar:block.cq-md/sidebar:block`) | `display: block` | — |
| `cq-md/sidebar:inline-block` (`.cq-md/sidebar:inline-block.cq-md/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-md/sidebar:flex` (`.cq-md/sidebar:flex.cq-md/sidebar:flex`) | `display: flex` | — |
| `cq-md/sidebar:inline-flex` (`.cq-md/sidebar:inline-flex.cq-md/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-md/sidebar:grid` (`.cq-md/sidebar:grid.cq-md/sidebar:grid`) | `display: grid` | — |
| `cq-md/sidebar:hidden` (`.cq-md/sidebar:hidden.cq-md/sidebar:hidden`) | `display: none` | — |
| `cq-md/sidebar:flex-row` (`.cq-md/sidebar:flex-row.cq-md/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-md/sidebar:flex-col` (`.cq-md/sidebar:flex-col.cq-md/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-md/sidebar:flex-row-reverse` (`.cq-md/sidebar:flex-row-reverse.cq-md/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-md/sidebar:flex-col-reverse` (`.cq-md/sidebar:flex-col-reverse.cq-md/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-md/sidebar:flex-wrap` (`.cq-md/sidebar:flex-wrap.cq-md/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-md/sidebar:flex-wrap-reverse` (`.cq-md/sidebar:flex-wrap-reverse.cq-md/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-md/sidebar:flex-nowrap` (`.cq-md/sidebar:flex-nowrap.cq-md/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-md/sidebar:grid-col-1` (`.cq-md/sidebar:grid-col-1.cq-md/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-md/sidebar:grid-col-{値}` (`.cq-md/sidebar:grid-col-{値}.cq-md/sidebar:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:grid-col-none` (`.cq-md/sidebar:grid-col-none.cq-md/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md/sidebar:grid-col-subgrid` (`.cq-md/sidebar:grid-col-subgrid.cq-md/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md/sidebar:col-span-{値}` (`.cq-md/sidebar:col-span-{値}.cq-md/sidebar:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:col-span-full` (`.cq-md/sidebar:col-span-full.cq-md/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md/sidebar:col-auto` (`.cq-md/sidebar:col-auto.cq-md/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-md/sidebar:col-start-{値}` (`.cq-md/sidebar:col-start-{値}.cq-md/sidebar:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md/sidebar:order-{値}` (`.cq-md/sidebar:order-{値}.cq-md/sidebar:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:order-first` (`.cq-md/sidebar:order-first.cq-md/sidebar:order-first`) | `order: -9999` | — |
| `cq-md/sidebar:order-last` (`.cq-md/sidebar:order-last.cq-md/sidebar:order-last`) | `order: 9999` | — |
| `cq-md/sidebar:order-none` (`.cq-md/sidebar:order-none.cq-md/sidebar:order-none`) | `order: 0` | — |
| `cq-md/sidebar:content-main-start` (`.cq-md/sidebar:content-main-start.cq-md/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md/sidebar:content-main-end` (`.cq-md/sidebar:content-main-end.cq-md/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md/sidebar:content-main-center` (`.cq-md/sidebar:content-main-center.cq-md/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-md/sidebar:content-main-{値}` (`.cq-md/sidebar:content-main-{値}.cq-md/sidebar:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-md/sidebar:items-cross-{値}` (`.cq-md/sidebar:items-cross-{値}.cq-md/sidebar:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md/sidebar:gap-{値}` (`.cq-md/sidebar:gap-{値}.cq-md/sidebar:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:row-gap-{値}` (`.cq-md/sidebar:row-gap-{値}.cq-md/sidebar:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:col-gap-{値}` (`.cq-md/sidebar:col-gap-{値}.cq-md/sidebar:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:block` (`.cq-lg:block.cq-lg:block`) | `display: block` | — |
| `cq-lg:inline-block` (`.cq-lg:inline-block.cq-lg:inline-block`) | `display: inline-block` | — |
| `cq-lg:flex` (`.cq-lg:flex.cq-lg:flex`) | `display: flex` | — |
| `cq-lg:inline-flex` (`.cq-lg:inline-flex.cq-lg:inline-flex`) | `display: inline-flex` | — |
| `cq-lg:grid` (`.cq-lg:grid.cq-lg:grid`) | `display: grid` | — |
| `cq-lg:hidden` (`.cq-lg:hidden.cq-lg:hidden`) | `display: none` | — |
| `cq-lg:flex-row` (`.cq-lg:flex-row.cq-lg:flex-row`) | `flex-direction: row` | — |
| `cq-lg:flex-col` (`.cq-lg:flex-col.cq-lg:flex-col`) | `flex-direction: column` | — |
| `cq-lg:flex-row-reverse` (`.cq-lg:flex-row-reverse.cq-lg:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-lg:flex-col-reverse` (`.cq-lg:flex-col-reverse.cq-lg:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-lg:flex-wrap` (`.cq-lg:flex-wrap.cq-lg:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-lg:flex-wrap-reverse` (`.cq-lg:flex-wrap-reverse.cq-lg:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-lg:flex-nowrap` (`.cq-lg:flex-nowrap.cq-lg:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-lg:grid-col-1` (`.cq-lg:grid-col-1.cq-lg:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-lg:grid-col-{値}` (`.cq-lg:grid-col-{値}.cq-lg:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:grid-col-none` (`.cq-lg:grid-col-none.cq-lg:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg:grid-col-subgrid` (`.cq-lg:grid-col-subgrid.cq-lg:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg:col-span-{値}` (`.cq-lg:col-span-{値}.cq-lg:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:col-span-full` (`.cq-lg:col-span-full.cq-lg:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg:col-auto` (`.cq-lg:col-auto.cq-lg:col-auto`) | `grid-column: auto` | — |
| `cq-lg:col-start-{値}` (`.cq-lg:col-start-{値}.cq-lg:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg:order-{値}` (`.cq-lg:order-{値}.cq-lg:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:order-first` (`.cq-lg:order-first.cq-lg:order-first`) | `order: -9999` | — |
| `cq-lg:order-last` (`.cq-lg:order-last.cq-lg:order-last`) | `order: 9999` | — |
| `cq-lg:order-none` (`.cq-lg:order-none.cq-lg:order-none`) | `order: 0` | — |
| `cq-lg:content-main-start` (`.cq-lg:content-main-start.cq-lg:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg:content-main-end` (`.cq-lg:content-main-end.cq-lg:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg:content-main-center` (`.cq-lg:content-main-center.cq-lg:content-main-center`) | `justify-content: center` | — |
| `cq-lg:content-main-{値}` (`.cq-lg:content-main-{値}.cq-lg:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-lg:items-cross-{値}` (`.cq-lg:items-cross-{値}.cq-lg:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg:gap-{値}` (`.cq-lg:gap-{値}.cq-lg:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:row-gap-{値}` (`.cq-lg:row-gap-{値}.cq-lg:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:col-gap-{値}` (`.cq-lg:col-gap-{値}.cq-lg:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:block` (`.cq-lg/sidebar:block.cq-lg/sidebar:block`) | `display: block` | — |
| `cq-lg/sidebar:inline-block` (`.cq-lg/sidebar:inline-block.cq-lg/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-lg/sidebar:flex` (`.cq-lg/sidebar:flex.cq-lg/sidebar:flex`) | `display: flex` | — |
| `cq-lg/sidebar:inline-flex` (`.cq-lg/sidebar:inline-flex.cq-lg/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-lg/sidebar:grid` (`.cq-lg/sidebar:grid.cq-lg/sidebar:grid`) | `display: grid` | — |
| `cq-lg/sidebar:hidden` (`.cq-lg/sidebar:hidden.cq-lg/sidebar:hidden`) | `display: none` | — |
| `cq-lg/sidebar:flex-row` (`.cq-lg/sidebar:flex-row.cq-lg/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-lg/sidebar:flex-col` (`.cq-lg/sidebar:flex-col.cq-lg/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-lg/sidebar:flex-row-reverse` (`.cq-lg/sidebar:flex-row-reverse.cq-lg/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-lg/sidebar:flex-col-reverse` (`.cq-lg/sidebar:flex-col-reverse.cq-lg/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-lg/sidebar:flex-wrap` (`.cq-lg/sidebar:flex-wrap.cq-lg/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-lg/sidebar:flex-wrap-reverse` (`.cq-lg/sidebar:flex-wrap-reverse.cq-lg/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-lg/sidebar:flex-nowrap` (`.cq-lg/sidebar:flex-nowrap.cq-lg/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-lg/sidebar:grid-col-1` (`.cq-lg/sidebar:grid-col-1.cq-lg/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-lg/sidebar:grid-col-{値}` (`.cq-lg/sidebar:grid-col-{値}.cq-lg/sidebar:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:grid-col-none` (`.cq-lg/sidebar:grid-col-none.cq-lg/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg/sidebar:grid-col-subgrid` (`.cq-lg/sidebar:grid-col-subgrid.cq-lg/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg/sidebar:col-span-{値}` (`.cq-lg/sidebar:col-span-{値}.cq-lg/sidebar:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:col-span-full` (`.cq-lg/sidebar:col-span-full.cq-lg/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg/sidebar:col-auto` (`.cq-lg/sidebar:col-auto.cq-lg/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-lg/sidebar:col-start-{値}` (`.cq-lg/sidebar:col-start-{値}.cq-lg/sidebar:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg/sidebar:order-{値}` (`.cq-lg/sidebar:order-{値}.cq-lg/sidebar:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:order-first` (`.cq-lg/sidebar:order-first.cq-lg/sidebar:order-first`) | `order: -9999` | — |
| `cq-lg/sidebar:order-last` (`.cq-lg/sidebar:order-last.cq-lg/sidebar:order-last`) | `order: 9999` | — |
| `cq-lg/sidebar:order-none` (`.cq-lg/sidebar:order-none.cq-lg/sidebar:order-none`) | `order: 0` | — |
| `cq-lg/sidebar:content-main-start` (`.cq-lg/sidebar:content-main-start.cq-lg/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg/sidebar:content-main-end` (`.cq-lg/sidebar:content-main-end.cq-lg/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg/sidebar:content-main-center` (`.cq-lg/sidebar:content-main-center.cq-lg/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-lg/sidebar:content-main-{値}` (`.cq-lg/sidebar:content-main-{値}.cq-lg/sidebar:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-lg/sidebar:items-cross-{値}` (`.cq-lg/sidebar:items-cross-{値}.cq-lg/sidebar:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg/sidebar:gap-{値}` (`.cq-lg/sidebar:gap-{値}.cq-lg/sidebar:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:row-gap-{値}` (`.cq-lg/sidebar:row-gap-{値}.cq-lg/sidebar:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:col-gap-{値}` (`.cq-lg/sidebar:col-gap-{値}.cq-lg/sidebar:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:block` (`.cq-xl:block.cq-xl:block`) | `display: block` | — |
| `cq-xl:inline-block` (`.cq-xl:inline-block.cq-xl:inline-block`) | `display: inline-block` | — |
| `cq-xl:flex` (`.cq-xl:flex.cq-xl:flex`) | `display: flex` | — |
| `cq-xl:inline-flex` (`.cq-xl:inline-flex.cq-xl:inline-flex`) | `display: inline-flex` | — |
| `cq-xl:grid` (`.cq-xl:grid.cq-xl:grid`) | `display: grid` | — |
| `cq-xl:hidden` (`.cq-xl:hidden.cq-xl:hidden`) | `display: none` | — |
| `cq-xl:flex-row` (`.cq-xl:flex-row.cq-xl:flex-row`) | `flex-direction: row` | — |
| `cq-xl:flex-col` (`.cq-xl:flex-col.cq-xl:flex-col`) | `flex-direction: column` | — |
| `cq-xl:flex-row-reverse` (`.cq-xl:flex-row-reverse.cq-xl:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-xl:flex-col-reverse` (`.cq-xl:flex-col-reverse.cq-xl:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-xl:flex-wrap` (`.cq-xl:flex-wrap.cq-xl:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-xl:flex-wrap-reverse` (`.cq-xl:flex-wrap-reverse.cq-xl:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-xl:flex-nowrap` (`.cq-xl:flex-nowrap.cq-xl:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-xl:grid-col-1` (`.cq-xl:grid-col-1.cq-xl:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-xl:grid-col-{値}` (`.cq-xl:grid-col-{値}.cq-xl:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:grid-col-none` (`.cq-xl:grid-col-none.cq-xl:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl:grid-col-subgrid` (`.cq-xl:grid-col-subgrid.cq-xl:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl:col-span-{値}` (`.cq-xl:col-span-{値}.cq-xl:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:col-span-full` (`.cq-xl:col-span-full.cq-xl:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl:col-auto` (`.cq-xl:col-auto.cq-xl:col-auto`) | `grid-column: auto` | — |
| `cq-xl:col-start-{値}` (`.cq-xl:col-start-{値}.cq-xl:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl:order-{値}` (`.cq-xl:order-{値}.cq-xl:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:order-first` (`.cq-xl:order-first.cq-xl:order-first`) | `order: -9999` | — |
| `cq-xl:order-last` (`.cq-xl:order-last.cq-xl:order-last`) | `order: 9999` | — |
| `cq-xl:order-none` (`.cq-xl:order-none.cq-xl:order-none`) | `order: 0` | — |
| `cq-xl:content-main-start` (`.cq-xl:content-main-start.cq-xl:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl:content-main-end` (`.cq-xl:content-main-end.cq-xl:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl:content-main-center` (`.cq-xl:content-main-center.cq-xl:content-main-center`) | `justify-content: center` | — |
| `cq-xl:content-main-{値}` (`.cq-xl:content-main-{値}.cq-xl:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-xl:items-cross-{値}` (`.cq-xl:items-cross-{値}.cq-xl:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl:gap-{値}` (`.cq-xl:gap-{値}.cq-xl:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:row-gap-{値}` (`.cq-xl:row-gap-{値}.cq-xl:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:col-gap-{値}` (`.cq-xl:col-gap-{値}.cq-xl:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:block` (`.cq-xl/sidebar:block.cq-xl/sidebar:block`) | `display: block` | — |
| `cq-xl/sidebar:inline-block` (`.cq-xl/sidebar:inline-block.cq-xl/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-xl/sidebar:flex` (`.cq-xl/sidebar:flex.cq-xl/sidebar:flex`) | `display: flex` | — |
| `cq-xl/sidebar:inline-flex` (`.cq-xl/sidebar:inline-flex.cq-xl/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-xl/sidebar:grid` (`.cq-xl/sidebar:grid.cq-xl/sidebar:grid`) | `display: grid` | — |
| `cq-xl/sidebar:hidden` (`.cq-xl/sidebar:hidden.cq-xl/sidebar:hidden`) | `display: none` | — |
| `cq-xl/sidebar:flex-row` (`.cq-xl/sidebar:flex-row.cq-xl/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-xl/sidebar:flex-col` (`.cq-xl/sidebar:flex-col.cq-xl/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-xl/sidebar:flex-row-reverse` (`.cq-xl/sidebar:flex-row-reverse.cq-xl/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-xl/sidebar:flex-col-reverse` (`.cq-xl/sidebar:flex-col-reverse.cq-xl/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-xl/sidebar:flex-wrap` (`.cq-xl/sidebar:flex-wrap.cq-xl/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-xl/sidebar:flex-wrap-reverse` (`.cq-xl/sidebar:flex-wrap-reverse.cq-xl/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-xl/sidebar:flex-nowrap` (`.cq-xl/sidebar:flex-nowrap.cq-xl/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-xl/sidebar:grid-col-1` (`.cq-xl/sidebar:grid-col-1.cq-xl/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-xl/sidebar:grid-col-{値}` (`.cq-xl/sidebar:grid-col-{値}.cq-xl/sidebar:grid-col-{値}`) | `grid-template-columns: repeat({値}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:grid-col-none` (`.cq-xl/sidebar:grid-col-none.cq-xl/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl/sidebar:grid-col-subgrid` (`.cq-xl/sidebar:grid-col-subgrid.cq-xl/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl/sidebar:col-span-{値}` (`.cq-xl/sidebar:col-span-{値}.cq-xl/sidebar:col-span-{値}`) | `grid-column: span {値} / span {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:col-span-full` (`.cq-xl/sidebar:col-span-full.cq-xl/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl/sidebar:col-auto` (`.cq-xl/sidebar:col-auto.cq-xl/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-xl/sidebar:col-start-{値}` (`.cq-xl/sidebar:col-start-{値}.cq-xl/sidebar:col-start-{値}`) | `grid-column-start: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl/sidebar:order-{値}` (`.cq-xl/sidebar:order-{値}.cq-xl/sidebar:order-{値}`) | `order: {値}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:order-first` (`.cq-xl/sidebar:order-first.cq-xl/sidebar:order-first`) | `order: -9999` | — |
| `cq-xl/sidebar:order-last` (`.cq-xl/sidebar:order-last.cq-xl/sidebar:order-last`) | `order: 9999` | — |
| `cq-xl/sidebar:order-none` (`.cq-xl/sidebar:order-none.cq-xl/sidebar:order-none`) | `order: 0` | — |
| `cq-xl/sidebar:content-main-start` (`.cq-xl/sidebar:content-main-start.cq-xl/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl/sidebar:content-main-end` (`.cq-xl/sidebar:content-main-end.cq-xl/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl/sidebar:content-main-center` (`.cq-xl/sidebar:content-main-center.cq-xl/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-xl/sidebar:content-main-{値}` (`.cq-xl/sidebar:content-main-{値}.cq-xl/sidebar:content-main-{値}`) | `justify-content: space-{値}` | `between`, `around`, `evenly` |
| `cq-xl/sidebar:items-cross-{値}` (`.cq-xl/sidebar:items-cross-{値}.cq-xl/sidebar:items-cross-{値}`) | `align-items: {値}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl/sidebar:gap-{値}` (`.cq-xl/sidebar:gap-{値}.cq-xl/sidebar:gap-{値}`) | `gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:row-gap-{値}` (`.cq-xl/sidebar:row-gap-{値}.cq-xl/sidebar:row-gap-{値}`) | `row-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:col-gap-{値}` (`.cq-xl/sidebar:col-gap-{値}.cq-xl/sidebar:col-gap-{値}`) | `column-gap: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅と状態の指定には対応していません。コンテナー幅には `cq-sm:`、`cq-sm/sidebar:`、`cq-md:`、`cq-md/sidebar:`、`cq-lg:`、`cq-lg/sidebar:`、`cq-xl:`、`cq-xl/sidebar:` が使えます。例：`cq-sm:block`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 幅 lg 以上： var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 幅 lg 以上： var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 幅 lg 以上： 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 幅 lg 以上： var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 幅 lg 以上： var(--sf-e0)` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-space-1\/4)`。

## 使い方

### しきい値

`cq-sm:` … `cq-xl:` は、スクリーン幅のプレフィックスと同じ名前のトゥルーポスでトリガーされます。 `sm:` … `xl:` は、コンテナーの幅を測定します。 `cq-xxl:` のプレフィックスは存在しません。スクリーン幅のプレフィックスと同様に、 `cq-*` はポスから幅が広い範囲で有効です。したがって、クラスは狭いから広いへ順に適用されます。

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 cq-lg:grid-col-3 gap-1 cq-sm:gap-2">
    …
  </div>
</section>
```

### 接頭辞が使えるクラス

プレフィックスは、レイアウトクラスにのみ存在します。

- 表示: `block`, `inline-block`, `flex`, `inline-flex`, `grid`, `hidden`
- フレックスの方向と改行： `flex-row`, `flex-col`, そのバリエーション `-reverse`, `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`
- グリッドのカラム: `grid-col-1` … `grid-col-12`, `grid-col-none`, `grid-col-subgrid`
- 揃え方: `justify-*` および `items-cross-*`;
- 間隔： `gap-*`, `row-gap-*`, `col-gap-*` は `0` から `8` まで、また `1/4`, `1/3`, `1/2` です。

完全リストは上記の表にあります。

### 名前付きコンテナー

名前を持つプレフィックス、たとえば `cq-sm/sidebar:` は、その間にある名なしのコンテナーを除いても、最も近いコンテナー `query-container/sidebar` を測定します。

```html
<aside class="query-container/sidebar">
  <nav class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</nav>
</aside>
```

## 制限

- 親要素が `query-container` クラスで前接するものでない場合、 `cq-*` というプレフィックスを持つクラスは機能しません。
- `cq-*` スクリーン幅のプレフィックスまたはステートのいずれか一つに結合されない： `md:cq-sm:flex` は存在しない。
- サイズ、内側および外側のマージン、位置および色にはプレフィックス `cq-*` は適用されません。

## 関連項目

- [コンテナークエリー](/ja/utilities/layout/query-container/)
- [要素の表示形式](/ja/utilities/layout/display/)
- [配置する方向](/ja/utilities/flex/flex-direction/)
- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
- [条件](/ja/guide/utilities/conditions/)
