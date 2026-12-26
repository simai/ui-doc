---
title: "コンポーネントの文言"
description: "SF.pageLanguage と SF.pageText を使って、ノードに適用される言語と、その言語のコンポーネント文言を取得します。"
---

# コンポーネントの文言

ページ上のコード——署名、メッセージ、プロジェクトコンポーネント——は、その周辺のフレームワークコンポーネントと同じ言語でなければならない。 `SF.pageLanguage(node)` はノードの動作言語を指定し、 `SF.pageText` はその言語のコンポーネント辞書から語を取得する。ページが `SF.language.register` で追加した語も考慮して、その言語の語を取得する。

## 呼び出し

```js
const WORDS = {ja: {empty: 'まだありません'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'ru'
SF.pageText(WORDS, 'empty', node);             // 'まだありません'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // shop-cart 用に追加した語句も使う
```

| 関数 | 戻り値 |
|:---|:---|
| `SF.pageLanguage(node)` | ノードに適用される言語を地域コードなしで返します（例：`ja`、`pt`）。`<html>` より下の最も近い `[lang]`、`SF.language.use()` で選択した言語、`<html lang>`、`en` の順に調べます。 |
| `SF.pageText(dictionary, key, node, component)` | ノードの言語で `key`。まず `component` に追加された単語（デフォルトではノードのタグ）を検索し、次に `dictionary` の単語を検索。その後、地域を除いた言語、そして英語で同様の処理を行う。 |

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

異なる `lang` を持つ二つの領域が、同じ辞書から同じキーの語句を取得します。ボタンを押すと `SF.language.register` で日本語の語句が上書きされ、該当する領域に反映されます。

:::example {id="guide/functions/page-text" label="コンポーネントの文言" preview=sandbox log_console=true}
:::

## 個別のケース

- 言葉はすべての言語に存在しません — キーそのものが返されます。
- `lang` テンポーラリーティーを介して検索される: スマート要素内のノードは、その要素が存在するブロックの言語を取得する。

## 関連項目

- [ページの言語](/ja/guide/functions/text/language/)：言語の選択と文言の追加。
- [インターフェースの言語](/ja/guide/size-and-type/language/)：コンポーネントが表示文言を探す順序。
