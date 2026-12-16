---
title: "アウトラインの太さ"
description: "アウトラインの線幅を 0～4 ピクセルで指定します。"
---

# アウトラインの太さ

クラス `outline-{n}` は `outline-width` — 外側の境界線の厚さを定義します。これらはクラス `outline` またはスタイルクラスと共に使用します。基本的な厚さは `outline-0`、`outline-1`、`outline-2` です。 `3` および `4` は拡張された厚さです。キーボードによるフォーカスは、Frameworkが自動的に描画します（詳細は[フォーカス](/ja/guide/size-and-type/focus/)を参照）。要素に境界線が存在する場合にのみ、クラス `focus-visible:` を使用します。

## 使用例

### スケール

各サンプルの下に線幅のクラスを示しています。色とオフセットは `outline-primary outline-offset-2` で指定しています。

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### フォーカス

フォーカス領域のみにコンテキストが広がります。最初のボタンをクリックし、Tabキーでフォーカスを2つ目の要素に移動してください: `focus:` は両方の状況で動作し、 `focus-visible:` はキーボード操作の際にのみ動作します。

:::example {id="utilities/outline/outline-width-states" label="focus: および focus-visible:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`focus-visible:`、`focus:`。例：`focus-visible:outline-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## 使い方

| クラス | `1rem = 16px`での厚さ |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

太さのクラスだけではアウトラインは表示されません。要素の既定の線種は `none` なので、コアの `outline` または[アウトラインのスタイル](/ja/utilities/outline/outline-style/)を指定するクラスを追加してください。

### コアの outline と outline-none クラス

| クラス | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` は領域の境界線を1ピクセルの色で連続した輪郭に設定します。厚さ、色、スタイルを一括で指定し、その後の厚さや色のクラスはそれぞれの性質を補足します。 `outline-none` は境界線の厚さを削除します。このクラスにはスクリーン幅のプレフィックスや状態プレフィックスは存在しません。

キーボードのフォーカス表示は、コアがフォーカス用の変数を参照して `:focus-visible` で描きます（[フォーカス](/ja/guide/size-and-type/focus/)）。フォーカス可能な要素に `outline-none` を指定するとこのリングも消えます。`outline` も既定のリングを細い輪郭に置き換えるため、フォーカスが見えるように `focus-visible:outline-2 focus-visible:outline-primary` などの状態クラスを追加してください。

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">送信</button>
```

## 制限

- `outline-0` フォントの厚さを残す。フォーカスされている要素では、見えるフォーカスを削除する。
- スクリーン幅のプレフィックスは存在しません。状態には `focus:` および `focus-visible:` があります。

## 関連項目

- [アウトラインのスタイル](/ja/utilities/outline/outline-style/)
- [アウトラインの色](/ja/utilities/outline/outline-color/)
- [アウトラインのオフセット](/ja/utilities/outline/outline-offset/)
- [フォーカス](/ja/guide/size-and-type/focus/)
