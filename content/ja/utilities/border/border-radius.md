---
title: "角丸"
description: "半径スケールまたは用途別のロールを使い、要素全体、特定の辺、個別の角に角丸を設定します。"
---

# 角丸

`radius-*` は Framework の半径スケールで `border-radius` を指定します。要素全体、一辺の両端、個別の角を丸められます。特定の要素だけ用途別の既定の角丸を変更したいときや、独自のブロックをコンポーネントと同じ角丸にしたいときに使います。

## 使用例

### スケール

段階は直角から円にかけて進みます。各サンプルの下には、そのサンプルを丸めるクラスが表示されます。

:::example {id="utilities/border/border-radius" label="角丸の半径のスケール"}
:::

### 用途に応じた角丸

`radius-ui` — コントロールの角度、`radius-surface` — ブロックの角度。内側のコントロールは、含まれるブロックよりも角が丸いです。

:::example {id="utilities/border/border-radius-semantic" label="意味的な放射範囲およびその他の名前"}
:::

### 辺の指定

辺のクラスは、この辺の2つの角を丸めるだけで、他の角は直線のままにします。

:::example {id="utilities/border/border-radius-sides" label="端の丸め"}
:::

### 角の指定

角クラスは1つの角を丸める。水平側は論理的に命名されているため、右から左へ書く場合、角は反対側に移る。

:::example {id="utilities/border/border-radius-corners" label="角の丸め方"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください。窄い画面では角が丸いですが、幅 `md` からでは角が丸まり、幅 `xl` からではバーがカプセルになります。

:::example {id="utilities/border/border-radius-responsive" label="画面の幅に基づいた半径"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `radius-{値}` | `border-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{値}` | `border-start-start-radius: var(--sf-radius-{値}); border-start-end-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{値}` | `border-end-start-radius: var(--sf-radius-{値}); border-end-end-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{値}` | `border-start-start-radius: var(--sf-radius-{値}); border-end-start-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{値}` | `border-start-end-radius: var(--sf-radius-{値}); border-end-end-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{値}` | `border-start-start-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{値}` | `border-start-end-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{値}` | `border-end-start-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{値}` | `border-end-end-radius: var(--sf-radius-{値})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:radius-0`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; 幅 lg 以上： var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; 幅 lg 以上： var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); 幅 lg 以上： var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-radius-1\/3)`。

## 使い方

### スケール

最初の4ステップは、幅に関係なく同じです。 `radius-2` から、幅 `lg` 以上のスクリーンでは角が大きくなります。

| クラス | トークン | `lg` 未満 | `lg` 以上 |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

値は `1rem = 16px` に示されている。スケールは `rem` で定義されているため、角度はケグの大きさとともに増加する。

### 用途に応じた角丸

彼らは番号ではなく、目的に従って取得され、値はスケールから取得されます。

| クラス | トークン | 値 | 適用先 |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` — 4px | 小さなコントロール：フィールド、ボタン、チェックボックス |
| `radius-surface` | `--sf-radius--surface` | `radius-1` — 8px | 大きなブロック：カード、パネル、モーダルウィンドウ |

通常のコンポーネントには、ラディアスクラスは必要ありません。すでに意味的な役割を果たしています。特定の要素がその役割から異なる場合に、ラディアスクラスを使用します。

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">ネストされたブロック</div>
</section>
```

### 辺と角

スケールの各値および意味的な半径は、各側と1つの角に対して選択肢として存在します。水平方向の側は論理的に `inline-start` および `inline-end` と呼ばれます。右から左へ書く場合、その順序が入れ替わります。

| テンプレート | どのような部分を丸くするか |
| :--- | :--- |
| `radius-top-{値}` | 両方の上端の角 |
| `radius-bottom-{値}` | 両方の下端 |
| `radius-inline-start-{値}` | 行の開始側の両端の角 |
| `radius-inline-end-{値}` | 文字の端側の両端 |
| `radius-top-inline-start-{値}` | 行の開始で右上隅 |
| `radius-top-inline-end-{値}` | 行の終わりで右上隅 |
| `radius-bottom-inline-start-{値}` | 行の開始で下隅 |
| `radius-bottom-inline-end-{値}` | 行の終わりで右下隅 |

カードのヘッダーとフッターは、それぞれの側面で丸くされ、カードの角を一緒に再現します:

```html
<div class="radius-top-surface">カードのヘッダー</div>
<div class="radius-bottom-surface">カードの地下階</div>
```

### 別名

- `radius-square` — それは `radius-0` と同じです。

クラス `radius-round` および `radius-default` は削除されました。代わりに `radius-round` は `radius-rounded` と書きます。 `radius-default` の代わりに、ブロックの場合は `radius-surface`、コントロールの場合は `radius-ui` と書きます。

## 制限

- 境界と角のクラスは論理的性質（`border-start-start-radius` および隣接）に基づく。そのブラウザーがその機能をサポートしない場合、親要素の `dir="rtl"` 属性に基づいて物理的な角を設定する。
- カーネルの切り抜きはコンテンツを切らない：子要素の画像や背景が隅を越えた場合、その同じ要素に `overflow-hidden` を設定する必要があります。
- ステートのプレフィックスは存在しません：マウスオーバーまたはフォーカス時に半径は変化しません。

## 関連項目

- [枠線の太さ](/ja/utilities/border/border-width/)
- [枠線の色](/ja/utilities/border/border-color/)
- [枠線](/ja/guide/size-and-type/borders-and-radii/#境界線)
