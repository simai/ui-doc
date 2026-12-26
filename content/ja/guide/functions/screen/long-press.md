---
title: "長押し"
description: "SF.longPress は、一覧、カード、ボードに共通の 500 ミリ秒の長押しを処理します。スクロールで取り消し、ブラウザーのメニューと長押し直後のクリックを抑止します。"
---

# 長押し

`SF.longPress` 要素を保持している指を監視します。500ms後にあなたの関数を呼び出します。これは、リスト、カード、フレームワークのドッスのいずれも使用する長押し操作です。そのため、すべての場面で同じように動作します（ルールは[「センサーバー」](/ja/guide/size-and-type/touch-screens/#長押し)のセクションで説明されています）。

## 呼び出し

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // 長押し後に指を離した場合
  openCard(card);
});

watch.stop();                      // 監視を終了
```

| メンバー | 動作 |
|:---|:---|
| `ms` | `500` — 何ミリ秒間指を保持するか。 |
| `watch(target, {accepts, press, ms})` | `press(event)` を呼び出します。メインのタッチが `ms` ミリ秒、 `target` に保持されているとき、 `accepts(event)` がその開始を受け取った場合です。（ `pointerdown` ）。デフォルトでは `accepts` はすべてを受け取り、 `ms` は 500 になります。 `{swallowed(), stop()}` を返します。 |
| `swallowed()` | 一度だけ `true` — ブラウザが正常なクリック後に送信するクリックイベント。要素への通常のクリックは、長押しの後に発生しない。 |
| `stop()` | すべてのイベントリスナーを解除します。 |

## 動作

- タッチのみで動作します（`pointerType` `touch`）およびメインのタッチのみに限定されます。マウスやペンによる操作は発生しません。
- ブラウザがタップをスクロールとして認識した場合、クリックはキャンセルされます（`pointercancel`）かつ `press` は呼び出されません。
- ポインターを保持している間は、ブラウザのメニューは長押しで表示されません。
- `press` で長押し時の動作を決めます。複数選択できる領域では項目を選択して選択モードに入り、それ以外では項目の「⋯」メニューを開きます。長押しと同じ操作は、「選択」または「⋯」のボタンからも実行できるようにします。

## 利用可能になるタイミング

核心: `core.js` の実行直後で、待つ必要はありません。 `core.runtime` 1.69.0 までのリリースでは、オブジェクトに存在しません; `window.SF?.longPress` を確認してください。

## 使用例

スマートフォンでページを開けますか、または開発者ツールのセンサーモードを有効にし、カード上で指を長時間押します。ジャーナルはそのタップを検出します。短時間のタップでカードを開きますが、長押し後のタップは無視されます。

:::example {id="guide/functions/long-press" label="カードを長押しする" preview=sandbox log_console=true}
:::

## 関連項目

- [タッチスクリーン](/ja/guide/size-and-type/touch-screens/)：ジェスチャーと、画面上で選べる代替操作。
- [デバイスのレイアウトとポインター](/ja/guide/functions/screen/device/)：`SF.device`。
