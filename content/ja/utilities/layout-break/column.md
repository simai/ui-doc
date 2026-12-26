---
title: "段組み"
description: "新聞のように、ブロック内の内容を指定した段数に組みます。"
---

# 段組み

クラス `layout-col-*` は性質 `column-count` を定義します：ブロック内のコンテンツは、コラムからコラムへと自然に流れ、新聞のテキストのように表示されます。長いテキスト、リスト、異なる高さのカードに使用してください。行単位のセルを持つグリッドには [グリッド](/ja/utilities/grid/grid-template-columns/) を使用します。

## 使用例

### 列数

2、3、4つのカラムに同じ要素を6つ配置。ブラウザーはカラムを高さで揃えます。

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：狭い画面ではテキストが1列に、幅 `md` から2列に、幅 `xl` から3列に表示されます。

:::example {id="utilities/layout-break/column-responsive" label="画面の幅に基づいた列の数"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:layout-col-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 段数と間隔

カラム間の距離は[`col-gap-*`](/ja/utilities/layout-break/column-gap/)、間隔は[`break-before-*`](/ja/utilities/layout-break/break-before/)、[`break-after-*`](/ja/utilities/layout-break/break-after/)および[`break-inside-*`](/ja/utilities/layout-break/break-inside/)です。

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">カード1</article>
  <article class="break-inside-avoid">カード2</article>
</div>
```

### 段組みを解除する

`layout-col-1` は1つのカラムを返します。狭い画面用の幅のプレフィックスをクラスに付与します。

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- 段落 -->
</div>
```

## 制限

- `layout-col-auto` は `column-count: auto` を設定します。カラムの幅（`column-width`、そのユーティリティは存在しません）が指定されていない場合、ブラウザーはブロックをカラムに分割せず、コンテンツは1つのカラムに留まります。
- 列内の読み順は、上から下へ、次に次の列へ。カードが行単位で読み取られる場合、グリッドを使用します。
- 状態のプレフィックスは存在しません。

## 関連項目

- [段間の余白](/ja/utilities/layout-break/column-gap/)
- [要素内の区切り](/ja/utilities/layout-break/break-inside/)
- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
