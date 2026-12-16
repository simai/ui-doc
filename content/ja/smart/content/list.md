---
title: "リスト"
description: "データから行を生成し、日付やキーでグループ化します。開いている行の表示、行ごとの操作、名前の変更、次ページの追加に対応します。"
---

# リスト

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

会話、メール、テンプレート、ファイル、メンバー、バージョンなど、項目を開いたり操作したりする一覧に使います。各行にはデータからタイトルと補足を表示します。開いた行の表示、共有の行メニュー、名前の変更、次ページの要求に対応します。並び順とデータの取得はアプリ側が担当し、操作の要求はイベントで通知します。

各行には[リスト項目](/ja/smart/content/list-item/)（`sf-list-item`）を使います。最新の記録を末尾に追加して読む用途は[フィード](/ja/smart/content/list-feed/)を参照してください。

## 使用例

:::example {id="smart-components/list/overview" label="メール一覧" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## マークアップ

タグに読み上げ名を指定し、行データはスクリプトから渡します。

```html
<sf-list label="メール" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'コピー', icon: 'content_copy'},
  {id: 'delete', text: '削除', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

各行は `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}` の形式です。`text` はタイトル、`supporting` は補足、`date` は日付グループ用の日時、`group` はグループキーです。行ごとの `actions` に ID の配列を渡すと共通操作を絞り込めます。`false` はその行の操作を隠します。

`empty` スロットは空の状態の表示全体を置き換えます。

## バリエーション

### 日付でグループ化

`group-by` • 既定値 `none` • [属性の一覧](#属性)

`group-by="day"` は行の `date` を読者のタイムゾーンの暦日でまとめ、「今日」「昨日」、曜日、日付で示します。現地の午前 0 時にグループを再描画します。

:::example {id="smart-components/list/group-day" label="日付別の会話"}
:::

### キーでグループ化

`group-by`, `groups`, `heading-level` • [属性の一覧](#属性)

`group-by="key"` は行の `group` を使い、`groups`（`[{key, text}]`）の順にまとめます。未登録のキーは最後に置き、キーを見出しにします。`heading-level` でページ構造内の見出しレベルを指定できます。既定は 3 です。

:::example {id="smart-components/list/group-key" label="グループ別のファイル"}
:::

### グループ見出し

`sf-group-heading`・CSS クラスのみ

リスト、タイムライン、通知パネル、会話フィードが内部で使う見出しです。静的なマークアップには次のクラスを使えます。

- `sf-group-heading` は行の本文と同じサイズの太字です。隣に `sf-group-heading-date` で控えめな日付を置けます。先頭以外は見出しの上に余白が付きます。
- `sf-group-heading--size-1/2` と `sf-group-heading--size-2` は異なるサイズのリスト用です。日付は本文より 1 段階小さくなります。
- `sf-group-heading--sticky` はスクロール中も見出しを表示します。
- `sf-group-heading--divider` は会話内の日付区切り用です。中央の文言を細線で挟み、`role="separator"` を指定します。

見出しには `role="heading"` とページ内の位置に合う `aria-level` を付けます。

:::example {id="smart-components/list/group-heading" label="CSS クラスのグループ見出し"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

`size` は `sf-list-item` と同じ `1/2`、`1`（既定）、`2` から選びます。行の「⋯」と名前編集欄にも同じ段階を使います。

:::example {id="smart-components/list/sizes" label="三つのサイズ"}
:::

## 状態

### 読み込み中

`loading` • [属性の一覧](#属性)

`loading` は最初のページを取得中であることを示し、行の形をしたプレースホルダーを表示します。

:::example {id="smart-components/list/state-loading" label="読み込み中のリスト"}
:::

### 空のリスト

`empty-text` • [属性の一覧](#属性)

行がない場合は[空の状態](/ja/smart/feedback/empty-state/)を表示します。見出しは `empty-text` で指定でき、既定ではまだデータがないことを伝えます。

:::example {id="smart-components/list/state-empty" label="メールがないとき"}
:::

### 読み込みエラー

`loadFailed()` • `sf-list-retry` • [メソッド](#メソッド)

最初のページが届かなかった場合、リストは空の状態ではなくエラーを表示します。「リストを読み込めませんでした」と「再試行」ボタン（`kind: 'error'`）、再試行なしの「アクセス権がありません」（`no-access`）、またはホストのメッセージ（`refused`）です。「再試行」を押すと再び読み込み表示になり、`sf-list-retry` を送ります。次の `setItems` でエラーは消えます。

:::example {id="smart-components/list/state-failed" label="再試行付きのエラーとアクセス権なし"}
:::

## 動作

### データソースからのデータ

`data-sf-source` • `data-sf-fields`

属性 `data-sf-source` を指定すると、リストはサーバー上のデータソースを自分で読み込みます。読み込み表示、行、空の状態、または「再試行」付きのエラーを表示し、読み直しも自分で行います。レコードのどのフィールドが名前、アドレス、画像になるかはデータソースの役割で決まり、`data-sf-fields` で上書きできます。隣に置いた `data-sf-for` 付きの `sf-pagination` は同じデータソースのページを切り替えます。詳しくは[ページのデータ](/ja/guide/smart-components/data/#ページのデータ-data-sf-source)を参照してください。

サーバーは最初の応答をアイランド `data-sf-data` としてリストの中に直接出力できます。その場合、リストはすぐに行を表示し、最初のリクエストを送りません。

```html
<sf-list label="メール" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "12月分の請求書", "from": "経理部"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### 開いている行

