---
title: "プロフィールの選択"
description: "一つのパネルでプロフィールを選択、作成、改名、削除、リセットできます。プロフィールと権限はサイト側で管理します。"
---

# プロフィールの選択

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

メニューのプロフィールやレコードの表示方法など、複数のプロフィールを一か所で管理できます。閉じているときは「プロフィール：標準」のような入力欄に似たボタンとして表示し、開いたパネル内で各操作を完結できます。管理メニューや Larena のプロパティ表示で使われています。

## サンプル

:::example {id="smart-components/profile-picker/overview" label="プロフィール"}
:::

## マークアップ

レイアウトではラベルと現在のプロフィールを指定し、プロフィール一覧と権限はサイトのコードが渡します。

```html
<sf-profile-picker label="プロフィール" current="regular" resettable></sf-profile-picker>
```

`label` は「プロフィール」「表示方法」など、この画面での呼び名です。省略するとページの言語で「プロフィール」と表示されます。`current` は現在のプロフィールの識別子です。`resettable` を指定すると下部に「標準に戻す」を表示します。`message` にはサイトが直前の操作を拒否した理由を設定し、パネル内に表示できます。

コードから設定されるプロパティ：

- `profiles` は `{id, label, shared, builtin, editable}` のリストです。`editable: false` のプロフィールは選択できますが変更はできません。`builtin` は標準プロフィールを表し、名前変更や削除はできません。
- `rights.create` — `{personal, shared}`: 人が作成できるプロフィール。個人のプロフィールは1つだけです。既に存在する場合は、サイトが `personal: false` を送信します。

## バリエーション

### サイズ

`size` — `1/2`（デフォルト）または `1`です。

:::example {id="smart-components/profile-picker/sizes" label="サイズ"}
:::

## 状態

### 無効な状態

`disabled` プロフィールの選択を無効にします。

:::example {id="smart-components/profile-picker/state-disabled" label="無効な状態"}
:::

## 行動

### パネルに何があるか

- 各行にはアイコン、名前、「個人用」または「共有」のラベルが表示されます。個人用は人物、共有はグループのアイコンです。現在のプロフィールにはチェックマークが付きます。
- 行内で名前を変更したり、確認後に削除したりできます。変更権限のないプロフィールには鍵を表示します。標準プロフィールにはこれらの操作は表示されません。
- 「新しいプロフィール…」は、リスト内でフォームを表示します。名称と「個人用／すべてのユーザー用」があります。新しいプロフィールは現在のプロフィールのコピーです。
- `resettable` を指定すると、パネルの下部に「標準に戻す」が表示されます。

メソッド `open()`、`close()`、`toggle()`はコードからパネルを表示および非表示にします。

### プロフィールと権限はサイトに属します

コンポーネントは自らリストを変更しません。ユーザーが要求したことを通知し、サイトは新しいリストと属性 `current` または拒否のテキスト `message` を返します。

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: '通常', shared: true, builtin: true},
  {id: 'editors', label: 'エディターリスト', shared: true},
  {id: 'mine', label: '私の', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| イベント | `detail` | 要求された操作 |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | プロフィールを選択します |
| `sf-profile-picker-create` | `{label, shared, from}` | `from` のプロフィールを複製して新規作成 |
| `sf-profile-picker-rename` | `{id, label}` | 名前を変更する |
| `sf-profile-picker-delete` | `{id}` | 削除 |
| `sf-profile-picker-reset` | `{id}` | 標準に戻す |

以前のイベント名は、ガイド[以前のイベント名](/ja/guide/smart-components/names/)を参照してください。

## アクセシビリティ

- 矢印、`Home` および `End` は行を移動します。`Enter` は選択し、`F2` は再命名し、`Delete` は削除します。
- `Escape` はフォームを閉じ、その後パネルを閉じます。
- デフォルトのラベルはページの言語で表示されます。

## ガイド

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | — | — | ここでは「プロフィール」（「ビュー」）と呼ばれます。値がなければ、ページの言語で「プロフィール」と表示されます。 |
| `size` | 文字列 | `1` | `1/2`, `1` | トリガー、行、パネルのサイズです。既定は `1` で、コンパクトな管理画面は `data-sf-density` に従って小さくなり、スマートフォンではサイズスケールに従います。コンパクト表示のために手動で `1/2` を指定する必要はありません（C22）。明示的に `1/2` を指定した場合はそのサイズで描画します。 |
| `resettable` | はい/いいえ | いいえ | — | パネルの下部に標準プロフィールに戻す操作を表示します。 |
| `message` | 文字列 | 空 | — | 最後に要求した操作をサイトが拒否した理由。パネル内に表示されます。 |
| `disabled` | はい/いいえ | いいえ | — | — |
| `current` | 文字列 | 空 | — | 現在のプロフィールの識別子です。 |
| `profiles` | リスト | — | — | アプリケーションが提供するプロフィールのリスト `[{id, label, shared, builtin, editable}]` です。`builtin` は名前変更や削除ができない標準プロフィールを示します。`editable: false` のプロフィールは選択だけが可能です。コンポーネント自身はこのリストを書き換えません。 |
| `rights` | オブジェクト | — | — | 個人用・共有プロフィールの作成権限。どちらの権限もない場合、新規作成は表示されません。リセットの表示は `resettable` で制御します。 |

#### すべてのコンポーネントで使用されるもの

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空 | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空 | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `open()` | オブジェクト | パネルを開きます。 |
| `close()` | オブジェクト | 閉じる。 |
| `toggle()` | オブジェクト | パネルの開閉を切り替えます。 |

### イベント

イベントは要素自身から発生し、バブリングします。イベント名の動詞は[共通の用語集](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-profile-picker>`、契約 `smart.profile-picker`、バージョン `1.9.1` |
| 提供バージョン | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。Studio で動作確認済みです。製品への組み込みは未検証です。 |
| コードの読み込み前 | コードの読み込み中は、コンポーネントの場所に「ブロック」というプレビューが表示されます（サーバーは `data-sf-skeleton="block"` を出力します）。詳細は [コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保) を参照してください。 |
| アクセシビリティ | メニューとして読み上げられます。ラベルまたは `aria-label` を設定してください。キーボード操作：`↑`、`↓`、`Home`、`End`、`Enter`、`スペース`、`F2`、`Delete`、`Esc`。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/profile-picker` |
| クラスの定義 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-profile-picker` |

## 関連項目

- [プロパティの表示](/ja/sets/view/properties/)
- [管理メニュー](/ja/sets/admin/admin-menu/)
