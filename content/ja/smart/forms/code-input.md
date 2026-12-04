---
title: "確認コード"
description: "SMS、認証アプリ、メールで受け取ったワンタイムコードをセルに分けて表示します。一括貼り付けと自動入力に対応しています。"
---

# 確認コード

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

SMS、認証アプリ、メールなどで受け取ったワンタイムコードを入力または貼り付けるためのフィールドです。1 文字ずつ別々のセルに見えますが、フォームには一つの値として送信します。利用者が自分で決める PIN やパスワードには、`input-type="password"` を指定した[テキスト入力](/ja/smart/forms/inputs/)を使います。

`<sf-input-code>` は属性から[確認コードの CSS クラス](/ja/components/forms/verification/)を使ったマークアップを組み立てます。

## 使用例

:::example {id="smart-components/code-input/overview" label="SMS で受け取った 6 桁のコード" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## マークアップ

最小構成ではタグに `label` と `name` を指定します。

```html
<sf-input-code label="SMS で受け取ったコード" name="code"></sf-input-code>
```

- フォームの値は `name` と `autocomplete="one-time-code"` を持つ一つのネイティブ入力に保持します。ブラウザーの自動入力や WebOTP でコード全体を一度に入力できます。
- 表示ラベルがない場合は `aria-label` でグループと入力欄に名前を付けます。
- `hint` には文字数や、どこでコードを受け取るかを書きます。

## バリエーション

### 外観

`appearance` • 既定値は `bordered` • [属性の一覧](#属性)

`bordered` は各セルを枠で囲みます。`filled` は淡い背景を使い、フォーカス時に枠を表示します。

:::example {id="smart-components/code-input/appearance" label="枠線付きと背景色付き"}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

ほかのフォーム入力と同じサイズ段階を使います。例では `1/2`、`1`、`2` を比較できます。

:::example {id="smart-components/code-input/sizes" label="サイズ 1/2、1、2"}
:::

### 文字の種類

`mode` • 既定値は `numeric` • [属性の一覧](#属性)

`numeric` は数字を受け付け、数字キーボードを表示します。`alphanumeric` はラテン文字と数字用です。入力時や貼り付け時に、それ以外の文字は除去されます。

:::example {id="smart-components/code-input/mode" label="数字のみと英数字"}
:::

### 文字集合とグループ

`charset`、`uppercase`、`groups` • [属性の一覧](#属性)

`charset` を指定すると `mode` の代わりにその文字集合を使い、紛らわしい 0、O、1、I などを除くことができます。`uppercase` は入力した文字も貼り付けた文字も大文字に変換します。たとえば `ab12cd` は `AB12CD` になります。`groups` では 3＋3、4＋4 などのグループに分けます。区切りは表示だけで、値、コピー、読み上げには含まれません。

:::example {id="smart-components/code-input/charset" label="セルのグループ化と許可する文字"}
:::

### コードの長さ

`length` • 既定値は `6` • [属性の一覧](#属性)

1～12 文字を指定でき、文字ごとに一つのセルを表示します。

幅が足りないときはセルを最小 28 px まで縮めます。たとえばスマートフォンの 328 px 幅の列に 8 セルを収められます。

:::example {id="smart-components/code-input/length" label="4、6、8 文字のコード"}
:::

### コードを隠す

`mask` • [属性の一覧](#属性)

各文字をドットで表示します。入力欄をパスワード型として扱うため、スクリーンリーダーはコードを読み上げません。

:::example {id="smart-components/code-input/mask" label="ドットで隠したコード"}
:::

## 状態

### エラー

`invalid`、`error-message` • [属性の一覧](#属性)

アプリケーションがコードを拒否した場合は `invalid` と `error-message` を指定します。セルとメッセージをエラー色で表示し、入力欄に `aria-invalid` を付けます。エラー解除もアプリケーション側で行います。

:::example {id="smart-components/code-input/state-error" label="受け付けられなかったコード"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

入力を禁止し、フォーム送信にも値を含めません。

:::example {id="smart-components/code-input/state-disabled" label="無効な入力欄"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

コードを表示し、編集を禁止します。

:::example {id="smart-components/code-input/state-readonly" label="読み取り専用の入力欄"}
:::

## 動作

### 入力と貼り付け

実際の入力欄は一つで、セルはその状態を描画します。カーソルとフォーカス枠は現在のセルだけに表示されます。文字を入力すると次のセルに進み、`Backspace` で戻って削除します。コード全体を貼り付けられ、許可されない文字と長さを超えた部分は除去されます。通常のテキストと同じように選択とコピーができます。ブラウザーやスマートフォンの SMS 自動入力でもコード全体が入ります。

次の例に `246 810` を貼り付けてください。空白が取り除かれ、6 個のセルが埋まります。

### コードの検証とイベント

すべてのセルが埋まるたびに、完全なコード一つにつき一度だけ `sf-input-code-completed` が発行され、`value` にコードが入ります。コードの検証やフォームの送信はアプリケーションが担当します。通常の `input` と `change` は内部入力からバブリングし、`detail` はありません。

この例では `246810` が正しいコードです。それ以外はエラーになり、入力を再開するとエラーが解除されます。下のログでイベントを確認できます。

:::example {id="smart-components/code-input/verify" label="確認コードの検証" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'コードが違います');
});
```

## アクセシビリティ

- セルのグループと入力要素には `label` または `aria-label` で名前を付けます。
- カーソルが移動すると、穏やかに通知するライブリージョンで「6 桁中 3 桁目」のように現在位置を伝えます。英数字では「文字」として読み上げます。
- 左右矢印キーでセル間を移動し、`Home` と `End` で先頭と末尾へ移動します。`Backspace` と `Delete` は文字を削除します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `length` | 数値 | `6` | — | コードの長さ。1～12 文字で、1 文字につき 1 セルを表示します。 |
| `default-value` | 文字列 | 空 | — | フォームをリセットしたときの値。`value` がなければ初期値としても使います。 |
| `name` | 文字列 | 空 | — | フォームで値を送るフィールド名。 |
| `mode` | 文字列 | `numeric` | `numeric`, `alphanumeric` | `numeric` は数字のみを許可して数字キーボードを使います。`alphanumeric` はラテン文字と数字を受け付けます。`charset` があればそちらが優先されます。入力時と貼り付け時にほかの文字を除去します。内部入力に `pattern` はなく、短い値はコンポーネントで `too-short` としてページ言語で扱います。 |
| `charset` | 文字列 | 空 | — | 許可する文字を重複なく並べます。例：`23456789BCDFGHJKMNPQRTVWXY`（0、O、1、I を除外）。指定時は `mode` の代わりに使います。数字だけなら数字キーボードを表示し、各セルを数字として読み上げます。 |
| `uppercase` | 真偽値 | 偽 | — | 入力または貼り付けた文字を検証前に大文字へ変換します。`ab12cd` は `AB12CD` になり、キーボードには `autocapitalize="characters"` を指定します。大文字のみの文字集合と併用すれば小文字で入力しても受け付けます。 |
| `groups` | 数値 | `0` | — | 1 グループのセル数です。2～6 でコード長より小さい値を指定します。3 なら 3＋3、4 なら 4＋4 のように表示します。0 は区切りなし。区切りは表示だけで、値、コピーや貼り付け、読み上げには含みません。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | `sf-input` と共通のサイズ段階で、セルとその文字の大きさを指定します。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled` | `bordered` は各セルを枠で区切り、`filled` は背景色を付けてフォーカス時に枠を表示します。 |
| `label` | 文字列 | 空 | — | グループと入力欄の表示ラベル。 |
| `hint` | 文字列 | 空 | — | セルの下に表示する文字数やコードの受信方法の説明。 |
| `help` | 文字列 | 空 | — | `sf-input` と同様、ラベルの後に「?」を置きます（`sf-help-mark`、C133、C153 (8)）。ラベルと同じく値より一段小さく、行の高さは変わりません。名前にはラベルの主題を含めます。説明が空またはラベルがない場合は表示しません。 |
| `required` | 真偽値 | 偽 | — | フォーム送信に全桁のコードを必要とします。 |
| `disabled` | 真偽値 | 偽 | — | 入力と送信を無効にします。 |
| `readonly` | 真偽値 | 偽 | — | 読み取り専用にします。 |
| `invalid` | 真偽値 | 偽 | — | アプリケーションがコードを拒否した状態。セルと説明をエラー色にし、入力欄に `aria-invalid` を付けます。解除もアプリケーション側で行います。 |
| `error-message` | 文字列 | 空 | — | エラーの間はヒントの代わりに表示し、入力欄の `aria-errormessage` として関連付けます。 |
| `mask` | 真偽値 | 偽 | — | 各文字をドットで隠し、入力欄をパスワード型として扱います。コードを読み上げません。 |
| `value` | 文字列 | 空 | — | コードの値です。属性で指定すると利用者の入力に合わせて属性も更新されます。文字種と長さの制約を適用します。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合のグループと入力欄の名前。 |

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
| `getInputElement()` | オブジェクトまたは null | 内部の入力要素を返します。描画されるまでは `null` です。 |
| `focus(options?: object)` | 空 | 入力欄へフォーカスを移します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `input` | `null` | 入力、貼り付け、自動入力で値が変わったとき。文字種と長さを適用した後に発行し、`detail` はありません。 |
| `change` | `null` | フォーカスを受けた時点から値が変わり、入力欄からフォーカスが外れたとき。内部入力から一度だけ発行し、`detail` はありません。 |
| `sf-input-code-completed` | `{ value: string }` | 利用者の編集ですべてのセルが埋まったとき、そのコードの `input` に続いて一度だけ発行します。フォームは自動送信しません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-code>`、契約 `smart.input-code`、バージョン `1.9.5` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で動作します。製品での検証はこれからで、今後変更される場合があります。 |
| コードの読み込み前 | コードの読み込み中は、サーバーが `data-sf-skeleton="block"` を出力してブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | グループとして読み上げられます。ラベルまたは `aria-label` を付けます。`Tab`、`Backspace`、`Delete`、左右矢印キー、`Home`、`End` で操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-code` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-code` |

## 関連項目

- [テキスト入力](/ja/smart/forms/inputs/) — 利用者が自分で決めるパスワードや PIN 用のフィールド。
- [確認コードの CSS クラス](/ja/components/forms/verification/) — 静的なマークアップで同じ入力欄を表示。
