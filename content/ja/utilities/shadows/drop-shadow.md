---
title: "ドロップシャドウ"
description: "アイコン、透明部分のある画像、文字など、実際に見える輪郭に沿って用途別の影を落とします。"
---

# ドロップシャドウ

`drop-shadow-{用途}` はフィルター `drop-shadow()` で影を描きます。要素の長方形ではなく、実際に見える部分の輪郭に沿うため、アイコン、SVG、透過画像などに適しています。ブロックの外枠には[ボックスシャドウ](/ja/utilities/shadows/element-shadow/)を使います。

## 使用例

### 影を使う四つの場面

各サンプルの横に、シャドウクラスがあります。

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### ドロップシャドウとボックスシャドウ

`shadow-overlay` レクト角の陰を描きます、 `drop-shadow-overlay` — 形の陰を描きます。

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay および drop-shadow-overlay"}
:::

### ホバー

`hover:` の陰影はマウスオーバー時に変化します。星にマウスを合わせてください。

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:drop-shadow-flat`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## 使い方

用途の区分は[ボックスシャドウ](/ja/utilities/shadows/element-shadow/)と同じです。`drop-shadow-flat` は影を消し、`drop-shadow-raised`、`drop-shadow-overlay`、`drop-shadow-modal` はそれぞれ浮き上がった要素、ポップアップ、ウィンドウの影を描きます。影は二つのテーマ色 `--sf-shadow-key-color` と `--sf-shadow-ambient-color` を使い、各レイヤーを個別の `drop-shadow()` で描きます。

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="ヘッドホン">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## 制限

- クラスは要素から `box-shadow` を削除します。落ちる陰影と要素の陰影を同じ要素に適用することはできません。
- フィルターはプロパティ `filter` を設定し、同じ要素内の他のフィルターを上書きします。
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [ボックスシャドウ](/ja/utilities/shadows/element-shadow/)
- [サーフェスと影](/ja/guide/colour/elevation/)
