---
title: "高さ"
description: "`elevation-{n}` は 2027-01-01 に廃止予定です。新しいマークアップでは背景と影を別々のクラスで指定します。"
---

# 高さ

クラス `elevation-{n}` は 2027-01-01 以降、SIMAI Framework から削除されます。1つのクラスの代わりに、2つのクラスを使用してください — フォントの場所とその場所のシャドウ： `bg-surface-popup shadow-overlay` 代わりに `elevation-2` および `elevation-3`。この日まで、クラスは以前のペアと同じように動作します。これらのクラス用に新しい場所は作成しないでください。

要素の高さ — その位置：ページ上、浮上、ポップアップ、またはウィンドウ。位置の表面は、その上に配置される要素の色と、その上に表示される補足テキストの色を決定します。パネル、メニュー、モーダルウィンドウ、およびコンテンツの上に配置される他のレイヤーに対して、ペアを用意してください。

## 使用例

### 用途別の影

背景にパネルを表示。各パネルの下には2つのクラスが表示されます。サイトのテーマを切り替えます：明るいモードでは陰影が表示され、暗いモードでは明るい表面が表示されます。

:::example {id="utilities/shadows/elevation" label="影を使う四つの場面"}
:::

### 背景のない要素の影

ページの背景に `shadow-overlay` だけを指定した例と、`bg-surface-popup shadow-overlay` を組み合わせた例です。ライトテーマでは似ていますが、ダークテーマでは影だけのパネルが背景に溶け込みます。

:::example {id="utilities/shadows/elevation-compare" label="一つの陰と、表面との陰"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## 使い方

### 選び方

| 配置 | クラス一覧 | サーフェス | 影 | 適用先 |
| :--- | :--- | :--- | :--- | :--- |
| ページ上では | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | ページに要素を戻す |
| 引き上げられた | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | フロー内の要素を上にずらす |
| ポップアップ | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | メニュー、ポップアップリスト、ポップアップ、ヒント |
| ウィンドウ | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | 暗転の上にダイアログとスライド表示 |

場所の表面が `--sf-on-surface-variant` であるため、浮上パネルの補足テキストは読みやすいままです。クラス `bg-surface-*` は「場所」：色付きブロック内では、その上に配置された要素にテーマの役割を割り当てますが、以前のクラス `elevation-{n}` はそのような機能を提供していません。どのコンポーネントがどこに位置しているかは、ガイド [表面と陰影](/ja/guide/colour/elevation/#コンポーネントの配置) を参照してください。

```html
<!-- 変更前 -->
<div class="elevation-2 radius-surface p-2">メニュー</div>
<!-- 変更後 -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">メニュー</div>
```

旧名は 2027-01-01 まで使用できます。`elevation-{n}` は新しいクラスの組み合わせと同じ外観を描きます。`0` は `bg-surface-page shadow-flat`、`1` は `bg-surface-card shadow-raised`、`2` と `3` は `bg-surface-popup shadow-overlay`、`4` と `5` は `bg-surface-popup-nested shadow-modal` に対応します。新しいマークアップにはこの組み合わせを記述してください。既存ページの更新方法は[プロジェクトの更新](/ja/guide/connection/updating/#影の名前の変更)の表にあります。ログの識別子は `utility-c20-elevation-former` です。

### 独自の CSS で高さを指定する

場所は、表面と陰のペアです。常に一緒に取ります：暗いテーマでは、表面なしの陰は見えません。

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### テーマでの設定

シェードは場所やシェードの色の2つの変数で再設定され、コンポーネントは変更されません。たとえば、暗いテーマではポップアップのシェードを削除しても、その場所ではすでに表面がそのシェードを表示しています。

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## 制限

- クラス `elevation-{n}` は 2027-01-01 以降で削除されます（`utility-c20-elevation-former`）。 `sf-upgrade` はそれらを検出しペアを形成しますが、自身で再定義しません：置換は2つのクラスです。
- 2つのポジションクラスが `background-color` と `box-shadow` を定義します。他の背景または陰影の色クラスは、その要素上でそれらと競合します。

## 関連項目

- [ボックスシャドウ](/ja/utilities/shadows/element-shadow/)
- [サーフェスと影](/ja/guide/colour/elevation/)
- [背景色](/ja/utilities/background/background-color/)
- [枠線](/ja/guide/size-and-type/borders-and-radii/#境界線)
