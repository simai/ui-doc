---
title: "リストマーカーの位置"
description: "リストマーカーをテキスト領域の外側または内側に配置します。"
---

# リストマーカーの位置

クラスは、リストのマーカーがテキスト領域の外（`list-outside`）か内（`list-inside`）に位置するかを定義します。左にマージンがない狭いブロック内でリストが表示される場合に `list-inside` を使用します。

## 使用例

背景はリストの領域を表示します。 `list-inside` マーカーは最初の行に含まれ、移動された行はマーカーの下に開始されます。

:::example {id="utilities/typography/list-style-position" label="list-outside および list-inside"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

デフォルトではマーカーは外側にあり、それに隣接する `ul` にはそのマーカーの下に余白があります。 `list-inside` の余白は削除できます。

```html
<ul class="list-inside p-0">
  <li>狭いカラム内の項目</li>
</ul>
```

## 制限

- `list-inside` が移された行はマーカーの下に開始され、テキストの下にはなりません。長さの長い項目については `list-outside` を残してください。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [リストマーカーの種類](/ja/utilities/typography/list-style-type/)
