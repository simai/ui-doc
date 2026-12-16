---
title: "プロパティの型に対応する入力欄"
description: "SF.fieldRenderers は、プロパティの型に応じて閲覧、編集、表のセル、フィルター用の表示を生成します。変更はホストを介して受け取ります。"
---

# プロパティの型に対応する入力欄

プロパティの表示 — 文字列、数値、日付、リストから選択、記録へのリンク、ファイル、色 — これらは、記録カード、テーブルの行、フィルタウィンドウなど、そのプロパティが出現するすべての場面で同じように表示されます。これには、プロパティタイプごとの描画関数セットが担当しています。 `SF.fieldRenderers` この関数セットはデータを保存せず、サーバーにアクセスしません。値およびクエリへの応答は、この関数を呼び出したコンポーネントまたはページ — ホスト — が提供します。

サイトが構築されたバージョンで提供されるよう、その状態で説明される。標準では、値を表示するだけのセルはクラスによるマークアップで構成され、スマートエレメントは編集時にのみ表示され、セル内の記録は `settle` — 参照: [セル内の記録](/ja/guide/smart-components/entries/#セル内のレコード)。

## セットの内容

プロパティの種類ごとに、セットには最大で4つのモードがあります。

- **閲覧** — レコードカード内の値、編集なし。
- **修正** — フォーム要素で値を変更するもの。
- **セル** — テーブルの行における値。
- **フィルター** — このプロパティに基づいたフィルター画面の要素です。

テーブル `<sf-view-table>` はセルとフィルターから構成され、レコードカード `<sf-view-properties>` は表示および編集に使用されます。両方のコンポーネントはセット `view`（[データビュー](/ja/sets/view/table/)、[プロパティビュー](/ja/sets/view/properties/)）に含まれます。ページは、これらのコンポーネントのない場所でフィールドを描画する際も、同じ関数を呼び出します。

公開は `window.SF.fieldRenderers` で行われます。

| メンバー | 内容 |
|:---|:---|
| `renderViewField(field, value, host, options)` | ビューのテンプレート |
| `renderEditField(field, value, host, options)` | 修正テンプレート |
| `renderCellField(field, value, host)` | テーブルのセル内の内容 |
| `renderFilterField(field, host)` | フィルター要素のテンプレート |
| `FILTER_RENDERERS` | タイプおよびフィルター要素の名前のフィルタ関数 |
| `dateTime` | 時刻と時刻の読み書き： `split`, `compose`, `normalizeTime`, `splitTime`, `composeTime` |
| `registry` | プロパティの種類リスト（テンプレート、パラメータ、モード付き） |

## セットを利用できるタイミング

テグがセットに含まれていないため、ページの構成がそのテグを読み込めません。セットはファイル `<sf-view-table>`、 `<sf-view>`、 `<sf-view-properties>` およびセット `view` を公開し、それぞれにそのコピーを含め、別途スマートコンポーネントベースのバージョン `smart/field-renderers/js/field-renderers.js` をバージョン `SF.Loader.smartPath` に保存しています。

`SF.whenFieldRenderers()` は、フィールドレンダラーのセットを返す Promise を作ります。セットがページにない場合は、スマートコンポーネントのベース URL からファイルを一度だけ読み込みます。`SF.Loader.minified` が有効なら末尾が `.min.js` のファイルを使います。いずれのファイルでも、セットが利用可能になると `document` に `sf-field-renderers-ready` イベントが発行され、Promise がそのセットで解決されます。スクリプトの手動追加やタイマーによる監視は不要です。

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` ローダーの起動後にページに存在する。スクリプトが実行される前に、最初に `await SF.ready` を待ちます。

約束はページの言語でセットされた言葉と共に許可されますが、その言葉が到着するまで最大 `SF_BOOT_CONFIG.languageWait` ミリ秒（デフォルトは 800）だけ待つ。言語が到着するまで、タイプおよびテンプレートの名前は `registry`（`label.ru`）で英語で表示される。ページがこれらの名前を自身の構造に置き換える場合、その構造は `await SF.whenFieldRenderers()` 以降に描画され、その後、言葉がさらに到着した際に再描画される。 `SF.language.onChange(listener)` はページ内の言葉の各変更を通知する。

## フィールドの定義

各関数の最初の引数は、フィールドの説明 `field` で、通常のオブジェクトです。セットのタイプは最初に指定されたキーから取得します： `propertyType`、次に `type`、その後 `dataType`。フィルターは最初に `filter.control` を確認し、タイプがなければテキスト検索を実行します。他のキーは次の通りに読み取ります：

| キー | 効果 |
|:---|:---|
| `key` | フィールド名。フォーム要素は `name` の形式の `sf_field_<key>` を取得し、フィルターは `sf_filter_<key>` です |
| `label` | 署名: `aria-label` または `label` の修正要素、色の署名 |
| `template` | 表示テンプレート。数値には `stepper`、`scale`、`meter`、単一選択には `buttons`、複数選択には `checklist` と `badges`、ファイルには `image`、`image_card`、`image_list` を指定できます。省略すると、その型の既定テンプレートを使用します（[プロパティ型の一覧](#プロパティ型)）。 |
| `templateParams` | テンプレートのパラメータ: `size`, `swatches`, `trueText`, `falseText`, `badge`, `language` — 以下の一文 |
| `options` | 選択肢は `{value, label}` で指定します。ラベルの色は `color` に Framework の配色名または 16 進カラーコードを指定します。`options` がない場合は `filter.options`、次いで `constraints.options` を参照します。 |
| `required` | 文字列、テキスト、数値、日付、単一選択、レコード選択、コードの各フィールドでは入力要素に `required` を設定します。真偽値では「保存」ボタンがあるフォームなら二つのボタンをチェックボックスに置き換え、即時反映（`apply: 'instant'`）ならスイッチを使います。色のフィールドでは値を消去できなくなります。 |
| `readonly` | `true` どのタイプでも：`renderEditField` ビューの結果を返します。フォームの非表示要素とは異なります。 |
| `unit` | 数値の後に単位が表示されるビュー |
| `placeholder` | 空の行、テキスト、レコードの選択、または1つ以上の値を選択するための空の選択リストにおいて、ヒントを表示します。 |
| `mask` | シンプルな文字列のマスク（レコードの表示ポート1.16.0：サンプル `mask-pattern` [入力フィールド](/ja/smart/forms/inputs/)。タイプ `phone` および `password` のマスクは読み取られません。 |
| `nullable` | マスク付き文字列で `false` を指定した場合、入力欄を消去すると `null` ではなく空文字列 `""` を渡します。 |
| `templateParams.size` | テンプレート選択サイズの段階 `buttons`: `1/2`、`1`、または`2`。そのない場合、パネルのサイズ |
| `searchPlaceholder` | 選択項目での検索ヒント |
| `multiple` | ファイルに — 複数のファイル |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | ファイルのアップロードゾーンの制限とテキスト |
| `templateParams.swatches` | カラーパレット：編集サンプルとフィルターのオプション |
| `inheritedValue` | テーマから継承された色です。まだ設定されていません。 |
| `templateParams.trueText`, `templateParams.falseText` | 論理的フィールドの「はい」と「いいえ」。また `labels.true` および `labels.false` |
| `templateParams.badge` | ビューおよびセル内で値のラベルの表示方法は、デフォルトで `tonal`。選択オプションの `true` はラベル、 `false` は色の円 |
| `templateParams.language` | コードの言語は `include`、属性は `data-language` |
| `filter` | フィルター設定: `control`, `operators`, `defaultOperator`, `options`, `searchable` |

`constraints` からなるセットは、 only `constraints.options` を読みます。

## 型ごとの値

2つの引数 — フィールドの値です。シンプルな値は `{value, text}`: `value` — データ、 `text` — その記録、ホストが既にフォーマット済み。表示では `text` が表示されます。スケールの値には `value` が必要です。

| タイプ | 値 |
|:---|:---|
| `string`, `text`, `include` | 文字列 |
| `email` | メールアドレスの入力欄。たとえば `name@example.com`。閲覧およびセルはリンクとして表示 `mailto:` |
| `password` | `{set: true}` または `{set: false}`、ホストのパスワードは送信しません |
| `number` | 数。小数の文字列を渡すことも可能（`"1500.50"`）。テンプレート `scale` では0から100まで、その他の場合は値はテキストのままです |
| `date` | `YYYY-MM-DD` 形式の日付または日時の文字列。編集時には日付だけを変更し、時刻を保持します。 |
| `datetime` | ISO 8601 の日時（例：`2026-11-15T10:30:00`）。秒、小数秒、タイムゾーンは省略できます。日付だけの `YYYY-MM-DD` も読み取れます。 |
| `time` | 時刻は `hh:mm` 形式です。ホストが秒も保持する場合は `hh:mm:ss` と小数秒を使用します。 |
| `boolean` | `true` または `false`。値の指定がない場合 — 「指定なし」 |
| `choice` | `options` の値 |
| `choices` | 値の配列から `options`。テンプレートのセル `badges` に格納できる要素は `{value, text}` です |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`; `href` — レコードをオープンできる場合のみ |
| `lookup` | `{value, label}`、 `multiple` — そのようなオブジェクトの配列。値から何も開かれません |
| `file` | `{label, mime, href, size}` またはそのようなオブジェクトの配列。 `label` の代わりに `name` が可能で、 `mime` の代わりに `mimeType` が使用できる。 セルには `label` が必要です |
| `color` | 色の文字列、たとえば `#1d4ed8` |

人物やホストの記録の名前はすでに準備済みで、識別子を名前に変換する処理は行われません。

タイプ `money`、`percent`、`items`、`complex`、`ru.requisites` は、セット `view`（`sf-view-properties`、`sf-view-flow`）を表示および制御します。フィールドセットは、それらに対してのみセルとフィルターを描画します。金額は `{amount, currency}` または指定された `currency` に基づく1つの金額です。「1 500,50 ₽」。パーセントは小数点表記の文字列です。「12,5 %」。行数はその数です。「3行」。数値は小数点表記の文字列で、分数数値ではありませぬ。

## 関数の戻り値

`renderViewField(field, value, host, options)` は lit テンプレートを返します。表示すべき内容がなければ `SF.nothing` を、タイプに閲覧権限がなければ `null` を返します。引数 `host` は必須ではありません。

`renderEditField(field, value, host, options)` は lit テンプレートを返しますまたは `null`：タイプに編集権限がなく、ホストに `setFieldValue` がありません。 `readonly: true` のフィールドに対しては、閲覧用のテンプレートを返します。レコードの選択（`user`、`record`、`relation`）は `null` を返しますが、ホストが候補を提供できない（`getFieldOptionsPage` および `loadFieldOptions`）または提供しないと回答した（`status: 'unsupported'`）場合を除きます。

ページのコンテナーにテンプレートが関数 `SF.render(template, container)` で描画されます。 `options.size` は要素の段階： `'1/2'` または、デフォルトで `'1'` です。閲覧時、そのテンプレートは（`line`）ラベル、リンク、アバターを1行で表示します。

フィールド `choices` の各値は、テキストの全幅にわたってメタラベル `<sf-tag>` として表示されます。メタラベルが1行に収まらない場合、次の行に改行され、縮小されません。値が100個以上ある場合でも、狭いカラムでも読みやすく保持されます。長いリストの展開はできません。レコードのカードビューでは、フィールド自体が編集用のボタンとして機能し、そのボタンには他の制御要素を含めることはできません。

複数選択フィールド `choices` の編集方法は選択肢の数によって変わります。12 項目までは複数選択のドロップダウン、13 項目以上はチェックボックス一覧を表示します。一覧は幅に余裕があれば二列、狭ければ一列です。選択済みの項目を一覧でき、スクロール領域が入れ子になりません。項目数にかかわらず、`template: 'checklist'` でチェックボックス、`template: 'dropdown'` でドロップダウンを明示できます。

日時（`datetime`）は一つの[カレンダー](/ja/smart/forms/datepicker/)（`<sf-input-date mode="datetime">`）で編集します。カレンダーの下に時刻欄を表示し、「15.11.2026 10:30」のような入力を受け付けます。ほかのフィールドと同じサイズで、ラベルがアクセシブルネームになります。時刻だけ（`time`）なら同じ要素に `mode="time"` を指定し、「10:30」のような時刻欄だけを表示します。`min` と `max` は日時の場合は ISO 日付または日時、時刻の場合は `時:分` で境界値を指定します。`step` は 1～60 分の刻み幅です。

- 触れていない場所は、何も伝えることはないです。
- 日を変更すると元の時刻、秒、タイムゾーンが維持されます。時刻だけを変更しても元のタイムゾーンは変わりません。新規の値にはタイムゾーンを付けず、ホストの現地時刻として扱います。時刻フィールドで同じ分を選ぶと、元と同じ文字列を書き戻します。分を変更すると、元の保存形式を維持します（秒を保存するホストなら `時:分:00`）。
- クリアされたフィールドは `null` を返します。元の値に戻った後は `undefined` を返します — 変更はありません。
- 要素は整数値のみを受け取ます。日には常に時間があります。読み取れないテキストが入力された場合、フィールドは元の値に戻されます。未完成の値はホストに届けません。

フィールドを自ら描くホストは、値の読み取りと書き込みを同じ関数で行います `SF.fieldRenderers.dateTime`:

| 関数 | 効果 |
|:---|:---|
| `split(value)` | `{date, time, rest, zone, known}` に値を解析します。`known: false` — 時間付き日付でない値 |
| `compose(stored, {date, time})` | 記録用の値を取得します： `{value}` または `{error}` — `dateMissing`, `dateInvalid`, `timeMissing`, `timeInvalid` |
| `normalizeTime(text)` | 時刻として有効なら `hh:mm` 形式の文字列、未入力なら空文字列、時刻として解釈できなければ `null` を返します。 |
| `splitTime(value)` | 時間帯を `split` と同様に、日付と時刻として扱います |
| `composeTime(stored, text)` | 記録用の時間を取得します： `{value}`（`null` がクリア）または `{error: 'timeInvalid'}` |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

`password` 型は保存済みのパスワードを一切表示しません。ホストが渡すのは設定の有無を示す `{set: true}` または `{set: false}` です。`null` と値の省略は「未設定」を表します。閲覧表示、表のセル、`readonly: true` のフィールドには、ページの言語で「設定済み」または「未設定」とだけ表示します。編集時は空のパスワード欄（`autocomplete="new-password"`）を表示します。「パスワードを表示」ボタンは、入力中の文字の表示を切り替え、次の操作に合わせて「パスワードを非表示」に変わります。設定済みの場合は、新しいパスワードを入力すると置き換わることをヒントで知らせます。このとき `required` は適用されず、空欄なら元のパスワードを維持します。ユーザーが文字を入力したときだけ `setFieldValue` を呼びます。未編集の欄は何も送信しないため、保存時に以前のパスワードを消去したり再送したりしません。この欄から設定済みのパスワードを削除することはできません。

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined：入力を消去した場合、保存データにこのキーは含まれない
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'ストレージのパスワード', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**入力マスク付き文字列。** `mask` を指定した文字列は、指定のパターンを使う[入力フィールド](/ja/smart/forms/inputs/)で編集します。ホストに渡す文字列には、ユーザーに見えるマスクの固定文字も含まれます。空欄なら `null`、`nullable: false` なら空文字列を渡します。入力途中の内容を確定値として保存することはありません。セットは `setFieldError(field, «フィールドを最後まで入力してください»)` で入力途中の文字列とエラーをホストに伝え、フォーカスが外れるとフィールドにもエラーが表示されます。`setFieldError` のないホストには `undefined` を渡すため、そのキーは保存対象に入りません。入力が完了するとエラーは解除されます。

**`buttons` テンプレートによる選択。** 種類、レベル、「はい／いいえ／どちらともいえない」など選択肢が少ない場合は、[セグメントコントロール](/ja/smart/actions/segmented/)に選択肢ごとのボタンを表示します。Tab でグループに入り、矢印キーで移動して選択し、Space または Enter でも選択できます。スクリーンリーダーにはラジオグループとして伝わります。幅が足りない場合は改行し、ドロップダウンに切り替わることはありません。`size`（`1/2`、`1`、`2`）を指定しない場合はパネルのサイズを継承します。グループは同サイズのボタンと同じ高さなので、隣のフィールドと位置がそろいます。選択値の型は維持されます。例えば「2」の値を数値として渡してあれば、ホストには数値 `2` が返ります。任意項目では選択済みのボタンを再度押すと値が `null` になります。必須項目では選択が残ります。`readonly: true` の場合は選択中のボタンを表示したまま、ほかの値への変更を防ぎます。無効なフィールドではグループ全体が無効になります。

`renderCellField(field, value, host)` は、ホストテーブルが渡す形式でセルの内容を返します。文字列、オブジェクト `{component: {type, props}}` またはそのような値の配列。色およびコードは lit のテンプレートで定義されます。`null` は「値をそのまま表示する」と意味します。セルの要素は文字列 `1/2` を取り、行のサイズではなく、行の高さを上げないようになります。

`renderFilterField(field, host)` はフィルターエレメントのテンプレートを返します。`FILTER_RENDERERS` はキーごとに同じ機能を保持しています：プロパティの種類およびフィルターエレメントの名前 `range`、`date-range`、`multi-select`、`single-select`、`entity-multi-select`、`entity-single-select` です。

## ホストと変更の受け渡し

このセット自体はイベントを発行しません。編集用の要素はフォーム部品の `change` を監視し、文字列、テキスト、数値、コードの入力では `input` も監視して、`host.setFieldValue(field, value)` を呼びます。値の保存とフィールドを再描画するタイミングはホストが管理します。

| タイプ | `setFieldValue` が得る |
|:---|:---|
| `string`, `text`, `include` | 文字列。入力マスクがあるフィールドでは、固定文字を含む画面表示どおりのテキストを返します。 |
| `email` | スペースを一切含まないアドレスの文字列。メールアドレスに見えるものではない場合、フィールドに「メールアドレスが必要です」というエラーを表示し、ホストにエラーと共に `setFieldError` を送信する。ホストに `undefined` を送信する。 |
| `password` | 入力されたパスワードまたは `undefined`、入力が削除されたとき |
| `number` | 数値を返し、消去時には `null` を返します。文字列で渡された数値や `precision` を指定した数値は、浮動小数点数ではなく十進文字列（`"1500.50"`）として返します。指定した桁数を超える小数は入力できません。`stepper` では[数量フィールド](/ja/smart/forms/quantity/)の数値を使います。`step` は増減幅、`min` と `max` は下限と上限です。小数の桁数は `precision`、次いで `step` から求め、どちらもなければ二桁です。整数には小数部がありません。 |
| `date` | 日付の文字列。時刻を持つ値では、元の時刻を維持します。 |
| `datetime` | ISO 8601形式の日時文字列、 `null` フィールドが空の場合、または `undefined` 値が元の値に戻った場合 |
| `time` | 時間のストーリー、 `null`、フィールドがクリアされたとき、または `undefined`、値が元の状態に戻ったとき |
| `boolean` | `true` または `false`。必須項目ではありません — さらに `null` |
| `choice` | オプションの値。テンプレート `buttons` — さらに `null`、選択されたボタンを再びクリックしたとき |
| `choices` | 値の配列 |
| `user`, `record`, `relation` | `{value, label}` 選択されたレコードまたは `null` |
| `lookup` | `{value, label}` が選択された場合または `null`。 `multiple` の場合 — 配列 |
| `file` | 削除後の残ファイル：配列、1つのファイル、または `null`。テンプレート `image` で1つのファイルの場合、編集対象は [画像フィールド](/ja/smart/forms/image-field/) で、そのファイルを `File` から `file` へ転送し、削除後は `href` または `null` にアドレスを設定します。 |
| `color` | 色のストリング |

その他のホストメソッドは必須ではありません。各メソッドはそれぞれの役割を果たします。

| ホストメソッド | 用途 |
|:---|:---|
| `formatFieldValue(field, value)` | ビューおよび日付・数値のセルで値の設定。行またはなし |
| `getFieldText(key)` | 自分の言葉のセット：「はい」、「再実行」、「さらに読み込み」 |
| `setFieldError(field, message)` | マスク付き行のフィールドのエラー通知（そのフィールドが表示された行）。 `null` — エラーを修正しました |
| `getFieldOptionsPage(field)` | 選定記録の候補ページ: `{items, status, nextCursor}` |
| `loadFieldOptions(field, {cursor, search})` | 次のページまたは検索の要求 |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | レコード選択用検索バー |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | ファイルの転送。両方のメソッドがなければアップロードゾーンは存在しません |
| `retryFieldUpload(field, index)` | ファイルの再読み込み |

フィルターのホストは、テーブルのフィルターダイアログの状態を管理します。値の読み取りと更新には `getFilterControlValue(key)` と `patchTempFilterValue(key, {value, values, operator, currency})` を使います。`values` は `in` 条件に貼り付けた値の一覧です。複数の通貨に対応する金額フィールドでは、`currency` で通貨を指定します。演算子の識別子には `not_empty`、`last_days`、`next_days` のように `snake_case` を使います。`getFilterOperatorLabel(operator)` は演算子の表示名を返します。選択肢の一覧には `getVisibleFilterOptions(field)` と `renderFilterOption(field, option)`、選択肢の検索には `getFilterOptionSearch(key)` と `patchTempFilterOptionSearch(key, search)`、サーバーからの選択肢取得には `getEndpointFilterPage(field)` と `loadEndpointFilterPage(field, cursor, search)` を使います。`host.size` はフィルターコントロールのサイズ段階を指定します。

## 呼び出し方

### 閲覧用の値

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: '重量', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### 編集用のフィールド

```js
const values = {title: 'SIMAI：決済'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'タイトル', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### セル

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: '公開済み', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: '公開済み', appearance: 'tonal', scheme: 'success'}}}
```

### 閲覧、編集、セル表示の例

ページは `SF.whenFieldRenderers()` を通してセットを取得し、確認用に4つのフィールドと編集用に2つのフィールドを描画し、その下にホストが受け取った内容とセルの内容を表示します。

:::example {id="guide/field-renderers/overview" label="閲覧"}
:::

プロパティの種類とテンプレートが、閲覧時と編集時でどのように見えるかは、[プロパティタイプギャラリー](/ja/guide/smart-components/property-types/)で表示されます。

## プロパティ型

テーブルは発行リストから作成されます — それはページが `SF.fieldRenderers.registry` で取得するリストと同じです： `node scripts/build-property-types-reference.mjs`。手動で編集した内容は、初めてチェックされた時点で発行とずれてしまいます。

モードの列：「表示」と「編集」は、タイプが独自の表示と編集要素を持っているかどうかを示します。「セル」と「フィルター」は、「独自」（セットがタイプごとに独自の関数を持っている場合）と「テキスト」（関数がない場合）に分けられます。セルは値をそのまま表示し、フィルターはテキストで検索します。

| タイプ | 名称 | テンプレート | パラメータ | 閲覧 | 編集 | セル | フィルター |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | 文字列 | `input` — 入力フィールド（デフォルト） | `placeholder`, `mask`, `nullable`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `phone` | スマートフォン | `phone_input` — 国コード付き電話番号（デフォルト） | `defaultCountry`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `password` | パスワード | `input` — 隠しフィールド（デフォルト） | `placeholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `url` | インターネット上のアドレス | `input` — アドレスフィールド（デフォルト） | `placeholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `email` | 電子メール | `input` — メールアドレスフィールド（デフォルト） | `placeholder`, `autocomplete`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `link` | テキスト付きリンク | `link` — 階段リンク（デフォルト） | `required`, `readonly` | あります | あります | 自分の | 自分の |
| `ru.inn` | INN | `input` — 数字フィールド（デフォルト） | `holder`, `placeholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `text` | テキスト | `textarea` — 多行フィールド（デフォルト） | `placeholder`, `required`, `readonly` | あります | あります | テキスト | 自分の |
| `html` | フォーマットされたテキスト | `editor` — エディタ（デフォルト） | `placeholder`, `required`, `readonly` | あります | あります | 自分の | テキスト |
| `number` | 数 | `input` — 数値フィールド（デフォルト値）、`stepper` — 「−」および「+」ボタン、`scale` — レベルスケール、`meter` — 限界に対する割合 | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `date` | 日付 | `datepicker` — 日付選択フィールド（デフォルト） | `min`, `max`, `format`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `datetime` | 日付と時刻 | `datepicker` — 日時（デフォルト） | `min`, `max`, `step`, `format`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `time` | 時間 | `timepicker` — 時間のフィールド（デフォルト） | `min`, `max`, `step`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `boolean` | はいまたはいいえ | `switch` — スイッチ（デフォルト）、`checkbox` — チェックボックス、`buttons` — 「はい／いいえ」ボタン | `trueText`, `falseText`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `choice` | リストの中の一つ | `dropdown` — ドロップダウン（デフォルト）、`buttons` — ボタン | `options`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `choices` | リストの中からいくつか | `dropdown` — ドロップダウン（デフォルト時）、`checklist` — チェックボックス、`badges` — イコン | `options`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `user` | ユーザー | `reference_picker` — 員工（デフォルト）の選択 | `placeholder`, `searchPlaceholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `record` | 記録 | `reference_picker` — レコードの選択（デフォルト） | `placeholder`, `searchPlaceholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `relation` | 連携 | `reference_picker` — レコードの選択（デフォルト） | `placeholder`, `searchPlaceholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `lookup` | 参照データ | `source_picker` — カテゴリーデータの選択（デフォルト） | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `file` | ファイルの形式 | `upload` — ファイルのロード（デフォルト）、`image` — 画像、`image_card` — 画像のカード、`image_list` — 画像のリスト | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `color` | 色 | `color_picker` — 色の選択（デフォルト） | `required`, `readonly` | あります | あります | 自分の | 自分の |
| `include` | コード | `script` — コード（デフォルト） | `required`, `readonly` | あります | あります | 自分の | テキスト |
| `money` | お金 | `money_input` — フレキシブル通貨での総額（デフォルト） | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `percent` | パーセント | `input` — 数値フィールド（デフォルト値）、`stepper` — 「−」および「+」ボタン、`scale` — レベルスケール、`meter` — 限界に対する割合 | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | あります | あります | 自分の | 自分の |
| `items` | 文字列 | `rows` — 行のテーブル（デフォルト） | `columns`, `minRows`, `maxRows`, `required`, `readonly` | なし | なし | 自分の | 自分の |
| `complex` | 複合的 | `parts` — パート（デフォルト） | `parts`, `required`, `readonly` | なし | なし | テキスト | テキスト |
| `ru.requisites` | 必須項目 | `requisites` — レイアウト（デフォルト） | `parts`, `required`, `readonly` | なし | なし | テキスト | テキスト |
