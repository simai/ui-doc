---
title: "外部から受け取った HTML"
description: "SF.sanitizeHtml と SF.safeHref を使い、サーバー応答、メッセージ、アシスタントの出力からスクリプト、イベントハンドラー、危険なリンクを除いて HTML を挿入します。"
---

# 外部から受け取った HTML

サイト自体から来ないHTML（サーバーの応答、ユーザーのメッセージ、AIアシスタントの応答など）は、 `SF.sanitizeHtml` を通してページに挿入されます。この関数は、段落、リスト、強調、コード、テーブル、および安全なリンクを残し、スクリプト、イベントハンドラー、スタイル、または外部コードをロード・実行できる要素はすべて削除します。 `SF.safeHref` は、リンクのURLを残すことができるかどうかを判断します。

## 呼び出し

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // 許可する要素をさらに限定
SF.sanitizeHtml(html, {codeLanguage: true});                    // <code> の language-* クラスを保持
SF.safeHref('https:// URL または null
```

| パラメーター | 動作 |
|:---|:---|
| `html` | HTML文字列です。文字列または空の文字列は、空のフレグメントを生成します。 |
| `elements` | 許可された要素の、より限定的なリスト。禁止された要素を返すことはできません。 |
| `codeLanguage` | `true` は `<code>` に一つのクラス `language-*` を適用します。デフォルトでは無効です。 |
| `document` | フラグメントを生成するドキュメントです。デフォルトではページのドキュメントです。 |

`SF.sanitizeHtml` は `DocumentFragment` を返します。それを `append` または `replaceChildren` で挿入します。`SF.safeHref(url)` は、それが `http:`、 `https:`、 `mailto:`、またはサイトのルートパス（`/docs/a`）の場合、アドレスを返します。それ以外の場合は `null` を返します。

## 保持される内容

- **要素：** `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **コンテンツと共に削除されます**: `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button` およびその他の読者にとってテキストでないコンテンツを持つ要素。
- **展開される:** その他の要素（`div`、`span`、`h1`、`b`）は、自身のテキストおよび子要素で置き換えられます。
- **属性**は、すべて削除され、リンク（ `SF.safeHref` が残した場合を除く）に限り `href`、テーブルのセルに限り `colspan`、 `rowspan`、 `scope` が残されます。各残されたリンクは、 `rel="noopener noreferrer nofollow"` で新しいタブで開かれます。

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

フィールドには HTML でスクリプト、イベントハンドラー、画像、リンクが含まれます `javascript:`。ボタンを押すと、その内容がクリアされ、下に挿入されます。ログにはその結果が記録されます。

:::example {id="guide/functions/sanitize-html" label="外部から受け取った HTML" preview=sandbox log_console=true}
:::

## 個別のケース

- 解析は何も実行しません：行は `<template>` で読み込まれ、スクリプトもロードもハンドラーも、クリアの瞬間を除いて反応しません。
- アドレスが `SF.safeHref` を通らなかったリンクは、そのテキストを維持します。 `//host` および `/\host` は外部サイトに転送され、通過しません。
- サイトのHTMLを整理する必要はありません。外部から来たものだけを整理すべきです。

## 関連項目

- [URL を指定してページに埋め込む](/ja/smart/content/include/)：サイト独自のマークアップを挿入する方法。
- [要素の作成](/ja/guide/functions/loading/create/)：スクリプトで要素の内容を設定する方法。
