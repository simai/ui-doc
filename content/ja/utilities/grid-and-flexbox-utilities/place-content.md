---
title: "両軸に沿ったコンテンツの整列"
description: "グリッドや折り返しのあるフレックスコンテナーで、一つのクラスを使って内容を水平・垂直の両方向に揃えます。"
---

# 両軸に沿ったコンテンツの整列

クラス `content-*` は `place-content` — `align-content` および `justify-content` を一つの値で定義します。グリッドではカラムと行を配置し、フレックスコンテナーで改行がある場合、行内の要素および各行を配置します。 `content-center` を使用して、指定された高さのブロック内のコンテンツを中央に配置します。

## 使用例

### 値

高さを指定したフレックスコンテナーに `flex-wrap` を設定しています。各サンプルの上にコンテナーのクラス名を示しています。

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:content-center`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `content-start`, `content-center`, `content-end` — 両軸の開始部、中央部、終端部に配置されるコンテンツ。
- `content-between`, `content-around`, `content-evenly` — 自由なスペースは、両軸において要素および行間で分配されます。
- `content-stretch` — フレックスコンテナー内の要素は、水平方向に開始位置から配置されます。

### ブロック中央のコンテンツ

```html
<div class="grid content-center h-f0">
  <p>両軸の中心に</p>
</div>
```

1軸ごとにクラス [`justify-*`](/ja/utilities/grid-and-flexbox-utilities/justify-content/) および [`content-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-content/) を揃えます。

## 制限

- フレックスコンテナーで[`flex-wrap`](/ja/utilities/flex/flex-wrap/)が存在しない場合、垂直部分のクラスは機能しません。
- 自由な高さが必要です：垂直方向の高さが指定されていないブロックは、操作できません。
- `content-*` と `content` を混同しないでください：最後のものは `display: contents` を定義し、ページ [メソッドの要素表示](/ja/utilities/layout/display/) で説明されています。

## 関連項目

- [主軸に沿ったコンテンツの整列](/ja/utilities/grid-and-flexbox-utilities/justify-content/)
- [交差軸に沿ったコンテンツの整列](/ja/utilities/grid-and-flexbox-utilities/align-content/)
- [両軸に沿った要素の整列](/ja/utilities/grid-and-flexbox-utilities/place-items/)
