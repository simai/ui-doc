---
title: "インターフェースの断片"
description: "フラグメントは、ページの名前付き領域に配置する複合スマートコンポーネントです。その定義には、領域、ポート、出入力、アクセス条件、URL のキー、予算を指定します。"
---

# インターフェースの断片

業務画面は、ファイル一覧、フォルダーツリー、通知カウンター、レコードカードなどの**フラグメント**に分けて組み立てられます。フラグメントは `content` など、ページの名前付き領域に配置する複合スマートコンポーネントです。アプリとは一つのホストポートを介して通信し、他のフラグメントとは公開済みの Composition ポートを介して通信します。UI フラグメントと、ページ全体、テンプレート、独自に動作するサーバー側の挿入部分は役割が異なります。ビルド計画の一部を再利用する [Recipe フラグメント](/ja/guide/layouts/building/recipe-templates-and-variants/#recipe-の用語)とも区別してください。 フラグメントの規則は [`simai.interface-fragment`](/ja/guide/standards/map/#インターフェースフラグメント-simai-interface-fragment) 1.0.2 で定義されています。

## フラグメント同士の接続

フィゲメントは互いに知り合っていないです

- そのフレグメントは他のフレグメントのメソッドを呼び出しません。ホストポートにアクセスしたり、DOM内でそのフレグメントを検索したりしません。
- 隣に伝えたいことは、彼が公開した出力経路を通って行き、彼が聴いているものは、宣言された入力経路を通って来るです。
- 各ページを一つの `layout.scope` とします。フラグメントはそのエンドポイントです。各ポートを結ぶルートはページ側で宣言します。
- ルートは既存の端点を2つ結びつけ、その端点における値の種類が一致します（[ルートの値の種類](/ja/guide/layouts/reference/value-types/)）。

フラグメント間では変更内容と場所を伝え、実データは渡しません。たとえばファイル一覧が `files-moved` とファイル ID、フォルダーを送ると、フォルダーツリーが自身の権限でホストのポートを使い、該当するフォルダーを再取得します。アプリの応答による変更も、同じように[ページホスト](#ページホスト)を経由して伝わります。

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## ページホスト

アプリはポートの応答に `effects` を含め、操作によってページの他の場所で何が変わったかを伝えられます。たとえばファイルを移動すると、一覧、フォルダーツリー、カウンターのすべてが変わります。結果を公開する `<sf-page-host>` は、`layout.scope` の出力専用エンドポイントです。出力名にはページの値の型をバージョンなしで使います（`record-changed`、`record-removed`、`collection-changed`、`files-moved`、`counter`、`navigation`、`preference-changed`）。ホストがフラグメントを直接呼ぶことはありません。ページが宣言したルートが変更を届けます。

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

領域のマークアップは通常、コンポジションドキュメントからサーバーが出力します。ここではすでに準備済みで表示されています。`<sf-page-host>` は非表示で、入力はありません。ルートの各側は、ポートが宣言した形でタイプを保持しています。ホストの出力は以前のラベルで宣言されており（`collection-changed.v1`）、ファイルリストはバージョンなしの名前で指定されています。これは1つのタイプで、ルートは有効です（[タイプ名](/ja/guide/layouts/reference/value-types/#型名)）。

影響 — リスト `{type, value}` で、 `type` はバージョンなしのタイプ名（ `record-changed` ）。以前のラベル（ `record-changed.v1` ）は2026-12-01まで有効で、同じ出力に移行されます。その公開は `SF.Composition.publishEffects(effects, {origin})` によって行われます：関数は要素 `origin`（通常は応答を得たフラグメント）が存在する領域 `sf-composition-scope` にあるホストを検出します。もし `origin` が指定されていないか、領域外にある場合は、ページの唯一のホストになります。

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

各結果はその種類ごとに検証されます。ホストが公開していない値またはタイプは拒否され、他のものは常に処理されます。関数の返値は `{published, refused}`: `published` — 公開されたタイプ、 `refused` — リスト `{type, reason}` で、 `reason` — `type_not_published`、 `value_invalid`（ `message` 以降）または `no_page_host`（ホストが見つからないか複数の場合）。拒否されたホストについては、イベント `sf-page-host-refused` で `detail: {refused}` を通知します。同じ `publish(effects)` は要素 `<sf-page-host>` にも存在します。

## フラグメントの定義

各フィゲメントは **説明** — `"schema": "simai.interface-fragment.v1"` の JSON を公開します。説明には、フィゲメントがやり取りする内容および必要な情報が明記されています。明記されていない項目は存在しません。

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "一覧の注文が変更されました。"}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "一覧から注文を削除します。"}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| フィールド | 意味 | 基本ルール |
|:---|:---|:---|
| `schema` | フォーマットマーカー | `simai.interface-fragment.v1` または `simai.interface-fragment` と `"schema_version": 1` |
| `id` | フィクスの名前 | 2つ以上の小文字のラテン文字、数字、ハイフンで構成された部分。 `shop.order-list` |
| `element` | 要素タグ | ユーザー定義要素の名前（ハイフンを含む）: `shop-order-list` |
| `regions` | ページ内の置き場所（領域） | 1 から 8 までの一意の名前：小文字のアルファベット、その後 31 文字以内の小文字アルファベット、数字、またはハイフン |
| `port` | ホストポートの標準およびバージョン | `{standard, version}`、完全版：`1.0.4` |
| `outputs` | 出力 | 16ポートまで。各 `value` は、値の種類から選ぶ、バージョンなしの名前（`record-changed`）または2026-12-01まで旧マーキング（`record-changed.v1`）、および `summary` — 最大1000文字の説明 |
| `inputs` | 入力 | 同じもの、つまり `outputs` |
| `operation` | アクセス操作がなければ、そのフレグメントは表示されません。 | タグ語: 小文字の文字を1つ、その後で最大127文字まで、小文字の文字、数字、ピリオド、アンダーバー、コロン、ハイフンから構成されます |
| `url_state` | フラグメントが所有するアドレスのキー | 16個のユニークなキーまで：小文字のアルファベットを1つ、その後で最大63文字まで、小文字のアルファベット、数字、アンダースコア、ハイフンを含める |
| `budget` | 予算 | `kb` — 一般ベースを超えるキロバイト、0 から 2048 まで。 `first_answer_ms` — 最初の応答までのミリ秒、0 から 10000 まで |

すべてのフィールドは必須です。テーブルに存在しないフィールドはエラーです。ポートには、 `value` および `summary` 以外のキーは存在しません。

## 定義の検証

`SF.Composition.checkFragmentDescriptor(descriptor)` は問題のリストを返します。空のリストは説明が正しいことを意味します。この関数は修正や変更を行いません。同様の呼び出しはモジュール `distr/core/js/composition/index.mjs` にも存在しており、パッケージゲート、ページ、テストは同じルールを読みます。フォーマットのラベルは `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA` にあり、スケマ 1.2.0 は `ui`（`distr/core/contracts/interface-fragment.v1.schema.json`）での配布に含まれます。

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: '注文を削除します。'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

ゲートパッケージは、各説明をリリース前に検証します。正しい説明がなければ、そのページにフラグメントを設定しません。

## フラグメントの境界

ページのフェイスを `<sf-fragment>` — **境界**で囲み、一つのフェイスが他のフェイスを破壊しないようにしています。

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

境界は、その場所のエラー状態（`<sf-empty-state kind="error">` で「再実行」ボタン）に置き換える。

- 内部にスマートコンポーネントが描画中に落ちました。そのコンポーネントは `sf-component-error` でイベント `detail: {phase, message, element}` と属性 `data-sf-error` を通じてその事象を通知します。エラーは依然としてコンソールに記録されます。
- フラグメント内の最初のユーザー定義要素は、 `load-timeout` ミリ秒（デフォルトは 10000）以内に定義されませんでした。

削除されたフレグメントは、そのルートとリスナーと共に削除され、他のフレグメントおよびそのルートは正常に動作 continues。境界は `data-sf-fragment-state="error"` を取得し、 `sf-fragment-error` を `detail: {fragment, phase, message}` に送信し、その中で `fragment` は `data-sf-fragment` の値、 `phase` は `render` または `load` である。『繰り返す』はフレグメントの元の構造を返し、再起動され、 `sf-fragment-retry` が `detail: {fragment}` から来るようにする。エラーのヘッダーはページの言語から取得される。

## 状態、アクセス権、URL

- **五つの状態**。このフレグメントは、スマートコンポーネントが持つすべての状態を示しています：ロード中、データがある、空、アクセス不可、エラー。ロード中は、その領域内でスケルトンを表示し、空の応答ではなく、([スケルトン](/ja/guide/smart-components/first-paint/#スケルトン))です。
- **エラーはフラグメントを越えない。** 読み込みまたは描画中に落ちたフラグメントは、その場所にエラーの状態で置き換えられ、再試行される。（[フラグメントの境界](#フラグメントの境界)）
- **操作へのアクセス。** 操作 `operation` にアクセスできない場合、そのフィーチャーはページに表示されませんまたは「アクセス不可」という状態になります。ホストが拒否するコントロールは表示されません。
- **アドレス内の状態。** フォルダ、フィルター、選択された項目——これらが共有または参照するすべての要素は、 `url_state` というキーでアドレスに存在します。1つのページの2つのフェイジメントは、同じキーを共有しません。
- ページから離れる際。領域の遷移時に削除されたフェージメント([ページ内の領域間ナビゲーション](/ja/guide/layouts/building/region-navigation/))は、そのルート、リスナー、タイマーを解放します。

## 予算とバージョン

バジェットの説明からチェックを実施します。バジェットを超える分はゲートを通らず、ページに既に存在するリソースは再び要求されません。

定義のバージョンはポートに従います。マイナーバージョンで追加できるのは、任意の出力、入力、URL のキーだけです。削除、改名、値の型の変更にはメジャーバージョンを上げる必要があります。

## 関連項目

- [レイアウト内の複合コンポーネント](/ja/guide/layouts/building/composite-smart-component/)では、複合コンポーネントをレイアウトの型として扱う方法を説明します。
- [ルートの値の型](/ja/guide/layouts/reference/value-types/)に、型の一覧と受け入れを拒否する条件があります。
- [ページ領域のナビゲーション](/ja/guide/layouts/building/region-navigation/)では、ページ全体を再読み込みせずにコンテンツ領域を更新する方法を説明します。
- [サーバーからのデータ](/ja/guide/smart-components/data/)では、フラグメントを受け入れるホストのポートを説明します。
- [インターフェースフラグメント（`simai.interface-fragment`）](/ja/guide/standards/map/#インターフェースフラグメント-simai-interface-fragment)で、標準の要件を確認できます。
