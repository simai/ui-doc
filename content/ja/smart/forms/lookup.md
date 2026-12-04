---
title: "検索して選択"
description: "名前で人や項目を検索して選択します。候補はサイト側が返し、選択済みの値はチップで確認できます。"
---

# 検索して選択

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

名前を入力して人や項目を探し、アバター・名前・補足を見ながら一つまたは複数を選べます。選択済みのチップは個別に削除できます。検索はサイト側が処理するため、長い候補一覧にも使えます。

## 使用例

グループにメンバーを追加してみましょう。名前を入力して候補を選び、チップを削除できます。選択の上限は 3 人です。下のログでイベントを確認できます。

:::example {id="smart-components/lookup/overview" label="グループのメンバー" preview=sandbox log_console=true log_open=false}
:::

欄にラベルとフォーム用の名前を付け、候補をサイト側から渡します。

```html
<sf-input-lookup label="メンバー" name="members" multiple></sf-input-lookup>
```

## 適している用途

- **人や項目の多い一覧**。メンバー、担当者、顧客、商品など、スクロールより名前で探す方が速い場合。
- **サーバー側に候補がある場合**。すべてのデータをページに持たず、検索リクエストで必要な候補を取得できます。

## 他の操作を使う場合

- **既知の候補が七つ以下**なら[ラジオボタン](/ja/smart/forms/radio/)や[ドロップダウン](/ja/smart/navigation/dropdown/)。
- **自由なテキストを入力する場合**は[テキスト入力](/ja/smart/forms/inputs/)。
- **独立した項目のオン・オフ**には[チェックボックス](/ja/smart/forms/checkbox/)。

## よくある使い方

### ラベルの横のヘルプ

