---
title: "入力マスク"
description: "SF.Mask を使って電話番号、コード、数値の入力形式を指定します。入力欄を作成せずに、値を指定した形式へ変換することもできます。"
---

# 入力マスク

マスクは入力時において、電話番号にはカッコとハイフンが自動的に挿入され、コードには区切り文字が、金額には桁ごとのスペースが挿入されます。Frameworkは属性 `data-mask-pattern` に基づいてマスクを適用します。 `SF.Mask` は、スクリプトがマスクを自身のフィールドまたは後のフィールドに適用する場合、または値をマスクに基づいて表示する場合に必要です。

## 呼び出し

```js
const phone = await SF.Mask.create(input, {mask: '+{7} (000) 000-00-00', lazy: false});
phone.unmaskedValue;   // '79161234567'
phone.destroy();

await SF.Mask.pipe('9161234567', '+{7} (000) 000-00-00');       // '+7 (916) 123-45-67'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: ' ', scale: 2, padFractionalZeros: true}); // '1 234,50'
```

| メンバー | 動作 |
|:---|:---|
| `create(target, options)` | フィールドまたはセレクタにマスクを適用する — フィールドまたは設定が存在しない場合、 `null` で実行される。 |
| `pipe(value, mask)` | 文字列の約束：フィールドなしのマスク値。 `mask` — 文字列テンプレートまたは設定オブジェクト。 |
| `destroy(instance)` | マスクを外す。 `instance.destroy()` と同じ。 |
| `load()` | 関数の約束を、マスクを作成するものとする。 `create` はその関数を自ら呼び出す。 |

テンプレート: `0` — 数字、 `a` — 字母、 `*` — 任意の記号、 `{…}` — 値（`+{7}`）に含まれる定常部分、 `\` — 次の記号をそのまま、他の記号は表示されるが値に含まない。

| 設定 | 動作 |
|:---|:---|
| `mask` | 文字列テンプレート、 `Number` に数値、正規表現または関数。 |
| `lazy` | `false` は、すべてのテンプレートと空の場所を一度に表示します。デフォルトでは、入力に応じて場所が出現します。 |
| `placeholderChar` | デフォルトの空白の記号は `_` です。 |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | 数値に対して：小数点（デフォルトでコンマ）、桁区切り記号、小数点後の桁数（デフォルトで2桁）、0の追加、境界値の設定、マイナス記号の許容。 |

フィールドのマスクにおいて： `value` — フィールド内の内容。 `unmaskedValue` — 入力された部分および定常部分。 `typedValue` — 数値マスク用の数値。 `updateValue()` — フィールドを再読み込み。 `destroy()` — マスクを解除。すべての3つの値を記録できます。

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

スクリプトは2つのフィールドに電話番号のマスクと金額のマスクを適用します。ログでは各入力時にマスクを除去した値が表示されます。

:::example {id="guide/functions/mask" label="入力マスク" preview=sandbox log_console=true}
:::

## 個別のケース

- フィールドから離れたとき、数値が検証されます。そのとき、 `min`、 `max` および `scale` が適用されます。入力中は、 `12,` および `-` は変更されません。
- この場所ではテンプレートが待ち受けない記号は、それを受け取る次の場所に移るです。

## 関連項目

- [テキスト入力欄](/ja/components/forms/inputs/)：`data-mask-pattern` 属性による入力マスク。
- [日付、数値、サイズ](/ja/guide/functions/text/format/)：ページの言語で数値を表示する方法。
