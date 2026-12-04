---
title: "フォーム入力欄"
description: "フォームが送信するスマートコンポーネントの契約を説明します。フォームとの関連付け、値の形式、リセットと復元、検証エラー、フォームとして使う複合コンポーネント、input と change、共通の特性、継承値を扱います。"
---

# フォーム入力欄

スマート・フィールドはHTMLの通常のフォームのように振る舞います：フォームがそのフィールドを認識し、送信・リセット・検証を行います。ページはマニフェストの `form` を説明します。フィールドの義務、値の検証、フォームとしての構成、および一般的な特徴を扱います。これらの中の最初のものは、フィールドに継承される値を提供します。

## `form` セクション

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

このセクションでは、コンポーネントのどの値をフィールド値として使うかを定めます。また、名前、初期値、必須・無効・読み取り専用の各状態をどこから取得するか、フォームに送る値とリセット後の値を指定します。

## フィールドが保証する動作

1. フォームとの関連。フィールドは、フォームと関連付けられた要素です（`static formAssociated`、`ElementInternals`）。`form.elements`、`FormData`、`fieldset[disabled]`、`form.reset()` および `:invalid` は要素そのものを見るが、隠された `input` を見ます。
2. **フォームのフォーマット**。値はページの言語に依存しない形式でフォームに送信されます。数値は小数点で表され、グループ区切りは省略されます（`2567.50`）。ただし、表示では `2 567,50` が表示されます。チェックボックスが有効になっていて、 `value` がなければ `on` が通常のチェックボックスとして送信されます。
3. **送信されない場合**。非アクティブなフィールドや名前が指定されていないフィールドは送信されません。読み取り専用のフィールドは送信されます。
4. **リセット。** `form.reset()` のフィールドはイベントなしにデフォルト値に戻り、 `formStateRestoreCallback` では状態を復元します。
5. **確認**。フィールドは `validity`、`validationMessage`、`willValidate`、`checkValidity()`、`reportValidity()`、`setCustomValidity()`、`form`、`labels` を提供します。
6. 内部のフィールドはページのフォームに含まれません。コンポーネントは明るいDOMに描画されるため、内部の `<input>`、 `<select>` または属性 `name` を持つスイッチはフォームに含まれてしまいます。内部のフィールド `name` は情報を持ちません：フォームに移動するのは要素そのものだけです。

値の送信方法のターゲット — `ElementInternals`。現在、フィールドの一部は隠された `input` を使って値を送信しています。

## 値の検証

- フィールドは、報告できる違反の種類を宣言します。ブラウザのものと同じです: `ValidityState`

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` — **表示された**状態。人がフィールドをタップした後、検証が通らなかったときに有効になります。
- 動作 `set-error {message}` は `custom-error` を設定し、フォームの送信は行われません。このエラーはフィールドを赤く表示するだけであり、送信を妨げないため、スタンダードの違反です。現在、この動作は `sf-input-quantity` および `sf-input-image` に存在しています。
- `error-message` — エラーメッセージ。

```js
// #amount は数量の入力欄 <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: '在庫数を超えています' });
amount.form.reportValidity(); // false：フォームは送信されない
```

## フォームとしての複合コンポーネント

フォームのフィールドを含む構成は `"form": {"aggregates": true}` で宣言できます。構成はそれに次の機能を提供します。

| 対象 | 名前 | どのように機能するか |
|:---|:---|:---|
| 値 | `valid` | はい、すべての存在する要素が検証されましたとき |
| 値 | `value` | 役割ごとの部品値のオブジェクト: `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}` |
| 操作 | `check-validity` | すべてが正しい場合に `applied`、そうでない場合に `refused {reason: invalid}` とし、各項目のエラーを表示します。 |
| 操作 | `reset` | 各項目はデフォルト値に戻ります。 |

- `if` および隠されたコンテナー（`hidden`）内の部品は、`valid` および `value` に含まれません — [複合コンポーネント](/ja/guide/smart-components/assemblies/#部品の表示と非表示)を参照してください。
- 収集 `valid` および `value` 内部では、構築によって追加される派生キーがあります。ルールおよびその他の派生キーは読み取りますが、書き込みは行われません。親はこれらを任意の値のように関連付けます。
- 通常の `<form>` は、各要素がそのフォームと自ら関連付けられているため、構成が続けられます。

送信ボタンは、フォームが不正である間、派生キーによって無効になります。

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## `input` と `change` イベント

ユーザーが値を変更した場合だけイベントが発生します。Enter、フォーカスが外れる操作、ステップボタンのクリックなどで値が確定するたびに `change` が一度発生します。ステップボタンを押し続けた場合も、一連の操作に対して `change` は一度だけです。継承値へのリセットは `source: reset` を持つユーザー操作として扱われます。

## 共通の特性

共通の特性（trait）— 複数のコンポーネントで共有されるインターフェースの部分。1度だけ記述され、マニフェストに接続されます。

```json
"traits": ["field-inherit@1"]
```

- 特性のフォルダーには、設定、値、イベント、操作を定義する `trait.json`、`<x-include>` が取り込むテンプレートの断片、辞書用の `lang/` フォルダーがあります。
- ビルド時に特性をコンポーネントのインターフェースに組み込みます。特性とコンポーネントの名前が重複すると、検証でエラーになります。
- ドキュメントおよびスタディアが特徴の一部を一度だけ表示し、リンクを提供します。
- トレイトが提供するイベントの名前は `sf-<トレイト>-<動詞>` です。`detail` に `tag` が含まれるため、フォームは全フィールドを一つのリスナーで扱えます。各コンポーネントは独自の `<タグ>-<動詞>` を別名として追加できます。

## `field-inherit` による値の継承

フィールドは、より上のレベルから継承された値を表示できます。セクション、テンプレート、または共通設定から。チャートは `sf-input`、`sf-input-textarea`、`sf-dropdown`、`sf-input-color`、`sf-switch`、`sf-input-quantity` で使用され、以下の特徴を持ちます。

| 構成要素 | 名前の一覧 |
|:---|:---|
| 設定 | `inherited-value`（任意）、`inherited-text`（語）、`reset-label` |
| 値 | `is-inherited` |
| 操作 | `reset-to-inherited` は `applied` または `refused` です |
| イベント | `sf-field-reset {tag, value, inherited-value, name}`、却下される |

フィールドが自らの値を持っていない間は：

- 継承された値はヒントとして表示され、値としてではなく。強制色モードでは、ページのテキスト色で描かれる、継承されたことを示すマークとして、ヒントのシステム色とは異なります。
- フォームに空値が渡され、ホスト側では `data-inherited` が設定されている。
- 継承される値 ** `required` は実行されません**：これはヒントであり、答えではありません。

```html
<sf-input name="title" label="タイトル" inherited-value="会社からのお知らせ"
          inherited-text="セクション設定から継承" required></sf-input>
```

## 関連項目

- [コンポーネントモデル](/ja/guide/smart-components/model/)：既定値と現在値。
- [ページでの使い方](/ja/guide/smart-components/page/)：`change` イベントとキャンセル可能な要求。
- [検証](/ja/guide/smart-components/quality/)：フォームフィールドの検証。
