---
title: "通知バー"
description: "エラーや警告など、すぐに対応が必要な状態をページヘッダーの上に全幅で表示します。"
---

# 通知バー

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

ディスクの空き容量不足、バックアップの失敗、サイトの応答停止、更新版の公開など、すぐに対応してほしい状態をページや管理画面のヘッダー上に全幅で表示します。複数の通知を一つのバーにまとめ、最も重大な通知を先頭に表示して、その通知の色を使います。

対応を求めない短いお知らせには[トースト](/ja/smart/feedback/toast/)、ページ内に置くメッセージには[アラート](/ja/smart/feedback/alert/)を使います。

## 使用例

:::example {id="smart-components/alert-bar/overview" label="通知の一覧" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## マークアップ

バーはページごとに一つ、ヘッダーの上に置きます。サーバーが出力する JSON ブロック、または `items` プロパティで一覧を渡してください。

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "ディスク使用率が 98% に達しました。",
       "source": "サーバー", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "空き容量を増やす", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "店舗サイトの直近のバックアップに失敗しました。",
       "action": {"label": "バックアップを開く", "href": "/backups/"},
       "acknowledge": {"label": "既読にする"}}
    ]}
  </script>
</sf-alert-bar>
```

通知のフィールドは次のとおりです。

| フィールド | 必須 | 内容 |
|:---|:---|:---|
| `id` | 必須 | ホスト側で状態を識別する名前。各イベントに含まれます。 |
| `level` | 必須 | `error`、`warning`、`info` のいずれか。 |
| `text` | 必須 | 何が起きたかを一文で記述します。 |
| `source` | | 「サーバー」「店舗サイト」など、通知元を表す名前。 |
| `time` | | 発生日時（ISO 8601）。直近 24 時間なら「5 分前」のように表示し、それ以前なら日付と時刻を表示します。 |
| `action` | | `{label, href}`。対応する操作へのリンクを一つ指定できます。 |
| `acknowledge` | | `{label}`。既読にするボタンです。ラベルを省略すると既定の表示になります。 |
| `dismissible` | | `false` にすると警告とお知らせの閉じる操作を無効にします。 |

空の一覧を渡すとバーは非表示になります。状態が新たに発生したときや解消したときは、ホストから一覧全体を再度渡します。

## バリエーション

### 重大度

通知の `level` が意味と色を決めます。`error` はエラー、`warning` は警告、`info` はお知らせです。バーは並べ替え後の先頭の通知と同じ色になります。

:::example {id="smart-components/alert-bar/levels" label="通知の重大度" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### サイズ

`size` • 既定値 `1/2` • [属性の一覧](#属性)

管理画面のヘッダー上には既定の `1/2`、本文の文字が大きいページには `1` が適しています。本文の行高、アイコン、ボタン、バーの余白もこの段階に合わせて変わります。

:::example {id="smart-components/alert-bar/sizes" label="サイズ 1/2 と 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 状態

### 折りたたみ

`minimized` • [属性の一覧](#属性)

エラーを含むバーは閉じられませんが、通知の色と件数だけを残した細いバーに折りたためます。クリックすると元に戻ります。ページ間で選択を引き継ぐには、初期状態で `minimized` を指定してください。新しいエラーが一覧に加わると自動的に展開します。

:::example {id="smart-components/alert-bar/state-minimized" label="折りたたんだ通知バー" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 動作

### 複数の通知と表示順

エラー、警告、お知らせの順に並び、同じ重大度では `time` の新しいものが先頭になります。バーには先頭の通知が表示されます。複数ある場合、操作の後ろに残り件数を示すボタンが現れます。押すと残りの通知の一覧が下に開き、各通知から操作、既読、閉じるの各ボタンを使えます。同じボタンをもう一度押すか `Escape` を押すと一覧が閉じ、ボタンにフォーカスが戻ります。ページ送りや矢印はありません。

バー自体の幅が 38rem（608 px）未満の場合、上段にアイコン、本文、閉じるボタンを置き、操作と残り件数を本文の下に配置します。操作ボタンはラベルに必要な幅を保ちます。幅を狭めるとまず本文が折り返し、その後で操作が別の行に移ります。

### 通知を閉じる

- **警告**は 24 時間非表示になります。`sf-alert-bar-close` は `hide: "day"` を返します。
- **お知らせ**は無期限に非表示になります（`hide: "always"`）。
- **エラー**のボタンはバー全体を折りたたみます。

閉じた通知や既読にした通知は直ちにバーから消えます。バーには保存機能がないため、ホストが選択を記憶し、次に渡す一覧から除外します。

### イベント

すべてのイベントはバブリングし、Shadow DOM の境界を越えます。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{id, level, href}` | 操作リンクを選んだとき。キャンセルしなければブラウザーが `href` に移動します。独自のルーターで処理する場合はキャンセルします。 |
| `sf-alert-bar-acknowledge` | `{id, level}` | 利用者が通知を既読にしたとき。キャンセルできます。 |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | 通知を閉じたとき。`hide` は `day` または `always`、`reason` はボタンなら `close`、`close()` の呼び出しなら `api` です。キャンセルできます。 |
| `sf-alert-bar-minimize` | `{minimized}` | エラーのバーを折りたたんだとき（`true`）と展開したとき（`false`）。 |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### スクリプトから閉じる

