---
title: "重ね合わせコンテキスト"
description: "要素に独立した重ね合わせコンテキストを作り、内部で色を合成しても外部の背景に影響しないようにします。"
---

# 重ね合わせコンテキスト

クラス `isolate` は `isolation: isolate` を定義します。この要素は重ね合わせのコンテキストを生成し、その子要素はそのコンテキスト内で `z` 軸に沿ってマージされ、並べられます。グループ内のマージを制限したい場合、および `z-index` 子要素がページレイヤーと競合しないようにしたい場合に、`mix-blend-*`([/ru/utilities/filters/mix-blend-mode/](/ja/utilities/filters/mix-blend-mode/)) と共に使用します。

## 使用例

両方のサンプルでは、 `mix-blend-multiply` のブロックは色付きの背景を持つグループ内に位置しています。サンプルの上部のラベルは、グループに属するクラスを示しています。そのクラスが特別なコンテキストを持たない場合、ブロックは外部の背景と混じり、 `isolate` の場合、混じりません。

:::example {id="utilities/layout/isolation" label="isolation-auto および isolate"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:isolate`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 色の合成範囲を制限する

混合レイヤーの最も近い共通の親要素に `isolate` を設定します。グループ内ではレイヤー同士が相互に混ざり合い、グループの背景は変更されません。

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">グループ内でのみ混じり合うです</div>
  </div>
</div>
```

### z-index の適用範囲を制限する

`isolate` 内の要素の[`z-index`](/ja/utilities/layout/z-index/)の子要素同士で値が比較されます。 `isolate` のカード内のスライドは、ページのポジションされたヘッダーを上回ることなく、 `z-index` が大きくなってもそのようなことは起こりません。

### 既定の動作に戻す

`isolation-auto` デフォルト値を返します。たとえば、スクリーンの一部では:

```html
<div class="isolate md:isolation-auto"></div>
```

## 制限

- 重なりのコンテキストは、他のプロパティも生成します： `opacity` 1より小さい、 `transform`、 `filter`、 `position` と `z-index`。 この要素において `isolation-auto` コンテキストは削除しません。
- `auto` — 2つ目の名前 `isolation-auto` で同じ値です。`isolation-auto` を書きます: 短い名前は、どのプロパティを変更するかを示しません。
- 状態のプレフィックスは存在しません。

## 関連項目

- [色の合成](/ja/utilities/filters/mix-blend-mode/)
- [Z 軸上の重なり順](/ja/utilities/layout/z-index/)
