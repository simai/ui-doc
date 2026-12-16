---
title: "要素の表示と非表示"
description: "レイアウト上の領域を保ったまま要素を隠したり、再び表示したりします。"
---

# 要素の表示と非表示

クラス `visible` および `invisible` は性質 `visibility` を定義します。非表示の要素は描画されずクリックに応答しませんが、その場所を占めているため、隣接する要素がシフトしません。レイアウトの再構成なしに要素を非表示・表示する際にはこれらを使用します。

## 使用例

各サンプルの2番目のブロックは、サインからクラスを保持します。比較のため、3番目のサンプル — [`hidden`](/ja/utilities/layout/display/) — は、要素そのものとその位置を削除します。

:::example {id="utilities/layout/visibility" label="visible、invisible および hidden"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:visible`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 隣の要素を動かさずに隠す

`invisible` 要素の場所を空にします：配置が変化しない場所に適しています — たとえば、選択後に表示されるボタンの場所です。

```html
<button type="button" class="invisible">保存</button>
```

### 指定した画面幅で表示する

`visible` は `invisible` をキャンセルします。幅クラスのプレフィックスは指定された幅から広い範囲で動作します。

```html
<div class="invisible md:visible">md幅で表示されます</div>
```

### invisible、hidden、sr-only の選び方

- `invisible` — 要素が表示されない場合、場所は保持されます。
- [`hidden`](/ja/utilities/layout/display/) — 要素は表示されず、スペースが存在しません。
- [`sr-only`](/ja/utilities/interactivity/sr-only/) — 視覚的に見えないが、スクリーンリーダーがその内容を読み取ることができます。

## 制限

- `invisible` スクリーンリーダーおよびキーボードから要素を非表示にします。その要素にフォーカスが当たらないです。
- 親要素に `invisible` が含まれる場合、その中の `visible` の後継要素は表示されます。
- ステートのプレフィックスは存在しません： `hover:visible` およびそのようなクラスは存在しません。

## 関連項目

- [要素の表示形式](/ja/utilities/layout/display/)
- [視覚的に隠すコンテンツ](/ja/utilities/interactivity/sr-only/)
- [不透明度](/ja/utilities/filters/opacity/)
