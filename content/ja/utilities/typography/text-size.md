---
title: "文字サイズ"
description: "文字サイズと行の高さを共通の文字サイズスケールで指定します。"
---

# 文字サイズ

クラス `text-*` はテキストスケール `text-1/4` … `text-12` に基づき、フォントサイズと行高を1つのクラスで定義します。 `text-1` は通常のテキストサイズに相当します。

## 使用例

### 文字サイズのスケール

左のラベルがサンプルのクラス名です。

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### 見出し

クラス `heading` と共に `text-1` … `text-12` は、同じ段階のヘッダーのより緻密な高さに、行の高さを置き換えます。

:::example {id="utilities/typography/text-size-heading" label="text-6 および text-6 heading"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem; 幅 lg 以上： var(--sf-b0)` |
| `--sf-text--height-1/4` | `0.75rem; 幅 lg 以上： var(--sf-b2)` |
| `--sf-text--size-1/3` | `0.75rem; 幅 lg 以上： var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; 幅 lg 以上： var(--sf-b6)` |
| `--sf-text--size-1/2` | `0.75rem; 幅 lg 以上： 0.875rem` |
| `--sf-text--height-1/2` | `1rem; 幅 lg 以上： 1.25rem` |
| `--sf-text--size-1` | `var(--sf-b4); 幅 lg 以上： var(--sf-b6)` |
| `--sf-text--height-1` | `var(--sf-c0); 幅 lg 以上： var(--sf-c2)` |
| `--sf-text--size-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-text--height-2` | `var(--sf-c2); 幅 lg 以上： var(--sf-c4)` |
| `--sf-text--size-3` | `var(--sf-b8); 幅 lg 以上： var(--sf-c2)` |
| `--sf-text--height-3` | `var(--sf-c2); 幅 lg 以上： var(--sf-c8)` |
| `--sf-text--size-4` | `var(--sf-c0); 幅 lg 以上： var(--sf-c4)` |
| `--sf-text--height-4` | `var(--sf-c4); 幅 lg 以上： var(--sf-d0)` |
| `--sf-text--size-5` | `var(--sf-c1); 幅 lg 以上： var(--sf-c6)` |
| `--sf-text--height-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-text--size-6` | `var(--sf-c2); 幅 lg 以上： var(--sf-c8)` |
| `--sf-text--height-6` | `var(--sf-c8); 幅 lg 以上： var(--sf-d3)` |
| `--sf-text--size-7` | `var(--sf-c4); 幅 lg 以上： var(--sf-d0)` |
| `--sf-text--height-7` | `var(--sf-d0); 幅 lg 以上： var(--sf-d5)` |
| `--sf-text--size-8` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-text--height-8` | `var(--sf-d2); 幅 lg 以上： var(--sf-d8)` |
| `--sf-text--size-9` | `var(--sf-c8); 幅 lg 以上： var(--sf-d4)` |
| `--sf-text--height-9` | `var(--sf-d3); 幅 lg 以上： var(--sf-e0)` |
| `--sf-text--size-10` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-text--height-10` | `var(--sf-d5); 幅 lg 以上： var(--sf-e2)` |
| `--sf-text--size-11` | `var(--sf-d1); 幅 lg 以上： var(--sf-d8)` |
| `--sf-text--height-11` | `var(--sf-d6); 幅 lg 以上： var(--sf-e3)` |
| `--sf-text--size-12` | `var(--sf-d2); 幅 lg 以上： var(--sf-e0)` |
| `--sf-text--height-12` | `var(--sf-d8); 幅 lg 以上： var(--sf-e5)` |
| `--sf-title--height-1` | `var(--sf-b6); 幅 lg 以上： var(--sf-b8)` |
| `--sf-title--height-2` | `var(--sf-b8); 幅 lg 以上： var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); 幅 lg 以上： var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); 幅 lg 以上： var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); 幅 lg 以上： var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); 幅 lg 以上： var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); 幅 lg 以上： var(--sf-d9)` |
| `--sf-title--height-11` | `var(--sf-d3); 幅 lg 以上： var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); 幅 lg 以上： var(--sf-e2)` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-text--size-1\/4)`。

## 使い方

テキストスケールの段階：

| クラス | 使用箇所 |
|:---|:---|
| `text-1/4` … `text-1/2` | 小さなサブテキスト、カウンター、註解 |
| `text-1` | 通常のテキスト |
| `text-2` … `text-4` | 大きなテキスト、サブヘッダー |
| `text-5` … `text-8` | ヘッダー |
| `text-9` … `text-12` | ビューティーの大きな見出しと数字 |

見出しのサイズ、行高、太さは一緒に設定すると便利です。

```html
<h2 class="text-6 heading weight-bold">セクションの見出し</h2>
<p class="text-1">通常のテキスト。</p>
<span class="text-1/2 color-on-surface-variant">ラベル</span>
```

プロジェクト全体のスケールのサイズを変更するには、テーマ内のトークン `--sf-text--size-*` および `--sf-text--height-*` を再定義してください。

## 制限

- `text-*` にはスクリーン幅のプレフィックスはありません： `md:text-6` は存在しません。
- `text-1/3` および `text-1/2` は同じサイズおよび行高を持ちます。
- `text-*` および `line-*` は、カスケードの1つのレイヤー内で `line-height` を定義します。組み合わせた場合、後ろに接続されたルールが優先されます。

## 関連項目

- [見出しのサイズ](/ja/utilities/typography/title-size/)
- [行の高さ](/ja/utilities/typography/line-height/)
- [タイポグラフィ](/ja/guide/size-and-type/typography/)
- [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール)
