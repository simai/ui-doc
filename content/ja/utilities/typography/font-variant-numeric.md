---
title: "数字の字形"
description: "等幅数字、分数、スラッシュ付きゼロなど、フォントが備える数字用の字形を有効にします。"
---

# 数字の字形

数字用のOpenType機能を含むクラス `num-*` は、テーブルおよびカウンターにおける数字に使用します。各桁が縦に並ぶようにするには `num-tabular` を使用し、分数、序数表現、コードにはその他のクラスを使用します。

## 使用例

### 字形の種類

各サンプルの上に適用したクラスを示しています。使用中のフォントがその機能に対応している場合だけ、見た目が変わります。

:::example {id="utilities/typography/font-variant-numeric" label="数字の描画"}
:::

### プロポーショナル数字と等幅数字

`num-tabular` すべての数字は同じ幅であり、各桁の値は縦に一致します。

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional と num-tabular"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | どのような要素を含むか |
|:---|:---|
| `num-tabular` | 同じ幅の数字 — テーブル、価格、タイマー用 |
| `num-proportional` | 自分の幅の数字 — テキスト用 |
| `num-lining` | 大文字で数字 |
| `num-oldstyle` | 小文字の高さで、外張部を持つ |
| `num-slashed-zero` | 床（ちょう）で、文字 O と区別される |
| `num-ordinal` | 順序数詞の上付き語尾（1st） |
| `num-diagonal` | スラッシュ付き分数 |
| `num-stacked-fractions` | 水平線をもつ分数 |
| `num-normal` | 特別なフォントを無効にします |

```html
<td class="text-end num-tabular">1 204,50</td>
```

## 制限

- クラスは重ね合わない：各々が `font-variant-numeric` を完全に定義し、カスケードで最後に定義されたものが適用される。たとえば、単一幅の数字と罫線付きの0を組み合わせるには、独自のクラスを宣言してください。

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- 描画は、フォントにその機能が存在する場合にのみ行われます。必要な機能がなければ、通常の数字が表示されます。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [フォントファミリー](/ja/utilities/typography/font-family/)
- [文字揃え](/ja/utilities/typography/text-align/)
