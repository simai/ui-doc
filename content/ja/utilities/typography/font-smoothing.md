---
title: "フォントのアンチエイリアス"
description: "macOS のフォントのアンチエイリアスを、グレースケールまたはシステム既定に設定します。"
---

# フォントのアンチエイリアス

クラスはmacOSブラウザーでのフォントスムージングを定義します。明るいテキストに暗い背景を使用する場合、 `antialiased` を使用してください。グレーのトーンでスムージングを行うと、より細く見え、ぼやけずに見えます。

## 使用例

同じ白いテキストが濃い背景上に表示される。macOSブラウザーでは違いが確認できるが、他のシステムではサンプルが一致している。

:::example {id="utilities/typography/font-smoothing" label="アンチエイリアスとスムージング"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

`antialiased` はグレースケールスムーユーを含み、`smoothing` はブラウザーが選ぶ方法を返す。クラスは継承されるため、コンテナーに適用される。たとえば、暗いパネルに適用する。

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## 制限

- 性質 `-webkit-font-smoothing` および `-moz-osx-font-smoothing` は macOS でのみ有効です。Windows、Linux、iOS および Android では、クラスの動作は変わりません。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [フォントの太さ](/ja/utilities/typography/font-weight/)
