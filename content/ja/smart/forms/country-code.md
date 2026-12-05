---
title: "国番号付きの電話番号入力"
description: "国旗と国番号を選んで電話番号を入力します。入力マスクが選択した国に合わせて切り替わり、番号をフォームで送信できます。"
---

# 国番号付きの電話番号入力

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

電話番号の前に国旗と国番号を表示し、選択した国に合わせて番号のマスクを切り替えます。国を選ぶ必要がない場合は、マスクを指定した[テキスト入力](/ja/smart/forms/inputs/)で足ります。

`<sf-input-country>` は属性から[国番号選択の CSS クラス](/ja/components/forms/country-code/)を使ったマークアップを組み立てます。

## 使用例

:::example {id="smart-components/country-code/overview" label="国を選んで電話番号を入力" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

ラベル、フォーム用の名前、初期の国を指定します。

```html
<sf-input-country label="電話番号" name="phone" iso2="JP"></sf-input-country>
```

`label` は表示するラベルです。省略すれば上に空のラベル行を残しません。レコードのパネルなどでページ側にラベルを表示する場合は、`aria-label` を指定すると内側の電話番号入力に名前が付きます。表示ラベルがある場合は `aria-label` を使いません。`hint` は欄の下の補足、`placeholder` は入力前に表示する番号の例です。`required` は電話番号を必須にします。

### ラベルの横のヘルプ

`help` • [属性の一覧](#属性)

ラベルの後に「?」ボタンを置き、必要な人だけが詳しい説明を開けるようにします。ラベルの行高は変わらず、ボタン名には「配送先電話番号の詳細」のように対象を含みます。`hint` は欄の下に常時表示する補足です。

:::example {id="smart-components/country-code/help" label="ラベルに付けたヘルプ"}
:::

## バリエーション

### 国を選ぶ

`iso2`、`dial-code`、`fixed-country` • [属性の一覧](#属性)

初期の国は 2 文字の ISO コード `iso2` または電話の国番号 `dial-code` で指定します。既定では国旗ボタンの小さな下向き矢印が、国を選べることを示します。`fixed-country` を付けると矢印とリストはなくなり、決まった国番号を番号の前に表示します。

:::example {id="components/country-code/smart-modes" label="国を選べる場合と固定する場合"}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

例では `1/2`、`1`、`2` を比較します。どの段階でもラベル、入力欄、補足の構造は共通です。

:::example {id="components/country-code/smart-sizes" label="サイズ 1/2、1、2"}
:::

### 入力マスク

`use-mask`、`fixed-mask`、`mask-pattern` • [属性の一覧](#属性)

`use-mask="true"` で選択した国のデータに基づくマスクを使い、国の変更時はマスクも変わります。`fixed-mask` を指定すると国別のマスクをやめて共通の `mask-pattern` を使います。マスクは入力を助けますが、実在する番号かどうかの確認はアプリケーションとサーバーが行います。

:::example {id="smart-components/country-code/masks" label="国別マスクと固定マスク"}
:::

### よく選ぶ国

`preferred` • [属性の一覧](#属性)

`preferred="JP,KR,US"` のように ISO コードをカンマで区切ると、先頭に「よく選ぶ国」のグループを作れます。直近に選択した国を最大 2 件先に並べ、グループ全体は最大 6 件です。属性を省略するとグループを作らず、国を名前順に表示します。ページ言語だけでは優先グループを作りません。`preferred=""` を明示すると直近の選択だけを表示します。

:::example {id="smart-components/country-code/preferred" label="よく選ぶ国のグループ" preview=sandbox}
:::

### 独自の国リスト

`iso2`、`label`、`max-items` • [属性の一覧](#属性)

`countries` プロパティは `iso2`、`code` または `dialCode`、`label`、任意の `maskPattern` を持つオブジェクトの配列です。既知の ISO コードでは不足している項目を内蔵データで補います。`max-items` で候補数を制限できます。`await customElements.whenDefined('sf-input-country')` の後にプロパティを設定します。

:::example {id="components/country-code/smart-countries" label="2 か国だけのリスト"}
:::

### 外観の調整

`root-class` でルート要素に SIMAI Framework のユーティリティを付けられます。コンテナの背景、余白、角丸を調整しても、入力欄はシステムの角丸を維持します。

:::example {id="components/country-code/smart-customization" label="コンテナの外観"}
:::

## 状態

### リストが開いている状態

`open` • [属性の一覧](#属性)

最初から国のリストを開いて表示します。スクリプトでは `setState({open: true})` を使います。

:::example {id="smart-components/country-code/state-open" label="開いた国リスト" preview=sandbox}
:::

### 無効

`disabled` • [属性の一覧](#属性)

入力を無効にします。国のリストも開きません。

:::example {id="smart-components/country-code/state-disabled" label="無効な電話番号入力"}
:::

## 動作

### フォームの値

番号は `name`、`form`、`required` を渡した通常の `<input type="tel">` に入ります。`FormData` に含まれ、ブラウザーの必須チェックを利用できます。フォームをリセットすると最初の番号と国が復元されます。

:::example {id="components/country-code/smart-form" label="フォームで送る電話番号"}
:::

### 国旗と表示言語

既定は各国の旗の絵文字です。`flag-base` に画像フォルダーを指定すると、そこから `<iso2>.svg` を読み込みます。

国名と入力欄のラベルはページの言語に従います。`locale="ja"` のように明示することもできます。日本語の国名を表示するときは、まず `sf-input-country` に登録された `country-<ISO2>` の翻訳を参照し、次にブラウザーの `Intl.DisplayNames` を使います。どちらでも取得できなければ、国データ内の名前または国コードを表示します。

### スクリプトによる変更とイベント

番号または国の選択が確定すると、内部入力のネイティブ `change` が `<sf-input-country>` を通じてバブリングします。`detail` はありません。番号は `event.target.value`、国とコードは要素の `state` から取得します。`state` には `value`、`iso2`、`dialCode`、`open`、`disabled` があります。

`setState()` も同じ項目を受け取ります。`iso2` は市内番号部分を保って国を変え、`value` は番号を置き換え、`open` はリストを開きます。スクリプトで番号や国を変更した場合も `change` が発行されます。

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'US'});
```

:::example {id="components/country-code/smart-state" label="スクリプトから番号と国を設定" preview=sandbox log="change" log_open=false}
:::

## アクセシビリティ

- `label` に表示ラベルを指定すると、番号入力に自動で関連付けられます。ページ側でラベルを出す場合は `aria-label` を使います。
- 国旗ボタンを押すと単一選択リストが開きます。矢印キー、`Home`、`End`、国名の最初の文字で移動でき、移動中は番号を変えません。`Enter` またはスペースキーで国を選び、`Escape` では選択せず閉じます。どちらも国旗ボタンへフォーカスが戻ります。
- `Tab` でコンポーネントの外に移動でき、リストにフォーカスを閉じ込めません。無効な欄はリストを開きません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | `sf-input` と共通の段階で、枠、国旗、番号のサイズを揃えます。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | 入力内容に応じた最大幅。`short` は 20 文字相当（`--sf-field--width-short`、日付やコード）、`medium` は 28（名前、電話番号）、`long` は 44（パス、メール、住所）です。コンテナ幅を超えません。文字サイズ 16 の例では 160/224/352 px、コンパクト密度とスマートフォンでは 140/196/308 px。空ならコンテナの全幅を使います。 |
| `label` | 文字列 | 空 | — | 表示ラベル。 |
| `required` | 真偽値 | 偽 | — | フォームの必須項目。国番号だけでは入力済みになりません。 |
| `name` | 文字列 | 空 | — | 電話番号を送るフィールド名。 |
| `hint` | 文字列 | 空 | — | 入力欄の下のヒント。 |
| `help` | 文字列 | 空 | — | ラベルの後に「?」ボタン（`sf-help-mark`、C133、C153 (8)）を置きます。ラベルと同じく値より一段小さく、ラベル行の高さを保ちます。「配送先電話番号の詳細」など対象が分かる名前を持ちます。空なら表示しません。 |
| `invalid` | 真偽値 | 偽 | — | 枠と入力欄下の線をエラー色にし、番号の入力要素に `aria-invalid` を設定します。 |
| `error-message` | 文字列 | 空 | — | エラーの間ヒントの代わりに表示する説明。 |
| `placeholder` | 文字列 | — | — | 空欄に表示する番号の例。 |
| `disabled` | 真偽値 | 偽 | — | 入力と国選択を無効にします。 |
| `locale` | 文字列 | 空 | — | 国名と欄のラベルに使う言語。省略時はページの言語です。 |
| `use-mask` | 真偽値 | 偽 | — | 番号の入力マスクを有効にします。 |
| `fixed-mask` | 真偽値 | 偽 | — | `use-mask` が有効なとき、国別マスクの代わりに `mask-pattern` をすべての国で使います。 |
| `hide-code` | 真偽値 | 偽 | — | 番号の前の国番号を非表示にします。 |
| `mask-style` | 文字列 | `native` | — | マスクの表示形式。 |
| `fixed-country` | 真偽値 | 偽 | — | `iso2` または `dial-code` の国に固定します。国旗と国番号は表示だけになり、選択リストは開きません。 |
| `iso2` | 文字列 | 空 | — | 初期の国を示す ISO 2 文字コード。 |
| `dial-code` | 文字列 | 空 | — | 電話の国番号。 |
| `mask-pattern` | 文字列 | 空 | — | 共通のマスクパターン。 |
| `flag-base` | 文字列 | 空 | — | 国旗の SVG を置くフォルダー。 |
| `eager-flags` | 真偽値 | 偽 | — | リストの行が見えてからではなく、リスト生成時にすべての国旗を読み込みます。 |
| `show-mask-placeholder` | 真偽値 | 偽 | — | マスクのプレースホルダーを表示します。 |
| `mask-placeholder-char` | 文字列 | `_` | — | マスクの未入力位置に表示する文字。 |
| `max-items` | 数値 | `0` | — | リストに表示する国の最大数。 |
| `preferred` | 文字列 | 空 | — | 「よく選ぶ国」に置く ISO コードのカンマ区切り（例：`JP,KR,US`）。先頭に直近の選択を最大 2 件入れ、全体で最大 6 件です。属性がなければグループはなく、ページ言語から自動追加もしません。空文字を明示すると直近の選択だけを表示します。 |
| `value` | 文字列 | 空 | — | 電話番号。 |
| `open` | 真偽値 | 偽 | — | 国の選択リストの開閉状態。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合の電話番号入力の名前。 |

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
| `setState(nextState?: object)` | 真偽値 | `disabled`、`open`（別名 `active`）、`value`、`iso2`、`dialCode` を設定します。`value` の変更時に `input` と `change` を発行します。適用時は `true`、入力欄の描画前は `false` を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `null` | 番号または国の選択を確定したとき。`detail` はありません。確定時の処理にはこのイベントを使います。 |
| `input` | `null` | 番号の入力時。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-country>`、契約 `smart.input-country`、バージョン `1.11.1` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | テキスト入力として読み上げられます。ラベルまたは `aria-label` を付けます。`Tab`、`Enter`、スペースキー、`Escape`、上下矢印キー、`Home`、`End`、頭文字検索で操作できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-country` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-country` |

## 関連項目

- [テキスト入力](/ja/smart/forms/inputs/) — 国を選ばない電話番号には入力マスクを使用。
- [国番号選択の CSS クラス](/ja/components/forms/country-code/) — 静的なマークアップで同じ欄を表示。
- レシピ「[注文手続き](/ja/recipes/edit/checkout/)」。
