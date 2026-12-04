---
title: "要素の準備完了を待つ"
description: "SF.whenDefined は、ページ内のスマート要素が定義され、スクリプトから操作できるようになるのを待つ Promise です。"
---

# 要素の準備完了を待つ

マークアップ内のスマートエレメントはすぐに動作しません。まず、ローダーがそのコードをロードします。`SF.whenDefined` はそのタイミングを待ち、その時点でエレメントにプロパティとメソッドが存在します。関数はフレームワークの短い名前とパッケージ内のエレメントの完全な名前を受取り、すぐに複数のタグを待ちます。

## 呼び出し

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| 引数 | 受け取る値 |
|:---|:---|
| タグ | 文字列、文字列の配列、または複数の文字列を連続して記述。短い名前（`input-date`）はフレームワークの要素（`sf-input-date`）を意味する。パッケージ内の要素の完全な名前（`shop-catalog`）は、パッケージのルールがその名前を使用する場合、そのまま保持される。 |

約束は、タグの完全な名前の配列とともに、その順序を保ちます — 1つのタグの場合も含みます。引数が指定されていない場合は、すぐに空の配列で実行されます。

## 利用可能になるタイミング

ローダー: イベント `sf-loader-init` が発生した後、 `SF.Loader` と共に。 [`await SF.ready`](/ja/guide/functions/loading/ready/) を介してそれを待機してください。

## 使用例

メトリクスカードのレイアウトでは、ローダーがそのカードをロードした時点で約束が成立し、サンプルは要素の値を読み取る。2つ目のボタンはページに存在しないタグを待ち続け、3秒後にはログが「応答はまだ存在しない」と表示する。

:::example {id="guide/functions/when-defined" label="要素の準備完了を待つ" preview=sandbox log_console=true}
:::

## 個別のケース

- `SF.whenDefined` 何もロードしません。マークアップに存在しないタグに対しての約束は、誰もロードしていませんので、決して実行されません。このような要素に対しては、[`SF.Loader.ensure()`](/ja/guide/functions/loading/loader/) または [`SF.createAsync()`](/ja/guide/functions/loading/create/) を使用してください。
- 定義済み — まだ描画されていません。サイズやコンテンツを読むには、定義後には `await element.whenRendered()`（[準備完了の待ち](/ja/guide/smart-components/page/#準備完了を待つ)を参照）まで待つ必要があります。
- パッケージのタグは、ルールがまだ到着していません。両方の名前（`shop-catalog` および `sf-shop-catalog`）で待ちます。定義されたもののうち、最初に定義されたものが実行されます。
- パッケージの規則がないプロジェクト独自のタグ（`project-greeting`）は、`customElements.whenDefined('project-greeting')` で定義を待ちます。`SF.whenDefined` は規則のない名前を Framework のタグ名として解釈します。

## 関連項目

- [Loader の仕組み](/ja/guide/connection/loader/#loader-のイベント)：API が利用可能になるタイミング。
- [ページでの利用](/ja/guide/smart-components/page/)：スマート要素のプロパティ、メソッド、イベント。
