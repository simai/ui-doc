---
title: "範囲スライダー"
description: "上下限の決まった目盛りの上でハンドルを動かし、一つの値または範囲を選びます。"
---

# 範囲スライダー

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

価格、音量、距離などを、一つまたは二つのハンドルをドラッグしておおよそ設定します。正確な数値も指定できるようにするには、[入力欄](/ja/smart/forms/inputs/)を隣に置いてください。

`<sf-slider-range>` は属性から[範囲スライダーの CSS クラス](/ja/components/forms/range-slider/)を使ったマークアップを組み立てます。

## 使用例

:::example {id="smart-components/range-slider/overview" label="選択値の確認" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

ハンドルのアクセシブルな名前と値を指定します。

```html
<sf-slider-range aria-label="音量" value="30"></sf-slider-range>
```

要素の aria-label または aria-labelledby はハンドルに引き継がれます。min と max は両端の値（既定は 0 と 100）、value は現在値です。

## バリエーション

### 一つの値と範囲

`value`, `multiple`, `margin` • [属性の一覧](#属性)

value に数値を二つ指定するか multiple を指定すると、下限と上限のハンドルが現れます。margin は両者の最小間隔です。lower-label と upper-label で各ハンドルに別の名前を付けます。

:::example {id="smart-components/range-slider/handles" label="一つと二つのハンドル"}
:::

### ラベルと値の表示

`label`, `value-display`, `prefix-text`, `suffix` • [属性の一覧](#属性)

label はスライダー上の表示名で、ハンドルの名前にも使います。value-display の既定 none は値を画面に表示せず、読み上げでは伝えます。text はラベル行の末尾に数値を表示し、tooltip はドラッグ中やキーボードでフォーカスしたときにハンドルの上へ表示します。prefix-text と suffix で単位を添えられます。

:::example {id="smart-components/range-slider/labels" label="ラベルと値"}
:::

### 下限と上限の入力欄

`field` • [属性の一覧](#属性)

field を付けると「5,000～20,000 円」のように両端の値を一つの欄に、ハンドルが一つなら単一の数値を表示できます。同段階のフォーム入力欄と高さが揃います。入力して Enter を押すかフォーカスを外すとハンドルが移動し、ドラッグすると欄の数値が変わります。

:::example {id="smart-components/range-slider/field" label="範囲を数値で入力"}
:::

### 目盛りとラベル

`ticks`, `scale`, `marks` • [属性の一覧](#属性)

ticks はステップ数が 20 以下なら各位置に点を表示します。scale は両端の値をトラックの下に表示し、marks は指定した位置にラベルを付けます（例：`1:低い,3:普通,5:高い`）。

:::example {id="smart-components/range-slider/ticks" label="目盛りとラベル"}
:::

### トラックの塗り

`connect` • [属性の一覧](#属性)

connect はどこを塗りつぶすかを指定します。一つのハンドルでは既定の lower は最小値からハンドルまで、upper は「この値以上」のようにハンドルから最大値までを塗ります。二つのハンドルではその間を塗ります。connect="false" は塗りなしです。

:::example {id="smart-components/range-slider/connect" label="トラックの塗り方"}
:::

### 刻み幅と精度

`step`, `page-step`, `precision` • [属性の一覧](#属性)

step は値の刻み幅です。省略時は連続して変化します。page-step は PageUp、PageDown の移動量で、既定は 10 ステップです。precision は小数点以下の桁数で、省略時は step から決まります。桁区切りはページのロケールに従います（例：20,000）。

:::example {id="smart-components/range-slider/step" label="ステップと小数点以下の桁数"}
:::

## 状態

### 無効

`disabled` • [属性の一覧](#属性)

disabled でスライダーを無効にします。コードからは setDisabled() を使えます。

:::example {id="smart-components/range-slider/state-disabled" label="無効なスライダー"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

readonly の値は確認できますが変更できません。入力欄と同じ高さの薄い枠、中立色のハンドルと塗りで表示します。ハンドルは Tab 順に残り、値と読み取り専用の状態を伝えます。

:::example {id="smart-components/range-slider/readonly" label="読み取り専用のスライダー"}
:::

## 動作

### 値とイベント

ハンドルを放す、トラックを押す、またはキーで動かすと change がバブリングします。event.detail は次の情報を含みます。

| フィールド | 内容 |
|:---|:---|
| `value` | 単一の数値、または二つのハンドルの数値の配列。 |
| `values` | すべてのハンドルの値の配列。 |
| `handleCount` | ハンドル数（1 または 2）。 |
| `handle` | 動かしたハンドルの番号（0 始まり）。 |

コードからの代入は change を発行しません。ドラッグ中の連続した変化を受けるには onUpdateValue(handler) を使います。ハンドラーの第 1 引数には現在値が入ります。

:::example {id="smart-components/range-slider/range" label="価格帯"}
:::

### コードとフォームでの値

value プロパティは現在値を文字列で返し、ハンドルが二つならカンマで区切ります。代入および setValue() は文字列、数値、配列を受け取ります。value 属性もハンドルに追従します。

name があればフォーム送信に含まれます。ハンドルが一つなら一つの数値、二つなら同名の値二つ（price=5000&price=20000）です。無効なスライダーは送信されません。

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### キーボード操作

矢印は 1 ステップ、PageUp・PageDown は page-step、Home・End はそのハンドルで到達できる両端に移動します。keyboard="false" で無効にできますが、他の入力手段がなければ有効のままにしてください。

## アクセシビリティ

- `<sf-slider-range>` の label または aria-label で名前を指定します。ハンドルが二つなら lower-label と upper-label で区別します。
- 各ハンドルは slider ロールで別々に Tab で移動できます。prefix-text・suffix 付きの値と、他方のハンドルによる制約を考慮した有効範囲を伝えます。
- 矢印で刻み幅ずつ、Home・End で有効範囲の端へ移動します。他の入力手段がない場合は keyboard を無効にしないでください。
- 右横書きのページでは最小値は右端です。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `min` | 数値 | `0` | — | 最小値。 |
| `max` | 数値 | `100` | — | 最大値。 |
| `start` | 文字列 | 空 | — | 開始時の値。 |
| `multiple` | 真偽値 | 偽 | — | 下限と上限の二つのハンドルを表示します。 |
| `step` | 数値 | — | — | 値を変える刻み幅。 |
| `page-step` | 数値 | — | — | PageUp、PageDown、Shift＋矢印の移動量。省略時は 10 ステップ。 |
| `ticks` | 真偽値 | 偽 | — | 20 ステップ以下で、各ステップを目盛りの点として表示します。 |
| `scale` | 真偽値 | 偽 | — | トラックの下に min と max をロケールの数字で表示します。 |
| `marks` | 文字列 | 空 | — | 指定位置のラベルを「値:文字」のカンマ区切りで渡します。文字のない値は数値を表示します。両端のラベルを置き換えます。 |
| `field` | 真偽値 | 偽 | — | 正確な値を入力する欄。コンポーネント幅が 26rem 以上ならトラック末尾に 1 欄で単一値または範囲を表示し、狭い場合はトラックの下に下限・上限の入力を配置します。Enter またはフォーカス移動で値を反映します。 |
| `margin` | 文字列 | 空 | — | 二つのハンドルの最小間隔。 |
| `connect` | 文字列 | 空 | — | トラックの塗りの範囲。単一の値では lower または upper、二つならハンドルの間です。false は塗りなしです。 |
| `keyboard` | 真偽値 | 真 | — | ハンドルのキーボード操作を有効にします。 |
| `label` | 文字列 | 空 | — | 表示ラベル。読み上げ時の名前にも使います。 |
| `hint` | 文字列 | 空 | — | 常に表示する補足。 |
| `help` | 文字列 | 空 | — | ラベルに付いたヘルプボタンから開く詳しい説明。 |
| `value-display` | 文字列 | `none` | `none`, `text`, `tooltip` | none は表示なし、text はラベル行の末尾、tooltip は操作中またはキーボードのフォーカス中にハンドル付近へ表示します。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | 入力欄のサイズ段階。 |
| `prefix-text` | 文字列 | 空 | — | 値の前に付ける文字列。 |
| `suffix` | 文字列 | 空 | — | 値の後に付ける単位など。 |
| `lower-label` | 文字列 | 空 | — | 下限ハンドルの読み上げ名。 |
| `upper-label` | 文字列 | 空 | — | 上限ハンドルの読み上げ名。 |
| `precision` | 整数 | — | 0～20 | 表示する小数点以下の桁数。未指定の場合は step に合わせます。 |
| `grouping` | 真偽値 | 真 | — | ロケールに従って桁区切りを表示します。 |
| `locale` | 文字列 | 空 | — | 数値の表記に使う言語。未指定ならページの lang に従います。 |
| `tooltip-position` | 文字列 | 空 | — | ツールチップの位置。既定は top、下に置く場合は bottom です。 |
| `label-position` | 文字列 | 空 | — | ラベルの位置。 |
| `disabled` | 真偽値 | 偽 | — | 入力や操作を無効にします。 |
| `readonly` | 真偽値 | 偽 | — | 読み取り専用の枠と中立色のハンドル・塗りで表示します。ハンドルはフォーカスでき、aria-readonly と値を読み上げますが、キーやポインターで値は変わりません。フォームには送信されます。 |
| `name` | 文字列 | 空 | — | フォームでの名前。ハンドルが二つなら同名の二つの値を送信し、無効時はどちらも送信しません。 |
| `value` | 文字列 | 空 | — | 現在値。二つの値はカンマで区切ります。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合のアクセシブルな名前。 |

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
| `getSliderRoot()` | オブジェクトまたは null | 内部の .sf-range-slider を返します。描画前は null です。 |
| `getValue()` | 数値、配列または null | 1 ハンドルなら数値、2 ハンドルなら数値二つの配列、生成前なら null を返します。 |
| `setValue(nextValue: number\|string\|array)` | オブジェクト | 数値、カンマ区切りの文字列、配列で値を指定します。multiple が明示されなければ値に合わせてハンドル数が変わります。範囲、step、margin を適用した値は value 属性にも反映されます。change は発行しません。 |
| `setDisabled(nextValue?: boolean)` | オブジェクト | disabled を付けるか外して再描画します。 |
| `setState(nextState: object)` | オブジェクト | value は setValue、multiple はハンドル数、disabled は setDisabled で反映します。ほかのキーは kebab-case の属性に変換し、false、null、undefined、空値で消去、true で空属性を付けます。 |
| `onUpdateValue(handler: function, options?: object\|boolean)` | オブジェクト | sf-range-slider-update のハンドラーを (value, detail, event) で呼びます。関数以外は無視します。 |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | オブジェクト | onUpdateValue と同じです。 |
| `onChange(handler: function, options?: object)` | — | 確定した変更を change で受け、handler(value, detail, event) を呼びます。要素を返します。 |
| `onSliderChange(handler: function, options?: object\|boolean)` | オブジェクト | onChange と同じです。 |
| `onSet(handler: function, options?: object\|boolean)` | オブジェクト | sf-range-slider-set のハンドラーを (value, detail, event) で呼びます。関数以外は無視します。 |
| `onSliderSet(handler: function, options?: object\|boolean)` | オブジェクト | onSet と同じです。 |
| `onStart(handler: function, options?: object\|boolean)` | オブジェクト | sf-range-slider-start のハンドラーを (value, detail, event) で呼びます。関数以外は無視します。 |
| `onSliderStart(handler: function, options?: object\|boolean)` | オブジェクト | onStart と同じです。 |
| `onEnd(handler: function, options?: object\|boolean)` | オブジェクト | sf-range-slider-end のハンドラーを (value, detail, event) で呼びます。関数以外は無視します。 |
| `onSliderEnd(handler: function, options?: object\|boolean)` | オブジェクト | onEnd と同じです。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | ドラッグの終了、クリック、キー操作で利用者が値を確定したとき。値の確定を監視するにはこのイベントを使います。コードによる設定は発行しません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-slider-range>`、契約 `smart.slider-range`、バージョン `1.8.1` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルのあるスライダーとして読み上げます。Tab、上下左右の矢印、PageUp、PageDown、Home、End で操作できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider-range` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider-range` |

## 関連項目

- [数量入力](/ja/smart/forms/quantity/) — プラス・マイナスのボタンで正確な数値を入力。
- [テキスト入力](/ja/smart/forms/inputs/) — スライダーに添える数値入力。
- [範囲スライダーの CSS クラス](/ja/components/forms/range-slider/) — 静的なマークアップによる同じスライダー。
