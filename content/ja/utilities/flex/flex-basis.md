---
title: "フレックスアイテムの基準サイズ"
description: "余った幅を配分したりアイテムを縮めたりする前の、フレックスアイテムの基準サイズを指定します。"
---

# フレックスアイテムの基準サイズ

クラス `basis-*` は `flex-basis` を定義します — フレックス要素の主軸方向における初期サイズ：コンテナーの割合、パーセント、またはキーワード。行内の要素が指定された比率で幅を分割する必要がある場合に使用します。

## 使用例

### 割合

幅はコンテナーの幅に基づいて計算されます。サンプルの上に表示されるラベルは、行要素のクラスです。

:::example {id="utilities/flex/flex-basis" label="割合：半分、三分之一、四分の一つ、十二分の一つ"}
:::

### パーセント

`basis-1` … `basis-100` はコンテナーの幅のパーセントを1パーセント単位で指定します。

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto、0、px

`grow` を指定すると両方の要素が余った領域を分け合います。`basis-auto` では各要素の文字列の幅が出発点になるため、長い方が広く残ります。`basis-0` ではどちらもゼロから同じ幅まで伸びます。

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto、basis-0 および basis-px"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください。窄い画面では要素は1行に1つ、幅 `md` から2つ、2番目の例では幅 `lg` から4つ並びます。

:::example {id="utilities/flex/flex-basis-responsive" label="画面幅に応じたフレックスの基準サイズ"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:basis-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- 割合 `basis-1/2` … `basis-11/12` — コลーンごとのレイアウト用：半分、3分の1、4分の1、6分の1、12分の1。
- パーセント `basis-1` … `basis-100` — スケールに必要な割合が存在しないとき。
- `basis-auto` — サイズは `width` やコンテンツから取得されます。
- `basis-0` と `grow` は 内容を確認せず、空きスペースを等しく分けます。[`flex-1`](/ja/utilities/flex/flexibility/) も 同様です。
- `basis-full` および `basis-1/1` — コンテナーの全幅：要素はコンテナー内で別々の行に配置され、改行が行われます。

### 折り返す列

ベースは `flex-wrap` と併用されます。 `basis-full` の要素は1つずつ配置され、幅のプレフィックスを持つ要素は複数行で配置されます。

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">カード</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">カード</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">カード</div>
</div>
```

## 制限

- 基準は初期サイズであり、最終サイズではありません。もし `flex-shrink` が収縮を許容していて、スペースが不足する場合、要素はすでに短くなります。もし `flex-grow` が拡大を許容している場合、要素は広くなります。各割合の合計に加え `gap` がコンテナーの幅を上回るため、 `basis-1/2` およびそれらの間の間隔付きの要素は収縮します。
- `flex-col` を持つフレックスコンテナーでは、基準サイズは幅ではなく高さを指定します。
- `basis-0` 要素がその最小内容になるとは限りません：長い単語または画像は幅を維持します。

## 関連項目

- [フレックスアイテムの伸縮](/ja/utilities/flex/flexibility/)
- [アイテムの伸び方](/ja/utilities/flex/flex-grow/)
- [アイテムの縮み方](/ja/utilities/flex/flex-shrink/)
- [アイテムの折り返し](/ja/utilities/flex/flex-wrap/)
