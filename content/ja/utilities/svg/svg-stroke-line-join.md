---
title: "線の角の形"
description: "SVG の線分が接する角の形を指定します。"
---

# 線の角の形

`linejoin-*` は、SVG の線分が接する角の形を決める `stroke-linejoin` を設定します。柔らかい線のアイコンには `linejoin-round`、鋭い角が突き出るのを避けるには `linejoin-bevel` を使います。

## 使用例

### フォーム

太い線で描かれた鋭い同じ角。

:::example {id="utilities/svg/svg-stroke-line-join" label="線の角の種類"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 形の選び方

| クラス | 角度 |
| :--- | :--- |
| `linejoin-miter` | 鋭い — デフォルト値 |
| `linejoin-round` | 丸い |
| `linejoin-bevel` | 切断された |
| `linejoin-miter-clip` | 鋭い、非常に長い先端の場合に切り詰められます |
| `linejoin-arcs` | 線分を弧でつなぐ |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

プロパティが継承される：クラス `<svg>` は内部のすべての図形に適用されます。

## 制限

- `linejoin-miter-clip` および `linejoin-arcs` はすべてのブラウザーをサポートしていません。Chromiumでは機能せず、角は `linejoin-miter` として描かれます。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [線の端の形](/ja/utilities/svg/svg-stroke-line-cap/)
- [線の太さ](/ja/utilities/svg/svg-stroke-width/)
