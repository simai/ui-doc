---
title: "最小の高さ"
description: "親要素、ビューポート、コンテンツを基準に最小の高さを指定したり、フレックスでの自動最小サイズを解除したりします。"
---

# 最小の高さ

最小高さクラスは、プロパティ `min-height`: 要素は指定された値以上に大きくなることが可能ですが、それ以下にはなりません。このクラスを使用すると、ブロックは親またはウィンドウの高さ以上に保ちつつ、コンテンツに合わせて高さを増加させることができます。

## 使用例

### 親要素の高さ

点線の枠 — 親要素の高さが `h-e6`。 `min-h-full` は子要素を親要素の高さに延ばし、自身の高さ `h-c0` よりも強い。

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### コンテンツの高さ

すべてのサンプルの高さ `h-a8` は、テキストより短いです。最小値がなければテキストは背景を越えます。 `min-h-min`、`min-h-max`、`min-h-fit` は要素をコンテンツの高さに拡大します。

:::example {id="utilities/sizes/min-height-content" label="min-h-min、min-h-max および min-h-fit"}
:::

### 縦方向のフレックスコンテナー内のスクロール

デフォルトのフレックス要素は、そのコンテンツよりも低い位置に配置されないため、内側のリストはスクロールされず、枠で切り詰められます。 `min-h-0` によりこの最小値が解除され、要素は残りのスペースを占め、内側のリストはスクロールされます。

:::example {id="utilities/sizes/min-height-flex" label="縦方向のフレックスコンテナーに min-h-0 を適用します"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:min-h-full`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 値の選び方

- ページまたは最初のスクリーンは、ウィンドウより小さくても、コンテンツの増加に応じて拡大します。 `min-h-screen`
- 指定された高さを持つ親要素よりも低いブロック — `min-h-full`。
- フレックスまたはグリッド要素で、その中でコンテンツがスクロールされる — `min-h-0`。
- 高さが固定された要素で、テキストを切り捨てない — `min-h-fit`.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">スクロール可能な領域</div>
  </div>
</div>
```

### 画面幅に応じた下限

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。

```html
<section class="md:min-h-screen">最初のスクリーン</section>
```

## 制限

- スケールの段階は家族に存在しません：高さは[高さ](/ja/utilities/sizes/height/)クラスで正確に設定されます。
- `min-h-full` 親要素の高さが設定されていない場合に効果はありません。
- `min-h-screen` — ウィンドウの高さ（`100vh`）。モバイルブラウザーでは、アドレスバーが表示されている間、見える領域よりも高い場合があります。
- 最小の高さは、高さと最大の高さよりも強いです。
- 状態のプレフィックスは存在しません。

## 関連項目

- [高さ](/ja/utilities/sizes/height/)
- [最大の高さ](/ja/utilities/sizes/max-height/)
- [最小幅](/ja/utilities/sizes/min-width/)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