`close(id)` はボタンと同じ方法で通知を閉じます。この場合の `reason` は `"api"` です。戻り値は `{outcome: 'applied'}` または `{outcome: 'refused', reason}`。拒否理由の `missing` は通知が存在しない場合、`danger` はエラーまたは `dismissible: false`、`prevented` はページがイベントをキャンセルした場合です。

## アクセシビリティ

- バーの領域名は `label` で指定します。省略時はロシア語ページではロシア語の「重要な通知」、それ以外では「Important notices」です。
- バーが自動でフォーカスを奪うことはありません。最初からページにあるバーは自動では読み上げられず、後から加わったエラーは即座に（`role="alert"`）、それ以外は読み上げの区切りで（`role="status"`）通知されます。
- 各操作には標準のボタンとリンクを使い、通常の順に `Tab` で移動できます。閉じた通知にフォーカスがあった場合は、バー内の次の要素に移ります。
- 色だけに頼らず、何が起きたかを通知本文でも説明してください。
- `prefers-reduced-motion: reduce` ではアニメーションは無効です。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1/2` | `1/2`, `1` | 文字、アイコン、ボタン、余白のサイズ。管理画面のヘッダー上は `1/2`、文字が大きいサイトでは `1` が適しています。 |
| `label` | 文字列 | — | — | 領域の名前。省略時の表示はページの言語によって決まります。 |
| `minimized` | 真偽値 | 偽 | — | エラーが最も重大な通知の場合、件数を残してバーを細く折りたたみます。クリックすると展開します。前のページで選んだ状態を引き継ぐにはこの属性を再設定します。新しいエラーが加わると自動的に展開します。 |
| `items` | リスト | `[]` | — | 現在の通知の配列。要素は `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}` です。`level` は `error`、`warning`、`info`（旧値 `danger` は `error` と同じ）です。プロパティまたはサーバーが出力する JSON で一覧を渡し、追加や解消の際には全件を再設定します。エラー、警告、お知らせの順で、同じレベルでは `time`（ISO 8601）が新しい順です。先頭の通知がバーの色を決めます。`dismissible: false` は警告とお知らせを閉じられなくします。エラーは折りたたむことだけができます。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `close(args: object\|string)` | オブジェクト | 指定した ID の項目を閉じるボタンと同じ方法で閉じ、`reason: api` を含む `sf-alert-bar-close` を送ります。拒否理由は、対象なしなら `missing`、エラーまたは `dismissible: false` なら `danger`、イベントがキャンセルされた場合は `prevented` です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | 通知の操作リンクが選ばれたとき。ルーターで遷移する場合はキャンセルします。通常はブラウザーが `href` を開きます。修飾キーを押しながらクリックした場合や中央ボタンの場合は、イベントを送らず、通常のリンクとして別の場所で開きます。 |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | 利用者が通知を既読にしたとき。対象者全員について、同じ状態が再発するまでアプリ側で既読として記憶します。キャンセルしなければ通知は消え、アプリがリストを再設定するとそのリストが表示されます。 |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | ボタン（`reason: close`）または `close(id)`（`reason: api`）で閉じたとき。警告は 24 時間、お知らせは無期限に非表示になります。通知は直ちにバーから消えます。次回のリストから除外するのはアプリ側の役割です。エラーは閉じられません。 |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | 利用者がエラーのバーを折りたたんだとき（`true`）、または操作や新しいエラーにより展開したとき（`false`）。変更後に発行され、次のページでも保持するにはアプリ側で記憶して `minimized` を指定します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-alert-bar>`、契約 `smart.alert-bar`、バージョン `1.8.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、スクリプトの読み込み中にブロック状のプレースホルダーが表示されます。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きの領域です。Tab で操作リンク、既読ボタン、現在の通知の時刻（ツールチップ）、残り件数、閉じる／折りたたみへ移動し、開いた一覧では各行の操作、既読、閉じるへ進みます。一覧の時刻は通常のテキストです。ボタンは Enter またはスペース、リンクは Enter で操作します。バーか一覧で Escape を押すと一覧を閉じ、残り件数ボタンに戻ります。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert-bar` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert-bar` |

## 関連項目

- [アラート](/ja/smart/feedback/alert/) — ページの流れの中に置くメッセージ。
- [トースト](/ja/smart/feedback/toast/) — 操作結果を短時間重ねて表示するメッセージ。
- レシピ「[システム通知バー](/ja/recipes/notify/system-bar/)」。
