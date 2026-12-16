---
title: "グリッドアイテムが占める行数"
description: "一つのアイテムが占めるグリッド行の数を指定します。"
---

# グリッドアイテムが占める行数

クラス `row-span-*` は `grid-row` を定義します：グリッドコンテナー内の要素が占用する行の数です。カード、画像、またはサイドブロックを隣接する要素の高さに合わせて拡大する際に使用します。

## 使用例

### 行数

3コラムのグリッド。ハイライトされた要素にはそのクラス名が表示されます。 `row-span-full` は行テンプレートのグリッドで動作します — ここでは `grid-row-3`。

:::example {id="utilities/grid/grid-row" label="row-span-2、row-span-3 および row-span-full"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:row-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `row-span-1` … `row-span-6` — 要素は、入力の場所から始めて必要な行数を確保します。
- `row-span-full` — テンプレートの最初の行から最後の行まで [`grid-row-*`](/ja/utilities/grid/grid-template-rows/)
- `row-auto` — サイズを削除：要素は1行分の幅を占有します。

要素が開始され、終了するのは、[`row-start-*`](/ja/utilities/grid/grid-row-start/) と [`row-end-*`](/ja/utilities/grid/grid-row-end/) のクラスで指定します。

### ギャラリーの大きなカード

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">メインのフォト</figure>
  <figure>写真</figure>
  <figure>写真</figure>
  <figure>写真</figure>
  <figure>写真</figure>
</div>
```

### 別名

各クラスには、 `grid-`: `grid-row-span-2`, `grid-row-span-full`, `grid-row-auto` のプレフィックスを持つ2つ目の名前があります。値は同じです。マークアップでは短い名前を使用してください — これらは列の `col-span-*` に該当します。

## 制限

- `row-span-full` はテンプレートのみをカバーします。テンプレートのないグリッドでは、要素は1行を占めます。
- `row-span-2` と `grid-row-2` を混同しないでください：2番目のクラスはコンテナーの文字列のテンプレートを定義します。要素のサイズとは関係ありません。

## 関連項目

- [グリッドの行テンプレート](/ja/utilities/grid/grid-template-rows/)
- [グリッド行の開始位置](/ja/utilities/grid/grid-row-start/)
- [グリッド行の終了位置](/ja/utilities/grid/grid-row-end/)
- [グリッドアイテムが占める列数](/ja/utilities/grid/grid-column/)
