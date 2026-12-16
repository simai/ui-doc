---
title: "塗りの規則"
description: "入れ子の輪郭や交差する輪郭のどの部分を塗るかを SVG の塗り規則で指定します。"
---

# 塗りの規則

クラス `fill-nonzero` および `fill-evenodd` は `fill-rule` を定義します — ブラウザーが図形の内部をどのように判断するかを決めるルールです。 `fill-evenodd` を使用すると、内側の境界が穴として扱われ、塗りつぶされなくなります。

## 使用例

### 塗り規則

内側の四角と五角星が一つの輪郭で描かれた四角。

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero および fill-evenodd"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 規則の選び方

| クラス | 何が塗りつぶすか |
| :--- | :--- |
| `fill-nonzero` | 境界線で囲まれた部分（回り方を考慮して）——デフォルト値 |
| `fill-evenodd` | 奇数のコンターで囲まれた領域：ネストされたコンターは孔になります |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

プロパティが継承される：クラス `<svg>` は内部のすべての図形に適用されます。

## 制限

- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [塗りの色](/ja/utilities/svg/svg-fill-color/)
