---
title: "表示設定"
description: "SF.displaySettings を使うと、ユーザーがサイトで選んだ文字サイズ、配色、間隔、画像、動きの設定を各ページに適用できます。"
---

# 表示設定

人間はサイトを別の形で表示してほしいと要求できます：テキストを大きく、別の色のテーマ、より広い間隔、画像なし、動きなし。 `SF.displaySettings` はこのブラウザでその選択を保存し、各ページに適用します — ページに設定パネルがあるかどうかに関係なく。サーバーに何のデータも送信しません。

## 呼び出し

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // 現在適用されている表示設定
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // サイトの標準表示に戻す
```

| メンバー | 動作 |
|:---|:---|
| `read()` | ブラウザーから人を選び、その人がいない場合は、ページに表示されているものを使う。 |
| `current()` | 現在表示されている設定: それらは `<html>` の属性から読み取られます。 |
| `write(settings)` | ブラウザでの選択を記憶し、すぐにそれを表示します。不明なフィールドおよび値は無視されます。 |
| `reset()` | 通常のサイトビューを返すとともに、選択を忘れる。 |
| `subscribe(listener)` | 選択が変更されたときに `listener(settings)` を呼び出します。サイトの他のタブでも変更が発生した場合を含みます。解除関数を返します。 |
| `reducedMotion()` | `true`、移動がデバイスまたはこのサイト上の人物を削除することを要求した場合。 |
| `forcedColors()` | `true`、色はシステムが設定しています（Windowsのコントラストテーマの場合）。 |
| `installSkipLink(doc?)` | 「コンテンツへ移動」のリンクを存在しない場合に設定します。 |
| `storageKey` | ブラウザストレージのキー： `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | 許容されるスキーマ、テキストサイズの段階、デフォルト値。 |

## フィールド

| フィールド | 値 | `<html>` の属性 |
|:---|:---|:---|
| `scheme` | `''`（サイトの色），`black-on-white`，`white-on-black`，`yellow-on-black`，`blue-on-sky`，`brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200` — ブラウザのテキストサイズに対するパーセント | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

デフォルト値の属性は設定されません。属性はコアスタイルを読みますので、サーバーが送信したページは最初のレンダリング時点でその属性がすでに設定されています。ブラウザでユーザーが選択する影響が強いです。`<html>`

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

ボタンは選択を `write()` で記録します。「標準版」は `reset()` を呼び出します。テキストの下にある行は `current()` を表示し、ログは `subscribe` の呼び出しから構成されます。サンプルのフレームにはブラウザのストレージが存在しないため、選択は再読み込みまで保持されます。

:::example {id="guide/functions/display-settings" label="スクリプトによる表示設定" preview=sandbox log_console=true}
:::

## 個別のケース

- メイン領域があり、独自のスキップリンクがないページでは、Core が `<body>` の先頭に「本文へ移動」リンクを挿入します。`<html data-sf-skip-link="off">` を指定すると無効になります。
- ブラウザストレージが利用できない場合、ページを離れるまで選択が有効です。
- 視覚障害者用のバージョンスキーマの以前の名前（`white`、`black`、`yellow`、`blue`、`green`）は、2027-01-01まで最近のものとして読み取られ、`SF.deprecations`に記録されます。
- 設定は、サイトがどのかのアクセシビリティ基準に準拠していることを意味しません。

## 関連項目

- [アクセシビリティ](/ja/guide/accessibility/)：SIMAI Framework のアクセシビリティ機能、標準、表示設定パネル。
- [表示設定の保存](/ja/guide/functions/person/preferences/)：表やリストの表示を保存する方法。
