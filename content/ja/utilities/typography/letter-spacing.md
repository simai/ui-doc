---
title: "字間"
description: "文字と文字の間隔を詰める、または広げます。"
---

# 字間

クラス `tracking-*` は文字間の間隔を定義します。小文字のサインでは間隔を広く、大きな見出しでは間隔を縮めてください。通常の間隔はあまりにもゆるいように見えます。

## 使用例

各サンプルの上に、そのサンプルで使用したクラス名を示しています。

:::example {id="utilities/typography/letter-spacing" label="トレーキングスケール"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## 使い方

`em` で指定されているため、フォントサイズとともに増加します。

```html
<p class="uppercase tracking-wider text-1/2">セクション</p>
<h1 class="text-12 tracking-tight">大きな見出し</h1>
```

`tracking-no-tracking` はゼロインターバルを設定します — たとえば、親から継承されたトラッキングをキャンセルする場合です。

## 制限

- 長いテキストにおける稀なトラッキングは、単語全体を読むのを妨げます。サイン用にのみ使用してください。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [文字装飾](/ja/utilities/text-formatting/text-formatting-text/)
- [文字サイズ](/ja/utilities/typography/text-size/)
