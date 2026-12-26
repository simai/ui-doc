---
title: "自動生成されるグリッド列の幅"
description: "テンプレート外に暗黙的に生成されるグリッド列の幅を指定します。"
---

# 自動生成されるグリッド列の幅

`auto-cols-*` は、テンプレートにないグリッド列が自動生成されるときの幅（`grid-auto-columns`）を指定します。ボタンバー、タブの列、カードのフィードなど、アイテム数によって列数が変わる場合に `grid-flow-col` と組み合わせます。

## 使用例

### 列の幅

列テンプレートのないグリッドに `grid-flow-col` を指定すると、各アイテムが別の列に配置されます。各例の上にコンテナーのクラス名を示しています。

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:auto-cols`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `auto-cols` — 内容に従い、残りのスペースはカラム間で分配されます。これはデフォルト値です。
- `auto-cols-min` — 最も長い単語に基づく：テキストが改行され、最も窄いカラムが使用される。
- `auto-cols-max` — テキストに改行なし。余白は保持されます。
- `auto-cols-fr` — すべての列が等しい幅を持つ。

### 等幅のボタン

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">戻る</button>
  <button type="button">ダミーを保存する</button>
  <button type="button">次に</button>
</div>
```

## 制限

- クラスはテンプレート外のカラムにのみ適用されます： `grid-col-*` において、テンプレートの右側に要素を追加したカラムに適用されます。

## 関連項目

- [グリッドの自動配置](/ja/utilities/grid/grid-auto-flow/)
- [自動生成されるグリッド行の高さ](/ja/utilities/grid/grid-auto-rows/)
- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
