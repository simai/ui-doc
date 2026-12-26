---
title: "枠線の太さ"
description: "枠全体、一つの軸、または一辺の線幅を 0～10 ピクセルで指定します。"
---

# 枠線の太さ

クラス `border-{n}` は `border-width` を定義します — すべての側面、軸、または1つの側面用です。基本的な厚さは `border-0`、`border-1`、`border-2` です：これらを使用してインターフェイスのフレームや線を描きます。 `3` から `10` までのステップは拡張機能で、装飾的なフレームなどの特別なケースに使用します。

## 使用例

### スケール

各サンプルの横に、厚さのクラスがあります。

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### 辺と軸

サイドクラスは自身の側だけの厚さを設定します。

:::example {id="utilities/border/border-width-sides" label="側面および軸の厚さ"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：ポールには枠がなく、幅 `md` からでは細い枠、幅 `xl` からでは太い枠になります。幅が狭い画面ではカードには上・下のみの線が表示され、幅 `sm` 以上では四辺に枠が表示されます。

:::example {id="utilities/border/border-width-responsive" label="画面幅による厚さ"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{値}` | `border-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{値}` | `border-top-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{値}` | `border-inline-end-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{値}` | `border-bottom-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{値}` | `border-inline-start-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{値}` | `border-inline-end-width: var(--sf-a{値}); border-inline-start-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{値}` | `border-top-width: var(--sf-a{値}); border-bottom-width: var(--sf-a{値})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:border-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## 使い方

### スケール

| クラス | `1rem = 16px`での厚さ |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` … `border-9` | 1px から 9px まで、1px ごと |
| `border-10` | 10px |

スケールは `rem` で定義され、ケグの大きさとともに増加します。

### 辺の指定

| テンプレート | 用途 |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | 上側または下側 |
| `border-inline-start-{n}`, `border-inline-end-{n}` | 文字列の先頭か末尾か |
| `border-x-{n}` | 水平方向で双方 |
| `border-y-{n}` | 上側と下側 |

### 色と線種

コアはすべての要素に固有のスタイルを適用しているため、厚さクラスは直ちに線を描きます。その色はテキストの色ですが、[境界色](/ja/utilities/border/border-color/)クラスが指定されるまでそのようになります。

```html
<div class="border-1 border-outline-variant radius-surface p-3">カード</div>
<h2 class="border-bottom-2 border-primary">セクション</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">引用</blockquote>
```

### コアの border クラス

`border` は枠線の太さ、色、線種をまとめて指定します。`border: var(--sf-px) var(--sf-outline-variant) solid` により、カードやパネルに適した 1 ピクセルの実線がサーフェスの境界色で描かれます。線幅には `rem` のスケールではなく `--sf-px` を使うため、文字サイズを変えても太くなりません。`sm:`、`md:`、`lg:`、`xl:` の画面幅の接頭辞と `hover:` に対応します。

枠線を取り除くには、[枠線のスタイル](/ja/utilities/border/border-style/)に属する `border-none`（`border-style: none`）を使います。このクラスには接頭辞がないため、画面幅に応じた枠線は `border` 自体の接頭辞で指定します。

```html
<div class="border radius-surface p-3">枠付きカード</div>
<div class="md:border p-3">md の幅から始まるフレーム</div>
```

## 制限

- 横方向の側面は論理的に命名されている。右から左へ書く場合、`inline-start` と `inline-end` は位置を交換する。論理的プロパティを持たないブラウザーでは、出品は親要素の属性 `dir="rtl"` によって物理的な側面を定義する。
- フレームは要素のサイズに含まれます：核心は `box-sizing: border-box`、太いフレームはコンテンツのスペースを減らします。
- 状態のプレフィックスは存在しません。

## 関連項目

- [枠線の色](/ja/utilities/border/border-color/)
- [枠線のスタイル](/ja/utilities/border/border-style/)
- [角丸](/ja/utilities/border/border-radius/)
- [枠線](/ja/guide/size-and-type/borders-and-radii/#境界線)
