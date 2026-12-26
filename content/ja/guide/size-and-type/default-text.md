---
title: "既定のテキスト"
description: "クラスを指定していないテキストにコアが適用するフォント、段落や見出しの余白、役割ごとのサイズと変数を説明します。"
---

# 既定のテキスト

クラスを指定しなくてもコアのスタイルが適用されます。`body` は変数からフォント、文字サイズ、行の高さを取得し、段落とリストには下マージン、`h1`～`h6` にはそれぞれの見出しの役割が適用されます。プロジェクト全体で本文を変えるには、要素の規則を上書きする代わりにこれらの変数を調整します。

## 使いどころ

クラスを指定していないテキストが期待した表示にならない場合や、すべてのページのフォント、見出しの太さ、段落間の余白をまとめて変更する場合に参照してください。用途に応じて役割を選ぶ方法は[タイポグラフィ](/ja/guide/size-and-type/typography/)で説明します。

## テキストの変数

`body` は書体、文字サイズ、行の高さ、ウェイト、フォントファミリー、字間の6つの変数を参照します。内側の要素は、自身で指定していない値を継承します。

| 変数 | デフォルト値 | 用途 |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | 本文の文字サイズ |
| `--sf-text--height` | `var(--sf-text--height-1)` | 本文の行の高さ |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | 本文のフォントファミリー |
| `--sf-text--weight` | `400` | 本文のフォントウェイト |
| `--sf-text--style` | `inherit` | 書体（標準／イタリック） |
| `--sf-text--tracking` | `inherit` | 字間 |
| `--sf-heading--family` | 本文と同じフォントのリスト | 見出しのフォントファミリー |
| `--sf-heading--weight` | `700` | 見出しのフォントウェイト |
| `--sf-display--family` | 本文と同じフォントのリスト | 大きな表示文字のフォントファミリー |
| `--sf-display--weight` | `300` | 大きな表示文字のフォントウェイト |

見出しと大きなテキストのファミリー — 各自の値を持つ独立した変数であり、テキストファミリーへの参照ではありません。プロジェクトがフォントを変更する場合、すべての3つを設定してください。

文字の高さと行高は適応的です： `--sf-text--size-1` と `--sf-text--height-1` はスクリーンの幅に応じて自動的に変化し、レイアウトに条件を設けず、幅の広い画面ではテキストが自然に大きくなります。

## テキストの余白

段落、リスト、表、引用、見出しの間隔は余白の変数で決まります。各段階の値は[余白](/ja/guide/size-and-type/spacing/)を参照してください。

| 要素 | 上 | 下 |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

`--sf-text--space-bottom` と `--sf-heading--space-bottom` は `--sf-content--space-text` に等しく、 `--sf-heading--space-top` は `--sf-content--space-section` です：セクションのタイトルの前に与えられるインデントは、段落間のインデントよりも大きいです。

## テキストの役割

役は、キーブーと行の高さを1つのクラスで定義します。ヘッダー `h1`–`h6` はクラスなしで役を設定し、その他の役はクラスで設定します。

| クラスまたはタグ | 文字サイズ | 行の高さ |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

完全な名前の `.sf-…` クラスはフォントファミリーとウェイトも設定します。見出しと大きな表示文字にはそれぞれ専用の変数を、`body` と `label` には本文のファミリーとウェイト `400` を使います。`body` には段落の下マージンも付きます。短い `.text-*`、`.label-*` クラスは文字サイズと行の高さだけを変更し、ファミリーとウェイトは継承します。

大きなテキストには、コアに短い名前があります： `.display1` … `.display6` および `.d1` … `.d6` は `.sf-display-1` … `.sf-display-6` に等しいです。

役割の変数は、共通の段階から値を取得します。

| 役割 | 文字サイズ | 行の高さ |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([ヘッダーの階段](/ja/guide/size-and-type/typography/#見出しの段階)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

役割のクラスには画面幅や状態のプレフィックスを付けたバリエーションはありません。幅に応じた変化はスケール変数で定義済みです。広い画面では見出し、大きな表示文字、`body` の文字が自動で大きくなり、`label` は同じサイズを保ちます。

## 使用例

クラスのない本文と、役割を明示したテキストを同じ画面で比較できます。

:::example {id="guide/fundamentals/default-text" label="クラスなしの本文と役割別のテキスト"}
:::

全プロジェクトにおける見出しのフォントと重みの変更 — 数個の変数で `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

要素の役割（ヘッダーでない場合）:

```html
<p class="sf-h-4">カードの副見出し</p>
<span class="text-1/4">昨日更新</span>
```
