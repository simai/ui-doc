---
title: "トースト"
description: "作業を中断せずに操作結果を短く知らせます。"
profile: reference
---

# トースト

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

ポップアップメッセージは、操作結果をインターフェイスの上に短く表示し、作業を中断せずに次の操作を続けることができます。ページ内の定常的なテキストは[通知](/ja/components/feedback/alerts/)を使用し、必須選択を伴う確認は[モーダルウィンドウ](/ja/components/overlays-media/modal/)を使用します。

## サンプル

:::example {id="components/toast/basic" label="成功の通知"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `sf-toast` → アイコン `sf-icon` および `sf-toast-container` → `sf-toast-wrap` → `sf-toast-text` および `sf-toast-supporting-text`。操作ボタンは `sf-toast-bottom` にあり、 `sf-toast-wrap` の後に配置され、閉じるボタンはブロックの最後の子要素です。

- ブロック `sf-toast` では、1つのステータスクラスが存在します。
- `sf-toast-text` — メッセージのタイトル、`sf-toast-supporting-text` — 補足説明。タイトルのみが必須です。
- アイコンは必須ではありません。装飾的であり、ステータスの色を取得します。
- アクションボタン — グレーのトーンで `sf-button--tonal sf-button--on-surface` サイズの `1` で、低い高さ `sf-button--height-low`、 `sf-toast-bottom` に配置。メッセージの幅が 24rem を超えたら、1つのアクションはテキストの横に配置され、より狭い幅または2つのアクションの場合はテキストの下に配置される。 `sf-toast--actions-under` は、どの幅でもアクションをテキストの下に保持する。
- 閉じるボタン — `sf-icon-button--close`サイズの `1`、低い高さ `sf-icon-button--height-low`、クロス `sf-close--size-1`、コンポーネントのスクリプトによって構成されます。
- コンポーネントは1つのメッセージを担当します。画面上の位置、順序、および同時に表示されるメッセージの数はアプリケーションのコンテナーが決定します。

## バリエーション

### ステータス

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [リファレンス](#クラス)

ステータスは、背景色、境界線、テキスト、およびアイコンの色を設定します： `sf-toast--neutral`、`sf-toast--info`、`sf-toast--success`、`sf-toast--warning`、`sf-toast--error` — Frameworkのステータス一覧。メッセージの意味に基づいてステータスを選択してください。色の好みに従うのではなく、意味に沿って選択してください。

:::example {id="components/toast/overview" label="メッセージのステータス"}
:::

### ライフタイム

属性 `data-duration` が指定されていない場合、メッセージは閉じられるまで表示されます。 `data-duration` はミリ秒単位でメッセージが自動で閉じられるまでの時間を指定します。そのカウントは、メッセージ内にポインタまたはフォーカスがある間は停止します。警告およびエラーは `data-duration` を指定しても常に表示され続けます。ユーザーが自ら閉じるまで消えません。アクション付きのメッセージも常に表示を維持してください — その内容を読み落とす可能性があります。

:::example {id="components/toast/lifetime" label="ライフタイム"}
:::

## アクセシビリティ

- 動的に表示されるメッセージに対しては、通常の結果は `role="status"`、緊急エラーは `role="alert"` と設定してください。ページの最初のロード時に存在するメッセージには、ライブロールは必要ありません。
- 意味はテキストを伝えるもので、色やアイコンはそのサポートにすぎません。
- 閉じるボタンにはアクセス可能名が必要です: `aria-label="メッセージを閉じる"`.
- 一時的なメッセージに必須なステップまたはその継続が不可能になる情報は含まれてはなりません。
- フォーカスがメッセージ内にあった場合、その要素を閉じる際にアプリケーションはフォーカスを次の意味のある要素に移動させます。コンポーネントはそのブロックと共にフォーカスを削除します。

## JavaScript

コンポーネントのスクリプトは、ページのロード時とそれ以降に追加されたマークアップ内でブロック `.sf-toast` を検出します。これらのブロック内のクリックイベントを処理します。

| ボタンの属性 | 何が起こっているのですか |
|:---|:---|
| `data-action="値"` | ブロックでイベント `sf-toast-action` が発生します。メッセージは残ります |
| `data-close` | ブロックにイベント `sf-toast-close` が発生し、その後ブロックが削除されます |

両方のイベントが発生します。 `sf-toast-action` は `detail` のフィールド `action`（属性値） `toast` および `trigger` を持ち、 `sf-toast-close` は `toast` および `trigger`（時間による閉じ方 `trigger` が `null` に等しい場合）を意味します。非表示のボタン（`disabled` または `aria-disabled="true"`）のイベントは発生しません。ブロックの削除中に一時的に `closing` クラスが付与され、スムーズに非表示になります。システム設定による移動速度の減少の場合は、ブロックは即座に削除されます。操作自体はアプリケーションが実行します。

:::example {id="components/toast/actions" label="アクション「キャンセル」のメッセージ"}
:::

関数 `SF.Toast`:

| 関数 | 効果 |
|:---|:---|
| `SF.Toast.show(target, options)` | メッセージを収集し、末端に `target`（要素またはセレクタ）に追加します。ブロックを返します。 |
| `SF.Toast.create(options)` | メッセージを収集し、ブロックを返すが、ページに追加しません |
| `SF.Toast.dismiss(toast)` | メッセージを閉じるには、ボタン `data-close` と同じようにします。 |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'リンクをコピーしました',
  duration: 5000,
  role: 'status',
  closeLabel: 'メッセージを閉じる',
});
```

パラメータ: `status`, `icon` (アイコン名), `title`, `supportingText`, `actionText` および `action` (アクションボタンとその値), `actions` (2つのボタンまで: リスト `{text, action}`), `link` (1つの簡単な遷移アクション `{text, href, target}`、アクションの場所にリンクボタン; これに対して `actions` は効かない), `actionsLayout` (`auto` または `under`), `closable` (デフォルト値 `true`), `closeLabel`, `duration` (警告やエラーでは効かない), `role` (`status` または `alert`)。 `status` はステータスの一般的な値を取る: `neutral`, `info`, `success`, `warning` および `error`。不明な値は中立的なメッセージを収集する。このコンポーネントは、同様のパラメータを持つクラス `Toast` を登録する: `SF.Loader.ready('Toast', callback)` はイベント `sf-loader-init` 後にそれを伝える。

### ページの通知

表示され、消失するメッセージは `SF.notify` で持ち上げるのではなく、コンポーネントの側にブロックを設置しないでください。ページには一つの通知領域があり、すべてのメッセージはその領域に収められます。

### ページの通知の例

:::example {id="components/toast/notify" label="ページの成功およびエラー通知"}
:::

### 通知のパラメータ

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'チャージが完了しました',
  text: '1 分以内に残高に反映されます。',
  action: {label: '開く', onSelect: (record) => {}}, // または actions で最大 2 つの操作を指定
  duration: 5000,            // 0 は手動で閉じるまで表示。省略時は 5 秒。warning と error は常に手動で閉じる
  source: 'billing',         // 通知の送信元
  key: 'topup:42',           // 同じキーを持つ通知は 1 件にまとめる
});
handle.close();
```

