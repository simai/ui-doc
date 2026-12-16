---
title: "交差軸に沿ったコンテンツの整列"
description: "交差軸に余りがあるとき、折り返したフレックスの行やグリッドの行をその軸に沿って配置します。"
---

# 交差軸に沿ったコンテンツの整列

クラス `content-cross-*` は `align-content` を定義します：フレックスコンテナーの行またはグリッドの行が、コンテナーの高さを超えて配置されるときの位置、およびそれらの間で自由なスペースがどのように分配されるかです。高さが指定された、改行可能な要素を含むブロックに対して使用します。

## 使用例

### 値

高さを指定したフレックスコンテナーに `flex-wrap` を設定し、五つの要素を二行に配置しています。各例の上にコンテナーのクラス名を示しています。

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:content-cross-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `content-cross-start`, `content-cross-center`, `content-cross-end` — 配列の最初、中央、または最後に配置されます。
- `content-cross-between`, `content-cross-around`, `content-cross-evenly` —
  行間の余白は、[`justify-between`, `justify-around`, `justify-evenly`](/ja/utilities/grid-and-flexbox-utilities/justify-content/)のようにです。
- `content-cross-stretch` — ラインが伸びて高さを分割します。これはフレックスコンテナーのデフォルト値です。

### 高さを指定したブロック内のラベル

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>ラベル</span>
  <span>ラベル</span>
  <span>ラベル</span>
</div>
```

## 制限

- フレックスコンテナー内でクラスは、[`flex-wrap`](/ja/utilities/flex/flex-wrap/)または`flex-wrap-reverse`と共にのみ効果を発揮します。
- 自由な高さが必要です：高さが指定されていないコンテナーでは、各行がその高さを完全に使用し、調整する必要がありません。
- `content-cross-*`クラスは行全体を移動します。行内の要素は[`items-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-items/)クラスで揃えます。

## 関連項目

- [セル内の各要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-items/)
- [両軸に沿ったコンテンツの整列](/ja/utilities/grid-and-flexbox-utilities/place-content/)
- [アイテムの折り返し](/ja/utilities/flex/flex-wrap/)
