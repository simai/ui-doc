---
title: "必要な機能をオンデマンドで読み込む"
description: "SF.Loader を使って、マークアップにない要素を読み込み、クラスベースのコンポーネントの準備を待ち、ページの一部を監視します。"
---

# 必要な機能をオンデマンドで読み込む

Loaderは、マーカー内でコンポーネントを自動検出し、そのコードをロードします。要素がマーカーから出現しない場合（例：後の追加で表示されるメニュー、編集ウィンドウ内のエディタなど）には、 `SF.Loader` 事前にその要素をロードし、存在するか否かを通知します。また、コンポーネントがクラスで登録された時点で、そのコンポーネントのオブジェクトを提供し、要素がコンテンツを描画するブロックとしてページを読み取ります。

## 呼び出し

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* コンポーネントのクラスまたはオブジェクト */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| メンバー | 動作 |
|:---|:---|
| `ensure(tags, {timeout})` | `tags` に指定した要素のコードを読み込みます。文字列または配列で指定でき、短縮名 `input-date` は `sf-input-date` を意味します。Promise は定義済みと未定義のタグを `{ready, missing}` で返します。待ち時間は `timeout` ミリ秒（既定は 3000）、`Infinity` で無期限です。Promise は拒否されず、定義済みのタグは追加の読み込みを必要としません。 |
| `ready(name, callback)` | クラスベースのコンポーネントが登録されると、そのクラスまたはオブジェクトを引数に `callback` を呼びます。登録済みならすぐに実行します。`name` はレジストリ名（`Inputs`、`Toast`）で、オブジェクト名（`SF.Input`）と異なる場合があります。呼び出し自体は読み込みを開始しません。 |
| `ensurePlugin(name)` | 名前でルールをロードする — コンポーネントまたはユーティリティとして、HTML構造内でそのクラスが出現したかのように扱う。そのルールが存在しない場合は `false` を返す。 |
| `watch(root)` | 要素がコンテンツを描画するブロック（パネル、終端のウィンドウなど `body`）をマークし、そのブロックをページとして読み取る。その中でコンポーネントが読み込まれ、その後に処理される。マークを解除する関数を返す。 |
| `unwatch(root)` | `watch` の登録を解除します。 |
| `preloadIcons(entries)` | アイコンのマークを、アイコンのフォント読み込み時に最初のリクエストに追加します。コンポーネントが動作中にそのアイコンを初めて認識する場合に適用されます。詳細は [アイコン](/ja/components/content/icons/#javascript) を参照してください。 |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | ページのテーマについては、[テーマ](/ja/guide/functions/actions/theme/)を参照してください。 |
| `clearCache()` | ブラウザに保存されたルールリストを削除します。次のページのロード時に再びそのリストを取得します。 |
| `smartPath`, `minified` | 供給スマートコンポーネントのフォルダアドレスおよび圧縮ファイルのフラグ。 |

`registerComponent` および `ensureSmartElementLoaded` はコンポーネントおよび Loader に必要です。ページで呼び出す必要はありません。

## 利用可能になるタイミング

ローダー: `SF.Loader` が表示されるのは、ローダーが開始された後 — 事件 `sf-loader-init` の後に。[`await SF.ready`](/ja/guide/functions/loading/ready/) を通じてそれを待機してください。

## 使用例

ボタンは Loader に数量のフィールドを要求しますが、ページ上に存在しないフィールドおよび存在しないタグが含まれます。ログでは、定義されている項目と存在しない項目が記録されます。フィールドはボタンの下に表示されます。

:::example {id="guide/functions/loader" label="必要な機能をオンデマンドで読み込む" preview=sandbox log_console=true}
:::

## 個別のケース

- `ensure` でエラーが発生しない: ルールが存在しないタグまたはロードが完了していないタグは `missing` に存在する。その状態を描き、残りの部分のフェイルオーバービューを用意してください。
- 既にマーカーに存在する要素に対しては `ensure` は必要ありません：ローダーが自動的にそれをロードします。要素の出現を待つ — [要素の待ち](/ja/guide/functions/loading/when-defined/)
- Loader はページを走査しますが、各要素の内部を常に監視するわけではありません。`watch` がなければ、ページ読み込み後に別のブロック内に描画された要素は未定義のままになることがあります。

## 関連項目

- [Loader の仕組み](/ja/guide/connection/loader/)：読み込み規則、依存関係、キャッシュ。
- [要素の作成](/ja/guide/functions/loading/create/)：要素を作成し、使用可能になるのを待つ方法。
