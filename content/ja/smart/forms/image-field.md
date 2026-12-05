---
title: "画像入力"
description: "1 枚の画像を選んでサムネイル、名前、サイズを確認できます。差し替え、削除、ドラッグ＆ドロップにも対応します。"
---

# 画像入力

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

ロゴ、カバー、商品やスタッフの写真をフォームで 1 枚選ぶときに使います。サムネイル、ファイル名、サイズ、差し替え・削除ボタンを表示し、ドロップや貼り付けも受け付けます。トリミング範囲、焦点、代替テキストをその場で編集できます。複数ファイルは[ファイルアップロード](/ja/smart/forms/file-upload/)を使います。

## 使用例

:::example {id="smart-components/image-field/overview" label="ロゴとサムネイル" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## マークアップ

`label` と `name`、既存画像があれば `value` を指定します。

```html
<sf-input-image label="ロゴ" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` は `{value, label, mime, size, href}` 形式です。`value` はアプリ内の識別子、`label` はファイル名とサムネイルの代替テキスト、`mime` は種類、`size` はバイト数または整形済みテキスト、`href` は画像 URL です。属性には同じ JSON か URL を書けます。
- 選択したファイルは内部のファイル入力から `name` の名前で送信します。
- `accept` で選択・ドロップ可能な種類を制限します。既定は `image/*` です。

## バリエーション

### 横並びとプレビュー

`layout` • 既定値 `row` • [属性の一覧](#属性)

`row` はサムネイル、名前、サイズ、ボタンを一列に置きます。フォームや狭い設定パネル向けです。`preview` は画像を枠に大きく表示し、同じ操作行を画像の下に置きます。カバー、アバター、ロゴ、商品写真に使えます。ボタンは画像の上に重なりません。

:::example {id="smart-components/image-field/layout" label="横並びと枠内の画像"}
:::

### 枠の形と比率

`shape`, `aspect`, `fit` • [属性の一覧](#属性)

人物には `shape="circle"`、物には四角い枠を使えます。`aspect` は `16/9`、`1/1`、`1.91/1` などの縦横比です。`fit="cover"` は枠いっぱいに表示し、`fit="contain"` はロゴや白背景の商品写真などを全体が見えるよう収めます。画像の縦横比は保たれます。

:::example {id="smart-components/image-field/shape" label="人物の円形枠と商品の角形枠"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

`size` はフォームのサイズ段階です。次の例では `1/2`、`1`、`2` を比較できます。

:::example {id="smart-components/image-field/sizes" label="サイズ 1/2、1、2"}
:::

## 状態

### 未選択

`empty-text` • [属性の一覧](#属性)

画像がないときは `empty-text`（既定は画像が未選択であることを示す文言）と選択ボタンが表示されます。

:::example {id="smart-components/image-field/empty" label="カバー画像の未選択状態"}
:::

### エラー

`invalid`, `error-message`, `required` • [属性の一覧](#属性)

`invalid` と `error-message` は補足をエラーメッセージに切り替えます。`required` なら画像がない状態で送信できません。

:::example {id="smart-components/image-field/state-error" label="必須の画像のエラー"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

`disabled` は画像を表示したままボタンを無効にし、ドロップも受け付けません。

:::example {id="smart-components/image-field/state-disabled" label="無効な欄"}
:::

### 読み取り専用

`readonly` • [属性の一覧](#属性)

`readonly` はボタンを隠して画像を表示し、ドロップを受け付けません。

:::example {id="smart-components/image-field/state-readonly" label="読み取り専用"}
:::

## 動作

### 画像の取得元

`sources`, `library-label` • 既定値 `device` • [属性の一覧](#属性)

`sources` に `device`（端末）、`library`（ページのライブラリ）、`url`（画像のアドレス）を指定します。一つなら選択や差し替えで直接開き、複数ならメニューを開きます。ライブラリ項目は `sf-input-image-library` を送り、ページ側が画像を選んで `setValue()` に渡します。項目の名前は `library-label` で変更できます。

差し替えメニューからサイト内のファイルを選ぶと、ログにイベントが表示され、ライブラリの画像に切り替わります。

:::example {id="smart-components/image-field/sources" label="端末、ライブラリ、URL" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### トリミングと焦点

`edit` • [属性の一覧](#属性)

`edit="crop,focus"` は編集ボタンを追加します。ダイアログ（携帯画面では全画面）でトリミング枠を動かしたり拡大したりし、どの比率でも残したい位置を焦点に指定します。「完了」は `crop` と `focus` を値に保存し、キャンセル、Escape、閉じるボタンならそのままです。元画像は変更せず、表示する側が設定を適用します。

:::example {id="smart-components/image-field/edit" label="16:9 のトリミングと焦点" preview=sandbox log="change" log_console=true log_open=false}
:::

### 画像の説明

`alt` • 既定値 `none` • [属性の一覧](#属性)

`alt="field"` は画像の説明欄と「装飾画像」の選択肢を表示します。意味を伝えない画像は装飾扱いにできます。`alt="required"` では説明を入力するか装飾扱いにしないと送信できません。値には `alt` と `decorative` が含まれます。

:::example {id="smart-components/image-field/alt" label="代替テキストを必須にする" preview=sandbox log="change" log_console=true log_open=false}
:::

### ファイルの検証

`accept`, `max-size`, `min-width`, `min-height` • [属性の一覧](#属性)

種類が合わない、`max-size` バイトを超える、`min-width` または `min-height` ピクセル未満のファイルは受け付けません。理由を欄の下に表示し、`sf-input-image-rejected` が拒否したファイルと理由（`type`、`size`、`min-width`、`min-height`、`empty`、`unreadable`、複数ドロップの余分なファイルは `count`）を通知します。

小さな画像や文書をドロップすると、ログに拒否理由が表示されます。

:::example {id="smart-components/image-field/checks" label="ファイルの種類、サイズ、画像の幅" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### アップロードとイベント

アップローダーを指定しない場合は `sf-input-image-attach` が `file` を渡します。アプリがアップロードし、保存後の値を `setValue()` に渡してください。「削除」は元の値を含む `sf-input-image-detach` を送ります。変更時は `value`、`file`、`source`、`name` を持つ `input` と `change` も発行します。

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'アップロードできませんでした'});
  }
});
```

### アップローダー

`uploader` • [属性の一覧](#属性)

`uploader` プロパティは[ファイルアップロード](/ja/smart/forms/file-upload/)と同じ契約です。ファイル、`signal`、`onProgress` を受け取り、保存した値を返す関数を渡します。転送中は画像上に進捗リングとキャンセル操作が表示され、フォームは送信できません。失敗すると下に理由と再試行操作が出ます。完了時は `source: "upload"`、取消時は `source: "cancel"` の `change` が発行されます。

画像を選択してください。例は約 2 秒の転送を模擬します。

:::example {id="smart-components/image-field/upload" label="進捗リング付きの転送" preview=sandbox log="change" log_console=true log_open=false}
:::

## アクセシビリティ

- 欄は label で名前を付けたグループです。省略時は画像を表す名前を使い、補足またはエラーを説明として関連付けます。
- 選択・差し替え・削除は通常のボタンです。「logo.png を差し替える」など対象ファイルを含む読み上げ名が付きます。
- 編集時はダイアログへフォーカスし、閉じると編集ボタンに戻ります。矢印で枠や焦点を動かし、＋・−で倍率を変え、Enter で確定、Escape でキャンセルします。
- ドロップ領域自体はフォーカスしません。削除後は選択ボタンにフォーカスし、選択・削除・拒否は読み上げを妨げず通知します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `name` | 文字列 | 空 | — | フォーム内のファイル入力から選択した画像を送る際の名前。 |
| `label` | 文字列 | 空 | — | 画像の上のラベルとグループの読み上げ名。未指定なら画像を表す既定名です。 |
| `hint` | 文字列 | 空 | — | 欄の下の補足。hint スロットでマークアップも渡せます。 |
| `help` | 文字列 | 空 | — | ラベルの後の「?」から開く詳しい説明。ボタンにはラベルに対応した名前が付き、ラベル行の高さは変わりません。 |
| `accept` | 文字列 | `image/*` | — | ファイル選択とドロップで受け付ける種類。.ext、type/*、type/subtype などを指定します。 |
| `max-size` | 数値 | `0` | — | ファイルサイズの上限（バイト）。0 は無制限です。超過したファイルは拒否し、理由を表示します。 |
| `min-width` | 数値 | `0` | — | 画像の最小幅（ピクセル）。0 は制限なし。確定前に画像を読み込んで検査します。 |
| `min-height` | 数値 | `0` | — | 画像の最小高さ（ピクセル）。0 は制限なし。不足時の理由は min-height です。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input と同じサイズ段階です。名前は入力値、サイズと補足はその 1 段階下、サムネイルは 1 段階上（2 と 3 では高さ 3）、ボタンは欄より 1 段階下を使います。 |
| `layout` | 文字列 | `row` | `row`, `preview` | row はサムネイル、名前、サイズ、ボタンを一列に並べます。preview は額の下に同じ操作行を置き、画像の上にボタンを重ねません。 |
| `shape` | 文字列 | `square` | `square`, `circle` | 人物の画像は circle、物の画像は square を使えます。 |
| `aspect` | 文字列 | 空 | — | 表示枠と編集枠の縦横比。16/9、1/1、1.91/1 など。空なら円形は 1/1、それ以外は画像本来の比率（読み込み前は 16/9）です。 |
| `fit` | 文字列 | `cover` | `cover`, `contain` | cover は焦点を保って枠を満たし、contain は画像全体を収めます。どちらも画像を変形しません。 |
| `sources` | 文字列 | `device` | — | device、library、url をコンマまたは空白区切りで指定します。一つなら選択・置換で直接開き、複数ならメニューを表示します。library はイベントを受けたページが画像を選んで setValue() に渡します。 |
| `library-label` | 文字列 | 空 | — | ライブラリを開く項目の名前。「メールから」など、取得元に合わせて変更できます。 |
| `edit` | 文字列 | 空 | — | crop と focus をコンマまたは空白区切りで指定します。編集ダイアログは md 未満で全画面です。確定すると crop {aspect, zoom, x, y}、focus {x, y} を保存します。キャンセル、Escape、背景、閉じるボタンなら変更せず編集ボタンに戻ります。元画像は切り抜きません。 |
| `alt` | 文字列 | `none` | `none`, `field`, `required` | field は代替テキストと装飾画像のチェックを表示します。required はどちらかを必須にします。値に alt と decorative が含まれます。 |
| `meta` | 文字列 | 空 | — | ファイル名の下の補足。既定は画像の寸法とファイルサイズです（例：450×300・2 KB）。 |
| `empty-text` | 文字列 | 空 | — | 未選択時のメッセージ。 |
| `required` | 真偽値 | 偽 | — | 画像を必須とします。空でフォーカスを外すかフォームを検証すると入力を促します。必須の場合は削除ボタンを表示しません。 |
| `disabled` | 真偽値 | 偽 | — | 画像は表示しますがボタンは無効で、ドロップと貼り付けを受け付けません。 |
| `readonly` | 真偽値 | 偽 | — | 画像だけを表示しボタンを隠します。ドロップと貼り付けはできません。 |
| `invalid` | 真偽値 | 偽 | — | 枠とメッセージをエラー色にし、グループに aria-invalid を付けます。 |
| `error-message` | 文字列 | 空 | — | エラー時に補足の代わりに表示します。error スロットにマークアップも渡せます。 |
| `aria-label` | 文字列 | 空 | — | 欄の外に表示ラベルを置くフォームなどで使う、グループの読み上げ名。 |
| `uploader` | オブジェクト | `null` | — | ファイルと {signal, onProgress, value} を受け取って保存値（{value, href} または ID）を返す非同期関数。進捗と取消を表示し、失敗時はエラーと再試行、通信中はフォーム送信を無効にします。省略時はアプリがイベントの File をアップロードして setValue() を呼びます。 |
| `value` | オブジェクト | `null` | — | 画像を {value, label, mime, size, href, file?} で表し、分かっていれば width、height、alt、decorative、focus {x, y}、crop {aspect, zoom, x, y} も含みます。空は null。属性には URL または JSON を渡します。 |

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
| `clear()` | オブジェクト | setValue(null) と同様に欄を空にして要素を返します。 |
| `choose()` | 真偽値 | 端末のファイル選択を開きます。無効または読み取り専用なら false。 |
| `removeImage()` | 真偽値 | 画像を外し、input、change、sf-input-image-detach を送り、選択ボタンにフォーカスを戻します。必須なら空のエラーを表示し、画像があったかを返します。 |
| `takeFile(args: object)` | 真偽値 | File を利用者が選んだときと同様に検証し、object URL で表示して input、change、attach を送ります。拒否時は理由を表示・通知します。寸法を検査する場合は結果を Promise で返します。 |
| `setError(args: object)` | オブジェクト | error-message と invalid を設定します。空のメッセージなら両方を解除し、要素を返します。 |
| `setValue(value: object\|string\|null)` | オブジェクト | ファイル形式または URL で画像を設定し、null で空にします。イベントは発行せず、要素を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | 利用者が選択、ドロップ、貼り付け、URL 指定、説明変更、編集、削除したとき。値とファイルとフォーム名、操作元を含みます。アップロード完了時は保存 ID と source=upload、取消時は source=cancel を通知します。内部のネイティブ change は外に出ません。 |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | change の直前に同じ detail を送ります。説明を編集すると入力ごとに発行します。 |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | 選択・ドロップ・貼り付けした File をアプリに渡します。 |
| `sf-input-image-detach` | `{ value: object, name: string }` | 画像を削除したとき。以前の値を渡します。 |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | 拒否したファイルを {file, name, reason, message} で列挙します。複数時の 2 枚目以降は count です。旧名 sf-image-field:reject の互換期限は 2026-12-01 です。 |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | ライブラリを選んだとき。ページ側が Larena のファイルやメール内画像などを選んで setValue() に渡します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-image>`、契約 `smart.input-image`、バージョン `1.10.8` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で使用しています。他の製品での検証はこれからで、今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると初期領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは aria-label を付けたグループです。Tab、Enter、スペースで操作します。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-image` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-image` |

## 関連項目

- [ファイルアップロード](/ja/smart/forms/file-upload/) — 複数ファイルの転送一覧と進捗。
