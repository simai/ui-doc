---
title: "変形の原点"
description: "回転、拡大縮小、傾斜の原点を、要素の中央、辺、角から選びます。"
---

# 変形の原点

クラス `origin-*` は `transform-origin` を定義します — 回転、拡大、スケーリングに対して位置が変わらない点です。デフォルトでは要素の中心になります。要素がボタンの端から展開されるような、角を中心に回転または端から展開される場合に使用します。

## 使用例

### 回転

すべてのサンプルは15°回転しています（`rotate-15`）。点線は回転なしの位置です。ラベルは点のクラスを示します：場所が変化しない角または辺。

:::example {id="utilities/transform/transform-origin" label="転換点"}
:::

### 拡大縮小

サンプルは（`scale-1/4`）異なるポイントに縮小されている。

:::example {id="utilities/transform/transform-origin-scale" label="スケーリングポイント"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 原点の選び方

| クラス | ポイント |
| :--- | :--- |
| `origin-center` | センター — デフォルト値 |
| `origin-top`, `origin-bottom` | 上側または下側の中央 |
| `origin-inline-start`, `origin-inline-end` | 左側または右側の中央 |
| `origin-top-inline-start`, `origin-top-inline-end` | 左上角または右上角 |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | 左下または右角 |

### ボタンを起点に開くメニュー

ボタンの側に表示されるメニューは、ボタンの上から下へと拡大するように設定します。

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## 制限

- クラス `inline-start` および `inline-end` は物理的な側面を定義する。 `left` および `right` も同様である。右から左へ書く場合、その順序は変化しない。
- ポイント自体は動きを生み出さない — 回転、スケーリング、またはスロープクラスと共に必要です。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [回転](/ja/utilities/transform/transform-rotate/)
- [拡大縮小](/ja/utilities/transform/transform-scale/)
- [傾斜](/ja/utilities/transform/transform-skew/)
