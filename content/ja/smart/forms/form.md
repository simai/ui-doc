---
title: "フォーム"
description: "フィールド定義からフォームを作り、ラベル、必須表示、ヒント、エラー、グループ、保存や回答の操作をまとめて管理します。"
---

# フォーム

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

フォームに項目と値を渡すと、ラベル、必須の印、ヘルプ、ヒントやエラーを各項目のそばに表示します。グループ、レイアウト、エラーの一覧、操作ボタンもフォームが管理します。入力欄にはレコードカード、表、フィルターと共通の SIMAI Framework フィールドを使います。レコードの編集、設定ページ、ブロック設定、問い合わせに適しています。設定メニューの行は[設定](/ja/smart/navigation/settings/)、各フィールドを手動で組み合わせる場合は[フォームフィールド](/ja/guide/components/form-fields/)を参照してください。

## 使用例

「テキスト」と「リンク」を空にして「保存」を押してください。各項目のそばにエラー、フォームの上に各項目へのリンクが出ます。実装は JavaScript タブで確認できます。

:::example {id="smart-components/form/overview" label="メール内のボタン" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## マークアップ

各フィールド、グループ、値は `<script type="application/json" data-sf-settings>` または JavaScript のプロパティで指定します。label はスクリーンリーダーが読み上げるフォームの名前です。

```html
<sf-form label="ボタン">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "テキスト", "propertyType": "string", "required": true}],
     "value": {"text": "詳細"}}
  </script>
</sf-form>
```

フィールド定義ではレジストリの型と設定（propertyType、template、templateParams、required、readonly、placeholder、options、min、max、step、unit、decimals、金額なら currency、currencies、currencyDisplay）に加え、次のキーを使えます。

| キー | 用途 |
|:---|:---|
| `key` | value に保存する値のキー。 |
| `label` | フィールドのラベル。操作する入力欄の名前にもなります。 |
| `hint` | 項目の下に表示する補足。エラーがあると同じ場所にエラーが表示され、項目と一緒に読み上げられます。 |
| `help` | ラベルの後の「?」で表示する説明。 |
| `width` | short は最大 20 文字幅、medium は 28 文字幅、full は行全体。未指定時は隣の項目と横に並べられます。 |
| `group` | groups で指定したグループキー。 |
| `when` | 表示・必須・有効の[条件](#フィールドの条件)。 |

groups は表示順に並べた {key, label} の配列です。2 グループ以上の場合はそれぞれに見出しを付け、間に線を表示します。選択肢が五つ以下ならラジオボタンまたはチェックボックス、それより多ければドロップダウンを使います。readonly: true は値をテキストとして表示します。フィールドモジュールが扱えない型は表示しません。

## バリエーション

### ラベルの位置

`labels` • 既定値 `top` • [属性の一覧](#属性)

| 値 | 用途 |
|:---|:---|
| `top` | 項目の上にラベルを置きます。申請、レコード編集、ダイアログに適しています。 |
| `start` | 設定ページや管理画面のレコードカードで、ビューポートの幅が 44rem 以上、かつフォームの幅が 20rem を超える場合に、ラベルをフィールドの横の列に揃えます。それ以外では、ラベルはフィールドの上に表示されます。 |

列数はウィンドウではなくフォームの幅で決まります。幅が 44rem 以上なら width 未指定の項目が 2 列、それ未満は 1 列になります。

:::example {id="smart-components/form/labels" label="項目の上と横に置いたラベル"}
:::

## 状態

### 閲覧モード

`mode` • 既定値 `edit` • [属性の一覧](#属性)

mode="view" はレコードカードのように値をテキストで表示し、その下に編集ボタンを置きます。編集ボタンで入力に切り替わり、保存・キャンセルで閲覧に戻ります。空の値は「未指定」と控えめに表示します。

:::example {id="smart-components/form/view" label="連絡先の閲覧と編集" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### 回答を送信する

`apply="answer"`, `state` • [属性の一覧](#属性)

チャットやフィード内の一度だけ回答するフォームには apply="answer" を使います。送信すると検証後に pending になり、項目をロックして送信中と表示し、sf-form-answer を送ります。キャンセルも選べます。結果はページが state に設定します。accepted は送信済みの値、declined は非表示、expired は回答期限切れです。届かなければ open に戻します。メッセージ内には項目とボタンが一段小さい size="1/2" が適しています。

:::example {id="smart-components/form/answer" label="チャットの回答を評価" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## 動作

### 保存とエラー

保存ボタンは常に押せます。ボタンを押すか 1 行の入力欄で Enter を押すと検証します。正しければ sf-form-submit の value に表示中の全項目が入り、キャンセルされなければ保存済みになります。サーバーの応答を待つときはイベントをキャンセルし、フィールドのエラーを setErrors で反映します。

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // サーバーの応答を待つ
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // 新しい保存状態
});
```

保存時に各項目の下にエラーを表示します。その後は変更した項目を離れると検証し、正しい値になるとエラーが消えます。エラーが二つ以上ならフォーム上部にリンク付きの一覧を表示してフォーカスし、一つならその項目に移動します。最初の変更でボタンの下に未保存と表示し、キャンセルは保存済みの値に戻して sf-form-cancel を送ります。

### 即時適用

apply="instant" ではボタンを表示せず、変更をその都度適用します。設定パネルやエディターのブロック設定に使えます。sf-form-change は {key, value} を通知し、真偽値は既定でスイッチになります。

:::example {id="smart-components/form/instant" label="ブロック設定" log="sf-form-change" log_console=true log_open=false}
:::

### フィールドの条件

各フィールドの when は、他の項目の現在値に基づいて visible（表示）、required（必須）、enabled（操作可）を決定します。

| 条件 | 成立する場合 |
|:---|:---|
| `{"field": "k", "op": "eq", "value": v}` | k の値が v に等しい。ne は異なる場合。 |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | 指定した値のいずれかに一致。not_in はどれにも一致しない場合。 |
| `{"field": "k", "op": "empty"}` | 空の場合。not_empty は値がある場合。 |
| `{"field": "k", "op": "gt", "value": 1000}` | 数値または日付が指定値より大きい。gte は以上、lt は未満、lte は以下。 |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | それぞれ、すべて成立、一つ以上成立、条件が成立しない場合。 |

非表示の項目は検証・送信の対象外ですが、再表示されたときのため値を保持します。無効な項目は readonly と同じテキスト表示です。

:::example {id="smart-components/form/conditions" label="宅配便を選んだときだけ住所を入力" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### スクリプトから値を操作する

- value に値を代入すると保存済みの状態になり、エラーと変更フラグが消えます。読み取ると現在値が得られます。
- 読み取り専用の valid はすべて有効か、dirty は未保存の変更があるかを示します。
- checkValidity() は送信せずに検証・表示し、reset() はイベントなしで保存済みの値に戻します。
- fieldHost は参照選択のページ読み込みやファイルのアップロードを実装するホストです。レコードカードではグループの編集時にフォームへ渡します。

### 外観

公開プロパティは --sf-form-field-gap、--sf-form-group-gap、--sf-form-label-color、--sf-form-summary-background-color、--sf-form-footer-background-color です。長い設定フォームで footer="sticky" を指定すると、ボタン領域をスクロール領域の下端に固定します。

## アクセシビリティ

- label をフォームランドマークの名前にします。フォームの見出しに合わせてください。
- 各欄はラベルで名前が付き、ヒントやエラーも一緒に読み上げます。グループには見出しが付きます。
- Tab は入力順に移動し、最後に保存・キャンセル、閲覧中は編集ボタンに移ります。
- 送信時にエラーが一つなら該当欄、複数なら role="alert" の一覧にフォーカスします。一覧のリンクで対応する欄に移動できます。
- 編集を始めると最初の入力欄、閲覧に戻ると編集ボタンにフォーカスします。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `apply` | 文字列 | `submit` | `submit`, `instant`, `answer` | submit は保存・キャンセルボタンを表示し、必須の真偽値をチェックボックスで入力します。変更後は未保存を示すメッセージが出ます。instant はボタンなしで項目ごとに即時適用し、真偽値はスイッチです。answer はチャットやフィード内の一度限りの回答で、送信またはキャンセルで pending に移り、結果はアプリが設定します。accepted は送信済みの値を表示し、再編集できません。answer では mode を使用しません。 |
| `size` | 文字列 | `1` | `1`, `1/2` | 入力欄とボタンのサイズ。メッセージ内では 1/2 を使えます。ラベル・ヒント・エラーはどちらも文字サイズ 1/2 です。 |
| `state` | 文字列 | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | answer 専用。open は入力と送信・キャンセル、pending は応答待ちで操作をロックします。accepted は値と送信済みの表示、declined は非表示、expired は回答期限切れのメッセージです。送信に失敗した場合は open に戻し、必要なら setErrors で指摘します。 |
| `labels` | 文字列 | `top` | `top`, `start` | top は項目の上にラベルを表示します。start はグループ内でラベル列を最長のラベル幅（最大 40%）に揃えます。フォーム自体が 20rem より広く画面が md 以上の場合に横並びになり、それ以外は上に戻ります。 |
| `footer` | 文字列 | `static` | `static`, `sticky` | static は最後の項目の下に主要ボタンを先頭に並べます。sticky は長いフォームで同じボタン列をスクロール領域の下端に固定します。 |
| `label` | 文字列 | 空 | — | フォームランドマークの aria-label。フォームの見出しに一致する名前を指定します。 |
| `guard` | 真偽値 | 偽 | — | 未保存の変更があるとタブの再読み込み・終了時にブラウザーが確認します。ページ外へのリンクや要素 ID に該当しないページ内ルートは遷移を保留し、キャンセル可能な leave を発行します。既定の確認では破棄して移動するか、フォーカスされた「編集を続ける」で残れます。フォーム内のリンク、別タブ、ダウンロード、修飾キー付き操作は対象外です。 |
| `readonly` | 真偽値 | 偽 | — | 値を閲覧用テキストとして表示します。編集・保存ボタンの代わりに readonly-reason を表示します。answer では使いません。 |
| `readonly-reason` | 文字列 | 空 | — | 読み取り専用の理由。例：「サイト管理者が設定を変更できます」。既定では読み取り専用であることを示します。 |
| `mode` | 文字列 | `edit` | `edit`, `view` | edit で入力し、view はレコードカードと同じ表示形式と編集ボタンを使います。編集後、保存またはキャンセルで閲覧に戻ります。 |
| `busy` | 真偽値 | 偽 | — | アプリが保存中であることを示します。保存ボタンは読み込み中、キャンセルと二重送信は無効、項目は読み取り専用、フォームは aria-busy になります。saved、set-errors、新しい value または busy=false が解除します。 |
| `saved-at` | 文字列 | 空 | — | 最終保存日時を ISO 形式で設定し、閲覧者の現地時刻で「14:35 に保存しました」のように表示します。次の変更で未保存の表示に戻ります。キャンセルされなかった submit と saved が設定し、アプリからも更新できます。 |
| `fields` | リスト | `[]` | — | sf-view-properties と共通のフィールド定義を表示順に渡します。SF.fieldRenderers.registry の propertyType、template、templateParams、required、readonly、placeholder、options、min、max、step、unit、decimals、currency、currencies、currencyDisplay などが使えます。ロシアの納税者番号の holder は any、organization（10 桁）、person（12 桁）。電話の defaultCountry は ISO 3166 alpha-2、未指定ならページの国です。フォーム固有の key、label、hint、help、width、group を追加できます。width は short（20 文字、文字サイズ 16 px で 160 px）、medium（28 文字、224 px）、full。未指定ならフォーム幅 44rem 以上で 2 列です。未対応の型は表示しません。 |
| `groups` | リスト | `[]` | — | 各項目の group が参照する {key, label} を順に指定します。2 グループ以上なら見出しを付け、間を 24 px と区切り線で分けます。未指定・未知のグループの項目は最後にまとめます。 |
| `field-host` | オブジェクト | `null` | — | プロパティとして渡すフィールドホスト。参照選択（reference_picker）には getFieldOptionsPage、getFieldOptionSearch、setFieldOptionSearch、loadFieldOptions、ファイルの upload には getFieldUploads、startFieldUpload、retryFieldUpload、表示には getFieldText、formatFieldValue を使います。renderField(field, value, host, {editing, size}) は items、complex、ru.requisites などの型を描画します。最後の引数にフィールド用ホストが渡り、setFieldValue で結果をフォームへ戻せます。値・検証・送信はフォームが管理します。ホストなしの選択肢は options を参照し、ファイルは {name, size, mime, file} として保持し、アプリが File を送信します。 |
| `origin` | オブジェクト | `{}` | — | 値の出所を表す文言です。own は個別の値、above は上位の値、inherited は継承中（既定は表示なし）、locked は上位で固定されている理由を示します。フィールド個別の文言を優先します。 |
| `value` | オブジェクト | `{}` | — | 項目キーから値へのオブジェクト。例：{text: "詳細", tone: "accent"}。代入すると新しい保存状態となり、エラーと dirty が消えます。読み取ると現在の表示項目の値を返します。when.visible が偽の項目の値は保持し、再表示時に復元します。未設定の値は含めません。 |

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
| `checkValidity()` | オブジェクト | 送信せずに表示中の全項目を検証します。有効なら applied、無効なら reason: invalid。フォーカスを移しません。 |
| `reset()` | オブジェクト | イベントを送らずに保存済みの値に戻し、エラーと一覧を消します。 |
| `refreshFields()` | オブジェクト | ホストの選択肢、進捗、保存済みファイルなどの応答に合わせて再描画します。ホストが Promise を返した場合は解決時に自動で描画します。 |
| `setErrors(args: object)` | オブジェクト | フィールドキーとメッセージを渡します。編集されるまでそのエラーを表示し、複数なら一覧にフォーカスします。空オブジェクトはエラーを消します。閲覧中なら編集に入り、表示項目を一つも指定しなかった場合は reason: missing で拒否します。 |
| `saved(args?: object)` | オブジェクト | submit を取り消してアプリで保存した後に呼びます。dirty と busy を解除して saved-at に指定の ISO 日時または現在時刻を設定し、必要なら閲覧に戻ります。閲覧中・instant・answer では reason: mode です。 |
| `confirmLeave()` | オブジェクト | 未保存の変更がなければ即座に適用します。ある場合は破棄の確認を表示し、破棄を選ぶと元の値に戻します。編集を続ける場合は reason: stayed です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-form-input` | `{ key: string, value: any }` | 入力時に新しい値を通知します。不完全なテキストを受け付けない欄では undefined の場合があります。ネイティブの input はそのままバブリングします。 |
| `sf-form-change` | `{ key: string, value: any }` | instant で直前と異なる値を確定したとき。テキストは change、Enter またはフォーカスを外したとき、選択・チェック・ファイルは直ちに通知します。ネイティブの change もそのままバブリングします。 |
| `sf-form-submit` | `{ value: object, inherited: array }` | submit で保存または Enter による検証が成功。value は表示中の値で、条件付き非表示の欄を除きます。そのままなら dirty を解除して保存時刻を表示し、閲覧から開始した場合は閲覧に戻ります。キャンセルしてアプリで保存する場合は busy にし、saved・set-errors・新しい value で結果を反映します。 |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | answer で有効な回答を送信すると accepted: true と値、キャンセル時は accepted: false です。pending で発行され、アプリが accepted、declined、open などの結果を設定します。イベントをキャンセルすると再び回答できます。 |
| `sf-form-invalid` | `{ fields: array }` | 送信または checkValidity() が無効な項目のキーを順に通知します。複数の場合はリンク付き一覧を表示します。setErrors が非表示項目を指す場合はリンクなしの名前を一覧に出し、次回の送信を妨げません。 |
| `sf-form-cancel` | `{ value: object }` | キャンセルで保存済みの値に戻し、エラーを消したとき。閲覧から開始した場合は閲覧に戻ります。 |
| `sf-form-reset-field` | `{ key: string, value: any }` | 個別値を上位の共通値に戻す操作です。キャンセルしない限りその値を適用して欄にフォーカスし、保存までは dirty、instant なら直ちに change を送ります。 |
| `sf-form-leave` | `{ href: string }` | guard 有効時、変更を残してリンク先へ移動する前に href を通知します。既定は破棄の確認後にリンクを再度実行します。キャンセルしたアプリは独自の確認や reset と遷移を行えます。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-form>`、契約 `smart.form`、バージョン `1.16.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きの form ランドマークです。Tab は各欄と操作、閲覧中は編集ボタンへ移ります。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## 関連項目

- [設定](/ja/smart/navigation/settings/) — 設定メニューの行。
- [フォームフィールド](/ja/guide/components/form-fields/) — フィールドを手動で配置する方法。
- [入力欄](/ja/smart/forms/inputs/) — 文字列フィールド。
- [確認](/ja/smart/actions/confirm/) — 入力欄のないその場での確認。
