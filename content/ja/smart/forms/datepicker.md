---
title: "日付選択"
description: "日付、期間、日時、時刻を選択します。ポップアップまたはページ内のカレンダーを使えます。"
---

# 日付選択

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.1]{variant=outline scheme=on-surface size=1/2}

日付、期間、日時または時刻を選択し、月・年単位で移動できます。日付を手入力するよりカレンダーで探しやすい場合に適しています。直接入力が主なら[テキストフィールド](/ja/smart/forms/inputs/)も使えます。

sf-input-date は[カレンダーの CSS クラス](/ja/components/forms/datepicker/)を使って描画します。

## 使用例

:::example {id="smart-components/datepicker/overview" label="日付を選択した結果" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

既定ではラベル付きの欄とカレンダーアイコンを表示します。クリックまたはキーボードでカレンダーを開けます。

```html
<sf-input-date label="会議の日付" name="meeting" value="2026-09-03"></sf-input-date>
```

label は欄の上に表示します。レコードパネルなどで別のラベルがすでにある場合は label を省き、aria-label でネイティブ入力欄に名前を付けてください。

value に YYYY-MM-DD 形式で選択日を指定します。選択日はプライマリ色で塗り、日を選ぶとポップアップが閉じます。close-on-select="false" なら開いたままです。

### ラベルのヘルプ

`help` • [属性の一覧](#属性)

help はラベルの後に説明ボタンを追加します。ラベル行の高さは変わりません。ボタンにはどの項目の説明かがわかる名前が付きます。

:::example {id="smart-components/datepicker/help" label="ラベル横のヘルプ"}
:::

## バリエーション

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

size は共通のサイズ段階を使います。例では 1/2、1、2 を比較します。

:::example {id="smart-components/datepicker/sizes" label="サイズ 1/2、1、2"}
:::

### 期間

`range`, `start-value`, `end-value` • [属性の一覧](#属性)

range を指定すると 1 回目で開始日、2 回目で終了日を選びます。終了日が前なら日付を入れ替えます。一つの欄に「2026/09/01 – 2026/09/07」のように表示します。初期値は start-value と end-value。チェックインとチェックアウトなど欄を分ける場合は二つのコンポーネントを配置します。

:::example {id="smart-components/datepicker/range" label="レポートの対象期間"}
:::

### 週末

`weekend`・既定はページのロケール・[属性一覧](#属性)

週末を赤で表示し、日付の読み上げ名に休日であることを加えます。既定はロケールに従い、日本は土日、ar-EG は金土です。weekend="none" なら強調しません。独自の曜日は 0（日）～6（土）をコンマ区切りで指定します。

:::example {id="smart-components/datepicker/weekend" label="地域ごとの週末と週末の強調なし"}
:::

### 祝日と振替日

`holidays`・既定は空・[属性一覧](#属性)

サイトが {date, kind, name} の一覧をプロパティまたは JSON 属性で渡します。holiday・day-off（振替休日）は休日色、working-day（振替出勤日）は平日色です。数字の下にドットが付き、読み上げ名と、ホバー・フォーカス・選択中の日の下の説明に名前が入ります。国別の祝日データはサイトで用意してください。

:::example {id="smart-components/datepicker/holidays" label="祝日、振替休日、振替出勤日"}
:::

### 日付と時刻

`mode`, `date`, `min-time` • [属性の一覧](#属性)

mode が入力対象を決めます。

- date（既定）は日付を YYYY-MM-DD で返します。
- datetime はカレンダーの下に時刻行が付き、値は YYYY-MM-DDTHH:mm です。
- time は時刻行だけを表示し、値は HH:mm、アイコンは schedule です。

min-time・max-time（HH:mm）は全日共通の時刻制限です。minute-step は毎正時からの 1～60 分の刻みで既定は 1。15 なら 00、15、30、45 分を指定できます。range は date モード専用です。

:::example {id="smart-components/datepicker/datetime" label="日付と時刻"}
:::

### 期間のプリセット

`presets`, `min-date`, `max-date` • [属性の一覧](#属性)

range で presets を指定すると日付グリッドの横に選択肢が出ます。組み込み ID は today、yesterday、last-7-days、last-30-days、this-week、this-month、last-month です。属性にはコンマ区切り、プロパティには {id, label, relative} または {id, label, range:[from,to]} の配列を渡します。相対期間は利用者の現地日付、週の始まりはグリッドと同じです。min-date・max-date で範囲を切り詰め、該当日なしは無効になります。末尾の任意期間を選ぶとプリセットを解除してグリッドへ移ります。

横に収まらない場合はグリッドの上に横一列で表示します。このリストは一つの Tab 停止点で、矢印キーで項目を移動します。

:::example {id="smart-components/datepicker/presets" label="定義済みの期間"}
:::

### ページ内カレンダー

`input` • [属性の一覧](#属性)

input="false" は入力欄とポップアップの代わりにカレンダーをそのまま表示します。スケジュール画面のサイドバーなどに使えます。

:::example {id="smart-components/datepicker/inline" label="入力欄のないカレンダー"}
:::

### 月・年のグリッド

`context` • [属性の一覧](#属性)

context="month" または context="year" で月・年の選択画面から開きます。コードからは setContext() を使えます。

:::example {id="smart-components/datepicker/context" label="月と年を選ぶ"}
:::

## 状態

### エラー

`invalid`, `error-message` • [属性の一覧](#属性)

invalid はエラー枠と内部欄の aria-invalid="true" を設定します。error-message は無効時にだけ表示し、invalid を外すと枠・属性・文言を消します。「契約開始日以降」などの条件はページが change を受けて確認し、picker.toggleAttribute("invalid", wrong) などで反映します。

:::example {id="smart-components/datepicker/invalid" label="エラーのある日付"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

disabled は入力欄とカレンダーの両方を無効にします。

:::example {id="smart-components/datepicker/state-disabled" label="無効な日付欄"}
:::

### 読み取り専用

`readonly`, `range` • [属性の一覧](#属性)

readonly は日付を表示・送信できますが、キーボード入力やカレンダーの展開・変更はできません。期間は通常状態でもグリッドで選ぶ方式です。

:::example {id="smart-components/datepicker/state-readonly" label="読み取り専用の日付"}
:::

## 動作

### 日付を直接入力する

単一の日付は format の書式または ISO 形式で入力できます。日本語では例として 2026/10/14 と 2026-10-14 は同じ日です。YYYY は 4 桁、YY は 2 桁、月日は 1～2 桁、区切りはピリオド、スラッシュ、ハイフン、コンマ、空白が使えます。年は 1000～9999 です。複数の日付を連結した文字列、5 桁の年、末尾に余計な文字がある場合、存在しない日付、範囲外の日付は以前の値に戻します。入力途中の文字で保存値を消しません。空にすると値を消して change を送ります。Enter は確定、スペースは文字入力、下矢印はカレンダーを開きます。空欄の形式表示もページの言語に従います。

例に 2026/11/20 と入力し Enter で確定してください。その後、許容範囲外の 2027/01/01 を入力すると前の値に戻ります。change はログで確認できます。

:::example {id="smart-components/datepicker/keyboard" label="キーボード入力と選択範囲" preview=sandbox log="change" log_console=true log_open=false}
:::

期間欄の start-value と end-value もそれぞれ一つの日付でなければなりません。

### 入力マスク

mask、mask-pattern、mask-lazy、mask-placeholder-char、mask-options を内部の入力欄に渡します。直接入力できるモードで使えます。

mask-pattern を省くと format から各文字を 1 桁としてマスクを作ります。YYYY/MM/DD は ____/__/__ です。数字だけを入力すれば区切りを自動で表示します。mask-lazy は入力の進行に合わせてマスクを表示します。

:::example {id="smart-components/datepicker/mask" label="日付の入力マスク" preview=sandbox log="change" log_console=true log_open=false}
:::

### 値・書式・選択範囲

format は DD、MM、YYYY、YY で表示を指定します。未指定時はページの地域に対応した順と区切りになり、en-US は MM/DD/YYYY、de は DD.MM.YYYY、sv-SE は YYYY-MM-DD です。min-date・max-date の外は日付だけでなく対象外の月・年も選べません。固定の ISO 日付で指定し、明日などの相対値はページで計算してください。

value 属性は初期値です。手入力または value = "" で消すと、元の value 属性を書き換えずに date="" として空を保持します。空を含め date 属性が存在すればそちらを優先します。

### 時刻

時と分には入力欄と前後の増減ボタンがあります。[日付と時刻](#日付と時刻)の例で試せます。上下矢印は 1 時間または設定した分刻みで増減し、23 時の次は 00 時です。Home・End は許容範囲の最初と最後。時を 2 桁入力すると分に進み、左右矢印で切り替えられます。Enter は閉じて欄に戻ります。増減ボタンは同じキー操作があるため Tab 順から外します。

datetime で日を選ぶと表示中の時刻を保持し、その日で使えなければ最初に許可された時刻を使います。パネルは開いたまま時の入力欄にフォーカスします。Enter・Esc で閉じます。

datetime は地域の完全な日付に半角空白と HH:mm、time は HH:mm を入力します。時は 00～23 です。2026-11-05T10:30、2026-11-05 10:30、10:30 なども受け付けます。日時欄で日付だけを入力しても深夜には変換しません。範囲外や分刻みから外れた値は元に戻ります。

値はホストが渡した現地の時計の時刻で、タイムゾーン処理はホストが担当します。秒・小数・タイムゾーン付きの 2026-11-15T10:30:15+03:00 などは日と分まで読み、編集後は 2026-11-15T18:05 のように分精度で書きます。保存済みの日付だけの値は datetime では 00:00 です。min-date・max-date に時刻を付けると、その日だけに適用します。フォームは datetime-local・time と同様に値をそのまま送ります。

### 最初に表示する月

選択済みの日付、確定または入力中の有効な日付、value で与えた日付の月を開きます。期間は開始月、未選択は今月です。表示月も min-date・max-date の範囲に収まります。手動で移動した月は閉じると忘れます。空欄で特定の月にするには month（1 月は 0）と year を指定します。

### プリセットと変更イベント

プリセットを選ぶと期間を設定し終了月を表示します。change の detail.preset は相対期間なら {id, relative}、固定なら {id}、手動選択なら null です。「過去 7 日間」を今日の日付と独立して保存できます。復元時に preset に ID を渡すと start-value・end-value より優先し、描画時に再計算してイベントを送りません。

### 言語と週の始まり

月名、曜日、操作ボタン名は最寄りの lang に従います。locale="en-GB" などで上書きできます。週の始まりはブラウザーの Intl データから取得し、en-GB なら月曜、en-US は日曜、ar-EG は土曜です。week-start に日曜 0～土曜 6 を指定して個別に変更できます。format がなければ欄の書式もロケールに従います。

:::example {id="smart-components/datepicker/locale" label="カレンダーの言語と週の開始曜日"}
:::

### フォームの値

フォームの名前は input-name を優先し、なければ name を使います。フォームには日付 YYYY-MM-DD、期間 start/end、日時 YYYY-MM-DDTHH:mm を渡します。無効な欄は送信しません。

```html
<form action="/orders">
  <sf-input-date label="配送日" name="delivery_date"></sf-input-date>
</form>
```

### モバイルで期間を選ぶ

lg 未満では期間選択がボトムシートになります。曜日行を固定し、縦に並んだ月をスクロールして 2 回のタップで期間を選びます。下部の「完了」で確定します。閉じるボタン、背景、Esc、下へのスワイプで閉じると以前の値を維持します。[期間の例](#期間)をプレビューの端末幅切り替えで試せます。

### 変更イベント

日付の選択時にホスト要素がバブリングする change を送ります。event.detail に次の値が含まれます。

| フィールド | 内容 |
|:---|:---|
| `value` | 日付または期間の [start, end]。 |
| `formattedValue` | 欄の書式で表した日付または期間。 |
| `range` | 期間モードなら true。 |
| `preset` | 相対なら {id, relative}、固定なら {id}、手動なら null。 |
| `format` | format の値。 |
| `startValue`, `endValue` | 期間の開始日と終了日（YYYY-MM-DD）。 |
| `formattedStartValue`, `formattedEndValue` | 欄の書式に従う開始・終了日。 |
| `mode` | date、datetime、time。 |
| `time` | datetime と time の HH:mm。未選択なら空文字列。 |
| `date`, `isoValue` | ISO 値。単一なら value と同じで、期間は start/end、未完なら開始日のみ。 |

期間選択は開始日と終了日で 2 回発行します。最初は endValue が空です。どの change にも formattedValue が付きます。

内部 input のネイティブ change・input は外に出さず、ホストが変更ごとに 1 回 change を発行します。これにより表示テキストが ISO 値を置き換えません。フォームなどの祖先で購読する場合は他の欄からも来るため event.target を確認してください。

### 値とパネルをコードで操作する

value プロパティでは日または開始・終了の配列を読み書きします。専用のクリアボタンはなく、単一日を手入力で消すと change が発生します。コードから value = "" とした場合は発生しません。formattedValue や期間の formattedStartValue・formattedEndValue は随時参照できます。openPanel()、closePanel()、togglePanel() で開閉、openPanel({options:{focusCalendar:true}}) で選択日へフォーカス、closePanel({options:{restoreFocus:true}}) で入力欄に戻せます。

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## アクセシビリティ

- label で名前を付けます。input="false" のページ内カレンダーの名前は月と年です。
- 入力欄の下矢印でカレンダーを開いて日付にフォーカスします。編集可能な単一欄の Enter は確定、スペースは空白入力です。期間を表示する欄では Enter とスペースでも開けます。属性 readonly の欄は開きません。
- 表示ラベルがなければ aria-label を指定します。Tab 順に入る日は一つです。
- 矢印で日付を移動し、RTL の水平方向は反転します。Home・End は週の開始・終了、PageUp・PageDown は前月・翌月です。
- Esc は月・年選択から日付へ戻り、続いてパネルを閉じて入力欄へ戻ります。外側のダイアログなどは閉じず、入力した値も保ちます。
- 各日付ボタンは完全な日付を名前に含み、今日を aria-current="date"、選択日を aria-pressed で示します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `date` | 文字列 | 空 | — | モードに応じた ISO 値。date は YYYY-MM-DD、datetime は YYYY-MM-DDTHH:mm、time は HH:mm。date が存在しないときだけ value を読みます。date="" はクリア済みです。 |
| `start-value` | 文字列 | 空 | — | 期間の開始日（ISO）。 |
| `end-value` | 文字列 | 空 | — | 期間の終了日（ISO）。 |
| `max-date` | 文字列 | 空 | — | 選択できる最終日。それ以降は無効です。datetime ではその日の終了時刻も指定できます。 |
| `min-date` | 文字列 | 空 | — | 選択できる最初の日。それ以前は無効です。datetime ではその日の開始時刻も指定できます。 |
| `mode` | 文字列 | `date` | `date`, `datetime`, `time` | 日付、日時、または時刻。ホストが渡した現地の時計の値として扱います。 |
| `min-time` | 文字列 | 空 | — | datetime・time で選べる最も早い時刻（HH:mm）。 |
| `max-time` | 文字列 | 空 | — | datetime・time で選べる最も遅い時刻（HH:mm）。 |
| `minute-step` | 整数 | `1` | 1～60 | 正時から数える分の刻み。範囲は 1～60。刻みに合わない入力は受け付けません。 |
| `range` | 真偽値 | 偽 | — | 単一日ではなく開始日と終了日を選びます。date モード専用です。 |
| `month` | 整数 | — | 0～11 | 開いたときに表示する月。0 は 1 月、11 は 12 月。既定は選択日または今月です。 |
| `year` | 整数 | — | — | 開いたときの年。既定は選択した年、未選択なら今年です。 |
| `context` | 文字列 | 空 | 空、`month`, `year` | 最初に表示するグリッド。空は日付、month は月、year は年。 |
| `week-start` | 整数 | — | 0～6 | 週の開始曜日。日曜は 0、月曜は 1、土曜は 6。既定はロケールに従います。 |
| `weekend` | 文字列 | 空 | — | 休日を赤色と読み上げ名で示します。未指定は Intl の地域データ、取得できなければ土日です。none は強調なし。6,0 は土日、5,6 は金土。日曜日には 7 も指定できます。 |
| `locale` | 文字列 | 空 | — | 月・曜日・操作名のロケール。既定はページの言語です。 |
| `format` | 文字列 | 空 | — | 入力時と表示時の形式。DD、MM、YYYY、YY、時刻の HH と mm を使います。未指定は Intl.formatToParts による地域順で、日本語は年月日、en-US は MM/DD/YYYY、de は DD.MM.YYYY。datetime は日時、time は HH:mm を表示します。内部値は ISO のままです。 |
| `close-on-select` | 真偽値 | 真 | — | 日付または期間の終了日を選んだらパネルを閉じます。 |
| `input` | 真偽値 | 真 | — | 入力欄を表示します。false はカレンダーだけをページ内に表示します。 |
| `portal` | 真偽値 | 真 | — | パネルを文書末尾に配置し、祖先の切り抜きに隠れないようにします。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled` | bordered は枠付き、filled は背景と下線です。未知の値では bordered を使います。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input と共通の 5 段階のサイズ。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | short は 20 文字、medium は 28、long は 44 文字。標準は 160・224・352 px、コンパクト時やモバイルは 140・196・308 px を目安にコンテナ幅内に収まります。未指定なら全幅です。 |
| `input-name` | 文字列 | 空 | — | フォームのフィールド名。name より優先します。 |
| `placeholder` | 文字列 | 空 | — | 空欄に表示する形式例。編集可能な日付はロケールに合った年月日の書式を表示します。期間と読み取り専用の既定は空です。 |
| `label` | 文字列 | 空 | — | 入力欄の表示ラベル。 |
| `disabled` | 真偽値 | 偽 | — | 欄とカレンダーを無効にします。 |
| `required` | 真偽値 | 偽 | — | フォームで必須とします。 |
| `invalid` | 真偽値 | 偽 | — | 内部 input に aria-invalid を付け、エラー色の枠を表示します。解除時は元に戻ります。 |
| `error-message` | 文字列 | 空 | — | 無効な間だけ欄の下に表示するエラー。 |
| `hint` | 文字列 | 空 | — | 欄の説明として読み上げるヒント。エラー中は error-message が代わりに表示されます。 |
| `help` | 文字列 | 空 | — | ラベルの後の sf-help-mark に表示する説明。ラベルと同じ文字サイズで行の高さを維持し、読み上げ名に対象を含めます。 |
| `icon-start` | 文字列 | 空 | — | 開始側に日付の用途を示すアイコンを配置します。left-icon に対応する正式名です。末尾の選択ボタンはカレンダー（時刻は時計）です。 |
| `hint-icon` | 文字列 | 空 | — | 末尾のヒントアイコン。エラー状態でも表示します。 |
| `input-root-class` | 文字列 | 空 | — | 入力欄のルートに追加するクラス。 |
| `mask` | 真偽値 | 偽 | — | キーボード入力を指定形式に合わせるマスク。 |
| `mask-pattern` | 文字列 | 空 | — | 未指定なら format の各文字を数字として解釈し、YYYY/MM/DD は 0000/00/00 になります。 |
| `mask-lazy` | 真偽値 | 偽 | — | 入力に合わせて未入力位置のプレースホルダーを表示します。 |
| `mask-placeholder-char` | 文字列 | `_` | — | 未入力位置を表す文字。 |
| `mask-options` | 文字列 | 空 | — | 内部欄に渡す詳細なマスク設定の JSON。 |
| `name` | 文字列 | 空 | — | フォームのフィールド名。input-name の指定が優先します。 |
| `preset` | 文字列 | 空 | — | 選択済みプリセットの ID。start-value と end-value より優先し、相対範囲は描画時の利用者の現地日付から計算します。設定時にイベントは発生しません。 |
| `readonly` | 真偽値 | 偽 | — | 読み取り専用。値を表示・送信しますが、入力・展開・インラインのグリッド操作は無効です。期間をキーボードで直接入力できないこととは別の設定です。 |
| `value` | 文字列または配列 | 空 | — | モードに応じた ISO 値。期間のプロパティは [start, end] で、終了日未選択なら空文字列です。属性は初期値で、クリア後に復活しません。 |
| `open` | 真偽値 | 偽 | — | パネルの展開状態。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合の読み上げ名。 |
| `presets` | リスト | `[]` | — | 期間選択のプリセット。属性には組み込み ID をコンマ区切りで指定します。 |
| `holidays` | リスト | `[]` | — | サイトが用意する特別日の配列。date、kind、任意の name をプロパティか JSON 属性で渡します。holiday・day-off は休日色、working-day は平日色。印、読み上げ名、日付選択・フォーカス・ホバー時の説明を表示します。空なら通常の週末だけを示します。 |
| `day-marks` | オブジェクト | `{}` | — | 日付ごとの印。プロパティには (isoDate) から {count?, tone?, label?} または null を返す関数、または ISO 日付をキーとするマップを指定できます。属性は JSON マップです。件数が未指定または 1 ならドット、2 以上なら最大 99+、1 未満は非表示です。色の既定は primary。セルの高さは一定です。読み上げ名には label またはロケールの件数を加えます。関数のデータ更新後は refresh() を呼び、新しいマップの代入時は自動で更新します。 |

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
| `openPanel(args: object)` | オブジェクト | ポップアップを開き、必要ならカレンダーにフォーカスします。 |
| `closePanel(args: object)` | オブジェクト | 閉じて必要なら入力欄にフォーカスを戻します。 |
| `togglePanel()` | オブジェクト | 値を変えずに開閉します。 |
| `choosePreset(args: object)` | オブジェクト | プリセットを適用し、終了月を表示して change を 1 回発行します。 |
| `chooseCustomRange()` | オブジェクト | プリセットを解除してグリッドにフォーカスします。 |
| `refresh()` | オブジェクト | 関数で渡した日別マーカーのデータが変わったときに再描画し、applied を返します。 |
| `setContext(context: string)` | オブジェクト | 日・月・年のグリッドを切り替えます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | 日付、時刻、または期間の端点を選んだとき、ホスト要素から発行します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-date>`、契約 `smart.input-date`、バージョン `1.18.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験提供。製品で利用されています。今後のリリースで変更される場合があります。 |
| コードの読み込み前 | サーバーが data-sf-skeleton="block" を出力し、読み込み中に領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ダイアログとして読み上げます。label または aria-label を指定し、Tab・Shift+Tab、Enter、スペース、Esc、矢印、Home・End、PageUp・PageDown で操作できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-date` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-date` |

## 関連項目

- [テキストフィールド](/ja/smart/forms/inputs/) — 直接入力のほうが適している場合。
- [カレンダーの CSS クラス](/ja/components/forms/datepicker/) — 静的なカレンダーの外観。
- レシピ：[購入手続き](/ja/recipes/edit/checkout/)、[レポートの対象期間](/ja/recipes/find/report-period/)。
