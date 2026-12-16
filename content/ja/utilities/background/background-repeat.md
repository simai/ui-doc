---
title: "背景の繰り返し"
description: "背景画像を繰り返すかどうかと、繰り返す軸を指定します。"
---

# 背景の繰り返し

クラス `bg-repeat*` は `background-repeat` を定義します：水平方向、垂直方向、両方向、または1回だけの背景画像の繰り返しを指定します。タイルパターンや繰り返しをしない単一の画像に使用します。

## 使用例

同じタイルを異なるリピートクラスで再利用。サンプルの幅がタイルの幅で割り切れない: `bg-repeat` 範囲の端のタイルを切り抜く、 `bg-repeat-space` 完全なタイルをずらす、 `bg-repeat-round` スケーリングする。

:::example {id="utilities/background/background-repeat" label="リピートクラス"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:bg-repeat`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス | 画像がどのように配置されるか |
| :--- | :--- |
| `bg-repeat` | 両軸において、端のプレートは切り詰められます — ブラウザーのデフォルト値です |
| `bg-repeat-x` | 1行、水平に |
| `bg-repeat-y` | 縦一列 |
| `bg-repeat-none` | 1つの画像のみ、重複なし |
| `bg-repeat-space` | 等間隔で配置された整数のタイル |
| `bg-repeat-round` | 整数のタイルを圧縮または拡大して要素を埋める |

### 一枚の画像

説明やアイコンのためには、`bg-repeat-none` と共に位置とサイズを指定してください。

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

幅のプレフィックスクラスは、指定された幅以上で動作します。たとえば `md:bg-repeat-none`。

## 制限

- `bg-repeat` および `bg-repeat-space` で画像が要素よりも大きい場合、1つの切り抜きタイルが得られます。
- 状態のプレフィックスは存在しません。

## 関連項目

- [背景のサイズ](/ja/utilities/background/background-size/)
- [背景の位置](/ja/utilities/background/background-position/)
- [背景パターン](/ja/utilities/background/background-pattern/)
