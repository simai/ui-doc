---
title: "コピーボタン"
description: "値や要素のテキストをコピーし、結果をチェックマークと読み上げで伝えます。"
---

# コピーボタン

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.9]{variant=outline scheme=on-surface size=1/2}

キー、コマンド、リンクなどの値をクリップボードにコピーします。成功するとアイコンが短時間チェックマークに変わり、スクリーンリーダーが完了を通知します。クリップボードが使えない場合は対象のテキストを選択し、利用者自身でコピーできるようにします。

JavaScript を使わない静的なマークアップには[コピー用の CSS クラス](/ja/components/actions/clipboard/)を使います。

## 使用例

値の横にあるボタンを押すとクリップボードにコピーされ、チェックマークが表示されます。例の下のログで値を確認したり、任意の入力欄に貼り付けたりできます。

:::example {id="smart-components/copy-button/overview" label="接続情報のコピー" preview=sandbox log_console=true log_open=false}
:::

コピー元とボタンの名前を指定します。コマンドをコピーする例です。

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="コマンドをコピー"></sf-button-copy>
```

## 適している用途

- API キー、識別子、コマンド、レコードの URL など、別の場所に貼り付ける値。
- 長い値や、手動の選択では先頭や末尾を取りこぼしやすい値。
- 「コマンドをコピー」のように、何をコピーするかをボタン名で示せる場合。

## 他の操作を使う場合

- 移動が目的なら、[リンク](/ja/smart/content/reference-link/)または URL 付きの[ボタン](/ja/smart/actions/buttons/)を使います。
- 本文中の短い数字や単語など簡単に選択できる値には専用のボタンは不要です。
- 本文中のコードはコンテナの `data-sf-code-copy` でクリックしてコピーできます。[本文中のコードのコピー](/ja/guide/functions/actions/code-copy/)を参照してください。

## よくある使い方

### コピー元の指定

`value`, `target` • [属性の一覧](#属性)

コピー元は二通りです。`value` は文字列そのもの、`target="#id"` は入力欄の値または要素のテキストです。上の例の三つの値は画面に見えている内容を target で取得します。すべてが表示されていない値には value を使えます。

```html
<sf-button-copy value="npm install @simai-studio/ui" text="コピー" label="コピー：インストールコマンド"></sf-button-copy>
```

コピーのたびに属性を読み取るため、更新は `button.value = …` のように代入するだけです。value と target を同時に指定するとエラーになります。

### 入力欄の値全体

`target` • [属性の一覧](#属性)

入力欄の末尾のボタンでその欄を `target="#id"` に指定すると、画面に一部しか見えていなくても値全体をコピーできます。例の下にコピー結果が表示されます。

:::example {id="smart-components/copy-button/field" label="入力欄からコピー" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 行番号を含めずにコードをコピー

`target` • [属性の一覧](#属性)

コードブロックを target に指定すると、行番号を除いたコードだけがコピーされます。例では `data-chrome="none"` で標準のヘッダーを隠し、ボタンをブロックの上に置いています。結果はブロックの下に表示されます。

:::example {id="smart-components/copy-button/code" label="コードブロック" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

標準のヘッダーにはコードをコピーするボタンがあります。同じ操作を隣に追加しないでください。

### ボタンを複数並べる

`label` • [属性の一覧](#属性)

それぞれに対象の分かる名前を付けます。スクリーンリーダーでボタンだけを列挙しても、何をコピーするのかを区別できます。例の下で名前を確認できます。

:::example {id="smart-components/copy-button/names" label="対象ごとのボタン名" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 既存のボタンにコピー機能を追加

`data-sf-copy`, `data-sf-copy-target`

通常の `<button>`、`sf-button`、`sf-button-icon` に `data-sf-copy="文字列"` または `data-sf-copy-target="#id"` を付ければ、専用クラスなしでコピーできます。成功時は 2 秒間チェックマークを表示して結果を読み上げ、ブラウザーが許可しない場合は選択範囲と手動操作のキーを示します。操作列や表の行で既存のボタンと外観を揃えたい場合に使います。

:::example {id="smart-components/copy-button/attribute" label="属性でコピーするボタン" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="注文番号をコピー" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="インストールコマンドをコピー" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

結果は `sf:copy-success`（text、method）または `sf:copy-error`（code）で通知され、例のログに表示されます。ボタンの名前には対象を含めてください。

入力欄、表、コードブロックでの使い方やブラウザーが許可しない場合の対応は、[コピーのレシピ](/ja/recipes/notify/copy/)を参照してください。

## 外観

### 表示形式

`appearance` • 既定値 `ghost` • [属性の一覧](#属性)

値の横でどの程度目立たせたいかに応じて、ボタンの外観を選びます。

:::example {id="smart-components/copy-button/appearance" label="ボタンの外観" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `ghost` | ホバー時以外は背景と枠線を表示しません。一覧、表、ヘッダーの値の横に置く場合。 |
| `outline` | 入力欄の横に置く場合。 |
| `tonal` | 単独の操作を目立たせる場合。 |

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

隣の欄や文字と同じサイズ段階を選びます。段階 1 のボタンは段階 1 の入力欄と同じ高さです。例では高さが分かるように枠線を表示しています。

:::example {id="smart-components/copy-button/sizes" label="サイズ段階" preview=inline}
:::

コンパクト密度（`data-sf-density="compact"`）では自動で 1 段階小さくなるため、手動で小さい段階を重ねて指定する必要はありません。

### アイコンとラベル

`icon`, `success-icon`, `text` • 既定値 `icon="content_copy"` • [属性の一覧](#属性)

アイコンで対象の種類を示し、テキストで操作名を表示できます。成功アイコンは実際にコピーした後に表示されます。

:::example {id="smart-components/copy-button/icons" label="アイコンとラベル" preview=inline}
:::

| 属性 | 内容 |
|:---|:---|
| `icon` | 通常時のアイコン。例：リンクは link、キーは key。 |
| `success-icon` | コピー成功時のアイコン。既定は check。 |
| `text` | アイコンの隣に表示するラベル。 |

## 状態

### コピー結果

`success-text`, `error-text`, `duration` • 既定値 `duration="2000"` • [属性の一覧](#属性)

成功後はアイコンが一時的に変わり、スクリーンリーダーにも結果を通知します。例のボタンを押して確認できます。

:::example {id="smart-components/copy-button/result" label="コピーの結果" preview=sandbox log_console=true log_open=false}
:::

`success-text` と `error-text` は結果のメッセージ、`duration` はその表示時間（ミリ秒）です。コピー中の再操作は無視します。

ブラウザーがクリップボードへの書き込みを許可しない場合（権限のない iframe など）、対象を選択して「Ctrl+C でコピー」（Mac は ⌘C）に相当する案内をボタンの上に表示します。案内は結果表示の間だけ現れ、周囲の配置を変えず、読み上げを中断せずに通知します。[利用できない場合のレシピ](/ja/recipes/notify/copy/#ブラウザーがクリップボードへの書き込みを拒否した場合)も参照してください。

## スクリプトからの利用

### イベント

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [イベント](#イベント)

コピーした値または失敗理由は[使用例](#使用例)の下のログでも確認できます。

| イベント | `detail` |
|:---|:---|
| `sf-button-copy-copied` | text はコピーしたテキスト、method は使用した方法。 |
| `sf-button-copy-copy-failed` | code は empty_source、missing_target、ambiguous_source、denied のいずれか。 |

スクリプトからは `copy()` がボタンの押下と同じ動作をします。

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## アクセシビリティ

`label` に何をコピーするかを指定します。既定はコピーを表す名前です。複数のボタンがある場合は読み上げ時にも区別できる名前にしてください。

表示テキストがある場合、名前はそのテキストから始めます。例えば `text="コピー"` なら `label="コピー：インストールコマンド"` にすると、音声操作でも画面に見えている語で指定できます。

アイコンのみの場合はポインターを合わせるかキーボードでフォーカスすると label がツールチップに表示され、押下または Escape で消えます。タッチではツールチップが出ないため、目で確認する必要のある名前には text を指定してください。結果は読み上げを遮らずに通知されます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `value` | 文字列 | 空 | — | コピーする文字列。 |
| `target` | 文字列 | 空 | — | コピー元の #id。入力欄なら値、その他の要素ならテキスト、コードブロックなら行番号を除いたコードを使います。value と併用できません。 |
| `text` | 文字列 | 空 | — | 表示するボタンのテキスト。省略するとアイコンのみになります。 |
| `label` | 文字列 | 空 | — | アクセシブルな名前。何をコピーするかを含めてください。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 隣の入力欄やテキストに揃えるサイズ段階。 |
| `appearance` | 文字列 | `ghost` | `ghost`, `outline`, `tonal`, `plain` | ghost、outline、tonal の外観。 |
| `icon` | 文字列 | `content_copy` | — | 通常時のアイコン。 |
| `success-icon` | 文字列 | `check` | — | コピー成功時のアイコン。 |
| `success-text` | 文字列 | 空 | — | 成功時に読み上げるメッセージ。 |
| `error-text` | 文字列 | 空 | — | 失敗時に読み上げるメッセージ。 |
| `duration` | 整数 | `2000` | 0 以上 | 結果を表示する時間（ミリ秒）。 |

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
| `copy()` | オブジェクト | 押下時と同様にコピーします。処理中の再操作は無視されます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | クリップボードにコピーできたとき。text にコピーした値、method に native または legacy が入ります。 |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | コピーできなかったとき。code で空の値、対象が見つからない、指定の競合、アクセス拒否を区別します。 |

### CSS カスタムプロパティ

以下の公開変数は名前が安定しており、要素自身または祖先に設定できます。

| 変数 | 対象 |
|:---|:---|
| `--sf-copy-button-display` | 行内での display。 |
| `--sf-copy-button-vertical-align` | テキスト行に対する vertical-align。 |
| `--sf-copy-button-pending-opacity` | コピー中の不透明度。 |
| `--sf-copy-button-success-color` | 成功後のアイコンとラベルの色。 |
| `--sf-copy-button-error-color` | 失敗時のアイコンとラベルの色。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-button-copy>`、契約 `smart.button-copy`、バージョン `1.7.9` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きのボタンです。Tab で移動し、Enter またはスペースでコピーします。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-copy` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-copy` |

## 関連項目

- [コピーのレシピ](/ja/recipes/notify/copy/) — キー入力欄、コード、表の行、ブラウザーがコピーを許可しない場合。
- [コピー用の CSS クラス](/ja/components/actions/clipboard/) — Smart コンポーネントを使わない場合。
- [ボタン](/ja/smart/actions/buttons/)
- [アイコンボタン](/ja/smart/actions/icon-buttons/)
