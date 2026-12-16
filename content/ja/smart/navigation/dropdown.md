---
title: "ドロップダウン"
description: "検索、グループ、グリッドに対応した候補リストから、一つまたは複数の値を選びます。"
---

# ドロップダウン

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

検索できるリストから一つまたは複数の値を選びます。[ラジオボタン](/ja/smart/forms/radio/)や[チェックボックス](/ja/smart/forms/checkbox/)で並べるには候補が多い場合や、選択値をタグで表示する場合に使います。

JavaScript を使わないマークアップには[ドロップダウンの CSS クラス](/ja/components/navigation/dropdown/)があります。

## 使用例

:::example {id="smart-components/dropdown/overview" label="選択とリセット" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## マークアップ

フォーム用の名前、表示ラベル、子の[リスト項目](/ja/smart/content/list-item/)を指定します。

```html
<sf-dropdown name="status" label="ステータス" placeholder="ステータスを選択">
  <sf-list-item value="open" text="未完了"></sf-list-item>
  <sf-list-item value="done" text="完了"></sf-list-item>
</sf-dropdown>
```

`name` はフォームが送るデータの名前、`label` は利用者に表示する名前です。`placeholder` は未選択時の案内で、ラベルの代わりにはなりません。`search-placeholder` は開いた一覧内の検索欄専用です。省略時はページ言語の「検索」に相当する語を表示します。

`<sf-dropdown>` の `aria-label` は読み上げ名で表示ラベルに優先します。アダプターに別の読み上げ名が必要な場合だけ指定し、表示ラベルと意味・言語を揃えてください。狭いツールバーでラベルを視覚的に隠す場合は、ツールバーのレイアウトで扱います。

子の `sf-list-item` の代わりに `options` プロパティの配列で候補を渡せます。

`help` はラベルの横の「?」から補足説明を開きます。ラベル行の高さは変わらず、ボタンの名前には対象のラベルを含みます。`hint` は欄の下に表示する説明です。

## バリエーション

### 入力欄の外観

`appearance` • 既定値 `bordered` • [属性の一覧](#属性)

`appearance` は `bordered`（フォームの標準の枠線付き）、`filled`（塗り）、`band`（幅いっぱいのグレーの帯）から選びます。

:::example {id="smart-components/dropdown/appearance" label="枠線付きと塗り"}
:::

### 選択内容の表示

`multiple`, `mode` • [属性の一覧](#属性)

`multiple` は複数選択を許可します。`mode="tag"` はタグ、既定の `select` は選んだ候補のラベルを一列に表示します。

複数選択では各項目にチェックボックスが付き、色だけに頼らず選択状態が分かります。アイコン、色、アバターなどを持つ項目ではその絵をチェックボックスの位置に表示します。

:::example {id="smart-components/dropdown/mode" label="選択状態の表示"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

`size` はフォームと同じ段階から選べます。この例では `1/2`、既定の `1`、`2` を比較します。

:::example {id="smart-components/dropdown/sizes" label="三つのサイズ"}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、フィールドとリストの項目がボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/dropdown/density" label="標準密度とコンパクト" preview=inline}
:::

### 候補のグリッド

`layout`, `columns` • [属性の一覧](#属性)

`layout="grid"` では 1 行に `columns` 個の候補を並べます。高さは `--sf-dropdown--grid-height` で指定し、収まらない行はスクロールできます。セルの高さは同サイズの欄に揃い、標準トリガーでは指定した列数に合わせて幅を決めます。セルはアイコンなどを表示し、ラベルは検索名とホバー時のヒントに使います。多数のアイコンから選ぶときに便利です。

:::example {id="smart-components/dropdown/grid" label="グリッドで選択"}
:::

### グループ

`options` • [属性の一覧](#属性)

データの `group` または `sf-list-item` の同名属性で所属を指定できます。同じ値の連続した項目を一つの見出しにまとめます。各行に所属名を繰り返さず、長い一覧をまとまりごとに読めます。

:::example {id="components/dropdown/groups" label="候補をグループ化"}
:::

### 独自のトリガー

標準のトリガーは枠、選択値、下向きの印が付いた欄です。グループ見出しの「＋」やアイコンボタンから開く場合は、その要素を `slot="trigger"` に渡します。コンポーネントは開く操作を結び付け、ボタンの外観は呼び出し側が決めます。リストは小さなボタンの幅に制限されません。

:::example {id="components/dropdown/trigger" label="アイコンボタンから一覧を開く"}
:::

## 状態

### 選択済み

`value` • [属性の一覧](#属性)

`value` に機械処理用の値を指定すると、対応する候補のラベルを欄に表示します。

:::example {id="smart-components/dropdown/state-selected" label="選択済みの欄"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

`disabled` の欄は一覧を開けません。

:::example {id="smart-components/dropdown/state-disabled" label="無効な欄"}
:::

### 必須

`required` • [属性の一覧](#属性)

`required` はフォームの選択を必須にします。

:::example {id="smart-components/dropdown/state-required" label="必須の選択欄"}
:::

### ラベルの横のヘルプ

`help` • [属性の一覧](#属性)

補足説明が必要なときだけ、ラベルの後ろの「?」を押して開けます。

:::example {id="smart-components/dropdown/help" label="ラベルの補足"}
:::

### エラー

`invalid`, `error-message` • [属性の一覧](#属性)

[テキスト入力のエラー](/ja/smart/forms/inputs/#エラー)と同じように枠（塗りの欄では背景）と欄の下のメッセージで示します。エラーアイコンはありません。ページ側で `invalid`・`error-message` を指定するか、`setError({message})` を呼びます。メッセージが空なら解除します。例でステータス未選択のまま保存してから選択してみてください。

:::example {id="smart-components/dropdown/state-error" label="ステータスの入力エラー" preview=sandbox log_console=true log_open=false}
:::

## 動作

### 値とイベント

`value` プロパティは機械処理用の文字列です。複数はコンマ区切り、未選択は空文字です。文字列または文字列配列を代入すれば、対応する項目を選択できます。クリアボタンはありません。コードで `value = ''` にするとイベントなしで消去します。`options` を新しい配列に置き換えると再描画し、同じ値の候補が残っていれば選択も維持します。

項目の選択やタグの削除はバブリングする `change` を送ります。`event.detail` の内容は次のとおりです。

| フィールド | 内容 |
|:---|:---|
| `value` | 操作した項目の値。タグ削除時は空文字。 |
| `label` | 操作した項目のラベル。タグ削除時は空文字。 |
| `values` | 変更後の全選択値の配列。 |
| `item` | 操作した項目のデータ。タグ削除時は null。 |
| `root` | 対象の sf-dropdown 要素。 |
| `multiple` | 複数選択なら true。 |

`root` は実際の DOM 要素です。`event.detail` 全体を `JSON.stringify()` に渡すと循環参照で失敗するため、保存・送信する `value`、`label`、`values` などを取り出してください。

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

変更後の全選択値は `event.detail.values` または `event.target.value` から取得できます。単一選択で同じ項目を選び直してもイベントは発行しません。複数選択ではその項目を解除して `change` を発行します。

内部の検索欄のネイティブ `change` は外へ伝えません。フォームなど祖先のリスナーは他の欄のイベントも受けるため、`event.target` を確認してください。

`selectedOptions` は選択した項目のデータ（`event.detail.item` と同じ形式）を返します。`triggerText` は欄に表示するラベルをコンマ区切りで返します。タグ表示時はタグ自体がラベルを示すため空です。

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### パネルやダイアログ内のリスト

一覧が開いている間はページのルートに `data-sf-popover-open` が付き、外側のパネルやダイアログは Escape を処理しません。最初の Escape でリストだけが閉じ、次の Escape で外側のパネルを閉じます。

## 利用場面

### プロフィールの言語設定

言語を設定項目の一つとして扱う場合は検索可能なフォーム欄が適しています。各候補を「English」「日本語」のようにその言語自身の名前で表せば、現在の画面言語が読めなくても選べます。`change` を受けてページが `SF.language.use(value)` を呼び、選択を保存します。SIMAI Framework 自体は選択を記憶しません。

[言語選択](/ja/smart/navigation/language/)を `mode="field"` で使うと、`SF.language.use()` の呼び出しを任せられます。`remember="site"` でサイト単位に記憶します。

:::example {id="smart-components/dropdown/language" label="言語設定"}
:::

## アクセシビリティ

- 各ドロップダウンに表示ラベルまたは aria-label を指定します。placeholder だけでは名前になりません。
- トリガーは Tab の停止点一つです。矢印で開いて候補を移動し、Home・End で先頭・末尾、Enter またはスペースで選択します。Escape で一覧を閉じ、トリガーにフォーカスを戻します。パネルやモーダル内でもこの Escape は一覧のみに作用します。
- 検索欄で入力中は Home・End が通常の文字編集として動きます。
- slot="trigger" に渡す独自トリガーには名前のあるボタンを使い、アイコンボタンには aria-label を指定します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `appearance` | 文字列 | `bordered` | `filled`, `bordered`, `band` | bordered は枠線付き、filled は塗り、band は領域の幅いっぱいの枠なしグレーの帯です。 |
| `columns` | 数値 | `6` | — | グリッドの 1 行あたりの項目数。リストでは使いません。 |
| `disabled` | 真偽値 | 偽 | — | 無効にすると開けません。 |
| `error-message` | 文字列 | 空 | — | エラー時に欄の下に表示するメッセージ。支援技術にも入力のエラーとして伝わります。 |
| `invalid` | 真偽値 | 偽 | — | 枠または塗りをエラー色にし、トリガーに aria-invalid、下に error-message を表示します。 |
| `label` | 文字列 | 空 | — | 表示ラベル。 |
| `hint` | 文字列 | 空 | — | 欄の下の補足。入力値より一段小さい文字で表示し、トリガーの aria-describedby で関連付けます。 |
| `help` | 文字列 | 空 | — | ラベルの後に「?」を付け、詳しい説明を必要なときだけ表示します。ラベル行の高さは変わりません。 |
| `layout` | 文字列 | `list` | `list`, `grid` | list は 1 行 1 件、grid は複数項目を並べます。アイコンや色を数多く一覧する場合に適しています。 |
| `list-width` | 文字列 | `field` | `field`, `list`, `trigger` | field は欄を最小幅とし、最長の候補に合わせて広げます。list は --sf-popup-list-max-width を使い、欄以上・画面以内に収めるため細いボタンにも使えます。trigger は元の欄または渡されたトリガーと同じ幅です。 |
| `mode` | 文字列 | `select` | `tag`, `select` | select はラベルを 1 行に、tag は選択項目をタグとして表示します。 |
| `multiple` | 真偽値 | 偽 | — | 選択順を保って複数の値を扱います。タグ形式では既定で有効です。 |
| `name` | 文字列 | 空 | — | フォームに選択値を送る際の名前。 |
| `placeholder` | 文字列 | — | — | 未選択時に表示する文言。省略時はページ言語の既定値です。 |
| `portal` | 真偽値 | 真 | — | 既定ではリストをページの上に重ね、端で収まらなければ開く方向を変えます。false はページ内に残します。 |
| `required` | 真偽値 | 偽 | — | フォームの選択を必須にします。 |
| `search` | 真偽値 | 真 | — | 開いた一覧の検索欄を表示します。 |
| `search-placeholder` | 文字列 | — | — | 一覧内の検索欄の入力例。省略時はページ言語の「検索」に相当する文言です。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input と同じサイズ段階。欄の高さと余白、文字、操作を隣のフォーム要素と揃えます。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | short は 20 文字相当、medium は 28、long は 44 の幅を上限とし、親の幅を超えません。空なら全幅です。 |
| `value` | 文字列 | 空 | — | 機械処理用の選択値。複数選択の場合はコンマ区切りです。 |
| `aria-label` | 文字列 | 空 | — | トリガーの読み上げ名。 |
| `options` | リスト | `[]` | — | 子の sf-list-item の代わりに配列で候補を渡します。項目は {value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}。dot は primary、tertiary、info、success、warning、error、neutral の 8px の印、ink はラベルの色（error）です。文字列や数値はラベルと値を兼ねます。旧キー text は 2027-01-01 まで受理され、SF.deprecations に記録されます。テンプレートで再描画する親は子を消費せずに候補を更新できるこの方式を使います。同じ group の連続項目を一つの見出しにまとめます。 |
| `inherited-value` | 文字列 | 空 | — | 独自の選択がないとき表示する継承値。複数ならコンマ区切りで指定します。フォームに独自値として送らず、リセットでこの状態に戻ります。 |
| `inherited-text` | 文字列 | 空 | — | 継承値が有効であることを示すラベル。省略時はページ言語の既定値です。 |
| `reset-label` | 文字列 | 空 | — | 継承値に戻すボタンの読み上げ名。省略時はページ言語の既定値です。 |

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
| `openDropdown()` | オブジェクト | 利用可能で閉じていれば一覧を開き、要素を返します。 |
| `closeDropdown()` | オブジェクト | 一覧を閉じて検索文字列を空にし、要素を返します。 |
| `toggleDropdown()` | オブジェクト | 開閉状態を切り替えて要素を返します。 |
| `setError(args: object)` | オブジェクト | メッセージを指定するとエラーを設定し、空の場合はエラーとメッセージを解除します。error-message と invalid を更新します。 |
| `resetToInherited()` | 真偽値 | キャンセル可能な sf-field-reset の後に独自値を消去して継承値に戻します。変更対象がない場合、無効、またはイベントをキャンセルした場合は false です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | 利用者の選択が変化したとき。要素から発行します。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 継承値に戻す直前。detail.tag で欄を識別できます。preventDefault() で現在値を保ち、キャンセルしなければ独自値を消去して change を送り、継承表示に戻します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-dropdown>`、契約 `smart.dropdown`、バージョン `1.25.3` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前を付けた選択欄です。Tab、矢印、Home、End、Enter、スペース、Escape で操作します。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## 関連項目

- [コンテキストメニュー](/ja/smart/navigation/context-menu/) — 対象ごとの操作メニュー。
- [リスト項目](/ja/smart/content/list-item/) — 一覧内の各候補。
- [ドロップダウンの CSS クラス](/ja/components/navigation/dropdown/) — 静的なマークアップ。
- レシピ「[フォーム付きダイアログ](/ja/recipes/edit/dialog-form/)」。
