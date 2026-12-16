---
title: "ブレークポイント"
description: "SF.breakpoints で SIMAI Framework の幅の区切りをスクリプトから利用し、メディアクエリ、MediaQueryList、現在のページ幅の判定を取得します。"
---

# ブレークポイント

フレームワークのスタイルは、幅のステップ `sm`、`md`、`lg`、`xl`、`xxl` で切り替えられます。`SF.breakpoints` はスクリプトに同じステップを提供します。コンポーネントがページが狭いかどうかを確認する際、その確認はスタイルが使用するスケールと一致するように行われ、境界でずれません。

## 呼び出し

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // ページ幅が現在 lg 以上か
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| メンバー | 動作 |
|:---|:---|
| `ladder` | rem ユニットのスケールステップのスタイル記述方法です。 |
| `query(name, {below})` | メディアクエリ ステップ: この幅から広い場合、そして `below: true` では、すでにこの幅から、スタイルで `breakpoint-max` と同様に。 |
| `media(name, {below, view})` | `MediaQueryList` 同じリクエストに対して：その通知を受け取り、幅の変更を確認します。 `view` — 測定するウィンドウ（デフォルトでは現在のウィンドウ）。 |
| `matches(name, {below})` | `true`、ページが現在その幅を持っている場合。 |

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

例では現在実行されているステップが表示され、幅の変更時に更新されます。全画面で例を表示し、スマートフォン、タブレット、コンピュータの幅を切り替えながら、ログが各変更を表示します。

:::example {id="guide/functions/breakpoints" label="ブレークポイント" preview=sandbox log_console=true}
:::

## 個別のケース

- ステップの不明な名前は `null` で `query` および `media` と `false` で `matches`：常に実行されるリクエストは存在しません。
- ドキュメントのウィンドウに従って幅が決定します。例では、そのフレームの幅に基づいています。

## 関連項目

- [レスポンシブサイズ](/ja/guide/size-and-type/adaptive-sizing/)：幅に応じたスタイルの変化。
- [ユーティリティとレイアウト](/ja/guide/utilities/)：ブレークポイント別のクラス接頭辞。
