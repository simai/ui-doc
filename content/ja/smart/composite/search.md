---
title: "サイト内検索"
description: "ヘッダーのボタンやショートカットで検索を開き、グループ別フィルター、検索結果、クイック操作を利用できます。"
---

# サイト内検索

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

ヘッダーのボタン、Command／Control+K、または「/」で開きます。デスクトップでは薄暗い背景の手前に大きな角丸の検索欄と結果を表示し、携帯画面では戻るボタン付きの全画面になります。結果はサイトが静的 JSON、検索関数、または独自の検索元から提供します。

## 使用例

:::example {id="smart-components/search/overview" label="検索を開く"}
:::

## マークアップ

`<sf-search>` に呼び出しボタンを入れ、`index` または `provider` を指定します。

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="検索" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- slot 属性のない子要素は trigger としてクリックで検索を開きます。ボタン自体はページのマークアップなので、スクリプトが届く前後でヘッダーの見た目を保てます。
- 別の場所のボタンは `for` に ID を指定します。複数なら空白で区切ります。
- `index` は静的インデックスの URL、`provider` は検索に応答する関数です。[データ](#データ)を参照してください。

ページの別の場所にあるボタンから開く例です。

```html
<sf-button-icon id="search-button" icon="search" aria-label="検索"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## バリエーション

### 検索欄のようなボタン

[ボタン](/ja/smart/actions/buttons/)の配色を `on-surface-variant`、文字を開始側に置く `text-position="start"`、終端に `shortcut="mod+k"` とすると検索欄のように見えます。

:::example {id="smart-components/search/field" label="検索欄風のボタン"}
:::

### 狭い画面のアイコン

携帯のヘッダーには省スペースなアイコンボタンを使えます。`keys="false"` は下部のキー案内、`popular="false"` はよく使われる検索語を隠します。

:::example {id="smart-components/search/icon" label="検索アイコン"}
:::

### 結果だけを表示

各ブロックは既定で有効です。小さなサイトではフィルター（scopes）、履歴（recent）、クイック操作（actions）、パス（path）などを省けます。

:::example {id="smart-components/search/quiet" label="結果のみのダイアログ"}
:::

### 独自の検索元を使う例

この例は検索元が対応機能を宣言し、入力候補の修正とプレビューパネルも表示します。パネルはプレビュー領域の幅に応じて変わるので、レスポンシブ表示のボタンから例を開いてください。[独自の検索元の接続](#独自の検索元の接続)で実装方法を説明します。

:::example {id="smart-components/search/host" label="接続した検索元"}
:::

## 動作

### ダイアログの内容

暗い背景の前に角丸と影のある領域を一つ表示します。上部は下線だけの検索欄、その下にフィルターと結果を並べ、矢印キーを使った後でキー案内も表示します。行頭には 20px のアイコンまたはサイズ 1/2 の[アバター](/ja/smart/content/avatars/)、行末には種類や日時を置きます。一致部分は背景を塗らず文字を太くします。

検索欄が空なら履歴、よく使われる検索語、クイック操作を表示します。入力後はフィルターに続いてグループ見出しと結果を表示します。

| 設定 | 表示内容 |
|:---|:---|
| `scopes` | 「すべて」と各結果グループの件数付きフィルター。 |
| `recent` | 検索履歴、個別の削除ボタン、全消去。 |
| `popular` | 入力前と検索結果が空のときに出す検索語。 |
| `actions` | コマンドを実行する結果とショートカット。 |
| `path` | 各結果のタイトル下のパス。 |
| `keys` | 上下キーで選択、Enter で開く、Escape で入力の消去または終了。 |

応答を待つ間は直前の結果を薄く表示します。1 秒を超えると上部に検索中の表示とスピナーが現れます。0 件なら検索語を示してよく使う候補を下に出します。検索元を利用できない場合は再試行、権限がない場合はアクセス不可の状態を表示します。

例の検索を開いて語を入力してください。「遅い」は 3 秒後に応答し、「空」は何も見つからず、「エラー」は「再試行」付きでデータソースが利用できない状態を、「非公開」はアクセス権がない状態を表示します。ログには、データソースへの各問い合わせとその応答が表示されます。

:::example {id="smart-components/search/states" label="待機、空の応答、エラー" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

60rem 未満の携帯画面または狭いコンテナでは全画面になり、検索欄の先頭に戻るボタンが付きます。

### データ

`index` に JSON ファイルの URL を渡すと、初回に読み込みます。検索語を大文字小文字を区別せず、タイトル・パス・本文で単語がすべて一致する項目を探します。タイトルの前方一致、タイトル内の一致、その他の順に表示します。

```json
{
  "groups": [
    {"id": "pages", "label": "ページ"},
    {"id": "components", "label": "コンポーネント"},
    {"id": "actions", "label": "操作"}
  ],
  "popular": ["表", "テーマ", "ボタン"],
  "items": [
    {"group": "pages", "title": "枠線付きの表", "path": "ユーティリティ › 表", "href": "/utilities/table/", "icon": "table", "text": "枠線 スクロール"},
    {"group": "components", "title": "sf-button", "path": "Smart コンポーネント", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "テーマを変更", "path": "コマンド", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

インデックスは項目だけの配列でも構いません。項目の `url` は `href` として扱い、`path` が配列なら「›」で連結します。

`provider` プロパティには検索に応答する関数を渡します。通常は非同期関数です。このページの例でも使用しています。

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- 開いた直後は空のクエリを受け取ります。action を持つクイック操作と popular を返します。
- 最後の入力から 120 ミリ秒後に検索します。前の呼び出しは signal で中止します。
- scope は選んだフィルターのヒントです。各ボタンの件数が正しくなるよう全グループを返し、表示の絞り込みはコンポーネントに任せます。
- 各項目は id、group、title、path、href または action、icon（Material Symbols 名）、shortcut、text を含められます。text は静的検索用で画面には表示しません。

### データソースからの検索

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

属性 `data-sf-source` を指定すると、ページが独自のポートを接続していない場合、検索は自分でサーバー上のデータソースに問い合わせます。入力した語は検索リクエストとして送られ、レコードはデータソースの役割に従って結果になります。`data-sf-scope-field` はフィルターのグループに使うフィールドを指定し（データソースが `aggregate` に対応している場合）、`data-sf-more` はすべての結果を表示するページのアドレスです。データソースが `settings` に対応していれば、最近の検索語はその個人設定に保存されます。このような検索には、よく使われる検索語、入力ミスの修正、プレビュー、コマンドはありません。詳しくは[データソースからの検索](/ja/guide/smart-components/data/#データソースからの検索)を参照してください。

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### 独自の検索元の接続

検索には `simai.search-port` 1.0.0 を使います。`index` と `provider` は同じポートの組み込み実装です。`connectPort` でサーバー用の実装を接続すると両方に優先します。

動作は[独自の検索元を使う例](#独自の検索元を使う例)で確認できます。

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` は `{answer, reason?, text?, data?, sequence?}` を返します。`answer` は applied、refused、unavailable のいずれかです。`query.change` と `result.preview` は sequence で読み取りを識別し、古い要求の結果を破棄します。要求と応答は `sf-search-intent` で確認できます。

| 要求 | 契機 | 必要な機能 |
| --- | --- | --- |
| `query.change` | 入力、フィルター、検索語の選択、修正、ダイアログを開いたときの空検索 | なし |
| `result.open` | ページを選択。拒否時は開いたまま理由を伝える | なし |
| `action.run` | コマンドを選択 | `actions` |
| `recent.forget`, `recent.clear` | 履歴を個別削除または全消去 | `recent` |
| `result.preview` | 行を選択中でプレビューパネルの幅がある | `preview` |

検索元の機能宣言とページの設定の両方を満たすブロックだけを描画します。ページの設定だけで検索元が未対応の機能を有効にすることはできません。

プレビューと検索語の修正案には個別の属性がなく、検索元が `preview` と `spelling` を宣言します。プレビューには 60rem 以上の幅が必要で、検索ダイアログ自体も広がります。修正案は自動適用せず、利用者が選んだときに新しい検索として実行します。

| 検索元 | 宣言する機能 | 履歴の保存先 |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | 利用者の表示設定 |
| `provider` | `scopes`, `recent`, `popular`, `actions` | 利用者の表示設定 |
| どちらもなし | 欄・結果・キーボード操作のみ | なし |
| 独自の接続 | 接続先の宣言に従う | 接続先で管理し recent-key は読みません |

### 検索結果を選ぶ

Enter で選択中の結果、クリックでは対象の行を開きます。ウィンドウが閉じ、検索履歴を記録し、`sf-search-navigate` に `{id, href, action, query, group}` が入ります。キャンセルしなければブラウザーが href に移動します。コマンド項目は href なしで action を持ち、実行はページ側が担当します。このページの例は移動をキャンセルしてボタンの下に選択結果を表示します。

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### 呼び出しキー

`shortcut` にキーを空白区切りで指定します。`mod` は Mac では Command、他では Control に相当し、両方に対応します。「/」などの印字キーはテキスト入力欄の外でだけ働きます。既定は `mod+k /` で、空なら無効です。同じページ内で複数使う場合はそれぞれ異なるキーを指定してください。このページの例ではドキュメント自体の検索と競合しないよう無効にしています。

### 検索履歴

結果を開いたときに検索語を記録します。履歴は個人の表示設定として `SF.Preferences` の `sf-search/<recent-key>` に保存します。既定のキーは `site` で、ブラウザーの localStorage キーは `sf-pref:sf-search/site` です。設定を管理するサーバーがあればそちらが保存します。検索ごとに別のキーを使ってください。キーが空、またはブラウザーが保存を許可しなければページの存続中だけ保持します。

### ダイアログとレイヤー

検索は[モーダル](/ja/smart/overlays/modal/)や[ドロワー](/ja/smart/overlays/drawer/)と同じレイヤー管理を使います。Escape と Tab は最前面だけが受け取り、開いている間はページのスクロールを止めます。`[data-sf-overlay-container]` 内ではコンテナの中で開き、外側のページは固定しません。このページの例もこの構成です。

`open()`、`close({reason})`、`toggle()` でコードからも操作できます。`sf-search-open` と `sf-search-close` はキャンセル可能で、`sf-search-opened` と `sf-search-closed` は完了後の通知です。閉じた理由には close、escape、outside、api などがあります。

### 外観

| 変数 | 用途 |
|:---|:---|
| `--sf-search-inline-size` | ダイアログの幅（36rem、プレビューありは 48rem）。 |
| `--sf-search-inset-block-start` | ブラウザー上端からの距離（4rem）。 |
| `--sf-search-background-color` | ダイアログの背景。 |
| `--sf-search-scrim-color` | 背景を暗くする色。既定は他のダイアログと共通。 |
| `--sf-search-mark-color` | 一致文字の背景。既定は塗りなしで太字。 |
| `--sf-search-radius` | ダイアログの角丸。 |
| `--sf-search-list-max-block-size` | 結果領域の最大高さ。 |

これらの変数は SIMAI Framework のテーマや領域で調整するためのものです。個別の SIMAI サイトで独自の値に上書きする用途ではありません。

## アクセシビリティ

- 開いたウィンドウは label の名前を持つモーダルダイアログです。
- 入力欄は combobox、結果はグループ見出し付きの listbox です。矢印で選択を動かしてもフォーカスは入力欄に残り、ライブ領域が件数を伝えます。
- 呼び出しボタンは aria-haspopup="dialog"、aria-expanded、開いている間の aria-controls、aria-keyshortcuts を持ちます。
- 欄の×ボタンは Escape と同じく、入力があれば消去し、空ならダイアログを閉じてフォーカスを戻します。

| キー | 動作 |
|:---|:---|
| `Command/Control+K`, `/` | 検索を開きます。既に開いていれば入力文字を選択します。 |
| `↓` `↑` | 選択を移動します。 |
| `Enter` | 結果を開きます。履歴を選んだ場合は検索欄にその語を入れます。 |
| `Escape` | 入力があれば消去し、空なら閉じてフォーカスを戻します。 |
| `Tab` | ダイアログ内の操作を順に移動します。 |

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `index` | 文字列 | 空 | — | 静的な検索インデックスの URL。項目の配列または {groups, items, popular} を初回に読み込みます。 |
| `for` | 文字列 | 空 | — | 検索を開く外部要素の ID を空白区切りで指定します。trigger スロットでも指定できます。 |
| `shortcut` | 文字列 | `mod+k /` | — | 検索を開くキーを空白区切りで指定します。mod は Mac の Command または他の環境の Control。単一の印字キーは文字入力欄の外でだけ有効です。空なら無効です。 |
| `label` | 文字列 | — | — | ダイアログの読み上げ名。省略時はページ言語の既定名です。 |
| `placeholder` | 文字列 | — | — | 検索欄のプレースホルダー。省略時はページ言語の既定値です。 |
| `scopes` | 真偽値 | 真 | — | 検索時に「すべて」と結果グループごとの件数付きフィルターを表示します。検索元が scopes をサポートする場合に有効です。 |
| `recent` | 真偽値 | 真 | — | 空欄時に直近のクエリ最大 5 件と開いたページ最大 3 件を表示し、個別削除と全消去ができます。recent 対応の検索元で使います。 |
| `recent-key` | 文字列 | `site` | — | 組み込みの index と provider の履歴に使う設定キー。SF.Preferences の sf-search/ 以下に保存します。空ならページ内だけです。接続した独自の検索元は自分で履歴を管理します。 |
| `popular` | 真偽値 | 真 | — | 検索前と 0 件のときに popular の候補を表示します。検索元が同機能を宣言している場合に有効です。 |
| `actions` | 真偽値 | 真 | — | ページを開く代わりにコマンドを実行する項目。任意のショートカット表示も付けられます。actions 対応の検索元で使用します。 |
| `path` | 真偽値 | 真 | — | 結果のタイトルの下に項目の path を表示します。 |
| `keys` | 真偽値 | 真 | — | 上下矢印を初めて押した後に操作ガイドを表示します。選択、Enter の動作、Escape など最大 3 件を一列に示します。 |
| `provider` | オブジェクト | `null` | — | (query, {scope, signal}) に対し {groups, items, popular} を返す検索関数。サーバー接続なら非同期にできます。独自ポートを接続するとそちらが優先されます。 |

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
| `open()` | オブジェクト | 空の検索欄でダイアログを開きます。sf-search-open をキャンセルすると拒否します。 |
| `close(args: object)` | オブジェクト | ダイアログを閉じます。既に閉じている場合や sf-search-close をキャンセルした場合は拒否します。 |
| `toggle()` | オブジェクト | 開閉状態を切り替えます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `sf-search-open` | 空のオブジェクト | 開く直前。ページがキャンセルできます。 |
| `sf-search-opened` | 空のオブジェクト | 開いて検索欄にフォーカスしたとき。 |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 閉じる直前。ボタン・戻る矢印、空欄での Escape、背景、API などの理由を渡します。 |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 閉じたときに理由を通知します。 |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | 結果を選ぶと検索を閉じて履歴に記録します。ページが自分で移動またはコマンドを実行する場合はキャンセルし、通常は href に移動します。コマンドは href を持ちません。 |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | ポート simai.search-port の各要求と応答を通知します。applied、refused、unavailable とパネル自身の応答も含み、ページは処理を変更せずに観測できます。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-search>`、契約 `smart.search`、バージョン `1.14.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きのダイアログです。キーボードで開閉、結果の選択、コマンドの実行ができます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## 関連項目

- [サイトヘッダー](/ja/smart/composite/site-header/) — tools スロットに検索ボタンを配置。
- [ボタン](/ja/smart/actions/buttons/) — ショートカット付きの呼び出しボタン。
- レシピ「[サイトヘッダー](/ja/recipes/navigate/site-header/)」。
