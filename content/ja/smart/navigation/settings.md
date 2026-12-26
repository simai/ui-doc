---
title: "設定パネル"
description: "スイッチ、選択肢、スライダーをまとめ、ボタンのそばやページ内で設定を変更できます。"
---

# 設定パネル

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

閲覧テーマ、文字サイズ、表の密度、チャットの通知音など、その場で切り替える設定をまとめます。各設定はデータとして値を持ち、ページがその値をテーマや表示密度に反映します。コマンドの中に一つ二つの設定を置く場合は[コンテキストメニュー](/ja/smart/navigation/context-menu/)の設定行を使えます。

## 使用例

:::example {id="smart-components/settings/overview" label="設定" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## マークアップ

items を要素内の JSON ブロック、または settings.items プロパティで渡します。トリガーボタンは要素の子に配置します。

```html
<sf-settings look="drill" label="閲覧設定">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="閲覧設定"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "テーマ", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "システム設定", "icon": "computer"},
        {"id": "light", "text": "ライト", "icon": "light_mode"},
        {"id": "dark", "text": "ダーク", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "通知音", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

行の種類は type で決まります。

| type | 行 | value |
|:---|:---|:---|
| switch | ラベルとスイッチ | true / false |
| choice | ラベルと options: [{id, text, icon?}] | 選択 ID |
| range | ラベル、スライダー、数値。min・max・step・unit に対応 | 数値 |
| color | 色見本と名前。パレットやカスタム色を開き、options・custom に対応 | 色名（blue）または #rrggbb |
| heading | セクション見出し | — |
| separator | 区切り線 | — |
| group | text 見出しの下の items | — |

各設定にはイベントとメソッドに使う id、表示名 text を指定します。icon、2 行目の caption、disabled は任意です。値は項目ごとに保持し、values から {theme: "dark", font: "m", sound: true} のようにまとめて取得できます。

行、スイッチ、選択、スライダー、キーボード操作には[コンテキストメニュー](/ja/smart/navigation/context-menu/)を使用します。公開 CSS 変数も共通です。

## バリエーション

### 表示形式

`look` • 既定値 `drill` • [属性の一覧](#属性)

同じ項目を look によって 2 通りに配置できます。一覧専用の設定には panel もあります。旧名 tiles は 2027-01-01 まで drill として読み取ります。

#### 階層表示

既定の drill は名前の下に現在値、末尾に矢印を置きます。行を押すと同じパネル全幅で選択肢が開き、戻る操作で上に戻れます。選択中はチェック記号を付けず淡い背景で示します。スイッチは元の行で操作します。テーマ、言語、文字サイズなど長い候補に適しています。

:::example {id="smart-components/settings/drill" label="階層表示" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### 行内に配置

rows はラベルの行末にスイッチ、短い選択肢、スライダーを配置します。次の階層を開かずに設定でき、幅に収まらない選択欄だけ階層表示に切り替えます。表の表示設定などに適しています。

:::example {id="smart-components/settings/rows" label="行内の設定" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### 一覧の設定パネル

`look`, `apply`, `search` • [属性の一覧](#属性)

look="panel" はリストや表のフィルター、列、順序に使えます。sf-settings 内のトリガーの下にパネルが開き、スマートフォンではボトムシートになります。

- **セクションとタブ。** type: group は同じスクロール領域内のセクションを作ります。検索が有効でグループに fields がある場合はタブになります。
- **フィールド一覧。** type: fields は列などのチェックリストです。選択済みの行には淡い背景と末尾のチェックが付きます。sortable はハンドルまたは Alt+矢印で並べ替え、pinnable は上部に固定します。
- **検索。** search は入力に合わせて絞り込む欄を表示します。10 行以上が目安です。
- **適用。** apply="instant" は即時適用し、フッターにはリセットを表示します。button は「適用 (N)」まで変更を保持し、適用せず閉じると変更を破棄します。

:::example {id="smart-components/settings/panel" label="フィルターと列" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="フィルター">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="フィルター"></sf-button>
</sf-settings>
```

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

メニューのサイズ段階です。`1`（既定）は行の高さ 40 px、`1/2` は 32 px です。コンパクトな画面は `size` ではなく領域で指定します（下の「密度」を参照）。パネルの幅はサイズとは独立しています。

:::example {id="smart-components/settings/sizes" label="サイズ 1/2 と 1" preview=sandbox}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、パネルの行がボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/settings/density" label="標準密度とコンパクト" preview=inline}
:::

## 状態

### 無効

項目に disabled を付けると値を変更できず、矢印キーもその行を飛ばします。choice の選択肢に付けるとその選択肢だけが無効になります。

:::example {id="smart-components/settings/state-disabled" label="無効な項目" preview=sandbox}
:::

## 動作

### ボタンのそばとページ内

トリガーがある場合はページの最上位レイヤーに開き、スクロール領域に切り取られません。子にそのままボタンを配置するか trigger スロット、または for に空白区切りの ID を指定します。Esc または外側のクリックで閉じ、ボタンにフォーカスを戻します。

```html
<sf-button id="table-view-settings" icon-start="tune" text="表示"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="表の表示">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="トリガーボタン" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

ボタンと for の両方がなければサイドバーや設定ページなどの文書フロー内に常時表示します。

### テーマと配色

`type: color` • [属性の一覧](#属性)

テーマとアクセント色を一つのメニューで選べます。color 行は見本と現在の色名を表示し、開くと 10 色のパレットとカスタム色の操作が出ます。カスタム色はメニューを閉じて[色選択](/ja/smart/forms/color/)を開きます。値は blue などの色名または #00838f のような hex です。options でパレットを指定でき、custom:false で任意色を無効にします。

メニューは値を保持します。適用先の領域に theme-light・theme-dark を付け、SF.ThemePalette が生成したパレットを適用するのはページ側です。JavaScript タブを参照してください。

:::example {id="smart-components/settings/theme-color" label="設定メニューでテーマと色を変更" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### 幅

各表示形式の既定幅は 280 px です。長い項目名は折り返し、長い値は省略してツールチップで全文を表示します。幅は --sf-context-menu-inline-size で変更します。

:::example {id="smart-components/settings/long" label="長い名前と値" preview=sandbox}
:::

### スマートフォンとデスクトップ

`device` • 既定値 `auto` • [属性の一覧](#属性)

項目、選択肢、フィールドに devices: ["phone"] または ["desktop"] を指定すると対象画面でのみ表示します。非表示でも values、reset、remember には値が残ります。最寄りのサイズコンテナ、なければページが 600 px 未満なら phone、以上なら desktop です。[タッチスクリーン](/ja/guide/size-and-type/touch-screens/)も参照してください。device で強制もできます。

fields に phoneSwitch:true を指定すると通常のチェックはデスクトップ表示、独立したスイッチはスマートフォン表示を制御します。順序は共通で、値は [{id, checked, pinned, phone}] です。固定のシステム列などに phoneSwitch:false を指定するとスペースだけを確保します。タッチ操作の領域は 44 px です。

:::example {id="smart-components/settings/phone-columns" label="デスクトップとモバイルで表示する列" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: '列', items: [{
  id: 'columns', type: 'fields', text: '列', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: '注文', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: '顧客', checked: true, phone: true},
    {id: 'manager', text: '担当者', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'テキストを折り返さない', value: false, devices: ['desktop']}];
```

### 値の変更

ユーザー操作は、値を書き込む前の変更要求と、書き込んだ後の通知に分かれます。

| イベント | 発生時点 |
|:---|:---|
| `sf-settings-change` | 変更の要求。書き込み前に {id, value, previous, item} を送り、キャンセルできます。 |
| `sf-settings-changed` | 値を書き込み、表示した後。{id, value, previous, item} を通知します。 |
| `sf-settings-reset` | 初期値に戻す要求。キャンセルできます。 |

設定を実際に反映する処理は sf-settings-changed に登録します。サーバーで承認する場合は sf-settings-change をキャンセルし、承認後に setValue で更新します。それまでは元の値を維持します。

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

例のサーバーはプッシュ通知を有効にする変更だけを拒否し、スイッチはオフのままです。

:::example {id="smart-components/settings/server" label="サーバーによる承認" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### メソッド

| メソッド | 用途 | 結果 |
|:---|:---|:---|
| `setValue(id, value)` | 一つの値をイベントなしで書き込みます。 | applied、または not-found・invalid で refused |
| `setAll(values)` | {id: value} をイベントなしで復元します。 | {outcome: "applied", count}、一致なしは not-found |
| `show(id)` | ポップアップを開き、必要な階層をたどって項目にフォーカスします。 | applied、該当なしは not-found、トリガーなしは no-trigger、開く操作のキャンセルは cancelled |
| `reset()` | リセットを要求し、変更された各項目で changed を送ります。 | {outcome: "applied", count} または cancelled |

初期値はページが最初に items に渡した値です。

:::example {id="smart-components/settings/api" label="メソッド" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### 選択内容を保存する

remember に名前を渡すと SF.Preferences の sf-settings/&lt;name&gt; に保存します。ブラウザーでは localStorage の sf-pref:sf-settings/&lt;name&gt;、登録済みの SF.Preferences.useHost にはユーザー設定として渡します。変更時に保存し、初回描画前にイベントなしで復元します。カスタム要素が定義された後に values を読み取ってください。

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

値を変えて再描画すると、同じ初期値で作り直した要素にも保存した設定が反映されます。

:::example {id="smart-components/settings/remember" label="保存した値を復元" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## アクセシビリティ

- label でメニューに名前を付けます。既定はページの言語の「設定」です。スイッチは menuitemcheckbox、選択肢は menuitemradio、スライダーは slider を使います。
- トリガーには aria-haspopup="menu" と aria-expanded が付きます。開くと先頭行、閉じるとトリガーにフォーカスします。ページ内表示では移しません。
- 上下で行、Home・End で先頭と末尾。Enter・スペースで切り替え・選択・次の階層、右で入る、左・Esc で戻ります。最上位の Esc は閉じます。スライダーの左右は 1 刻み、Tab はパネルを抜けてポップアップを閉じます。
- アイコンだけのトリガーには aria-label で名前を付けてください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `look` | 文字列 | `drill` | `drill`, `rows`, `panel` | drill は名前の下に現在値、末尾に矢印を置き、同じパネルで選択肢を開きます。rows は右側に選択肢、スイッチ、スライダーを置き、幅に収まらない選択欄だけ drill にします。panel は一覧の設定をセクションまたはタブに分けます。チェック済みは淡い背景と末尾のチェック、単一選択は背景で示します。スマートフォンではボトムシートです。旧名 tiles は 2027-01-01 まで drill として扱い、非推奨を 1 回通知します。 |
| `apply` | 文字列 | `instant` | `instant`, `button` | panel の instant は即時に change と changed を送り、フッターにリセットを表示します。button は「適用 (N)」まで下書きに保持します。N はチェックした欄とオンのスイッチの数です。適用して閉じるとイベントが発生し、その前に閉じると下書きを破棄します。他の表示は常に即時適用です。 |
| `search` | 真偽値 | 偽 | — | panel の上部に検索欄を追加します。件数から自動では有効にしません。入力に合わせて text、caption、keywords を大文字小文字などの違いを無視して照合します。グループに fields がある場合はタブ表示になり、下矢印で結果に移動します。 |
| `size` | 文字列 | `1` | `1/2`, `1` | 既定の 1 は 40 px、1/2 は 32 px。値を下に表示する行は 1 行分高くなります。領域全体の密度は data-sf-density="compact" で指定します。 |
| `for` | 文字列 | 空 | — | パネルを開く要素の ID を空白区切りで指定します。trigger スロットも使えます。両方なければページ内に表示します。 |
| `remember` | 文字列 | 空 | — | SF.Preferences の sf-settings/&lt;name&gt;、ブラウザーでは sf-pref:sf-settings/&lt;name&gt; に全設定を保存し、初回描画前に復元します。ユーザー設定ホストにも渡します。形式は ID ごとの真偽値、選択 ID、数値、色名または hex、順序付きのフィールド値です。サイトの初期描画前は core/js/preferences.js の sfPreference('sf-settings/&lt;name&gt;') で同じオブジェクトまたは null を読み取れます。 |
| `device` | 文字列 | `auto` | `auto`, `phone`, `desktop` | auto は最寄りのサイズコンテナ、なければページを測り、600 px 未満が phone、以上が desktop です。ホストからも明示でき、devices を持つ項目は対応する画面でのみ表示します。 |
| `label` | 文字列 | — | — | パネルの読み上げ名。既定はページの言語の「設定」。 |
| `apply-count` | 数値 | — | — | 非負の整数で「適用 (N)」の件数を上書きします。パネル外の条件も数える場合に使用します。 |
| `close-label` | 文字列 | — | — | 独自の閉じるボタンを持たない sf-modal、sf-drawer、dialog 内のパネルなどに表示する閉じる操作名。 |
| `reset-label` | 文字列 | — | — | フッターのリセットボタン名。 |
| `search-placeholder` | 文字列 | — | — | 検索欄のプレースホルダーと読み上げ名。 |
| `empty-text` | 文字列 | — | — | 検索結果が空の場合のメッセージ。省略時はページ言語の既定の文言です。 |
| `pin-label` | 文字列 | — | — | 未固定行の固定ボタンのヒントと読み上げ名の接頭辞。 |
| `unpin-label` | 文字列 | — | — | 固定済み行の固定解除ボタンの文言。 |
| `move-label` | 文字列 | — | — | 並べ替えのキー操作を説明するテキスト。既定は Alt と上下矢印で移動する案内です。 |
| `items` | リスト | `[]` | — | JSON ブロックまたはプロパティで設定を渡します。switch は真偽値、`range` は数値、`color` は 10 色の標準パレット名または hex を値とします。`choice` の値は `options` 内の `id` です。各選択肢には `id`、`text`、任意の `icon` と `swatch` を指定できます。`swatch` は CSS の色または `{light, dark}` の組です。有効な色は、表示形式を問わず選択肢名の前に丸い色見本として表示され、アイコンより優先されます。無効な色は表示されません。`color` は options・custom・カスタム色選択、range は min・max・step・unit をサポートします。heading、separator、group で区切れます。各項目の icon、caption、disabled と各選択肢の disabled を指定でき、旧 tile は無視します。panel の fields は id、text、checked、pinned、disabled を持つ options を受け取り、sortable でハンドル・Alt+矢印、pinnable で固定します。値は順序付き [{id, checked, pinned}]。choice も並べ替え・固定に対応し、選択値は ID のまま、順序は arrange と arranged の [{id, pinned}] で通知します。選択肢単位の sortable:false・pinnable:false は位置と操作分の幅を保ちます。devices は項目・子・選択肢の対象端末を絞り、値は保持します。fields の phoneSwitch:true は [{id, checked, pinned, phone}] を返します。phoneSwitch:false の選択肢はスイッチの幅だけを確保します。 |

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
| `setValue(args: object)` | オブジェクト | 指定した ID の値をイベントなしで書き込みます。未知の ID は not-found、不正な値は invalid。 |
| `setAll(args: object)` | オブジェクト | ID と値を一括で書き込みます。イベントなしで、該当項目がなければ not-found。 |
| `show(args: object\|string)` | `Promise<object>` | 対象行を表示しフォーカスします。未知の ID は not-found、トリガーなしは no-trigger、キャンセル時は cancelled。 |
| `reset()` | オブジェクト | リセット要求後に初期値に戻し、各変更が changed を発行します。要求のキャンセル時は元の値を保ちます。 |
| `open(args?: object)` | `Promise<object>` | panel のポップアップを最初のトリガー位置に開きます。タブ番号も指定でき、すでに開いていればタブだけ切り替えます。対象外は not-popup、トリガーなしは no-trigger、要求のキャンセルは cancelled。 |
| `close()` | オブジェクト | panel のポップアップを理由 api で閉じ、未適用の下書きを破棄します。閉じていれば not-open、要求のキャンセルは cancelled。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | 値の変更要求。キャンセルされれば setValue による更新まで元の値を保ちます。 |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | 書き込みと表示・保存後の通知。reset は変更ごとに発行し、setValue・setAll は発行しません。 |
| `sf-settings-reset` | 空オブジェクト | 初期値へのリセット要求。キャンセルすると現状を維持します。 |
| `sf-settings-open` | 空オブジェクト | panel のポップアップを開く前。キャンセルできます。他の表示は内部メニューの open を使用します。 |
| `sf-settings-opened` | 空オブジェクト | panel のポップアップを描画した後。 |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | panel を閉じる要求。reason は escape、outside、close、api など。unsaved は button モードの下書き変更の有無です。キャンセルすると開いたままです。ページのダイアログ内に置いたパネルでも閉じるボタンがこの要求を送り、許可されると親を閉じます。 |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | ポップアップが閉じた後。またはダイアログがパネルの閉じる操作を受け入れた後。 |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | choice の順序・固定変更の要求。書き込み前にキャンセルできます。button は適用時に通知します。fields は順序を値に含め、change・changed を使います。 |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | choice の options に順序を書き込み、表示が変わった後。remember は選択値だけを保持します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-settings>`、契約 `smart.settings`、バージョン `1.13.4` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが data-sf-skeleton="block" を出力し、コードの読み込み中に領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きメニューです。矢印と Home・End で移動、Enter・スペースで操作、右で入り左・Esc で戻り、最上位の Esc で閉じてトリガーに戻ります。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## 関連項目

- [コンテキストメニュー](/ja/smart/navigation/context-menu/) — コマンドと設定を同じメニューに配置。
- [言語選択](/ja/smart/navigation/language/) — サイトの言語を選択。
- [アイコンボタン](/ja/smart/actions/icon-buttons/) — パネルを開くトリガー。
- レシピ：[一覧ツールバー](/ja/recipes/find/list-toolbar/)。
