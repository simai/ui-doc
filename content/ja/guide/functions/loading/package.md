---
title: "セットの API"
description: "コンポーネントセット（pro、view、chat、mail、editor、effects、chart）が提供する関数を、SF.package から呼び出す方法を説明します。"
---

# セットの API

コンポーネントセットは、ページのスクリプト向けに独自の関数を提供できます。`SF.package('<セット名>')` はセットが登録したオブジェクトを返す Promise です。関数とパラメーターの詳細はセットのドキュメントを参照してください。

## 呼び出し

```js
const effects = await SF.package('effects');
```

| パラメーター | 動作 |
|:---|:---|
| `name` | ページに記載されているセット名は、 `data-sf-sets` のスクリプトの核または `SF_BOOT_CONFIG.packages` で指定されます。 |

約束は、セットの関数オブジェクトで実行されます — そのセットが `SF.RuleLoader.registerPackage(name, {exports})` に渡したものです。セットのコードがまだロードされていない場合は、LoaderがAPI要素をロードします。

## 利用可能になるタイミング

コア: `SF.package` は `core.js` の実行後にすぐに呼び出すことができる。Loaderが起動されるまで、呼び出しは待つ。

## 使用例

最初のボタンは、このページが宣言したセット `pro`を尋ね、2番目のボタンはページに存在しないセット `chart`を尋ねます。ログでは、セットを提供したことと、存在しないセットに対するエラーメッセージが記録されます。

:::example {id="guide/functions/package" label="セットの API" preview=sandbox log_console=true}
:::

コアスクリプトで、宣言を1行で行います:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## 個別のケース

- ページがセットを宣言していない場合、Promise は設定方法を示すエラーで拒否されます。Core のスクリプトに `data-sf-sets="<セット名>"` を追加するか、`SF_BOOT_CONFIG.packages.<セット名> = true` を設定してください。
- アナウンスは行われましたが、10秒以内に機能を渡せなかった場合、約束はエラー `gave no exports within 10000 ms` で却下されます。

## 関連項目

- [セットの組み込み](/ja/sets/connect/)：セットの宣言、バージョン、URL。
- [コンポーネントセット](/ja/sets/)：利用できるセットと各セットのドキュメント。
