---
title: "フォントの太さ"
description: "フォントの太さを 100～900 のスケールまたは親要素からの相対値で指定します。"
---

# フォントの太さ

クラスは文字の太さを定義します： `weight-1` … `weight-9` は 100 から 900 のスケールで、 `regular` および `bold` は通常と太字、 `lighter` および `bolder` は親要素より少し細くまたは太くします。ヘッダー、強調表示、およびサブテキストに使用してください。

## 使用例

### スケール

各サンプルの上に適用したクラスを示しています。太さの違いが見えるかどうかは、フォントがその太さに対応しているかどうかによります。

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### 名前付きの値と相対値

`bolder` および `lighter` は、親要素に対して厚さを変更します。

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### 画面幅とホバー

ビューの幅を変更してください：幅が `md` 以上になると、最初のサンプルが太字になります。2番目のサンプルにカーソルを合わせてください。

:::example {id="utilities/typography/font-weight-conditions" label="および hover:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は`hover:`。例：`sm:weight-regular`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## 使い方

| クラス | 太さ |
|:---|:---|
| `weight-3` | 300、細かい — 大きな数字と見出し |
| `weight-4`, `regular` | 400、通常のテキスト |
| `weight-5` | 500：平均 — サイン、ボタン |
| `weight-6` | 600、太字 — サブタイトル |
| `weight-7`, `bold` | 700, フォントを太く — ヘッダー、強調 |

```html
<h2 class="weight-6">サブタイトル</h2>
<p>合計：<span class="weight-7">12 400 ₽</span></p>
```

1つのロールに対しては、インターフェイス全体で1段階の深さを維持してください。太さとサイズの組み合わせが階層を定義します。

## 制限

- ブラウザーは、フォントに存在するだけのスタイルを表示します。フォントに中間の段階が存在しない場合、最も近い段階に一致します。
- `hover:` テキストの太さとそれに伴う幅を変更します。隣接する要素がずれることもあります。

## 関連項目

- [タイポグラフィ](/ja/guide/size-and-type/typography/)
- [文字サイズ](/ja/utilities/typography/text-size/)
