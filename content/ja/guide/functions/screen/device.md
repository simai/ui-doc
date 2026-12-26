---
title: "デバイス、レイアウト、ポインター"
description: "SF.device は、利用可能な領域の幅から phone または desktop、ポインターの精度から coarse または fine を返します。devices の指定に応じて項目を絞り込むこともできます。"
---

# デバイス、レイアウト、ポインター

`SF.device` はスクリプトに2つの異なるルールに関する質問に応える。[「センサーバー」](/ja/guide/size-and-type/touch-screens/) において、コンポーネントがどの **レイアウト** で描かれるか — `phone` か `desktop` か — およびページの **ポインタ** の種類 — `coarse`（センサーポインタ、マウスなし）か `fine` — を確認する。同様のオブジェクトは `devices` にチェックされている項目を取得する。

## 呼び出し

```js
SF.device.layoutOf(element);          // 要素が使える幅が 600 px 未満なら 'phone'、それ以外は 'desktop'
SF.device.pointer();                  // 'coarse' または 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // スマートフォンで表示する項目
SF.device.markDevices(items, {nowrap: ['desktop']});       // コンポーネント独自の表示条件
```

| メンバー | 動作 |
|:---|:---|
| `PHONE_BELOW` | `600`: この幅（px）の場所でコンポーネントがレイアウトを描画します `phone`. |
| `LAYOUTS` | `['phone', 'desktop']` — キーボードの語彙。 |
| `COARSE_QUERY` | グローバルヒンターのメディアクエリ： `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | 配置: 要素ではその場所の幅に従い、数値ではその幅に従い、単語 `phone` または `desktop` はそのまま返す。 |
| `layoutOfWidth(width)` | 幅の設定。 `0` および幅のなし（要素がまだ展開されていない）— `desktop`. |
| `layoutPlace(element)` | 要素の位置: それはその要素自体または最も近い親要素（隠しルートを経由して含む）です。その場合、 `container-type` で、それ以外は `null` — ページ。 |
| `watchLayout(element, callback)` | レイアウトが変更されたときに `callback(layout)` を呼び出します。関数 `stop()` を返します。 |
| `pointer()` | `'coarse'` が実行されると、 `COARSE_QUERY` です。それ以外は `'fine'` です。 |
| `watchPointer(callback)` | マウスの変更時に `callback(pointer)` を発生させます。 `stop()` を返します。 |
| `devicesOf(item)` | 関連付けられたレイアウト（`devices` — 配列またはスペースで区切られた文字列。未知の単語は除外される）または `null` — すべての場所で該当する項目。 |
| `inLayout(item, layout)` | このタブに項目が表示されていますか。 |
| `itemsInLayout(items, layout, {options})` | レイアウトで表示される項目。入れ子構造の `items` は同様に選ばれ、 `options: true` と `options` は併せて選ばれます。元の項目は変更されません。 |
| `markDevices(items, marks)` | コンポーネント `{id: ['desktop']}`（オブジェクトまたは `Map`）のポイントに自身の `devices`を持たない、ネストされたポイントを設定します。作者のマークが優先されます。新しいポイントを返します。 |

## 利用可能になるタイミング

核心: `core.js` の実行直後には待つ必要はありません。 `core.runtime` 1.69.0 までのバージョンではオブジェクトが存在しません。古いバージョンでも動作するコードは `window.SF?.device` を確認します。

## 使用例

ボタンでコンテナの幅を 320、480、720 ピクセルから選べます。実際の幅が 600 ピクセルに達すると、レイアウトが `phone` から `desktop` に切り替わります。マウスを接続していないタッチ端末では、ポインターの種類は `coarse` です。

:::example {id="guide/functions/device" label="レイアウトとポインター" preview=sandbox log_console=true}
:::

## 個別のケース

- コンポーネントの場所によってレイアウトが決まる：幅の広いページの側面の狭いカラムに配置されたコンポーネントは、 `phone` を描く。
- 自身が自身のローテーションを知っているホストは、それを言葉で伝える。これは[設定](/ja/smart/navigation/settings/#スマートフォンとデスクトップ)の属性 `device` によって行われます。
- モジュールは状態を保持しません：ビルドセットのコピーはコアと同じように動作します。

## 関連項目

- [タッチスクリーン](/ja/guide/size-and-type/touch-screens/)：タッチ操作の基本規則。
- [長押し](/ja/guide/functions/screen/long-press/)：`SF.longPress`。
- [ブレークポイント](/ja/guide/functions/screen/breakpoints/)：画面幅の区切りをスクリプトで扱う方法。
