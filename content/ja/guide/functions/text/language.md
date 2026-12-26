---
title: "ページの言語"
description: "SF.language を使ってページ全体の言語を切り替え、任意の言語のコンポーネント文言を追加または変更します。"
---

# ページの言語

フレームワークのコンポーネントはページの言語で話します。 `SF.language` はスクリプトからこの言語を変更します — たとえば、言語のスイッチ（[言語の選択](/ja/smart/navigation/language/) はそのスイッチ自身で呼び出されます）— そして、フレームワークが知らない言語の単語をコンポーネントに追加したり、一つの単語を修正したりします（他の単語は再記載しません）。ページ上のコンポーネントは自身で再描画されます。

## 呼び出し

```js
SF.language.use('en');                                     // ページ全体の言語
SF.language.register('sf-pager', 'ja', {next: '次へ'});  // 文言を個別に変更
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| メンバー | 動作 |
|:---|:---|
| `current(node)` | ノード用の言語と地域（デフォルトでは `<html>`）。 |
| `use(language)` | ページ全体の言語を選び、それを `<html lang>` に書き込みます。 `use(null)` はマークアップの言語を返します。選択された言語を返します。 |
| `register(component, language, words)` | ある言語のコンポーネント内の単語を追加または置き換えます。既存の単語と結合されます。 `null` 追加された単語は削除されます。 |
| `registerAll(language, {コンポーネント: 語句})` | 多くのコンポーネントに対して同様です。 |
| `known(component)` | 追加された語彙を持つ言語。 |
| `components()` | 何かが追加されたコンポーネントです。 |
| `onChange(listener)` | 言語または単語の変更時に `listener` を呼び出します。関数を返します。 |
| `forget()` | 追加されたすべての内容と言語の選択を忘れてしまう。 |

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

最初の二つのボタンはページの言語を切り替えます。三つ目はページ送りの「次へ」に独自のラベルを登録します。操作のたびにページ送りが再描画され、ログに現在の言語が表示されます。

:::example {id="guide/functions/language" label="ページの言語" preview=sandbox log_console=true}
:::

## 個別のケース

- ページの言語は、選択よりも強い：自身の `lang` を持つブロックは自身の言語で話し、その後に `use()` です。
- 要素自体の属性から取得される語（たとえば、ページタブの `next-label`）は、言語や `register` にかかわらず変更されません。
- `register` でコンポーネントまたは言語を省略すると、`TypeError` が発生します。

## 関連項目

- [インターフェースの言語](/ja/guide/size-and-type/language/)：コンポーネントが言語と文言を決定する仕組み。
- [言語選択](/ja/smart/navigation/language/)：サイトに組み込める言語切り替え。
- [コンポーネントの文言](/ja/guide/functions/text/page-text/)：独自のコードからノードの言語で文言を取得する方法。
