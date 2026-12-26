---
title: "行の高さ"
description: "行の高さを文字サイズの倍率またはスケールの値で指定します。"
---

# 行の高さ

クラス `line-*` は行の高さを定義します。名前付き値（`line-tight`、`line-relaxed`…）はフォントサイズに対する倍率で、数値（`line-1`…`line-12`）はテキストスケールの段階です。ヘッダーではテキストをより濃い感じに、長い段落ではより開放的な感じに使うためにこれらを使用します。

## 使用例

### 倍率

フォントサイズが大きくなるにつれて、マージンが増加します。背景は行の高さを表示します。

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### スケール

スケールの段階は、フォントサイズとは無関係に行の高さを定義します。

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### 画面幅

表示ウィンドウの幅を変更： `md` 列から開始して、行の幅が自由になります。

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:line-1/4`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem; 幅 lg 以上： var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; 幅 lg 以上： var(--sf-b6)` |
| `--sf-text--height-1/2` | `1rem; 幅 lg 以上： 1.25rem` |
| `--sf-text--height-1` | `var(--sf-c0); 幅 lg 以上： var(--sf-c2)` |
| `--sf-text--height-2` | `var(--sf-c2); 幅 lg 以上： var(--sf-c4)` |
| `--sf-text--height-3` | `var(--sf-c2); 幅 lg 以上： var(--sf-c8)` |
| `--sf-text--height-4` | `var(--sf-c4); 幅 lg 以上： var(--sf-d0)` |
| `--sf-text--height-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-text--height-6` | `var(--sf-c8); 幅 lg 以上： var(--sf-d3)` |
| `--sf-text--height-7` | `var(--sf-d0); 幅 lg 以上： var(--sf-d5)` |
| `--sf-text--height-8` | `var(--sf-d2); 幅 lg 以上： var(--sf-d8)` |
| `--sf-text--height-9` | `var(--sf-d3); 幅 lg 以上： var(--sf-e0)` |
| `--sf-text--height-10` | `var(--sf-d5); 幅 lg 以上： var(--sf-e2)` |
| `--sf-text--height-11` | `var(--sf-d6); 幅 lg 以上： var(--sf-e3)` |
| `--sf-text--height-12` | `var(--sf-d8); 幅 lg 以上： var(--sf-e5)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-text--height-1\/4)`。

## 使い方

| クラス | 倍率 | 使用箇所 |
|:---|:---|:---|
| `line-none` | 1 | 1行：アイコン、数字、ボタン |
| `line-tight` | 1,25 | 大きな見出し |
| `line-snug` | 1,375 | サブタイトル |
| `line-normal` | 1,5 | 通常のテキスト |
| `line-relaxed` | 1,625 | 長い段落 |
| `line-loose` | 2 | 珍しいテキスト、余裕のあるサブタイテル |

サイズクラス `text-*` は行の高さをサイズとともに設定します。ステップ `line-*` は同じ番号を持つため、 `text-*` と同じ行の高さを提供します。

```html
<h1 class="text-10 line-tight">複数行のヘッダー</h1>
<p class="line-relaxed measure">記事の長い段落…</p>
```

## 制限

- `text-*` および `line-*` は、カスケードの1つのレイヤー内で `line-height` を定義し、同等の特異性においては後に有効に設定されたルールが優先されます。密な行のヘッダーには `title-*` または `text-* heading` がより信頼性があります。
- スケールには一致する段階があります： `line-1/3` と `line-1/2`、 `line-2` と `line-3` は同じ行高を持ちます。

## 関連項目

- [文字サイズ](/ja/utilities/typography/text-size/)
- [見出しのサイズ](/ja/utilities/typography/title-size/)
- [タイポグラフィ](/ja/guide/size-and-type/typography/)
