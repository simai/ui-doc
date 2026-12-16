---
title: "チェックボックス"
description: "選択肢を個別にオンまたはオフにし、チェックした値をフォームで送信します。"
---

# チェックボックス

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

各選択肢をほかの選択肢から独立してオン、オフにできます。複数の候補から一つだけを選ぶには[ラジオボタン](/ja/smart/forms/radio/)、変更をその場で適用する設定には[スイッチ](/ja/smart/forms/switch/)を使います。

`<sf-checkbox>` は属性から[チェックボックスの CSS クラス](/ja/components/forms/checkbox/)を使ったマークアップを組み立てます。

## 使用例

:::example {id="smart-components/checkbox/overview" label="チェックボックスの操作" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

選択肢の名前と、フォームで送信する場合はフィールド名と値を指定します。

```html
<sf-checkbox name="terms" value="accepted" label="利用規約に同意します"></sf-checkbox>
```

表示名は `label` に指定します。表の行を選ぶチェックボックスのように表示ラベルがない場合は、`aria-label` で名前を付けます。`label` と `description` はそれぞれ同名のスロットにマークアップを渡すこともできます。

## バリエーション

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

`1/2`、`1`、`2` の 3 段階からサイズを選べます。

:::example {id="smart-components/checkbox/sizes" label="チェックボックスのサイズ"}
:::

### ラベルと補足説明

`description`、`help` • [属性の一覧](#属性)

`description` はラベルの下に表示します。ラベルと説明はチェックボックスと同じ `<label>` に含まれるため、テキストを押しても切り替わります。追加の説明を読みたい人のために、`help` でラベルの後に「?」ボタンを置けます。押すと説明が開き、ボタンの名前には「詳細」と対象のラベルが含まれます。

:::example {id="smart-components/checkbox/composition" label="ラベル、補足説明、ヘルプボタン"}
:::

### インジケーターの位置

`position` • 既定値は `start` • [属性の一覧](#属性)

`start` はテキストの前、`end` はテキストの後の行末にチェックボックスを置きます。

:::example {id="smart-components/checkbox/position" label="インジケーターの位置"}
:::

## 状態

### 選択済み

`checked`、`indeterminate` • [属性の一覧](#属性)

`checked` でチェックを入れます。要素の `checked` と `indeterminate` 属性は、現在のチェック状態に追従します。

:::example {id="smart-components/checkbox/state-checked" label="未選択と選択済み"}
:::

### 一部選択

`controls`、`indeterminate` • [属性の一覧](#属性)

グループをまとめる親の `controls` に子の ID を空白区切りで指定します。すべて選択されていれば親も選択済み、一部だけなら一部選択、選択がなければ未選択になります。親を押すと全選択または全解除し、状態の変わった子はそれぞれ `change` を発行します。ページ側でスクリプトを書く必要はありません。

`controls` のないチェックボックスでは `indeterminate` は一部選択の見た目だけを設定します。値は変わらず、クリックするとその表示が解除されます。

:::example {id="smart-components/checkbox/select-all" label="グループの一部選択"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

選択状態にかかわらず、`disabled` で操作を無効にできます。

:::example {id="smart-components/checkbox/state-disabled" label="無効なチェックボックス"}
:::

### エラー

`invalid` • [属性の一覧](#属性)

`invalid` はエラーの外観を表示し、内部の入力要素に `aria-invalid` を設定します。エラーの内容はページ側で指定します。グループに共通のエラーはその近くに置き、`aria-describedby` で関連付けます。

:::example {id="smart-components/checkbox/state-error" label="エラー状態のチェックボックス"}
:::

## 動作

### 選択肢のグループ

関連するチェックボックスは `<fieldset>` にまとめます。共通の質問は `<legend>` に書き、各チェックボックスはそれぞれの名前を保ちます。グループのチェックボックスに同じ `name`（例では `notifications[]`）を付けると、フォーム送信時に選択した値が一つのリストにまとめられます。選択肢にチェックを入れて「保存」を押すと、フォームと一緒に送られるリストがログに表示されます。

:::example {id="smart-components/checkbox/group" label="フォーム内のグループ" preview=sandbox log_console=true log_open=false}
:::

### フォームの値

内部には指定した `name` と `value` を持つ通常の `<input type="checkbox">` があります。チェックされた値は追加コードなしで `FormData` とフォーム送信に含まれます。`value` を指定しない場合は `on` を送ります。フォームをリセットすると、マークアップの `checked` で指定した初期状態に戻ります。

### スクリプトでの状態変更とイベント

利用者がチェックを切り替えると、内部の入力要素からネイティブの `change` が発生し、`<sf-checkbox>` を通じてバブリングします。`detail` はありません。状態は `event.target.checked` または `isChecked()` で取得します。

`setChecked()`、`setIndeterminate()`、`setDisabled()` はスクリプトから状態を変更します。`change` は発行しません。`SF.createAsync` で生成した要素では、ページに挿入し `whenRendered()` を待ってから呼び出します。

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: '利用規約に同意します',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

この例ではチェックを入れると `change` を受けて「続ける」ボタンを有効にします。コードからチェックを外したときはイベントが発生しないため、ページ側でボタンを無効にします。

:::example {id="smart-components/checkbox/from-code" label="スクリプトで作成したチェックボックス" preview=sandbox log="change" log_open=false}
:::

## アクセシビリティ

- 各項目に表示ラベル `label` を付けます。表の行選択など表示ラベルがない場合は `aria-label` を指定します。名前は内部の入力要素に渡されます。
- `Tab` で各チェックボックスに移動し、スペースキーでチェックを切り替えます。フォーカスはチェックボックス自体に表示されます。
- `<legend>` にグループの質問を記述すると、スクリーンリーダーは最初の選択肢の前にそれを読み上げます。
- 一部選択の状態も、部分的にチェックされた状態として読み上げられます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | 大きい値ほどチェックボックスが大きくなります。 |
| `label` | 文字列 | 空 | — | 選択肢の表示名。 |
| `description` | 文字列 | 空 | — | ラベルの下に置く説明。 |
| `help` | 文字列 | 空 | — | ラベルの最後の語から `--sf-space-1/4` 離して「?」ボタン（`sf-help-mark`）を置きます。折り返し時も最後の行に置き、`position="end"` にも対応します。ヘルプを開いても選択状態は変わりません。`help` スロットには独自の `sf-help-mark` を配置できます。 |
| `position` | 文字列 | `start` | `start`, `end` | テキストに対するインジケーターの論理位置。 |
| `controls` | 文字列 | 空 | — | 管理するチェックボックスの ID を `aria-controls` と同じく空白区切りで指定します（C165 (2)）。親は子の変化を監視し、全件選択、一部選択、未選択を表示します。親を押すと変更可能な子をすべて選択し、変更可能な子がすべて選択済みなら解除します。変更された子はそれぞれ `change` を発行します。無効な子も状態の集計には含めますが、値は変更しません。内部の入力要素に `aria-controls` を設定します。空なら単独のチェックボックスになります。 |
| `disabled` | 真偽値 | 偽 | — | 操作を無効にします。 |
| `name` | 文字列 | 空 | — | フォームに送信するフィールド名。 |
| `value` | 文字列 | `on` | — | 選択時に送信する値。省略時はネイティブのチェックボックスと同じ `on` です。 |
| `invalid` | 真偽値 | 偽 | — | エラーの外観を表示し、内部の入力要素に `aria-invalid` を設定します。 |
| `error-message` | 文字列 | 空 | — | `invalid` の間、要素の下にエラー色で表示する説明です。`sf-input`、`sf-input-choice` と同じ方式でネイティブの入力要素に関連付けます。`invalid` がなければ表示しません。 |
| `checked` | 真偽値 | 偽 | — | チェックを入れます。 |
| `indeterminate` | 真偽値 | 偽 | — | 関連する選択肢の一部が選択されたことを示す表示です。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルを付けない場合のアクセシブルな名前。 |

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
| `getInputElement()` | オブジェクトまたは null | 内部のチェックボックスを返します。描画前は `null` です。 |
| `isChecked()` | 真偽値 | チェックされているかを返します。 |
| `setChecked(nextValue?: boolean\|string)` | オブジェクト | チェックを付ける、または外して要素を返します。 |
| `setIndeterminate(nextValue?: boolean\|string)` | オブジェクト | 一部選択の状態を設定または解除し、要素を返します。 |
| `setDisabled(nextValue?: boolean\|string)` | オブジェクト | 無効または有効にして要素を返します。 |
| `setBooleanStateAttribute(name: string, value: boolean)` | 空 | `value` が真なら指定した属性を空属性として追加し、偽なら削除します。 |
| `setState(nextState?: object)` | オブジェクト | `checked`、`indeterminate`、`disabled` をまとめて設定できます。そのほかのキーはタグの属性になります。要素を返します。 |
| `onChange(handler: function, options?: object\|boolean)` | オブジェクト | タグの `change` にハンドラーを登録し、要素を返します。 |
| `onFocus(handler: function, options?: object\|boolean)` | オブジェクト | タグの `focusin` にハンドラーを登録し、要素を返します。 |
| `onBlur(handler: function, options?: object\|boolean)` | オブジェクト | タグの `focusout` にハンドラーを登録し、要素を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `null` | チェックを入れたとき、または外したとき。`detail` はありません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-checkbox>`、契約 `smart.checkbox`、バージョン `1.6.2` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | チェックボックスとして読み上げられます。ラベルまたは `aria-label` が必要です。`Tab` で移動し、スペースキーで選択を切り替えます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## 関連項目

- [ラジオボタン](/ja/smart/forms/radio/) — 複数の候補から一つ選ぶ。
- [スイッチ](/ja/smart/forms/switch/) — 設定の変更をすぐに適用する。
- [チェックボックスの CSS クラス](/ja/components/forms/checkbox/) — 静的なマークアップで表示する。
- 実装例：[フォーム付きダイアログ](/ja/recipes/edit/dialog-form/)、[購入手続き](/ja/recipes/edit/checkout/)、[ドロワー内のフィルター](/ja/recipes/find/filter-drawer/)
