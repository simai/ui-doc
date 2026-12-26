---
title: "見出しのサイズ"
description: "任意の要素に、見出し用の文字サイズと詰まった行の高さを適用します。"
---

# 見出しのサイズ

`title-1` ～ `title-12` は文字サイズを指定するユーティリティです。対応する `text-*` と同じ文字サイズを使い、複数行の大きな文字に合うよう行の高さを詰めます。`title-7` ～ `title-12` は `h1` より大きく、バナーやファーストビュー向けです。文字サイズ以外にも書体、太さ、余白を含めて見出しと同じ外観にするには、`sf-h-1` ～ `sf-h-6` を使います。

## 使用例

### スケール

左のラベルがサンプルのクラス名です。

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### 本文の文字サイズとの比較

同じフォントサイズ。 `title-5` の行は密に並んでいる。

:::example {id="utilities/typography/title-size-compare" label="text-5 および title-5"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4); 幅 lg 以上： var(--sf-b6)` |
| `--sf-title--height-1` | `var(--sf-b6); 幅 lg 以上： var(--sf-b8)` |
| `--sf-text--size-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-title--height-2` | `var(--sf-b8); 幅 lg 以上： var(--sf-c2)` |
| `--sf-text--size-3` | `var(--sf-b8); 幅 lg 以上： var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); 幅 lg 以上： var(--sf-c4)` |
| `--sf-text--size-4` | `var(--sf-c0); 幅 lg 以上： var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-text--size-5` | `var(--sf-c1); 幅 lg 以上： var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); 幅 lg 以上： var(--sf-c8)` |
| `--sf-text--size-6` | `var(--sf-c2); 幅 lg 以上： var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); 幅 lg 以上： var(--sf-d0)` |
| `--sf-text--size-7` | `var(--sf-c4); 幅 lg 以上： var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-text--size-8` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); 幅 lg 以上： var(--sf-d4)` |
| `--sf-text--size-9` | `var(--sf-c8); 幅 lg 以上： var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-text--size-10` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); 幅 lg 以上： var(--sf-d9)` |
| `--sf-text--size-11` | `var(--sf-d1); 幅 lg 以上： var(--sf-d8)` |
| `--sf-title--height-11` | `var(--sf-d3); 幅 lg 以上： var(--sf-e0)` |
| `--sf-text--size-12` | `var(--sf-d2); 幅 lg 以上： var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); 幅 lg 以上： var(--sf-e2)` |

## 使い方

`h1` ～ `h6` には既定のサイズがあります。`h1` は `title-6`、`h2` は `title-5`、`h3` は `title-3`、`h4` は `title-2`、`h5` と `h6` は `title-1` 相当です（[見出しの段階](/ja/guide/size-and-type/typography/#見出しの段階)）。見出しのレベルは文書構造に合わせて選んでください。他のレベルと同じ外観が必要なら `sf-h-1` ～ `sf-h-6` を使います。`title-*` はサイズと行の高さだけを変更します。例えば、バナーの見出しを大きく表示できます。

```html
<h2 class="title-8 weight-bold">লেন্দিংでのセクションのタイトル</h2>
<p class="sf-h-3">レベル 3 の見出しと同じ見た目のキャプション</p>
```

行の高さと行のサイズ `h1` … `h6` は、トークン `--sf-heading-{N}--size` と `--sf-heading-{N}--height` を定義します。テーマでこれらを再定義することで、プロジェクト全体の見出しを変更できます。基本スタイルから提供されるクラス `sf-h-1` … `sf-h-6` は、要素にそのレベルに応じた見出しの外観を提供します。サイズ、フォント、太さ、余白が含まれます。

## 制限

- クラスは見た目だけを変更します。スクリーンリーダーが読み取る場合、ヘッダーはタグ `h1` … `h6` であり、クラスではありません。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [文字サイズ](/ja/utilities/typography/text-size/)
- [行の高さ](/ja/utilities/typography/line-height/)
- [タイポグラフィ](/ja/guide/size-and-type/typography/)
