---
title: "グリッドアイテムが占める列数"
description: "一つのアイテムが占めるグリッド列の数を指定します。"
---

# グリッドアイテムが占める列数

クラス `col-span-*` は `grid-column` を定義します：グリッドコンテナー内の要素が占用するカラムの数です。カード、フォームフィールド、またはページの領域を複数のカラムに拡大するには、これらのクラスを使用します。

## 使用例

### 列数

6 列のグリッドです。各要素にクラス名を表示しています。

:::example {id="utilities/grid/grid-column" label="col-span-2 … col-span-full および col-auto"}
:::

### 画面幅

幅プレフィックスのクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください。窄い画面では各要素が1行を完全に占めます。幅 `md` からでは6カラムのうち2カラムが割り当てられます。

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:col-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `col-span-1` … `col-span-12` — 要素は、レイアウトがその場所に配置した場所から開始して、必要なカラム数を占める。
- `col-span-full` — テンプレートの最初のカラムから最後のカラムまで。
- `col-auto` — サイズを削除：要素は1つのカラムを占める。

要素が開始され、終了するのは、[`col-start-*`](/ja/utilities/grid/grid-column-start/) と [`col-end-*`](/ja/utilities/grid/grid-column-end/) のクラスで指定します。

### フォームの全幅を使う入力欄

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>名前<input type="text"></label>
  <label>姓<input type="text"></label>
  <label class="md:col-span-full">コメント<textarea></textarea></label>
</form>
```

## 制限

- `col-span-*` テンプレートの列数を上回る列は、テンプレートの右側に追加され、グリッドが意図されたより広くなる。
- `col-span-full` は [`grid-col-*`](/ja/utilities/grid/grid-template-columns/) で指定されたカラムにのみ適用されます。テンプレートのないグリッドでは、要素は1カラムを占めます。

## 関連項目

- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
- [グリッド列の開始位置](/ja/utilities/grid/grid-column-start/)
- [グリッド列の終了位置](/ja/utilities/grid/grid-column-end/)
- [グリッドアイテムが占める行数](/ja/utilities/grid/grid-row/)
