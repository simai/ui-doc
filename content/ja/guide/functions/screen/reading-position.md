---
title: "読み進めた位置"
description: "SF.readingPosition は、フィード、ログ、会話の内容を更新しても閲覧位置を維持し、端に近づいたことを判定します。"
---

# 読み進めた位置

タイムライン、ログ、またはチャット内のコンテンツはユーザーによって変化する：上部では過去の記事が読み込まれ、下部では新しい記録が追加される。 `SF.readingPosition` はユーザーの位置を保持する：ユーザーが読んでいるコンテンツは移動せず、新しい記録が追加された際、その場所に新しい列が表示され、ユーザーが下部に位置していた場合にのみ、新たにデータが読み込まれる。このルールに基づいて、[タイムライン](/ja/smart/content/list-feed/) と [リスト](/ja/smart/content/list/) が構成されている。

## 呼び出し

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // 以前の履歴を先頭に追加し、読んでいる位置を維持
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // すでに末尾にいるときだけ、新しい項目へスクロール
```

| メンバー | 動作 |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | スクロール可能な領域の1つのコントローラー。 `nearEnd` — 終点まであといくつピクセルが「下」（96）、 `nearStart` — 開始点までいくつピクセル（240）、 `onStart` — 開始点に近づいたときに実行する処理。 |
| `watchEdge(sentinel, callback, {root, margin})` | 端末の端でラベルを監視し、その距離が近い（デフォルトで `margin`、 `200px`）場合に `callback` を呼び出します。監視を停止する関数を返します。 |
| `scrollerOf(node)` | 縦方向のスクロールノードの親ノード。 `null` — ページがスクロールされる。 `root` に渡される。 |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | デフォルト値：96、240 および `'200px'`。 |

コントローラーにおいて： `atEnd()` および `atStart()` — 開始と終了が近く、 `keep(mutate)` — 読み取り可能なデータを動かさずに変更を実行、 `toEnd({instant, settle, then})` — 次のフレームで終了に移動、 `instant` が指定されていない場合はスムーズに、 `check()` — スクロール時に呼び出す、 `hold()` および `release()` — 開始の通知を保持・解放、 `element` — 自身の領域、これを置き換え可能。

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

メッセージのカラム。『新しいものが下に』は、末尾に記録を追加します。上にスクロールした場合、カラムはその場所に留まります。『過去が上に』は、先頭に記録を追加し、表示されている内容をずらしません。最初にスクロールすると、ログは `onStart` を表示します。

:::example {id="guide/functions/reading-position" label="読み進めた位置" preview=sandbox log_console=true}
:::

## 個別のケース

- まだ描いていない列は、末端に位置します。
- `toEnd` は、動きの減少（`prefers-reduced-motion: reduce`）がオフの場合、スムーズに進みます。その場合、遷移は瞬時に起こります。
- カラムの内容を置き換えた後に `toEnd({settle: true})` を使うと、`onStart` の発火を 1 フレーム抑制します。表示位置が一瞬だけ先頭になっても、過去の履歴を余分に要求しません。
- `check()` はそれぞれの呼び出しの開始時に `onStart` に確認します。リクエストがすでに終了したかは、呼び出し側のコードが判断します。
- `IntersectionObserver` `watchEdge` なしでは何もしない：「さらに表示」ボタンを残してください。

## 関連項目

- [フィード](/ja/smart/content/list-feed/)：追加読み込みに対応する既製のフィード。
- [リスト](/ja/smart/content/list/)：更新時に表示位置を保つリスト。
