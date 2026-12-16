---
title: "字下げ"
description: "余白のスケールを使い、段落の最初の一行を字下げします。"
---

# 字下げ

段落の最初の行のインデントを定義するクラス `indent-*` は、段落をインデントで区別する文書（記事、契約、書籍など）において、そのテキスト全体に適用されます。

## 使用例

各サンプルの上に、そのサンプルで使用したクラス名を示しています。

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 幅 lg 以上： var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d0)` |

## 使い方

インデントは、外側および内側のインデントと同じスケールから取得されます。 `--sf-space-*` 1つのインデントを削除します — たとえば、ヘッダー後の最初の段落のインデント。 `indent-0`

```html
<article>
  <p class="indent-0">最初の段落には字下げがありません。</p>
  <p class="indent-3">次の段落には最初の一行に字下げがあります。</p>
</article>
```

## 制限

- `indent-2` および `indent-3` は同じ余白をもつ：トークン `--sf-space-2` および `--sf-space-3` は等しい。
- 字下げは行頭から測ります。右から左に書く文書では右端からです。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [マージン](/ja/utilities/indents/margin/)
