---
title: "文字揃え"
description: "テキストを行頭、中央、行末に揃えるか、両端揃えにします。"
---

# 文字揃え

クラスはブロック内のテキストの行の揃え方を定義します。`text-start` および `text-end` は文字の並び方向に従って動作します：ドキュメントが右から左へと並ぶ場合、行の開始は右端になります。左端および右端の揃え代わりにこれらを使用してください。

## 使用例

### 値

各サンプルの上に、そのサンプルで使用したクラス名を示しています。

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### 書字方向

左から右に、そして右から左に、同じクラス。

:::example {id="utilities/typography/text-align-direction" label="dir=ltr および dir=rtl の場合の text-start と text-end"}
:::

### 画面幅

表示ウィンドウの幅を変更します：幅が `md` 以上になると、テキストが行の先端に揃えられます。

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:text-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

揃えはブロックの行内コンテンツに作用します：テキスト、リンク、アイコン、行ブロック。ブロックそのものは動かしません — その目的にはフレックスと余白があります。

```html
<td class="text-end num-tabular">1 204,50</td>
<p class="text-center md:text-start">カードの下のキャプション</p>
```

テーブル内の数字は、`num-tabular`と共に右端揃えで表示してください。

## 制限

- `text-justify` 単語間のスペースを拡大します。狭いカラムや単語の改行が行われない場合（`hyphens`）、顕著なスペースが生じます。
- 中央に配置された長いテキストを読むのは難しいです：タイトルや短いサブタイトルには `text-center` を使用してください。

## 関連項目

- [書字方向](/ja/guide/size-and-type/directions/)
- [数字の字形](/ja/utilities/typography/font-variant-numeric/)