`help` • [属性の一覧](#属性)

`help` はラベルの後ろの「?」から必要な人だけが詳しい説明を開けるようにします。ラベル行の高さは変わらず、ボタンの名前には対象のラベルが入ります。`hint` は常に表示される欄の下の補足です。

:::example {id="smart-components/lookup/help" label="ラベルに付けたヘルプ"}
:::

### 単一選択と複数選択

`multiple`, `max-items` • [属性の一覧](#属性)

`multiple` を指定しない場合、選択した項目を値にして一覧を閉じます。欄には名前とクリアボタンが残ります。例で担当者を選んでください。

:::example {id="smart-components/lookup/single" label="担当者の選択"}
:::

`multiple` では選択順にチップを表示し、[使用例](#使用例)のようにリストを開いたままにします。`max-items` を超える選択は受け付けず、下に上限を表示します。

### サイト側の検索

`provider`, `min-length`, `max-results`, `exclude` • 既定値 `min-length="2"` • [属性の一覧](#属性)

サイトが `provider` 関数で検索に応答します。この例は通信の遅延を模擬します。「田」で次の候補を読み込む操作、「該当なし」で 0 件、「エラー」で再試行、「オフライン」で検索不能の状態を試せます。自分自身を招待できないよう、田中 花さんを `exclude` で除外しています。

:::example {id="smart-components/lookup/provider" label="サイト側の検索" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} または {status: 'unavailable'}
};
```

| provider の応答 | 表示内容 |
|:---|:---|
| `{items}` | 検索結果を行で表示。空なら見つからなかったことを案内します。 |
| `{items, nextCursor}` | 結果と「さらに表示」。次の呼び出しに cursor が渡ります。 |
| `{status: 'unavailable'}` | 検索を利用できない旨の中立的なメッセージ。 |
| エラー | エラーと再試行ボタン。 |

- `min-length` に満たない間は必要な文字数を案内し、通信しません。
- 最後の入力から `debounce`（既定 120 ミリ秒）が経つと `provider` を呼びます。前回の要求は `signal` で中止し、遅れて届いた応答は無視します。
- `max-results` は 1 回の取得件数です。上限と同じ件数でも続きがあるとは限りません。続きは `nextCursor` が示します。
- `exclude` で自分自身や追加済みの人を除外できます。各応答をコンポーネント側で絞り込みます。

短い固定一覧は `options` にすべて渡し、`provider` なしでローカル検索できます。このページの他の例もこの方式です。`options` と `exclude` はプロパティか、子要素の `<script type="application/json" data-sf-settings>` で渡せます。`provider` はプロパティのみです。

### フォーカス時の候補

`suggest` • [属性の一覧](#属性)

`suggest` があると、空欄にフォーカスするだけで空文字の検索を送り、最近選んだ項目やよく使う候補を表示できます。省略時は入力に必要な文字数を案内します。

検索中は直前の行を薄く表示して位置を保ちます。1 秒を超えるとインジケーターと検索中の文言を表示します。名前・補足の一致部分は太さを変えて示します。

:::example {id="smart-components/lookup/suggest" label="最近選んだ候補" preview=sandbox log_console=true log_open=false}
:::

### 新規項目の作成

`create` • [属性の一覧](#属性)

`create` を付け、入力に完全一致する候補や選択済み項目がない場合、末尾に新規作成の行が出ます。選ぶと `sf-input-lookup-create` が文字列を渡し、アプリは `detail.respond()` で作成した項目またはエラーを返します。前者は通常の候補として選択され、後者はリストの下に表示されます。`create="email"` は有効なメールアドレスだけを追加できます。

例に「至急」と入力して作成行を選んでください。「急」のように 1 文字だけならアプリが拒否します。

:::example {id="smart-components/lookup/create" label="タグの作成" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} または {error}
});
```

### 携帯画面

`lg` 未満の幅ではシートがページの上に開き、上部に検索、その下に候補を表示します。「完了」で閉じます。[使用例](#使用例)をプレビューの幅切り替えで携帯サイズにして試してください。

## 外観

### 表示形式

`appearance` • 既定値 `bordered` • [属性の一覧](#属性)

背景に合わせる方法は[テキスト入力の外観](/ja/smart/forms/inputs/#外観)と共通です。

:::example {id="smart-components/lookup/appearance" label="入力欄の外観"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

フォーム内の他の欄と同じサイズを選ぶと、テキスト入力とボタンの高さが揃います。

:::example {id="smart-components/lookup/sizes" label="サイズ段階"}
:::

## 状態

### エラー

`required`, `invalid`, `error-message` • [属性の一覧](#属性)

`required` は何も選んでいない状態での送信を止めます。欄の下に選ぶべき内容を説明します。

:::example {id="smart-components/lookup/state-error" label="必須の欄"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

選択値を表示してフォームにも含めますが、検索と削除ボタンはありません。

:::example {id="smart-components/lookup/state-readonly" label="読み取り専用"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

検索と変更ができず、フォームの値にも含まれません。

:::example {id="smart-components/lookup/state-disabled" label="無効な欄"}
:::

## スクリプトからの利用

### 値とイベント

`value` • [イベント](#イベント)

- 単一選択は `{value, label}` または `null`。
- 複数選択は選択順の `{value, label}` の配列で、未選択なら空配列です。
- 項目には `caption` と `avatar`（`{src}` または `{initials}`）も含められます。チップがそれを保持するため再取得は不要です。
- フォームは値だけを選択ごとに送信します。ラベルは送信しません。

[プロパティカード](/ja/sets/view/properties/)の参照欄と同じ値形式です。

| イベント | 発生時点 |
|:---|:---|
| `input`, の後に `change` | 候補の選択、チップの削除、空欄での Backspace で値が変わったとき。 |
| `sf-input-lookup-create` | 作成行を選んだとき。detail.respond() で結果を返します。 |

`detail` は `{value, item, action}` で、`action` は `added`、`removed` または `replaced` です。検索文字の入力だけでは値のイベントを送りません。スクリプトでの設定、フォームのリセット、ブラウザーによる復元でも送信しません。[使用例](#使用例)のログで確認できます。

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## アクセシビリティ

- 検索は aria-expanded、aria-controls、aria-activedescendant を備えた combobox、候補は listbox と aria-selected 付きの option です。
- 上下矢印で候補間を移動し、Home・End で先頭・末尾、Enter で選択します。最初の Escape はリストを閉じ、次の Escape は検索文字列を消去します。空欄で Backspace を押すと最後のチップを削除します。
- 欄全体は一つの Tab 停止点です。左右矢印でチップ間を移動し、Delete または Backspace で削除します。読み上げ名には人名、件数中の位置、削除キーの案内を含みます。
- 検索中、0 件、エラー、件数上限は role="status" で読み上げを妨げず通知します。
- 枠、高さ、文字は同じサイズの[テキスト入力](/ja/smart/forms/inputs/)と揃います。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input と同じ段階で枠、余白、文字を揃えます。選択チップは欄の中に表示します。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | 入力内容に合わせた幅の上限。short は 20 文字相当、medium は 28、long は 44 で、親の幅を超えません。未指定なら親の全幅です。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled` | 背景に合わせて枠線付きと塗りの 2 種類から選べます。 |
| `label` | 文字列 | 空 | — | 検索欄と候補リストに共通の表示名。省略時は要素の aria-label を使います。 |
| `placeholder` | 文字列 | 空 | — | 検索文字列が空のときの案内。 |
| `hint` | 文字列 | 空 | — | 検索欄の下に出す補足。 |
| `help` | 文字列 | 空 | — | ラベルの後の「?」から開く詳しい説明。ボタンの名前には対象のラベルが含まれ、ラベル行の高さは変わりません。 |
| `name` | 文字列 | 空 | — | フォーム内の名前。選択値だけを送信し、multiple では同じ名前で選択ごとに 1 件ずつ送ります。 |
| `multiple` | 真偽値 | 偽 | — | 複数の値を選択順のチップで表示し、選択後もリストを開いたままにします。単一選択は選択後に閉じます。 |
| `chips` | 文字列 | `wrap` | `wrap`, `row` | 複数選択で wrap は全チップを折り返して表示し、row は 1 行と残りの件数「+N」にまとめます。件数のクリックか欄へのフォーカスで展開し、離れると折りたたみます。 |
| `max-items` | 数値 | `0` | — | 複数選択の上限。超過時は選択を断りメッセージを出します。0 は無制限です。 |
| `min-length` | 数値 | `2` | — | provider を呼ぶ最短の文字数。未満なら必要な文字数を案内します。ローカルの options は文字数によらず検索できます。 |
| `suggest` | 真偽値 | 偽 | — | 空欄にフォーカスした時点で空文字を provider に渡し、最近の項目やよく選ぶ候補を表示します。 |
| `max-results` | 数値 | `20` | — | provider に渡す 1 回の取得件数。1 回の応答で表示する上限でもあります。 |
| `debounce` | 数値 | `120` | — | 最後の入力から検索するまでの待ち時間（ミリ秒）。 |
| `maxlength` | 数値 | `0` | — | 検索文字列の最大長。0 は制限なしです。 |
| `create` | 文字列 | 空 | — | 値なしまたは item は候補と選択済み項目に完全一致がなければ作成を提案します。email は有効なメールアドレスの追加のみです。選択時は sf-input-lookup-create を送り、アプリが detail.respond() で項目またはエラーを返します。未指定または false なら作成行を出しません。 |
| `required` | 真偽値 | 偽 | — | 値を選ぶまでフォームの送信を止めます（value-missing）。 |
| `disabled` | 真偽値 | 偽 | — | 検索・変更・フォーカス・送信を無効にします。親 fieldset が無効な場合も同様です。 |
| `readonly` | 真偽値 | 偽 | — | 選択値は表示・送信されますが、検索や削除はできません。 |
| `invalid` | 真偽値 | 偽 | — | エラーの外観と aria-invalid を設定し、欄の下に error-message を出します。 |
| `error-message` | 文字列 | 空 | — | エラー時に補足に代わるメッセージ。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合の検索欄と候補リストの読み上げ名。 |
| `options` | リスト | `[]` | — | 短い固定候補を [{value, label, caption?, avatar?, icon?}] で渡すとローカル検索になり、provider は呼びません。プロパティまたは JSON で設定します。 |
| `exclude` | リスト | `[]` | — | 参加者本人や既存メンバーなど候補から除く値。options と provider の各応答に適用します。プロパティまたは JSON で渡せます。 |
| `provider` | オブジェクト | `null` | — | (query, {cursor, limit, signal}) を受け取り、{items, nextCursor?} または {status: 'unavailable'} を返す非同期関数です。各項目には value、label、必要に応じて caption、avatar、icon を含めます。プロパティから設定します。 |
| `value` | オブジェクト | `null` | — | 単一は {value, label} または null、複数は選択順の配列または空配列。補足とアバターも保持します。コードからの設定はイベントを送りません。value 属性は JSON を受け付け、単一値は options の中から参照できます。 |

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
| `search(query: string)` | 真偽値 | 検索文字列を欄に設定し、待ち時間なしで検索してリストを開きます。無効または読み取り専用なら false。 |
| `retry()` | 真偽値 | 同じ文字列とカーソルで直前の provider 呼び出しを再試行します。対象がなければ false。 |
| `close()` | 真偽値 | 一覧を閉じて実行中の検索を中止します。検索文字列は保ちます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `input` | `{ value: object, item: object, action: string }` | 選択値が変わったとき。change の直前に同じ detail を渡します。検索欄のネイティブ input は外に出ません。 |
| `change` | `{ value: object, item: object, action: string }` | 利用者の選択または削除につき一度。value は新しい値、item は対象、action は added・removed・replaced のいずれかです。 |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | 作成行を選んだとき。前後の空白を除いた text と kind（item・email）を渡します。respond に同期値または Promise で新規項目を返すと選択され、created が true の input と change を送ります。{error: message}、Error、文字列はエラー表示になります。応答待ちの重複作成は抑止します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-lookup>`、契約 `smart.input-lookup`、バージョン `1.19.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると読み込み中の領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前を付けたコンボボックスです。Tab、矢印、Home、End、Enter、Escape、Backspace、Delete で候補とチップを操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## 関連項目

- [ドロップダウン](/ja/smart/navigation/dropdown/) — 検索不要の短い固定リスト。
- [テキスト入力](/ja/smart/forms/inputs/) — 同じサイズと外観の入力欄。
