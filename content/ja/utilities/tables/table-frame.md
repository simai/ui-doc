---
title: "外枠のあるテーブル"
description: "テーブルに角丸の外枠、横スクロール、セル間の線、塗りつぶしたヘッダーを設定します。"
---

# 外枠のあるテーブル

テーブルのラップ要素に `table-frame` を適用します。ラップ要素は四隅を丸められたフレームになります。その中でテーブルはセル間の線とヘッダーを塗りつぶした状態になります。列が幅に収まらない場合、フレームは横にスクロールされます。テキスト内の補足テーブル（パラメータ、プロパティ、比較など）には、 `.table` の独自ルールよりもこのクラスを使用してください。

## 使用例

:::example {id="utilities/tables/table-frame" label="table の周囲に table-frame を配置します"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `table-frame` | `幅 md 以上： --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background); .table-frame > .table { 幅 md 以上： width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame > .table > :not(caption) > * > * { 幅 md 以上： min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { 幅 md 以上： min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :has(> .sr-only:only-child) { 幅 md 以上： min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :first-child { 幅 md 以上： padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > :last-child { 幅 md 以上： padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > .text-center { 幅 md 以上： text-align: center }; .table-frame > .table > :not(caption) > * > .text-end { 幅 md 以上： text-align: end }; .table-frame > .table > :not(caption) > * > .table-numeric { 幅 md 以上： text-align: end }; .table-frame > .table > :not(caption) > tr > :first-child { 幅 md 以上： position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame > .table > :is(tbody, tfoot) > tr > :first-child { 幅 md 以上： background-color: var(--sf-table-frame-background) }; .table-frame > .table > :not(caption) > * > *:last-child { 幅 md 以上： border-inline-end-width: var(--sf-0) }; .table-frame > .table > :last-child > tr:last-child > * { 幅 md 以上： border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame > .table > thead > tr > * { 幅 md 以上： padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) { 幅 md 以上： --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table { 幅 md 以上： width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > * { 幅 md 以上： min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { 幅 md 以上： min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> .sr-only:only-child) { 幅 md 以上： min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :first-child { 幅 md 以上： padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :last-child { 幅 md 以上： padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-center { 幅 md 以上： text-align: center }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-end { 幅 md 以上： text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .table-numeric { 幅 md 以上： text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > tr > :first-child { 幅 md 以上： position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :is(tbody, tfoot) > tr > :first-child { 幅 md 以上： background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > *:last-child { 幅 md 以上： border-inline-end-width: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :last-child > tr:last-child > * { 幅 md 以上： border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > thead > tr > * { 幅 md 以上： padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-surface-place` | `var(--sf-surface-page)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-e0` | `5rem` |
| `--sf-focus-room` | `var(--sf-space-1\/4)` |
| `--sf-0` | `0` |
| `--sf-table-frame-head-background` | テーマで指定 |
| `--sf-weight--medium` | `500` |

## 使い方

クラス `table` のテーブルをクラス `table-frame` の要素に変換します。

```html
<div class="table-frame">
  <table class="table">
    <thead>…</thead>
    <tbody>…</tbody>
  </table>
</div>
```

フレームの数値はクラスのオープン変数を定義します。1つのフレームを変更するには、ラッパーに変数を設定してください。すべてのフレームを変更するには、プロジェクトのテーマで設定してください。

| 変数 | デフォルトで | 用途 |
|:---|:---|:---|
| `--sf-table-frame-border-color` | `var(--sf-outline-variant)` | 枠の色およびセル間の線の色 |
| `--sf-table-frame-radius` | `var(--sf-radius--surface)` | フレームの角の丸め方 |
| `--sf-table-frame-background` | `var(--sf-surface-place)` — フォンが表示される場所、その場所にフレームが配置されている | フレームおよびセルの背景色 |
| `--sf-table-frame-head-background` | `var(--sf-surface-container)` | ヘッダーの塗りつぶし |
| `--sf-table-frame-head-color` | `var(--sf-on-surface)` | ヘッダーのテキストの色 |
| `--sf-table-frame-head-padding-block` | `var(--sf-space-1)` | ヘッダーの上・下に余白をつける |
| `--sf-table-frame-cell-padding-block` | `var(--sf-space-1/2)` | セルの上と下の間隔 |
| `--sf-table-frame-cell-padding-inline` | `var(--sf-space-1)` | セルの左右のパディング |
| `--sf-table-frame-cell-min-inline-size` | `var(--sf-e0)` | セルの最小幅 |

## 制限

- フレームはwrappingで描かれて、テーブル内部は個別な境界線を設定します。結合された境界線の場合は、テーブルの外側境界線がフレームの上に重なるため、角は直線になります。
- クラスはテーブルに対して作用する — ウェルトの直接の子要素に限る。内側のテーブルにはスタイルが適用されない。
- 最後の列と最後の行はその線を描画しません。端は枠線を描きます。
- 画面幅や状態の接頭辞には対応していません。

## 関連項目

- [テーブルの既定値](/ja/utilities/tables/tables-default-parameters/)
- [テーブルの境界線](/ja/utilities/tables/table-border/)
