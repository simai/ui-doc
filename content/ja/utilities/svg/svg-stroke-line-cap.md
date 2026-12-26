---
title: "線の端の形"
description: "閉じていない SVG の線の端を、切り落とし、丸、四角から選びます。"
---

# 線の端の形

クラス `linecap-*` は `stroke-linecap` — SVG の非閉じた線の端の形状を定義します。ソフトな線のアイコンには `linecap-round` を使用してください。

## 使用例

### フォーム

赤い線は、経路の終了位置を示します。

:::example {id="utilities/svg/svg-stroke-line-cap" label="線の終端の形状"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 形の選び方

| クラス | ラインの終了 |
| :--- | :--- |
| `linecap-butt` | 経路の終わりまで正確に切り取る — デフォルト値 |
| `linecap-round` | 半分の厚さで丸く突き出る |
| `linecap-square` | 四角で、厚さの半分だけ外側に突き出ます |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

プロパティが継承される: クラス `<svg>` はすべてのラインに適用されます。

## 制限

- 終端はのみ開線に表示されます。閉じた輪郭には終端はありません。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [線の角の形](/ja/utilities/svg/svg-stroke-line-join/)
- [線の太さ](/ja/utilities/svg/svg-stroke-width/)
