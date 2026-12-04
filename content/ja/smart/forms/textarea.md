---
title: "複数行テキスト入力"
description: "コメントや説明などを複数行で入力できます。ラベル、補足、エラーメッセージに対応します。"
---

# 複数行テキスト入力

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

コメント、タスクの説明、レビュー、メッセージなど自由な文章を複数行で入力します。ラベル、補足、エラーメッセージの扱いは[テキスト入力](/ja/smart/forms/inputs/)と共通です。

JavaScript を使わない静的なフォームには[複数行テキスト入力の CSS クラス](/ja/components/forms/textarea/)があります。

## 使用例

問い合わせ内容を入力して「送信」を押してください。説明が短いとエラーが表示されます。追記してからフォーカスを外すとエラーが消えます。下のログにはイベントと送信値が表示されます。

:::example {id="smart-components/textarea/overview" label="問い合わせフォーム" preview=sandbox log_console=true log_open=false}
:::

ラベルとフォームで使用する名前を指定します。

```html
<sf-input-textarea label="お問い合わせ内容" name="details" rows="4"></sf-input-textarea>
```

## 適している用途

- **複数行の自由記述**。コメント、説明、レビュー、添え状など。
- **文章の長さに合わせて伸びるメッセージ欄**。親の枠内に `flush` で組み込む方法は[メッセージの入力欄](#メッセージの入力欄)を参照してください。

## 他の操作を使う場合

- **名前、メール、件名などの単一行の値**は[テキスト入力](/ja/smart/forms/inputs/)。
- **見出し、リスト、リンクを含む文章**は[リッチテキスト入力](/ja/smart/forms/rich-text/)。

## よくある使い方

### ラベルの横のヘルプ

`help` • [属性の一覧](#属性)

`help` はラベルの後ろの「?」を押したときに詳しい説明を表示します。ラベル行の高さは変わりません。ボタンの名前には対象のラベル（例「配達員への連絡について」）が入ります。`hint` は欄の下に常に表示する補足です。

:::example {id="smart-components/textarea/help" label="ラベルに付けたヘルプ"}
:::

### 文字数制限

`maxlength`, `counter`, `minlength` • [属性の一覧](#属性)

`maxlength` を指定すると上限の 80% から文字数を表示します。超過するとカウンターと枠がエラー色になり、フォームを送信できません。文章は自動で切り捨てず、利用者が削る箇所を選べます。`counter` を指定すると常に文字数を表示します。`minlength` 未満でも送信できません。[使用例](#使用例)のように、入力前に制限が伝わる補足を付けてください。

:::example {id="smart-components/textarea/counter" label="文字数カウンター"}
:::

### 内容に合わせた高さ

`auto-grow`、`min-rows`、`max-rows`・既定は 3～10 行・[属性の一覧](#属性)

通常は 3 行から 10 行まで文章とともに伸び、それ以上は欄内をスクロールします。削除すると縮みます。範囲は `min-rows` と `max-rows` で変えられます。最初の欄に何行か入力してください。

:::example {id="smart-components/textarea/auto-grow" label="自動で伸縮する欄" preview=inline}
:::

1 行の高さは同じサイズのテキスト欄やボタンと揃います。Enter は改行です。Enter で送信するチャット画面ではアプリ側がその操作を実装します。

### コードや設定ファイル

`spell-check`, `wrap` • [属性の一覧](#属性)

コード、アドレス、設定ファイルでは `spell-check="false"` でスペルチェックを無効にします。`wrap="hard"` は欄の幅による折り返しも改行として送信します。

:::example {id="smart-components/textarea/code" label="スペルチェックなしの設定ファイル"}
:::

### メッセージの入力欄

`appearance="flush"` • [属性の一覧](#属性)

枠なしの欄を送信ボタンと同じ親要素に組み込みます。親が枠、背景、フォーカス表示を描き、入力欄は残り幅を使って文章に合わせて伸びます。

:::example {id="smart-components/textarea/flush" label="メッセージの入力欄"}
:::

例の外枠はページ側のマークアップです。残り幅を使うラッパー内に欄を置き、隣にボタンを並べます。中にフォーカスがある間は親が枠を強調します。欄には例のように `label` または `aria-label` で名前を付けてください。

### 継承値

`inherited-value`, `inherited-text`, `reset-label` • [属性の一覧](#属性)

独自のテキストが空のとき、サイト共通の署名や親セクションの文章を継承できます。継承値には補足色と「継承」のラベルが付き、フォームの値には含まれません。自分の署名を入力してからリセットすると継承値に戻ります。

:::example {id="smart-components/textarea/inherited" label="署名の継承" preview=sandbox log_console=true log_open=false}
:::

## 外観

### 表示形式

`appearance` • 既定値 `bordered` • [属性の一覧](#属性)

通常のフォームは枠線付きが既定です。塗りは表の上の検索や絞り込みに使います。選択基準は[フォームの背景とグループ化](/ja/guide/colour/forms/#入力欄の選び方)を参照してください。

:::example {id="smart-components/textarea/appearance" label="入力欄の外観" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `bordered` | どのフォームにも使える標準の枠線付き。 |
| `filled` | 白い背景で表や一覧の上に置く検索・絞り込み。一つのフォーム内で枠線付きと混在させません。 |
| `flush` | [メッセージの入力欄](#メッセージの入力欄)のように親が枠を描く場合。 |

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

フォーム内の他の欄と同じ段階を選ぶと、文字サイズと余白が揃います。

:::example {id="smart-components/textarea/sizes" label="サイズ段階" preview=inline}
:::

### 高さ

`rows` • 既定値 `3` • [属性の一覧](#属性)

`auto-grow` を付けずに `rows` を指定すると固定高になります。短い記述なら 2 行、長い説明なら 6 行などを選べます。収まらない内容は内部をスクロールします。`resize` を付けると縦に広げるハンドルが出ます。タッチ画面には表示しません。

:::example {id="smart-components/textarea/rows" label="2 行と 6 行" preview=inline}
:::

## 状態

### 無効

`disabled` • [属性の一覧](#属性)

無効な欄は編集できず、送信対象からも外れます。

:::example {id="smart-components/textarea/state-disabled" label="無効な欄"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

読み取り専用の文章は選択・コピーでき、フォームの送信値にも含まれます。

:::example {id="smart-components/textarea/state-readonly" label="読み取り専用"}
:::

### エラー

`invalid`, `error-message` • [属性の一覧](#属性)

修正が必要なときは、補足の場所にメッセージを表示して欄に関連付けます。エラーの設定と解除はページ側が行います。[使用例](#使用例)を参照してください。

:::example {id="smart-components/textarea/state-error" label="エラーのある欄"}
:::

## スクリプトからの利用

### 値とイベント

`value` • [イベント](#イベント)

`<sf-input-textarea>` の内側には指定した `name` を持つ通常の `<textarea>` があるため、文章は `FormData` とフォーム送信に含まれます。送信前に必須と文字数の制約が検証されます。要素の `value` プロパティで現在値を読み書きできます。

| イベント | 発生時点 |
|:---|:---|
| `input` | 文字を編集するたび。 |
| `change` | 変更後に欄からフォーカスが外れ、値が確定したとき。 |
| `sf-field-reset` | 継承値に戻すボタンを選んだとき。 |

`input` と `change` は内部の欄のイベントで、`<sf-input-textarea>` を通ってバブリングします。`detail` はありません。`event.target.value` から文章を取得します。[使用例](#使用例)の下のログでも確認できます。

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

`<sf-input-textarea>` 自身の `focus()` で内部の入力欄にフォーカスを移せます。

## アクセシビリティ

- `label` で見える名前を付けます。`placeholder` だけでは名前になりません。ラベルを表示しない場合は `aria-label` を指定します。
- 補足とエラー文は `aria-describedby` で関連付きます。無効な値には `aria-invalid` と `aria-errormessage` が付きます。
- Tab で移動し、Enter で改行します。Enter だけでフォームは送信されません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 文字、左右の余白、1 行の高さを同じ段階の sf-input に合わせます。 |
| `width` | 文字列 | 空 | 空、`short`, `medium`, `long` | 入力内容に応じた幅の上限。short は 20 文字相当、medium は 28、long は 44。16px の文字では 160／224／352px、コンパクト表示や携帯画面では 140／196／308px が目安です。親の幅を超えません。未指定なら全幅です。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled`, `flush` | 枠線、塗り、または複合部品内で外枠とフォーカス表示を親に任せる flush。 |
| `label` | 文字列 | 空 | — | 欄の上に表示する名前。省略する場合は aria-label を指定します。 |
| `required` | 真偽値 | 偽 | — | 必須の印とブラウザーの required 制約を付けます。 |
| `placeholder` | 文字列 | 空 | — | 空欄に薄く表示する入力例。入力すると消えるためラベルには使えません。 |
| `autocomplete` | 文字列 | 空 | — | ブラウザーに渡す自動入力のヒント。email、tel、current-password、off など。空なら設定しません。 |
| `inputmode` | 文字列 | 空 | 空、`none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | 携帯端末のソフトウェアキーボードの種類。numeric、decimal、tel、email、url、search など。空なら端末の既定です。 |
| `minlength` | 数値 | — | — | 最小文字数。これより短い入力は無効です。未指定なら制限なし。 |
| `maxlength` | 数値 | — | — | 最大文字数。80% からカウンターを表示し、超過すると枠とカウンターをエラー色にして送信を止めます。入力内容は切り捨てません。未指定なら上限もカウンターもありません。 |
| `counter` | 真偽値 | 偽 | — | maxlength がある場合、文字数カウンターを最初から表示します。 |
| `spell-check` | 真偽値 | 真 | — | ブラウザーのスペルチェックを有効にします。コードや識別子には false を指定します。 |
| `wrap` | 文字列 | `soft` | `soft`, `hard` | soft は入力した改行だけを送信し、hard は表示幅に応じた折り返しも含めます。 |
| `text` | 文字列 | `plain` | `plain`, `code` | plain は通常の文章です。code はスクリプト、robots.txt、JSON などを等幅で表示し、スペルチェック・自動訂正・折り返しを無効にして横スクロールにします。構文の色分けや補完はありません。 |
| `hint` | 文字列 | 空 | — | 欄の下に表示する補足。エラー時にはエラー文に切り替わります。 |
| `help` | 文字列 | 空 | — | ラベルの後の「?」から開く説明。ボタンにはラベルに対応した読み上げ名が付き、ラベル行の高さは変わりません。空ならボタンは表示しません。 |
| `name` | 文字列 | 空 | — | フォーム送信に使う name。 |
| `rows` | 数値 | `3` | — | 固定高で表示する行数。収まらない文章は欄内でスクロールします。auto-grow 併用時に min-rows がなければ最小行数になります。 |
| `auto-grow` | 真偽値 | 真 | — | 文章に合わせて高さを変え、上限以降は欄内をスクロールします。通常は 3～10 行。明示的な false または rows だけを指定すると固定高です。flush では有効化した場合のみ伸び、既定は 1 行から上限なし。可能なら CSS field-sizing を使用し、未対応ならスクリプトで補います。 |
| `min-rows` | 数値 | `3` | — | 自動伸縮時の最小行数。未指定なら rows、通常は 3、flush は 1。1 行は同じサイズの単一行入力と同じ高さです。 |
| `max-rows` | 数値 | `10` | — | スクロールに切り替える行数。通常は 10、flush は上限なし。最小行数より小さい値は最小行数まで引き上げます。 |
| `resize` | 真偽値 | 偽 | — | 固定高の欄に縦方向のサイズ変更ハンドルを付けます。既定は無効。自動伸縮中やタッチ画面には表示しません。 |
| `disabled` | 真偽値 | 偽 | — | 編集、フォーカス、フォーム送信を無効にします。 |
| `readonly` | 真偽値 | 偽 | — | 選択・コピー・送信が可能な読み取り専用欄。入力枠の代わりに領域の境界線を表示します。 |
| `invalid` | 真偽値 | 偽 | — | エラー枠、aria-invalid、欄の下のエラーメッセージを有効にします。 |
| `error-message` | 文字列 | 空 | — | 無効なときに補足の代わりに出すエラー文。支援技術にも欄のエラーとして伝わります。 |
| `mask` | 真偽値 | 偽 | — | 入力マスクを有効にします。mask-pattern または mask-options に従い、固定文字はマスクが挿入します。 |
| `mask-pattern` | 文字列 | 空 | — | 0 は数字、a は文字、* は任意の文字、{...} は値に残す固定部分、[ ] は任意の末尾、バックスラッシュは次の文字のエスケープです。その他の記号は表示のみです。例：+{7} (000) 000-00-00。 |
| `mask-options` | 文字列 | 空 | — | 複雑なマスクの JSON 設定。mask-pattern より優先し、不正な JSON は無視します。 |
| `value` | 文字列 | 空 | — | 現在のテキスト。プロパティから最新の入力を取得し、ページ側から設定もできます。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがないときに内部の欄に付ける読み上げ名。表示ラベルが優先されます。 |
| `aria-labelledby` | 文字列 | 空 | — | 欄の名前を与える要素の ID。内部の欄に設定します。 |
| `inherited-value` | 文字列 | 空 | — | 独自値がないときの継承値。補助色と継承ラベルで見せ、フォームの値自体は空のままです。独自値を入力してからリセットするとこの表示に戻ります。 |
| `inherited-text` | 文字列 | 空 | — | 継承値が有効な間のラベル。省略時はページ言語の既定値です。 |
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
| `setState(nextState: object)` | 真偽値 | disabled、error または invalid、errorMessage、value を内部の textarea に反映し、アクセシビリティ属性を同期します。value の設定で input を発行します。未描画なら false です。 |
| `resetToInherited()` | 真偽値 | キャンセル可能な sf-field-reset を発行し、独自値を消去してフォーカスを戻します。変更がない場合、無効、読み取り専用、またはキャンセルされた場合は false です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `null` | 編集後に欄から離れ、値が確定したとき。 |
| `input` | `null` | 入力で値が変わるたび。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 継承値に戻す直前。複数の欄は detail.tag で識別できます。preventDefault() で現在値を保ちます。キャンセルしなければ独自値を消去し、change を送って継承値を表示し、欄にフォーカスを戻します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-textarea>`、契約 `smart.input-textarea`、バージョン `1.14.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると読み込み中の領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは aria-label の付いた複数行テキスト欄です。Tab で移動し、通常のテキスト編集を使えます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-textarea` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-textarea` |

## 関連項目

- [テキスト入力](/ja/smart/forms/inputs/) — 1 行の短い値。
- [リッチテキスト入力](/ja/smart/forms/rich-text/) — 見出しやリンクを含む文章。
- [複数行テキスト入力の CSS クラス](/ja/components/forms/textarea/) — 静的なマークアップ。
- レシピ「[設定フォーム](/ja/recipes/edit/settings-form/)」。
