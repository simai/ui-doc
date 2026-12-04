---
title: "テキストフィールド"
description: "名前、メールアドレス、パスワード、電話番号、URL、検索語などを 1 行で入力します。ラベルやエラーを表示し、フォームに値を送信します。"
---

# テキストフィールド

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.0]{variant=outline scheme=on-surface size=1/2}

氏名、メールアドレス、パスワード、電話番号、URL、検索語などを 1 行で入力します。ラベル、ヒント、エラー表示を備え、通常のフォームフィールドと同じように送信できます。

JavaScript のない静的なマークアップには[テキストフィールドの CSS クラス](/ja/components/forms/inputs/)を使えます。

## 使用例

申込フォームを入力してボタンを押してください。必須欄が空、またはメール形式が不正なら欄のそばにエラーが表示されます。

:::example {id="smart-components/inputs/overview" label="申込フォーム" preview=sandbox log_console=true log_open=false}
:::

フォームに送信する名前と表示用のラベルを指定します。

```html
<sf-input label="勤務先メールアドレス" name="email" input-type="email" required></sf-input>
```

## 適している用途

- **1 行の自由入力。** 氏名、タイトル、メールアドレス、パスワード、電話番号、URL、検索語など。
- **数値の直接入力。** 金額、重さ、寸法には input-type="number" を使えます。[値の型](#値の型)を参照してください。

## 他の操作を使う場合

- **複数行。** [テキストエリア](/ja/smart/forms/textarea/)を使います。
- **整数の増減。** 人数・点数には[数量入力](/ja/smart/forms/quantity/)が適しています。
- **選択肢が既知。** 候補が少なければ[ラジオボタン](/ja/smart/forms/radio/)、人やレコードを多数から探すなら[検索選択](/ja/smart/forms/lookup/)を使います。
- **日付・時刻。** [日付選択](/ja/smart/forms/datepicker/)を使います。
- **国を選ぶ電話番号。** [国番号付き電話入力](/ja/smart/forms/country-code/)を使います。

## よくある使い方

### ラベルとヒント

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [属性の一覧](#属性)

label は見えるラベルと読み上げ名を兼ねます。下の hint は入力後も残ります。placeholder は空欄に表示する形式例で、入力すると消えるため別にラベルを用意してください。required はアスタリスクを付け、空のまま送信できないようにします。help はラベル行の高さを変えずに補足を開くボタンを追加します。

:::example {id="smart-components/inputs/label" label="ラベルと検索欄" preview=inline}
:::

ページ内に別のラベルがある場合やツールバーにラベルを表示しない場合は aria-label で内部入力欄に名前を付けます。表示ラベルがある場合はそちらを使います。ヒントやエラーにマークアップを使うには hint・error スロットを利用します。

ラベル行には独自の[ヘルプボタン](/ja/smart/feedback/help-mark/)を入れるスロットはありません。CSS クラスで組み立てる方法は[補足説明付きのラベル](/ja/components/forms/inputs/#補足説明付きのラベル)を参照してください。

### 値の型

`input-type`, `autocomplete`, `inputmode` • 既定値 `input-type="text"` • [属性の一覧](#属性)

型に応じてメール・URL の検証、パスワードの秘匿、モバイル用キーボードをブラウザーが選びます。autocomplete は自動入力、inputmode はキーボードの種類を指定します。

:::example {id="smart-components/inputs/types" label="入力する値の型" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `text` | 氏名、タイトルなどの 1 行テキスト。 |
| `email` | メールアドレス。形式を検証し、モバイルで @ を入力できるキーボードになります。 |
| `password` | 入力した文字を隠すパスワード。 |
| `tel` | 電話番号。数字キーパッドを使い、[入力マスク](#入力マスク)で形式を指定できます。 |
| `url` | 完全な URL を検証します。 |
| `search` | ページや一覧の検索。 |
| `number` | 金額や重量などの数値。min、max、step で範囲・刻みを指定できます。 |

小さな整数をプラス・マイナスで増減するには[数量入力](/ja/smart/forms/quantity/)を使います。

### 欄内のアイコンとテキスト

`icon-start`, `text-start`, `text-end`, `hint-icon` • [属性の一覧](#属性)

先頭のアイコンは入力内容の手掛かりになります。先頭テキストは https:// や +81 などの固定プレフィックスで値には加えません。末尾テキストは単位・通貨、ヒントアイコンは補足を示します。開始・終了は書字方向に従い、右書きの画面でも同じマークアップを使えます。独自の内容は start と end スロットに渡します。

:::example {id="smart-components/inputs/composition" label="アイコンとテキスト" preview=inline}
:::

アイコンは装飾です。意味はラベルやヒントでも伝えてください。

### 文字数と上限

`maxlength`, `counter`, `minlength` • [属性の一覧](#属性)

maxlength の 80% に達するとヒント行の末尾に文字数が表示され、超過するとカウンターと枠がエラー色になります。counter を付けると常に表示します。minlength に満たない値は送信できません。

:::example {id="smart-components/inputs/counter" label="文字数カウンター" preview=inline}
:::

### 欄内の操作アイコン

`clearable`, `input-type`, `shortcut` • [属性の一覧](#属性)

末尾の操作は背景を持たず、通常はヒント色、ホバー・押下時は本文色です。操作領域は欄の高さ全体に広がり、フォーカス枠はアイコンを囲みます。

- clearable は値があるとクリアボタンを表示します。押すと空にして input・change を送り、入力欄にフォーカスを戻します。search はブラウザーのクリアボタンの代わりに既定でこれを使います。
- password は目のアイコンでパスワードを表示し、もう一度押すと隠します。
- shortcut は ⌘K などを末尾に表示します。ショートカットの実際の処理はページで行います。

内側からクリア、固有の操作（例：パスワードの目）、選択リストの矢印やカレンダーの順です。欄外のツールバーや表、ダイアログのボタンはその背景を維持します。

:::example {id="smart-components/inputs/actions" label="クリア、パスワード表示、ショートカット"}
:::

### 入力マスク

`mask`, `mask-pattern`, `mask-options` • [属性の一覧](#属性)

電話番号、文書番号、コードなどを所定の形式で入力できます。例に先頭の 0 を除いた日本の携帯番号を 10 桁入力してください。国番号、空白、ハイフンは自動で表示されます。

:::example {id="smart-components/inputs/mask" label="電話番号の入力マスク" preview=sandbox log_console=true log_open=false}
:::

0 は数字、a は文字、* は任意の文字、{…} は値に含める固定部分（例：+{81}）です。バックスラッシュは次の文字をエスケープします。他の文字は書式として表示します。入力欄は +81 90-1234-5678 のように書式付きの番号を保持します。mask-lazy="false" は最初から全体を表示し、mask-placeholder-char で空位置の文字、mask-options は {"mask": "Number"} などの JSON 設定です。[マスクの構文と数値設定](/ja/components/forms/inputs/#マスク)も参照してください。

マスクは入力の補助です。サーバー側でも値を検証してください。

### 継承値

`inherited-value`, `inherited-text`, `reset-label` • [属性の一覧](#属性)

独自値がない間、サイト共通の送信者名や親セクションの設定を継承できます。空欄では継承値を薄い色と継承の印で表示し、フォームの値としては送りません。別の名前を入力した後、末尾のリセット操作で継承値に戻せます。

:::example {id="smart-components/inputs/inherited" label="送信者名" preview=sandbox log_console=true log_open=false}
:::

リセット前にキャンセル可能な sf-field-reset を送ります。コードからは resetToInherited() で戻せます。

## 外観

### 表示形式

`appearance` • 既定値 `bordered` • [属性の一覧](#属性)

通常は枠付きの bordered を使います。filled は白い背景の一覧や表の上の検索・フィルターに適し、色付きやグレーの面では背景に埋もれます。一つのフォーム内で揃えてください。[フォームの背景とグループ](/ja/guide/colour/forms/#入力欄の選び方)を参照してください。

:::example {id="smart-components/inputs/appearance" label="外観" preview=inline}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

同じ size のボタンと高さが揃います。コンパクトなツールバー検索は 1/3、トップページの大きな検索欄は 3 など、隣の操作に合わせてください。

:::example {id="smart-components/inputs/sizes" label="サイズ" preview=inline}
:::

### 角丸

`radius` • 既定値 `default` • [属性の一覧](#属性)

隣のボタンと同じ角丸にします。丸いボタンの横の検索欄では rounded、直角のレイアウトでは square を使います。

:::example {id="smart-components/inputs/radius" label="角丸" preview=inline}
:::

## 状態

### 無効

`disabled` • [属性の一覧](#属性)

無効な欄は編集やフォーカスができず、フォームでも送信されません。

:::example {id="smart-components/inputs/state-disabled" label="無効な入力欄"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

読み取り専用の欄は編集できませんが、選択・コピーでき、フォームでも送信されます。

:::example {id="smart-components/inputs/state-readonly" label="読み取り専用"}
:::

### エラー

`invalid`, `error-message` • [属性の一覧](#属性)

値の修正が必要な場合、ヒントの位置にエラーを表示し、入力欄と関連付けます。次の例ではメールアドレスを修正して欄を離れてください。

:::example {id="smart-components/inputs/state-error" label="メールアドレスのエラー" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

正しい値になると枠とメッセージが元に戻り、aria-invalid も解除されます。

## スクリプトからの利用

### 値とイベント

`value`, `default-value` • [イベント](#イベント)

sf-input は指定した name を持つネイティブの input を含み、FormData や通常の送信に値が入ります。value を属性で設定するとページが描画ごとに値を制御します。default-value は初期値だけを設定し、その後の入力を保持します。現在値はホストの value プロパティで読み書きできます。

| イベント | 発生時点 |
|:---|:---|
| `input` | 入力するたびに発生。 |
| `change` | 欄を離れるなどして値を確定したとき。 |
| `sf-field-reset` | 継承値へのリセットを要求したとき。 |

input と change は内部のネイティブイベントで、detail を持たずバブリングします。値は event.target.value で読み取れます。[使用例](#使用例)のログでも確認できます。

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

focus() は入力欄にフォーカスし、getInputElement() で内部の input を取得して checkValidity() などを呼び出せます。

## アクセシビリティ

- 表示する label で名前を付けます。placeholder だけでは名前になりません。ラベルを別に用意する場合は aria-label を指定します。
- aria-describedby がヒントやエラーと入力欄を結びます。invalid は aria-invalid と aria-errormessage を設定し、解除すると aria-invalid も外れます。
- 欄のアイコンは装飾です。ラベルまたはヒントでも意味を示してください。
- Tab でフォーカスし、ネイティブのキーで編集できます。キーボードフォーカスは視覚的に表示します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | コントロールのサイズ。同サイズの sf-button・sf-button-icon と高さが揃います。テキスト、検索選択、数量、日付、コード、色、電話、複数行、リッチテキスト、選択、ファイル・画像の各欄は 5 段階に対応します。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | short（20 文字）は日付・数値・コード、medium（28 文字）は氏名・電話、long（44 文字）はパス・メール・住所に適します。文字サイズ 16 px では 160・224・352 px、コンパクト時とモバイルでは 140・196・308 px。コンテナ幅を上限とし、未指定なら全幅です。 |
| `radius` | 文字列 | 空 | 空、`default`, `square`, `rounded` | 通常と default は標準の角丸、square は直角、rounded はカプセル形です。--sf-input-radius が優先します。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled`, `hidden`, `plain` | bordered は枠付き、filled は背景付き、hidden は枠を隠します。plain は枠・背景・角丸なしでテキストを端に置き、フォーカス時のみ primary の下線を表示します。ツールバーのフィルターなどに適しています。 |
| `label` | 文字列 | 空 | — | 項目の上に表示し、ネイティブ入力欄の名前になります。値より一段小さく、値が 16 px ならラベルは 14 px です。省略する場合は aria-label を指定します。 |
| `required` | 真偽値 | 偽 | — | ラベルに同色のアスタリスクを付け、ネイティブ欄に required を渡します。「* は必須」などとフォーム内で一度説明してください。 |
| `placeholder` | 文字列 | 空 | — | 空欄にだけ表示する入力例。入力すると消え、ラベルの代わりにはなりません。 |
| `input-type` | 文字列 | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | ネイティブの input 型。number は min・max・step を使い、スピナーを隠して等幅数字で表示します。単位や刻みを厳密に扱うなら sf-input-quantity と steppers="none" を使えます。 |
| `autocomplete` | 文字列 | 空 | — | 自動入力のヒント。email、tel、current-password、off など。省略時は属性を出力しません。 |
| `inputmode` | 文字列 | 空 | 空、`none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | モバイルのソフトウェアキーボード。省略すると input-type に対応するものを使います。 |
| `minlength` | 文字列 | 空 | — | 許容する最小文字数。短いと検証エラーになります。 |
| `maxlength` | 文字列 | 空 | — | 最大文字数。80% でカウンターを表示し、超えると枠とカウンターをエラー色にして too-long として送信を止めます。入力した値は切り捨てません。マスク付きの欄はネイティブの上限を使います。未指定なら上限もカウンターもありません。 |
| `counter` | 真偽値 | 偽 | — | maxlength 設定時に常に文字数を表示します。 |
| `pattern` | 文字列 | 空 | — | 値全体が一致する正規表現。ネイティブの pattern と同じです。 |
| `min` | 文字列 | 空 | — | number の最小値。下回ると範囲エラーになります。他の型には出力しません。 |
| `max` | 文字列 | 空 | — | number の最大値。超えると範囲エラーになります。他の型には出力しません。 |
| `step` | 文字列 | 空 | — | number の刻み。空は 1、any は任意。刻みから外れると検証エラーになり、他の型には出力しません。 |
| `hint` | 文字列 | 空 | — | 入力欄の下に表示する補足。エラー時はエラーメッセージが同じ位置に表示されます。 |
| `help` | 文字列 | 空 | — | ラベルの末尾に --sf-space-1/4 の間隔で sf-help-mark を追加します。質問の対象を含む読み上げ名を持ち、ラベル行の高さは変わりません。 |
| `default-value` | 文字列 | 空 | — | フォームの初期値とリセット時の値。その後の入力は制御しません。空なら value を使います。 |
| `name` | 文字列 | 空 | — | フォーム送信時のキー。ネイティブの name に相当します。 |
| `icon-start` | 文字列 | 空 | — | 入力の開始側に置く検索や封筒などのアイコン名。 |
| `text-start` | 文字列 | 空 | — | https://、@、+81 などの固定プレフィックス。ヒント色で表示し、支援技術に伝えますが値には加えません。 |
| `text-end` | 文字列 | 空 | — | 末尾の短いテキスト。kg、円、% などの単位を表示します。 |
| `shortcut` | 文字列 | 空 | — | 末尾のキー表示。mod+k、shift+mod+p、/、escape のように指定します。mod は Apple では Cmd、その他では Ctrl。値より一段小さい文字を使い、aria-keyshortcuts を設定します。キー処理はページが担当します。 |
| `hint-icon` | 文字列 | 空 | — | 末尾に表示する info や help などのアイコン名。 |
| `disabled` | 真偽値 | 偽 | — | 入力、フォーカス、送信を無効にして無効時の外観を表示します。 |
| `readonly` | 真偽値 | 偽 | — | 選択・コピー・送信はできますが編集できません。コントロールの枠の代わりに領域の境界線を表示します。 |
| `clearable` | 真偽値 | 偽 | — | 値があると末尾にクリアボタンを表示します。押すと空にして input と change を通知し、フォーカスを戻します。ボタンは Tab 順に入りません。Esc は非空ならクリアし、空なら伝播します。search は標準でこの動作を使います。 |
| `invalid` | 真偽値 | 偽 | — | ページが値を無効と指定します。内部欄に aria-invalid を付け、エラー色の枠と error-message を表示します。未指定なら送信失敗時に最初の無効欄をフォーカスし、その後は編集して欄を離れた際に検証します。正しくなるとエラーを消します。ブラウザーのポップアップは使いません。 |
| `error-message` | 文字列 | 空 | — | エラー時にヒントに代えて表示し、支援技術にも伝えるメッセージ。 |
| `mask` | 真偽値 | 偽 | — | mask-pattern または mask-options に沿って入力し、固定文字を自動表示します。 |
| `mask-pattern` | 文字列 | 空 | — | 0 は数字、a は文字、* は任意の文字、{...} は値に含む固定部分、[ ] は任意の末尾、バックスラッシュは次の文字のエスケープです。他のリテラルは表示専用。例：+{81} 00-0000-0000。 |
| `mask-lazy` | 文字列 | 空 | — | true または空は入力が進むにつれて固定文字を表示し、false は最初からマスク全体を表示します。 |
| `mask-placeholder-char` | 文字列 | 空 | — | mask-lazy=false の未入力位置に使う文字。既定はアンダースコアです。 |
| `mask-options` | 文字列 | 空 | — | 詳細なマスク設定を JSON で渡します。mask-pattern より優先し、不正な JSON は無視します。 |
| `value` | 文字列 | 空 | — | 現在値。属性に指定するとページが描画ごとに制御し、プロパティからは入力中の値を取得できます。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合の名前。ネイティブ入力欄に付きます。 |
| `inherited-value` | 文字列 | 空 | — | 独自値がない間に親設定・ブランド・テーマから継承する値。薄い色と継承マークで表示し、フォームの値自体は空のままです。個別値があるとリセットボタンで戻せます。数値欄でも同じです。 |
| `inherited-text` | 文字列 | 空 | — | 継承値に付ける表示文言。既定はページの言語を使います。 |
| `reset-label` | 文字列 | 空 | — | 継承値に戻すボタンの読み上げ名。既定はページの言語を使います。 |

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
| `getInputElement()` | オブジェクトまたは null | 内部の input を返します。描画前は null です。 |
| `onInput(handler: function, options?: object\|boolean)` | オブジェクト | input をホストで購読し、要素を返します。 |
| `onChange(handler: function, options?: object\|boolean)` | オブジェクト | change をホストで購読し、要素を返します。 |
| `onKeyUp(handler: function, options?: object\|boolean)` | オブジェクト | keyup をホストで購読し、要素を返します。 |
| `onKeyDown(handler: function, options?: object\|boolean)` | オブジェクト | keydown をホストで購読し、要素を返します。 |
| `onFocus(handler: function, options?: object\|boolean)` | オブジェクト | focusin をホストで購読し、要素を返します。 |
| `onBlur(handler: function, options?: object\|boolean)` | オブジェクト | focusout をホストで購読し、要素を返します。 |
| `resetToInherited()` | 真偽値 | キャンセル可能な sf-field-reset を送り、独自値を空にしてフォーカスを戻します。継承値または独自値がない、無効、読み取り専用、キャンセルされた場合は false です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `change` | `null` | ネイティブ欄の値を確定したとき。target は内部 input で detail はありません。 |
| `input` | `null` | 入力中に値が変わったとき。target は内部 input で detail はありません。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | field-inherit@1 を使う入力欄に共通するリセット要求。detail.tag で区別でき、preventDefault() すると独自値を保持します。既定は空にして通常の change を送り、継承値を表示し、入力欄にフォーカスを戻します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input>`、契約 `smart.input`、バージョン `1.17.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが data-sf-skeleton="block" を出力し、コードの読み込み中に領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | テキスト入力欄として読み上げます。label または aria-label を指定し、Tab と通常のテキスト編集キーで操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input` |

## 関連項目

- [テキストエリア](/ja/smart/forms/textarea/) — 複数行の入力。
- [日付選択](/ja/smart/forms/datepicker/) — カレンダーからの日付選択。
- [テキストフィールドの CSS クラス](/ja/components/forms/inputs/) — 同じ欄を静的に配置。
- レシピ：[クリップボードへのコピー](/ja/recipes/notify/copy/)、[フォーム付きダイアログ](/ja/recipes/edit/dialog-form/)、[一覧ツールバー](/ja/recipes/find/list-toolbar/)、[保存とエラー](/ja/recipes/edit/save-and-errors/)、[レコード一覧](/ja/recipes/find/resource-list/)、[削除](/ja/recipes/remove/delete/)、[フィルタードロワー](/ja/recipes/find/filter-drawer/)、[設定フォーム](/ja/recipes/edit/settings-form/)。
