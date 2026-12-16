---
title: "自動生成されるグリッド行の高さ"
description: "テンプレート外に暗黙的に生成されるグリッド行の高さを指定します。"
---

# 自動生成されるグリッド行の高さ

クラス `auto-rows-*` は `grid-auto-rows` を定義します — シンプルなテンプレートに含まれない行の高さで、要素が追加されるにつれてグリッドが生成します。グリッドの行が一定の高さを持ち、コンテナーの高さに拡張されない場合に使用します。

## 使用例

### 行の高さ

高さが指定されたブロックに3コラムのグリッド。2番目の要素には2行のテキスト。サンプルの上に表示されるラベルはコンテナークラスです。

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:auto-rows`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `auto-rows` — 内容に従い、コンテナーの自由な高さは各行に分配されます。これはデフォルト値です。
- `auto-rows-min` および `auto-rows-max` — 内容に基づき拡大されず、自由な高さは下に残します。
- `auto-rows-fr` — 高さが等しい行：最も高い値がすべての要素の高さを決める。

### 高さをそろえたカード

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>短いカード</article>
  <article>複数行の説明を持つカード</article>
  <article>カード</article>
</div>
```

## 制限

- これらのクラスは [`grid-row-*`](/ja/utilities/grid/grid-template-rows/) のテンプレートに含まれない行にのみ適用されます。

## 関連項目

- [自動生成されるグリッド列の幅](/ja/utilities/grid/grid-auto-columns/)
- [グリッドの行テンプレート](/ja/utilities/grid/grid-template-rows/)
- [グリッドの自動配置](/ja/utilities/grid/grid-auto-flow/)