- 領域は、ページの上層の右端に位置し、デフォルトでは行の末尾に配置されます。開かれたモーダルウィンドウよりも上に位置するため、ウィンドウを閉じずにエラーを表示できます。`SF.notifications.configure({placement: 'top-end', max: 4})` は、別の角（`top-start`、`top-end`、`bottom-start`、`bottom-end`）に領域を移動させ、一度に表示されるメッセージの数を設定します。
- メッセージは積み重ねて表示されます：新しいメッセージが前に、その前に2つがわずかに見えるようになります。ナビゲーション、フォーカス、またはタップにより、積み重ねがリストに展開され、そのリストが開いている間はタイマーは停止します。Escapeキーはフォーカス内のメッセージを閉じ、フォーカスを次のメッセージに移します。積み重ねが存在しない状態は設定 `SF.notifications.configure({layout: 'list'})` です。同時に並ぶメッセージは最大4つまでで、その他のメッセージは待機しています。同じキー（または同じステータス、タイトル、テキスト）で再送されたメッセージは追加されず、カウンターを増加させます `×2`。
- `duration` のメッセージは5秒間表示されます。警告やエラーは `duration` があっても自動で消えず、メッセージにカーソルまたはフォーカスが当たっている間はタイマーは停止します。
- `action` または `actions` — 最大2つのボタン `{label, onSelect}`。 `href` の1つの操作（`{label: '注文を開く', href: '/orders/42'}`）— 軽量な遷移：アクションの場所にリンクボタンが表示されます。
- エラーはすぐに発生します（`role="alert"`）、他のステータスは丁寧に（`role="status"`）。
- 各通知の表示前に、ドキュメント上で `sf-notification` というイベントで `detail`: `id`, `status`, `title`, `text`, `source`, `time` と宣言される。通知センターはその場所に記録する。イベントのキャンセル（`preventDefault()`）は記録を保持するが、通知を表示しない。`SF.notifications.history()` はページに最新の五十件の記録を返す。

メッセージコンポーネントは最初の呼び出し時にロードされます。`SF.notify`

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-toast` |
| 構成要素 | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| モディファイザー | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-toast`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-toast-background-color` | 通知の隆起した表面の上に配置される背景。そのスタイルはステータスクラス（`sf-toast--neutral`、`sf-toast--info` など）で指定されます。ステータスがなければ背景は存在せず、変数は効果を発揮しません。 | `var(--sf-surface-container)`; ステータスに応じて |
| `--sf-toast-color` | ヘッダーおよび説明文の色 | `var(--sf-on-surface)`; ステータスに依存する |
| `--sf-toast-border-color` | 枠の色です。 | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | すべての側面のフレームの幅です。 | `var(--sf-px)` |
| `--sf-toast-radius` | 角の丸め方 | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | 行方向の軸で、内容の前におよび後にスペースを設定します。 | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | コンテンツの上・下に余白：最初の行はコントロールの低い要素の枠内にあります。 | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | アイコン、テキスト、閉じるボタンの間のスペース。 | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-toast`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-toast--background-color` | 未設定。モディファイアによる設定例：`:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | 未設定。モディファイアによる設定例：`:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | 未設定。モディファイアによる設定例：`.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | 未設定。モディファイアによる設定例：`.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | 未設定。モディファイアによる設定例：`.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## 関連項目

- [アラート](/ja/components/feedback/alerts/)
- [ポップアップ通知 — スマートコンポーネント](/ja/smart/feedback/toast/)