行をクリックするか Enter を押すと `sf-list-open` が `{id, trigger}` を送ります。`trigger` は `pointer` または `keyboard` です。開いた行はホストが `selected` にその `id` を設定し、`aria-current` と背景色で示します。

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

メールをクリックするか矢印と Enter で開いてください。ログに `sf-list-open` が表示され、開いた行が強調されます。

:::example {id="smart-components/list/open" label="開いたメール" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### 行の操作

`actions` は `[{id, text, icon?, destructive?}]` で指定し、全行に共通のメニューを使います。`renamable` の場合は先頭に「名前を変更」が入ります。操作の選択は `sf-list-apply`（`{action, scope: "entry", ids}`）で通知されます。削除後に `detach(id)` で行を外すとフォーカスは隣へ移ります。

行の「⋯」または Shift+F10 でメニューを開き、「削除」を選ぶとページがその行を取り除きます。

:::example {id="smart-components/list/actions" label="ファイルに対する操作" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### 名前の変更

`renamable` を付けると F2 またはメニューで行をその場で編集できます。Enter で保存、Escape でキャンセルします。新しい名前はすぐに表示し、`sf-list-rename` が `{id, text}` を送ります。イベントのキャンセルで元に戻せます。保存に失敗した場合は `upsert()` で以前の名前に戻します。

フォルダーを選んで F2 を押してください。この例では空の名前を受け付けず、前の名前に戻します。

:::example {id="smart-components/list/rename" label="フォルダー名の変更" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### 次のページ

一覧の直後に `appearance="more"` の [ページネーション](/ja/smart/navigation/pagination/#さらに表示)を置けます。追加表示のボタンと件数を表示し、`load="button"` または `load="auto"` で読み込みの契機を選べます。`sf-pagination-load-more` に応じて一覧には `appendItems({items})`、ページネーションには新しい `current` を渡します。

:::example {id="smart-components/list/more" label="バージョン一覧" log="sf-pagination-load-more" log_open=false}
:::

### メソッド

各メソッドは `{outcome: "applied"}` または `{outcome: "refused", reason}` を返します。

| メソッド | 用途 |
|:---|:---|
| `setItems({items, options: {hasMore}})` | 一覧全体と続きの有無を設定し、ページ要求を完了します。 |
| `appendItems({items, options: {hasMore}})` | 次のページを表示済みの行の後ろに追加し、要求を完了します。 |
| `upsert({item})` | 新しい行は先頭に追加し、既存の行は位置を保って更新します。 |
| `detach(id)` | 指定行を取り除き、フォーカスを隣の行に移します。 |
| `rename(id)` | F2 と同じ編集を開始。拒否理由は not-renamable、unknown、disabled。 |
| `openMenu(id)` | 行のメニューを開く。拒否理由は no-actions、unknown。 |

## アクセシビリティ

- リスト全体で Tab の停止点は一つです。前回の行、開いている行、先頭行の順でフォーカスを戻します。矢印、Home、End はグループをまたいで移動し、Enter で行を開きます。
- Shift+F10 またはメニューキーで行の操作を開きます。「⋯」は独立した Tab の停止点にはなりません。
- F2 で名前欄を開いてフォーカスします。Enter または Escape で行に戻ります。
- グループなしの一覧は label で命名します。分類する場合は全体が label の付いたグループとなり、その中の各リストはグループ見出しで名付けます。
- 開いている行は色と aria-current で示します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `selected` | 文字列 | 空 | — | 開いている行の id。背景色と aria-current で示します。利用者の操作は open を要求するだけで、値はアプリが設定します。 |
| `group-by` | 文字列 | `none` | `none`, `day`, `key` | none は単一の一覧、day は読者のタイムゾーンの日付、key は各行の group と groups の順序で分類します。 |
| `selection` | 文字列 | `none` | `none`, `many` | many ではチェックボックスで複数行を選べます。最初はホバーまたはフォーカス時に表示し、選択中は全行に表示します。クリックで選択を切り替え、Enter は行を開きます。Shift は範囲選択、スペースは現在行の選択、携帯では長押しで選択を開始できます。 |
| `renamable` | 真偽値 | 偽 | — | F2 またはメニューで行名を編集できます。確定した名称は rename の {id, text} で通知します。 |
| `loading` | 真偽値 | 偽 | — | 初回読み込み中は行と同じ高さのスケルトンを 3 行表示します。以前の行の形や先頭のアイコン・アバターの領域を使い、本文の開始位置がずれないようにします。 |
| `leading` | 文字列 | `auto` | `auto`, `none`, `icon`, `avatar` | 読み込み時に確保する行頭の領域。auto は前回の行に合わせ、履歴がなければ空、icon はアイコン用の四角、avatar はアバター用、none は領域なしです。 |
| `lines` | 文字列 | `auto` | `auto`, `1`, `2` | スケルトンの行数。auto は前回の内容に合わせ、履歴がなければ補足行を含む形。1 は単一行、2 は補足付きの 2 行で、それぞれの高さに合わせてアバター領域を確保します。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | sf-list-item と同じサイズ段階。「⋯」とインライン編集欄にも適用します。 |
| `no-wrap` | 真偽値 | 偽 | — | 各行に全文の title を付けます。設定の有無にかかわらず、タイトルと補足は各 1 行で末尾を省略します。省略された行は全文のヒントを表示し、読み上げでは全文が残ります。 |
| `divided` | 真偽値 | 偽 | — | 各グループの最終行以外に、本文の開始位置から右端まで区切り線を引きます。未指定なら行間に線を引かず、グループを見出しで区別します。 |
| `time-format` | 文字列 | `none` | `none`, `auto`, `relative`, `exact` | 行末に日付由来の時刻を sf-time で表示します。独立した Tab 停止点はありません。未読行は強調色です。none は非表示。auto は日付グループ内で時刻、その他では経過時間や日付を自動選択。relative は常に相対表示、exact は日付グループ内で時刻、それ以外は日時です。 |
| `label` | 文字列 | — | — | 一覧の読み上げ名。空なら既定の名前を使用します。 |
| `heading-level` | 整数 | `3` | 2～6 | ページ構造内のグループ見出しのレベル。 |
| `sticky-headings` | 真偽値 | 偽 | — | スクロール時もグループ見出しが背景色付きで上端に残ります。 |
| `rows-window` | 文字列 | `auto` | `auto`, `off` | auto は 100 項目以上で content-visibility を使い、しきい値までは全項目を DOM に残すのでブラウザーの検索と印刷が可能です。既定の 1,000 項目以上では見えている項目と前後のスペーサーを描画します。グループ見出しも数えます。off は常に全件を DOM に残します。 |
| `rows-window-from` | 数値 | `1000` | — | auto で見えている項目だけを描画するしきい値。0 より大きい整数で、既定は 1,000 です。 |
| `accept-files` | 真偽値 | 偽 | — | 一覧全体をファイルのドロップ先にします。ドラッグ中に受け入れ先の名前を表示し、ドロップで attach を要求します。未指定なら無効です。 |
| `empty-text` | 文字列 | — | — | 空の一覧に表示する sf-empty-state の見出し。empty スロットで全体を置き換えられます。 |
| `items` | オブジェクトのリスト | `[]` | — | アプリの順序で渡す行の配列。各項目は {id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?} です。 |
| `groups` | リスト | `[]` | — | キーで分類する場合のグループと順序を [{key, text}] で渡します。未登録のキーは末尾に置き、キー自体を見出しにします。 |
| `actions` | リスト | `[]` | — | 行の操作を [{id, text, icon?, destructive?}] で指定します。共有メニューの「名前を変更」の後に並び、選択時は scope が entry の apply を送ります。 |
| `selection-actions` | リスト | `[]` | — | many の選択ツールバーに表示する操作を sf-bulk-actions 形式の [{id, text, icon?, status?, confirm?, undo?}] で指定します。3 件までボタン、残りは「⋯」です。危険な操作は最後に置いて確認し、scope が selection の apply を送ります。 |
| `chosen` | リスト | `[]` | — | many で選択中の行 ID を一覧順に保持します。ページから配列を設定して選択できます。一覧から消えた行は選択からも外れます。開いている 1 行は selected が表します。 |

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
| `setItems(args: object)` | オブジェクト | 一覧全体と続きの有無を設定し、ページ要求を完了します。 |
| `appendItems(args: object)` | オブジェクト | 次のページを表示済みの行の後ろに追加し、要求を完了します。 |
| `upsert(args: object)` | オブジェクト | 新しい行は先頭に追加し、既存の行は位置を保って更新します。 |
| `detach(args: object\|string)` | オブジェクト | 指定行を取り除き、フォーカスを隣の行に移します。 |
| `rename(args: object\|string)` | オブジェクト | F2 と同じインライン編集を開始します。 |
| `openMenu(args: object\|string)` | オブジェクト | 「⋯」や Shift+F10 と同じ行メニューを開きます。 |
| `loadFailed(args: object)` | オブジェクト | 最初の読み込みに失敗し、表示するものがない場合。空の状態の代わりに sf-search と同じエラー（sf-empty-state）を表示します。`error`：データソースが利用できない。「再試行」が `retry` を送ります。`no-access`：アクセス権がない。`refused`：ホストのメッセージ（`text`）、押す操作はありません。次の `set-items` で消えます。sf.data のデータソース（`data-sf-source`）は自動で呼び出します。 |
| `clearSelection()` | オブジェクト | many の選択をすべて解除して select を通知します。選択がなければ empty です。 |
| `toggleChosen(args: object)` | オブジェクト | 行の選択を切り替えます。range は最後に選んだ行からの範囲を選択します。many 以外、未知の行、無効な行では拒否します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | クリックまたは Enter で行を開く要求。アプリが行を開いて selected を設定します。 |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | 行または選択ツールバーの操作を選んだとき。scope はそれぞれ entry または selection です。 |
| `sf-list-rename` | `{ id: any, text: string }` | 名前を編集した直後。キャンセルすると元の名前に戻します。 |
| `sf-list-retry` | 空のオブジェクト | エラー表示の「再試行」（`load-failed error`、辞書 §5、`retry`）。コンポーネントは読み込み表示を出し、ホストが同じリクエストを繰り返します（sf.data のデータソースは自動で行います）。イベントをキャンセルするとエラーのままになります。 |
| `sf-list-attach` | `{ files: array, skipped: array }` | accept-files が有効な一覧にファイルをドロップしたとき。skipped は対象外のフォルダーです。アップロード自体はアプリが行います。 |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | 複数行選択が変わったとき。選択中の ID、その数、行の総数を通知します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-list>`、契約 `smart.list`、バージョン `1.27.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。ポートで接続したアプリと組み合わせて使用します。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると初期領域を確保し、データ待ちはコンポーネント独自のスケルトンになります。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 読み上げ名付きの一覧です。Tab、上下矢印、Home、End、Enter、F2、Shift+F10、メニューキーで操作できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## 関連項目

- [リスト項目](/ja/smart/content/list-item/) — 一覧を構成する個々の行。
- [フィード](/ja/smart/content/list-feed/) — 読むための時系列の記録。
- [空の状態](/ja/smart/feedback/empty-state/) — 行がない場合の表示。
- レシピ（英語）：[最初のステップ](/ja/recipes/progress/onboarding-checklist/)、[初期描画](/ja/recipes/progress/first-paint/)、[空のセクションでの最初の操作](/ja/recipes/progress/empty-state/)、[レコード一覧](/ja/recipes/find/resource-list/)、[メールと会話](/ja/recipes/find/mail-chat-list/)、[通知一覧](/ja/recipes/notify/notifications/)、[削除](/ja/recipes/remove/delete/)。
