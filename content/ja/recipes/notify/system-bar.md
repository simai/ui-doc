---
title: "システム通知バー"
description: "ライセンス、ディスク容量、サイト停止、計画メンテナンスなど、対応が必要な製品全体の問題をヘッダーの上に表示します。最重要の通知と残り件数を示します。"
---

# システム通知バー

ライセンスの期限、ディスクの空き容量、顧客サイトの停止、夜間の計画メンテナンスなど、どのページでも知らせるべき情報にはヘッダー上部の通知バーを使います。最も重大な通知と対応するためのボタンを一つ表示し、ほかの通知は「ほか N 件」で開きます。原因が解消するまでバーを表示します。

## 使用例

サーバーから送られた内容を選択してください。表示される帯が最も重要なメッセージを示し、それに合わせて色が変わります。「あと3」は残りのメッセージを表示し、「読み込み済み」は警告を削除します。

:::example {id="recipes/system-bar/overview" label="サーバーパネル" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 適した場面

| 何が起こったのですか | どこで言う |
|:---|:---|
| ライセンス、ディスク残量、サイト停止など、製品またはサーバー全体で対処が必要 | ヘッダー上の通知バー |
| 読み取り専用や絞り込み結果など、特定のページやセクションにだけ関係する状態 | ページの先頭に[アラート](/ja/smart/feedback/alert/)を表示 |
| 保存成功、送信失敗など、操作に対する結果 | [トースト通知](/ja/smart/feedback/toast/) |
| その日に誰が何をしたかを振り返る | 管理メニューの通知センター |

原因が続く間はバーを表示します。Cookie の同意には使いません。表示場所の選び方は[メッセージの使い分け](/ja/recipes/notify/which-message/)を参照してください。

## バリエーション

### 計画メンテナンス

メンテナンスは事前に通知します。「既読」を押すと最長 1 日非表示になりますが、開始 1 時間前には自動で再表示され、それ以降は非表示にできません。例で「既読」を押し、時刻を進めて確認してください。

:::example {id="recipes/system-bar/variants" label="計画作業" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## 状態

各状態には、同じバーに異なる通知一覧を渡します。サーバーから一覧が届くまでは何も表示しません。バーはヘッダーの上に現れ、下の内容を押し下げません。

- **正常。** 一覧が空ならバーを表示せず、スペースも確保しません。「異常なし」という通知も不要です。
- **初回表示。** サーバーがページに一覧を埋め込むと、最初からバーが表示されます。一覧が後から届いた場合は、その時点で表示し、スクリーンリーダーに通知します。
- **状態の取得に失敗。** バーは表示せず、ページのログに記録します。取得失敗から製品自体の状態は判断できません。

:::example {id="recipes/system-bar/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

狭い画面ではボタンを本文の下に置き、本文の左端にそろえます。最後のボタンの下には、アイコンの上と同じ余白を取ります。例を全画面にして、スマートフォンの幅で確認できます。

:::example {id="recipes/system-bar/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面ではバーも画面の表示密度に従います。ルートに `data-sf-density="compact"` を付けると、本文、余白、ボタンが他の部品とともに一段小さくなります。

:::example {id="recipes/system-bar/density" label="表示密度" preview=sandbox}
:::

## 文言

| 場面 | 適切な文言 | 避けたい文言 |
|:---|:---|:---|
| ライセンス | 「SIMAI Pro のライセンスは 11月30日に期限が終了します。その後、アップデートは提供されなくなります。」 | 「注意!ライセンス!」 |
| ディスク | 「ディスクが98%まで埋まっている: ウェブサイトはファイルの保存やデータベースの保存ができなくなる。」・「空き容量を確保する」 | 「ディスクエラー」 |
| サイト | 「shop.example.jp が 12 分間応答していません」「サイトを開く」 | 「サイトを利用できません（コード 502）」 |
| メンテナンス | 「11 月 16 日 02:00～03:00（日本時間）はメンテナンスのため管理画面を利用できません」 | 「システム作業中！！！」 |
| 確認したことを記録する | 「既読」 | 「見ました」 |

何が起きたか、それが利用者にどう影響するかを説明し、取れる行動を示します。見出しには感嘆符やエラーコードを含めません。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| ヘッダー上部に全幅で表示するバー | [システム通知バー](/ja/smart/feedback/alert-bar/) | 管理画面では `size="1/2"`、公開サイトでは `size="1"`。領域の名前を `label` に指定します。 |
| 重大度による表示順 | [システム通知バー](/ja/smart/feedback/alert-bar/) | `items[].level` は `error`、`warning`、`info` の順。同じ重大度では `time` の新しい順です。 |
| 対処と既読のボタン | [システム通知バー](/ja/smart/feedback/alert-bar/) | `action: {label, href}`、`acknowledge: {label: '既読'}`。背の低いボタンを使います。 |
| 「ほか N 件」 | [システム通知バー](/ja/smart/feedback/alert-bar/) | 通知が複数ある場合に表示します。 |
| エラーを残す | [システム通知バー](/ja/smart/feedback/alert-bar/) | `level: 'error'` の場合、「既読」と閉じるボタンは表示せず、折りたたみだけを許可します。 |
| メンテナンス通知の再表示 | ページ側の処理 | `sf-alert-bar-acknowledge` を受け取ったら再表示時刻を記録します。非表示期間は最長 1 日で、メンテナンス開始 1 時間前までです。 |
| 例の表示切り替え | [セグメントコントロール](/ja/smart/actions/segmented/) | 例で状態を切り替えるために使います。 |

## アクセシビリティ

- バーは `label` で「重要な通知」と名付けた領域です。ページの初回表示時には自動で読み上げません。
- 後から届いたエラーはすぐに読み上げ、その他の通知は読み上げ中の発話が終わってから伝えます。フォーカスは移動しません。
- キーボード操作は、対応するボタン →「既読」→「ほか N 件」→「折りたたむ」の順です。Enter または Space で実行し、Esc で一覧を閉じてボタンにフォーカスを戻します。
- レベルは単語(「エラー」、「警告」)で読み取られ、色だけではありません。

## 実装のポイント

- バーは製品全体に一つとし、最も重大な通知を表示します。残りは「ほか N 件」にまとめます。
- 「保存しました」「送信できませんでした」などの操作結果はトーストで伝えます。バーは製品の状態を伝えるために使います。
- ディスク容量不足などのエラーが続く間はバーを表示します。利用者ができるのは折りたたむ操作だけです。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「システム通知バー」。リリース ui-1ed6b6c9a040。
実装のルール：
1. sf-alert-bar は利用者の対応が必要な製品全体の状態に使い、原因が続く間は表示する。ページ内の状態には sf-alert、操作への応答には sf-toast を使う。
2. ヘッダー上部に一つだけ置く。管理画面では size="1/2"、公開サイトでは size="1" とし、label="重要なお知らせ" を付ける。
3. items は {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: '既読'}}。最も重大な通知を先頭に置き、残りを「ほか N 件」にまとめる。
4. エラーには acknowledge を付けない。折りたたみだけを許可する。
5. 計画メンテナンスの既読イベント sf-alert-bar-acknowledge を受けたら、「現在から 24 時間後」と「開始 1 時間前」の早い方まで隠す。開始 1 時間前からは acknowledge なしで表示する。
6. 本文は何が起き、どう影響するかを伝える。ボタンは動作名にし、見出しに感嘆符やエラーコードを入れない。 -->
<sf-alert-bar id="system-bar" size="1/2" label="重要な通知"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: '16 11月のC 02:00 まで 03:00 パネル:パネルは利用できない.'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'ディスクが満たされている 98 %: サイトはファイルやベースを保存するのをやめる.', source: 'サーバー', action: {label: '場所を解放', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'ライセンス SIMAI Pro 終わる 30 11月.', action: {label: '延長', href: '/licence'}, acknowledge: {label: '読む'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: '読む'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## 使用箇所

- SIMAI Pro サーバーパネル - ライセンス、ディスク、サイトは対応しません。
- Larena の管理画面：ライセンス、試用期間、計画メンテナンス。
- 顧客サイト - サービスとオフ、 `size="1"`。

## 留意点

「さらにN」のリストが表示され、ページのスクロールとともに下に移動します。ページの上に表示されるパネルは、通知の中心であり、別のツールです。多くのイベントが発生し、後から確認したい場合に利用されます。

## 関連項目

- [システム通知バー](/ja/smart/feedback/alert-bar/) コンポーネント
- [メッセージの使い分け](/ja/recipes/notify/which-message/)
- [通知](/ja/smart/feedback/alert/), [浮かぶメッセージ](/ja/smart/feedback/toast/)
