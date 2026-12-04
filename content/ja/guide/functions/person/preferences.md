---
title: "表示の環境設定"
description: "SF.Preferences は、列の順序や幅、並べ替え、表示密度などの設定をブラウザーやホストに保存します。"
---

# 表示の環境設定

人はカラムの順序や幅、並べ替え、リストの密度を自ら変更し、次の開閉時に同じ状態を確認する。 `SF.Preferences` はすべてのコンポーネントで同じ選択を保存する：キーに対応する値は最初の描画前に読み込まれ、ブラウザに保持され、ホスト（たとえば Larena）がユーザー設定を保存している場合、そのホストに渡される。

## 呼び出し

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // 保存値または null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // 表示設定をリセット
```

| メンバー | 動作 |
|:---|:---|
| `read(key)` | キーの値：ホストがデータを提供した場合、そのデータ。提供がない場合、ブラウザのコピー。なければ `null`。即座に読み込まれ、待機なし。 |
| `readMerged(...keys)` | いくつかのキーを一般から特殊へと絞り込み、フィールドごとに結合する： `readMerged('sf-table/*', 'sf-table/orders')`。 |
| `write(key, value)` | ブラウザにシンプルなJSON値を保存し、ホストが存在する場合は最後の記録後400ms経過後にホストに送信します。同じ値を2回目には書き込みません。不正なキーに対して `false` を返します。 |
| `remove(key)` | ブラウザおよびホストの値を削除し、購読者に通知します。`null` |
| `subscribe(key, listener)` | ホストから値が来た場合や、別のタブで変更された場合、または削除されたときに `listener(value, key)` を呼び出します。解除関数を返します。 |
| `preload(values)` | ユーザー別にホストが保持する値を `{キー: 値}` で渡します。ブラウザー内の値と異なる項目を置き換え、その変更を購読者に通知します。 |
| `useHost(adapter)` | ホストを接続します: `{save(key, value), remove(key), load?(keys)}`. |
| `load(keys)` | ホストにまだ渡していない鍵を要求します。 |
| `hosted` | ホストが接続されているかどうか。 |
| `flush()` | ホストに待機中のレコードを即座に送信します。ページを離れる際には自動で実行されます。 |

キーは `<コンポーネント>/<インスタンス>` の形式です（例：`sf-table/orders`）。英数字と `_ . * : -` を使用でき、長さは最大 200 文字です。

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

サンプルホストはメモリに設定を保存し、 `preload` を介してそれらを提供します。受信したすべてのデータをログに記録します。密度のボタンは選択値を記録し、400msごとにホストがその値を受け取ります。「リセット」ボタンで値を削除します。

:::example {id="guide/functions/preferences" label="表示の環境設定" preview=sandbox log_console=true}
:::

ホストの値は、最初の読み込み前にページの構造内に直接指定できます。

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## 個別のケース

- キーが指定されていないか、不正です — 何らのデータも保存されません： `read` は `null` に、 `write` は `false` に対応します。
- フォロワーの記録は発生しません。
- ブラウザストレージが利用できない場面（隔離されたフレーム、設定制限）では、`read` はホストが提供した値以外のキーに対しては反応せず、`write` 以降は読み取られません。

## 関連項目

- [個人別の表示](/ja/guide/smart-components/view-preferences/)：各コンポーネントが保存する項目。
- [操作の規則](/ja/guide/standards/interaction-rules/)：個人別の設定の保存先とリセット方法。
