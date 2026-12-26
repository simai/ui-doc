---
title: "フォントファミリー"
description: "テキストのフォントをサンセリフ、セリフ、等幅の各スタックに切り替えます。"
---

# フォントファミリー

クラス `sans`、`serif` および `mono` はテーマトークンを通じてフォントファミリーを定義します。バイトごとの比較が必要なコード、識別子、および数字には `mono` を、本質的な見た目を求めるテキストには `serif` を使用してください。

## 使用例

各サンプルの上に、そのサンプルで使用したクラス名を示しています。

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace` |

## 使い方

各クラスは自身のトークンを読みます： `--sf-sans`、 `--sf-serif`、 `--sf-mono`。 トークンとはフォントのリストです。ブラウザーは最初にインストールされたフォントを選びます。

```html
<p>ビルドチーム：<code class="mono">npm run build</code></p>
<blockquote class="serif italic">書籍風の引用。</blockquote>
```

すべてのそのような場所に公式フォントを適用するには、テーマのプロジェクトでトークンを再定義します。

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## 制限

- ページのメインフォントはテーマ（`--sf-text--family`）を決めるもので、クラス（`sans`）ではない： `sans`はシステムフォントを採用し、他のテキストのフォントと異なる場合があります。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [タイポグラフィ](/ja/guide/size-and-type/typography/)
- [変数一覧](/ja/guide/colour/all-tokens/)
