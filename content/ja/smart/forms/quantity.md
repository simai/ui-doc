---
title: "数量入力"
description: "範囲と刻み幅を指定し、数値を直接入力するか、プラス・マイナスのボタンで増減できます。"
---

# 数量入力

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

カートの商品数、利用人数、1 ページの表示件数など、少しずつ増減する数値に使います。数値を直接入力したり、「−」「＋」で指定の範囲内を移動したりできます。

静的なマークアップには[数量入力の CSS クラス](/ja/components/forms/quantity/)を使います。

## 使用例

カート内の数量を変えると、各商品の小計と合計が更新されます。ペンの上限は在庫数で、達すると「＋」が無効になります。下限では「−」がごみ箱（`removable`）に変わります。押すと行がカートから削除され、メッセージで「元に戻す」が提示されます。例の下にイベントを表示します。

:::example {id="smart-components/quantity/overview" label="カートの数量" preview=sandbox log_console=true log_open=false}
:::

表示ラベル、フォームで使う名前、範囲を指定します。

```html
<sf-input-quantity label="利用人数" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## 適している用途

- **少数の整数を段階的に変更する場合**。商品数、人数、座席数、ページごとの件数など。
- **範囲が決まっている場合**。1 個から在庫数まで、または設定可能な最小値から最大値まで。

## 他の操作を使う場合

- 金額、身長、体重など数値全体を入力する場合は [数値型のテキスト入力](/ja/smart/forms/inputs/#値の型)で input-type="number" を指定します。
- 音量、価格帯など目盛り上で選びたい値は[範囲スライダー](/ja/smart/forms/range-slider/)。
- 決まった選択肢の一つを選ぶなら[ラジオボタン](/ja/smart/forms/radio/)。

## よくある使い方

### ラベルの横のヘルプ

`help` • [属性の一覧](#属性)

help はラベルの横に「?」を置き、必要なときだけ詳しい説明を開けるようにします。ラベル行は高くなりません。ボタンには対象の欄を含む名前が付きます。hint は常に欄の下に表示されます。

:::example {id="smart-components/quantity/help" label="ラベルに付けたヘルプ"}
:::

### 上下限と刻み幅

`min`, `max`, `step`, `page-step` • 既定値 `step="1"` • [属性の一覧](#属性)

増減ボタンと矢印は min・max の範囲内で step ずつ動きます。直接入力で上限を超えた値は確定時に上限に調整し、下限未満はエラーを示します。PageUp・PageDown は page-step の移動量を使い、既定は 10 ステップです。

:::example {id="smart-components/quantity/bounds" label="刻み幅と年の入力"}
:::

grouping="false" は桁区切りを使わず数字を続けて表示します。年やコードに適しています。

### 小数

`step`, `precision` • [属性の一覧](#属性)

小数点以下の桁数は step から決まり、たとえば 0.25 は 2 桁です。precision で明示できます。小数桁がない場合は小数点を入力できません。

:::example {id="smart-components/quantity/decimals" label="重さと倍率"}
:::

value は 2.5 のようにピリオドで指定しますが、入力欄ではページの言語に合わせて小数点と桁区切りを表示します。フォームの値はピリオドを使い、桁区切りを含みません。

### 値の継承

`inherited-value`, `inherited-text`, `reset-label` • [属性の一覧](#属性)

独自の値がない場合に親セクションなどの設定値を適用できます。空の欄に補足色と継承ラベルで表示し、独自の値として送信はしません。数値を上書きしてからリセットすると継承値に戻ります。

:::example {id="smart-components/quantity/inherited" label="1 ページの表示件数"}
:::

## 外観

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

入力欄を隣のボタンや他の欄と同じ段階にすると高さが揃います。

:::example {id="smart-components/quantity/sizes" label="サイズ段階"}
:::

幅はページ側で決めます。例では列いっぱいに広げず、入力する数値に合わせています。

## 状態

### 上限と下限

`min`, `max` • [属性の一覧](#属性)

範囲の端では、その先へ進めるボタンが無効になります。

:::example {id="smart-components/quantity/state-bound" label="範囲の両端"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

値は表示され、フォームにも含まれますが、キーやボタンでは変更できません。

:::example {id="smart-components/quantity/state-readonly" label="読み取り専用"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

値は表示しますが変更できず、フォームにも送信しません。

:::example {id="smart-components/quantity/state-disabled" label="無効な入力欄"}
:::

### エラー

`invalid`, `error-message` • [属性の一覧](#属性)

在庫が足りないなど、入力が数値の範囲内でも受け付けられない場合はエラーを示せます。補足の位置にエラーメッセージが現れ、欄には aria-invalid が付きます。

:::example {id="smart-components/quantity/state-error" label="在庫を超えた注文"}
:::

## スクリプトからの利用

### 値とイベント

`value` • [イベント](#イベント)

value プロパティは数値または null を返します。

| イベント | 発行時点 |
|:---|:---|
| `input` | 入力した文字が別の数値として読めたとき、またはボタンやキーで 1 ステップ動くたび。 |
| `change` | Enter またはフォーカス移動で確定したとき。ボタンの長押し全体またはキー操作 1 回につき 1 回。 |
| `sf-field-reset` | 利用者が継承値へのリセットを選んだとき。 |

input と change の detail は value、text、name、変更元の source を含みます。[使用例](#使用例)の下のログで確認できます。

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

setValue()、clear()、stepUp()、stepDown() はイベントを送らず値を変更します。setError() でエラーを表示または解除できます。

## アクセシビリティ

- spinbutton には aria-valuenow、aria-valuemin、aria-valuemax と、ページ言語で整形した aria-valuetext が付きます。label または aria-label で名前を付けます。カートの例では商品ごとの名前を aria-label に入れています。
- 上下矢印で 1 ステップ、PageUp・PageDown で既定は 10 ステップ移動します。Home・End は上下限、Enter で確定、Escape で入力を取り消します。
- 「−」「＋」は標準のボタンです。読み上げ名は decrement-label と increment-label で変更できます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `name` | 文字列 | 空 | — | フォームの名前。小数点はピリオド、桁区切りなしで値を送信します。 |
| `label` | 文字列 | 空 | — | 表示ラベル。 |
| `hint` | 文字列 | 空 | — | 入力欄の下の補足。 |
| `help` | 文字列 | 空 | — | 表示ラベルの横の「?」から開く詳しい説明。 |
| `placeholder` | 文字列 | 空 | — | 値が空のときの案内。 |
| `min` | 数値 | — | — | 下限。下限では減少ボタンが無効になり、Home で下限に移ります。直接入力で下限を下回った場合は確定値を残してエラーを示します。未指定なら下限はありません。下限未指定または負の下限なら負数を入力できます。 |
| `max` | 数値 | — | — | 上限。上限では増加ボタンが無効になり、End で上限に移ります。入力が上限を超えると確定時に上限まで戻します。省略時は上限なしです。 |
| `step` | 数値 | `1` | — | 増減ボタンと矢印キーの刻み幅。 |
| `page-step` | 数値 | — | — | PageUp・PageDown の移動量。省略時は step の 10 倍です。 |
| `precision` | 整数 | — | 0～20 | 小数点以下の桁数。省略時は step から決めます。 |
| `grouping` | 真偽値 | 真 | — | ロケールの桁区切りを表示します。年や識別コードでは false を指定できます。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled` | 枠線付きまたは塗りのある外観。 |
| `steppers` | 文字列 | `sides` | `sides`, `none` | sides は両端に増減ボタンを表示し、none は隠します。 |
| `unit` | 文字列 | 空 | — | 数値の後に付ける単位。kg、%、円などを控えめな色で表示し、数値と一緒に読み上げます。 |
| `digits` | 整数 | — | 1～20 | 数値部分の幅を桁数で確保します。省略時は min、max、現在値、継承値を精度に合わせた最長幅で、最低 2 桁、max がなければ 6 桁です。列内の幅を揃えるには同じ digits を指定します。 |
| `locale` | 文字列 | 空 | — | 数値の表記に使うロケール。未指定ならページの言語です。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 隣のフォーム要素やボタンと揃えるサイズ段階。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | short は 20 文字相当、medium は 28、long は 44 の幅段階です。親コンテナの幅は超えません。 |
| `required` | 真偽値 | 偽 | — | 必須入力にします。 |
| `disabled` | 真偽値 | 偽 | — | フォーカスと編集を無効にし、フォームの送信対象から除外します。 |
| `readonly` | 真偽値 | 偽 | — | 値の読み取りと送信はできますが、キーやボタンでは変更できません。 |
| `invalid` | 真偽値 | 偽 | — | エラー状態を表示し、aria-invalid を設定します。 |
| `error-message` | 文字列 | 空 | — | エラー時に補足の代わりに表示する文章。 |
| `decrement-label` | 文字列 | — | — | 減少ボタンのアクセシブルな名前。 |
| `increment-label` | 文字列 | — | — | 増加ボタンのアクセシブルな名前。 |
| `removable` | 真偽値 | 偽 | — | 下限に達した後、別の操作で行の削除を要求できるようにします。長押しは下限で止まり、自動では削除しません。実際に行を削除し、取り消しを提示するのはページ側です。 |
| `remove-label` | 文字列 | — | — | 削除ボタンのアクセシブルな名前。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがないときの名前。商品ごとの数量なら商品名も含めてください。 |
| `value` | 文字列 | 空 | — | 現在の数値。小数はピリオドを使います。 |
| `inherited-value` | 文字列 | 空 | — | 独自値がないとき表示する親の設定値。補足色と継承ラベルで表示し、独自値としてフォーム送信はしません。独自値からリセットしてここに戻せます。 |
| `inherited-text` | 文字列 | 空 | — | 継承値を使っている間の表示ラベル。 |
| `reset-label` | 文字列 | 空 | — | 継承値に戻すボタンのアクセシブルな名前。 |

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
| `clear()` | オブジェクト | コードから空にします。setValue(null) と同じで、要素を返します。 |
| `stepUp(args?: object)` | オブジェクト | 範囲内で count 回分（既定は 1）増やします。イベントは発行せず、要素を返します。 |
| `stepDown(args?: object)` | オブジェクト | 範囲内で count 回分（既定は 1）減らします。イベントは発行せず、要素を返します。 |
| `setError(args: object)` | オブジェクト | メッセージを設定するとエラー状態になり、空にするとエラーとメッセージが消えます。 |
| `setValue(value: number\|string\|null)` | オブジェクト | 数値、ピリオドによる文字列または null で値を設定し、指定精度と制約を適用します。プログラムによる設定では変更イベントは発行しません。 |
| `resetToInherited()` | 真偽値 | リセットボタンと同じ処理です。キャンセル可能な sf-field-reset の後に、必要に応じて input と change を通知します。 |
| `getInputElement()` | オブジェクトまたは null | 内部の spinbutton 入力欄を返します。描画前は null です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | 入力確定後、増減ボタンの長押しが終わったとき、またはキーボード操作で確定したとき。 |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | 新しい数値として解釈できたときや、ボタン・キーでステップが変化したとき。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 継承値に戻すボタンを押したとき。キャンセルすると現在値を保ちます。 |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | 削除可能な行でごみ箱を押すか、0 を入力して Enter で確定したとき。行を削除するのはページ側です。0 入力による要求が許可されれば入力を戻し、キャンセルされれば下限外の 0 をエラーとして残します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-quantity>`、契約 `smart.input-quantity`、バージョン `1.13.2` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で使用しています。他の製品での検証はこれからで、今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは aria-label を持つ数値入力です。Tab、上下矢印、PageUp、PageDown、Home、End、Enter、Escape で操作します。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## 関連項目

- [範囲スライダー](/ja/smart/forms/range-slider/) — 目盛り上で選ぶ値。
- [テキスト入力](/ja/smart/forms/inputs/) — ボタンを使わない数値入力。
- [数量入力の CSS クラス](/ja/components/forms/quantity/) — 静的なマークアップ。
- レシピ「[注文手続き](/ja/recipes/edit/checkout/)」。
