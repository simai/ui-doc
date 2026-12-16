---
title: "ページでの使い方"
description: "HTML と JavaScript から見たスマートコンポーネントのインターフェースです。属性とプロパティ、change イベント、要求と完了通知、キャンセル可能な要求、data-sf-action を持つボタンを説明します。"
---

# ページでの使い方

ページは、ビルドなしでコンポーネントを使用する方法を説明しています：マークアップおよびページのコード内での使用方法。設定は属性およびプロパティであり、値は要素から読み取られます。イベントは通常のDOMイベントです。アクションは要素のメソッドまたはボタンの `data-sf-action` です。

## ページへの組み込み

スマートコンポーネントは `ui` で、 `distr/smart/` に含まれます。ローダーは `window.sfPath` でそれらを検出します。プロジェクトのテンプレートが `core.js` に接続される前に一度だけ設定されます — 参照: [接続手順](/ja/guide/connection/project-setup/#読み込み順序) および [グローバル設定](/ja/guide/connection/project-setup/#グローバル設定)。ページのヘッダーには3行があります。

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

その後、ページに以下のタグだけが必要です:

:::internal_preview {size="tall" title="動作する例"}
[デモを表示](/ja/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.ja.html" lang="html" title="index.html"}
:::

`<sf-button>` を見ると、ローダーはスマートボタンを接続し、それに依存するすべての要素を処理します。各コンポーネントのファイルを手動で接続する必要はありません。サーバーからの応答後に出現した要素も、ローダーはそれらを自動的に検出します。

- スマートエレメントの共通環境はページごとに1つずつ読み込まれ、最初のコンポーネントと共に読み込まれます。詳細は[ロードと共通環境](/ja/guide/smart-components/runtime/)を参照してください。
- コアおよびスマートコンポーネントは、1回のリリースで固定され、異なるリリースのファイルを混在させません。詳細は[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)を参照してください。
- パッケージのコンポーネントは、そのパッケージを `SF_BOOT_CONFIG.packages` で宣言したページにおいて、タグを使って接続されます。パッケージが宣言されていない場合は、ローダーはそのタグを読み込みません。その理由についてコンソールにメッセージを出力します。パッケージのコンポーネントは `pro`: `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>` など、他のものも同様に接続されます。詳細は [パッケージの準備済みバージョン `pro`](/ja/guide/introduction/structure/#ビルド済みの-pro-パッケージ) および [パートナー・プロジェクトのパッケージ](/ja/guide/smart-components/packages/) をご参照ください。

## 準備完了を待つ

ページ上に表示された直後に必要な要素は、タグの定義を待ちます:

```js
await SF.whenDefined('button'); // customElements.whenDefined('sf-button') と同じ
const button = document.querySelector('sf-button');
```

- スクリプトがコンポーネントで既にロードされたときにも待つ必要があります。要素のタグは、スマートエレメントの全体環境が到着したときだけ定義されます。
- タグが定義された直後、設定と要素の値は正しくなります。
- `SF.whenDefined()` 見つからない: ページにそのタグが存在しない場合、その約束は実行されません。新しい要素は `await SF.createAsync('button')` を使って作成します — 参照: [ローダーのイベント](/ja/guide/connection/loader/#loader-のイベント)
- 各要素の描画ごとに、基本イベント `sf-after-render` を通知します。詳細は [基本インターフェース](/ja/guide/smart-components/model/#基本インターフェース) を参照してください。

## 使用例

```html
<sf-switch id="notify" label="通知" name="notify"></sf-switch>

<sf-modal id="confirm" heading="レコードを削除しますか？">…</sf-modal>
<button type="button" data-sf-action="confirm.open">削除</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| 対象 | ページ上のどこに |
|:---|:---|
| 設定 | タグの属性（`label`, `size`）。リストおよびオブジェクト — プロパティ（`element.items = [...]`） |
| 値 | 要素のプロパティは読み取り専用です: `element.checked`, `element.selected` |
| イベント | `addEventListener` 要素上 |
| 操作 | メソッド `element.open()` またはボタン `data-sf-action="<id>.<行動>"` |

## イベント名

イベントの名前と内容は、共通の辞書から取得されます — 参照: [名前と共通語](/ja/guide/smart-components/names/)。マニフェストはイベントを**動詞**で宣言（`close`, `saved`, `change`）します。DOM名は構文を出力します。

| 種類 | テンプレート | 使用例 |
|:---|:---|:---|
| ご依頼です | `<タグ>-<動詞>` | `sf-view-properties-close` |
| 成立した事実 | `<タグ>-<動詞>ed` | `sf-view-properties-saved` |
| 共通特徴イベント | `sf-<特性>-<動詞>`。対象の `tag` を `detail` に含めます。 | `sf-field-reset` |
| ブラウザの通常イベント | 自分の名前を `"carries": "native"` | `change`, `input` |
| パートナーのパッケージ内のコンポーネントイベント | パッケージの接頭辞を含む `<タグ>-<動詞>` | `acme-map-pick` |

ビルドルールはイベントを `<役>.<動詞>` という形式で認識します。種の名前が `sf-…` で、マニフェストのリスト `events` に記載されている — エラー：表示されるべきだが、書かれているわけではない。コンポーネントの動詞は `"own-verb": true` でマークされています。人間向けの表現は `events.<名前>.label` ファイルに記述されています。

- `detail` — 常にオブジェクト： `select {ids}`, `delete {ids, revisions}`.
- `detail` はページの要素を抱えません — コードとデータのみです。
- コロンと `-intent` は名前には含まれません。コロン付きのイベント（`sf-accordion:toggle`、`sf-menu:navigate`、`sf-field:reset`、`sf-code-input:complete` など）はテンプレートに移され、古い名前を日付付きの仮名として保持します。
- 1つの操作は1つのイベントにあたり、その操作が属するコンポーネントがイベントを送出します。ビルドは、自らの部分をイベントとして送出しません。ステップ `emit` は自ら新たにイベントを作成します。

## `change` イベント

`change` は、人間が**どのような操作をしたか**を伝えます：値を変更したか、もしくは「リセット」などのボタンを押したか、といった行動を示します。

- 外部から設定された値、操作、フォームのリセットなどにより設定された値は、逆に反映されません。HTMLの通常のフィールドも同様です。
- 構築ルールがその変更を監視するには、その値に紐づくキーの `data.<キー>` を監視します。
- フォームのフィールド `input` および `change` にはブラウザの通常イベント（`"carries": "native"`）が存在します。これらはホスト要素に達する必要があります。リスナーはホストの値を読み取り、 `event.target` の値を読み取りません。

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // ホストから値を読む。event.target が内部の input の場合があるため。
  console.log(quantity.value);
});
```

## キャンセル可能な要求

アクションを実行する前に送信されるイベントで、解決を待つことが宣言されています `"cancelable": true`。

| 誰が却下していますか | どのように |
|:---|:---|
| ページ | `event.preventDefault()` |
| 複合コンポーネントの規則 | ステップ `refuse` — 参照 [ルール](/ja/guide/smart-components/rules/) |

アクションの拒否後、コンポーネントは `refused` になります。フィールドの値の再設定やウィンドウの閉じ方はこれにより実現されます。

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // ウィンドウを開いたままにする
  }
});
```

## `data-sf-action` ボタン

ページボタンに属性 `data-sf-action="<要素ID>.<動作>"` を設定すると、その動作はコードなしで実行されます。この属性は、コンポーネントのリストから生成されます。`actions`

```html
<sf-drawer id="filters" label="絞り込み">…</sf-drawer>
<button type="button" data-sf-action="filters.open">絞り込み</button>
<button type="button" data-sf-action="orders.refresh">一覧を更新</button>
```

同じ属性は、スロット内の通常のコンテンツが構成システムに何かについて伝えようとする唯一の方法です。[スロット](/ja/guide/smart-components/slots/)を参照してください。

## コンポーネントのサイズを測る

多くのスマートコンポーネントでは、そのタグ自体がピクセル0を占めます。タグは `display: contents` として展開され、サイズは内部の要素にあります。したがって、 `offsetHeight` のタグ `<sf-button>` は `0` に相当しますが、ボタンは表示され動作します。自動テストやAIツールは、このようなコンポーネントを非表示と見なしてはなりません。そのコンテンツ、たとえば `element.querySelector('button')`、または最初の子要素を測定してください。

タグに指定したスタイルは内部のマークアップにも適用されます。色、サイズを除くフォント、文字揃え、折り返し、`direction` などの継承プロパティと、すべてのカスタムプロパティ `--sf-…` は、`display: contents` を使うタグに残り、各コンポーネントのマークアップに継承されます。タグの `style` 属性、`element.style.color`、`element.style.setProperty('--sf-…', …)` のどれで指定しても同じです。相対サイズを二重計算しないよう、フォントサイズはタグに残しません。

## ページに公開されないもの

- 読み取りメソッド：読む必要があるのは値です。
- ビルドの内部にアクセス：ページはビルド自体のイベントのみを認識し、その部分のイベントは見ない。
- スクリプトが追加する状態クラス：HTML構成から見える状態 — [構成とテンプレート](/ja/guide/smart-components/markup/)を参照。

## 関連項目

- [コンポーネントモデル](/ja/guide/smart-components/model/)：インターフェースの四要素。
- [読み込みと共通の実行環境](/ja/guide/smart-components/runtime/)：読み込み順。
- [ウィンドウとパネル](/ja/guide/smart-components/layers/)：閉じる理由と `<タグ>-close` イベント。
- [命名と共通用語](/ja/guide/smart-components/names/)：動詞とイベントデータ。
