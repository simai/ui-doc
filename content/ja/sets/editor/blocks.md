---
title: "カスタムブロック"
description: "独自のノード型を作成するためのテンプレート、ジェネレーター、検証方法です。作成した型は SIMAI Framework 標準の型と一緒にページやレイアウトで使用できます。"
---

# カスタムブロックの作成

ページエディターで挿入する「見出し」「カード」「カラム」「テーブル」などの要素がブロックです。SIMAI Framework の標準ブロックに加えて、独自のブロックも定義できます。エディターのカタログでは標準ブロックの隣に表示され、独自のバリエーション、パラメーター、データを持てます。このページでは開発者向けに作成手順を説明します。

ここに**ブロック**は、作者が定義したComposition型の独自のノードです。これはページ（プロフィール `structured-content`）またはレイアウト（プロフィール `ui-layout`）に、SIMAI Frameworkの他のノードの近くに表示され、同じ `SF.Composition.render` で描画され、同じ編集者が制御します。これは、Recipeの**テンプレート**とは異なることを注意してください ([ブロック](/ja/guide/layouts/building/block/)): 既存のノードから構成され、独自のマニフェストはありません。

この形式のブロックは存在しません。これは、SIMAI Frameworkに既に含まれているものです。

- **タイプのマニフェスト**(`simai.composition.type-manifest`、図1版):名前、データ、パラメーター、スロット、レンダー、リソース([タイプのマニフェスト](/ja/guide/layouts/reference/type-manifest/))
- 編集者(編集者)`simai.composition.editor-manifest`図1のバージョン:パラメーター形式のフィールド
- レンダラー、ホストを登録する機能：ノードをHTMLに変換する関数。
- サンプル例 (`simai.composition.structured-content-conformance-case`、バージョン1の図): 構成要素を含む資料、およびそれらが描くもの。

SIMAI Frameworkのレポジトリに、[`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block)：テンプレート、導入から始めるためのもの、生成ツール、開発者が自身のブロックで実行する検証が含まれています。このドキュメントは、`ui-1ed6b6c9a040`の元のファイルにまとめられています。これらのツールは、SIMAI Frameworkの元のファイル (`src/`)の外にあり、製品には含まれず、モジュールのバージョンも変更されません。

セットの機能だけで作られたブロックの例として、`sample.quote`（著者付きの引用）と `sample.cards`（データを持つブロック：カタログ内の位置、バリエーション、レイアウトのパラメーター、名前付きの配置場所、ホストとの連携）があります。これらは `src/core/kits/block/` にあり、配布物にそのまま含まれます。`@simai-studio/ui` パッケージの `distr/core/kits/block/sample-quote/` と `distr/core/kits/block/sample-cards/` です。ホストは CDN から読み込めます。例：`https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`。

## クイックスタート

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

最初のチームは、テンプレートからブロックを作成します。その後、`type.json`、`editor.json`、`words.json`、`renderer.mjs`、`style.css`、および`cases/`を変更します。2番目のチームは、現在のブロックが描くものを、チェック例として記録します。3番目のチームは、ブロックを検証します。

デフォルト設定では、確認は `src/` 同じリポジトリのコピーで動作します。 `--framework <フォルダー>` フラグを使用すると、SIMAI Frameworkの別のビルドで実行されます（例：本番環境のリリース版 `--framework ../ui/distr`）。 `--json` フラグを使用すると、JSON形式のレポートが出力されます。

## ブロックを構成するファイル

| ファイル | フォーマット | 何がその中にあるのか。 |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | 名前、バージョン、カテゴリ、モード、プロフィール、 `data_schema`、 `props_schema`、スロット、レンダー、リソース |
| `editor.json` | `simai.composition.editor-manifest` v1 | 各パラメーターのフィールド |
| `words.json` | `simai.composition.editor-words` v1 | 各言語のフィールドラベル |
| `renderer.mjs` | モジュール ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | ブロックのスタイルのテーブル、そのリソースの一つ |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | 絵を描いたものと、描いたもの |

## 名前空間

タイプという名称は、小文字で2つ以上のセグメントを持つ場合: `<オーナー>.<名称>`。最初のセグメントは、そのタイプが誰のものかを示します。

- `content.*` - SIMAI Framework のコンテンツの種類([コンテンツの種類](/ja/guide/layouts/content-and-data/content-types/))
- `layout.*` - SIMAI Framework モデルタイプ
- `smart.*` - コンポーネント内のSIMAI Frameworkのスマートコンポーネント;
- `<製品>.*` - 所有者の商品名において、すべての他のもの: `acme.price-card`、 `sample.quote`。

ブロックは、SIMAI Frameworkの名前とSIMAI Frameworkに既に存在するタイプの名前を決してスペースを取らない:検証は両方を拒否します(`type_namespace_reserved`, `type_taken`名前のスペースは、ブロックがどこに立っているかではなく、誰が名前を所有しているかを示す。 `category` (`content`, `layout`)と `profiles`コンテンツブロックは、 `category: "content"`内容のすべてを含む、そして、 `profiles` リストする `structured-content` (そして `ui-layout`もし、マッサージにも入れることが出来ます。

## データ、パラメーター、フォーム

ノードは挑戦です: `data` - その内容、 `props` - パラメーター。

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

`data_schema` で、 `props_schema` 閉鎖施設(`type: "object"`, `additionalProperties: false`コンポーネント認証は、以下のキーワードのみを読み取ります。 `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties`, `additionalProperties: false` (そして `title`, `description`, `default` 何でも(その他)`format`, `$ref`, `anyOf`文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書を書くと、文書`schema_keyword_unsupported`文書の内容が表示される(`html`, `script`, `class`, `token`, `password` ブロックの鍵(`schema_key_forbidden`).

デフォルト値は記録されません。デフォルト値は、エディタのメタデータフィールドに保存され、キーが存在しない場合、レンダラーは同じ値を描画します。

### エディターのマニフェスト

各パラメータと、ノードが回転しないデータのスケールキーにはフィールドがあります. 編集者のマニフストに基づいて構築された形式は、完全なブロックを作成することができます(そうでなければ - `form_required_field_missing`)。

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version`は、フィールドのリストを同じ正確なタイプのバージョンに結びつけます 属性のアイデンティティ(`property`)と存在 `choices`は、公開されたフィールドの種類の1つを選択します:

| ビュー | `property` | `choices` | 何を描く |
|:---|:---|:---|:---|
| 選択 | `string`1 あるいは 2 | 義務 | 選択リスト |
| 全数 | `integer` 1 | 必要ない、必要ない。 `min` で、 `max` | 数のフィールド |
| テキスト | `string` 2 | 必要ない、必要ない。 `max_length` (2000年まで) | テキストフィールド |
| スイッチ | `boolean` 1 | ノー | スイッチ; `false` 記録されない |

フィールドには二つの任意のキーがあります。

- `property.format: "media"` — フィールドには、ホストが自分のストレージから入力できるアドレスが入ります。アップロードすると `media:<id>` 形式のリンクになります。このフィールドに通常のアドレスを入れても有効です。`content.figure` と `content.media` の `src`、`content.file` の `href` がこのように宣言されています。
- `each: "column"` — 表の列ごとの値です。配列で、ブロックの表フィールドの列ごとに一つの要素を持ち、各要素はフィールドの種類に従います。使えるのは選択と整数だけで（それ以外は `editor_each_kind`）、表フィールドは同じブロック内の別フィールドである必要があり、そのフィールド自身であってはなりません（`editor_each_no_table`）。このフィールドは表と一緒に編集され、代わりのフォームフィールドはありません。配列の代わりに一つの値を指定することもでき、すべての列にその値を指定したものとして読み取られます。

`owner` にはブロックの所有者（`<製品>/<名前>`）を指定します。組み込みフィールドの所有者は `simai/framework` です。別の所有者を指定すると `editor_owner_foreign` になります。ラベルはマニフェストに直接書かず、`words.json` に言語ごとの `label_key`、`help_key` と各選択肢の `<label_key>.<choice>` を定義します。ホストは他のコンポーネントと同じ方法でこれらの文言を登録します。

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

各コントロールのコントロールは、各コントロールのコントロール(`projectEditorFields`そして、その後 `renderFieldFallback` 各フィールド(各フィールド)のための、そして、形式が提供するすべての値を文書に表示します: 選択のすべてのオプション、両方のスイッチポジション、最小と最大の全体。`form_value_breaks_document`選択肢は、タイプのスケジュールが許可しない選択肢です。

## レンダラーの登録

`renderer: {"kind": "registered", "name": "sample.quote"}` は、図がホストによって与えられることを意味します. ホストは、内蔵にタイプを追加し、この名前の下で機能を記録します:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry`はSIMAI Frameworkのタイプを保存し、 `createRegistry(list)`はリスト全体として([自分のタイプ](/ja/guide/layouts/reference/custom-type/))取ります。同じ課題はサーバー上で動作します:レンダーは通常のモジュールであり、コンポジション環境はNodeで動作します(`core/js/composition/index.mjs`のリリース)。

レンダーが得る `{node, slots, locale, context, manifest, resolvedBindings}` 帰り道(または帰り道)を。

- `node` — その文書が保存されている場所、すでに確認済みのもの。これは単に読み込まれるだけで、決して変更されることはありません。確認機能が、すべてのアクセスを監視します (`renderer_mutates_node`).
- `slots.<名称>` — 親要素のHTML子要素スロット、それぞれのレンダラーによって描画される; `slots.<名称>List` — 各親要素に対し、同じスロットを適用します。タイプで宣言されたすべてのスロットは、HTMLに反映される (`renderer_slot_dropped`)。
- `locale` - 文書の言語(`en`、言語が指定されていない場合)。
- 外部要素が持っている。 `data-sf-composition-id="<id ノウ>"`たった1回(`renderer_node_id_missing`):その上で、マケットの編集者、テキストの編集者、およびスイッチは、描かれたページのノードを見つける。

非登録タイプは、特定の場所で何も描画せず、`render`は`renderer_unavailable`を`node:<id>`で伝えます。この検証はここから開始されるため、SIMAI Frameworkによってレンダリングされている名前は、すぐに検出されます (`renderer_name_taken`)。ブロック・ウェブ・コンポーネントは`"kind": "custom-element"`として宣言され、`name`には要素のタグが記述されます。この要素が、指定されたパラメータを持つ状態で描画され、`hydration`の結果のリストに組み込まれます (`render`)。

## スロットとインラインのテキスト装飾

スロットは、国境と受け入れるもの([スロットと秩序](/ja/guide/layouts/building/slots/))を宣言します。

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types`は、スロットが取るタイプをリスト; `categories`(`content`、`layout`、 `smart`)は、全体のカテゴリを取ります. 子孫は、それら以外の分離(`slot_child_type_forbidden`、 `slot_child_category_forbidden`)、およびノードの数は、 `min`と `max`(`slot_cardinality`)を除く。

テキスト（強調とリンクを含む）は、ブロックのデータではなく、`content.paragraph` のような場所の場所に保存されます。これは、組み込みの SIMAI Framework モデルによって管理されます。このモデルは、`strong`、`em`、`code` のテキストの断片、および断片へのリンク、組み込みのコンポーネント ([構造化テキスト](/ja/guide/layouts/content-and-data/structured-text/)) を保持します。各リンクには、ドキュメントのアドレスルールが適用され、段落レンダラーがテキストをエスケープします。編集者は、各段落を `data-sf-composition-id` のルールに従って編集します。例えば、`sample.quote` は引用の単語を保存し、著者情報は単純なデータに保存されます。

組み込みテキストを自身のデータに保持する必要があるブロックは、`content.paragraph` (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`) の組み込みテキストのパターンを使用できます。しかし、バリデーターは、SIMAI Framework のタイプに基づいて、アドレスのルールを適用します。特に、製品タイプのデータとリンク、アドレスについては、自身のレンダラーをチェックします。この検証は、各組み込みテキストのフィールドと、パターンが適用される各テキストフィールドに、`javascript:` へのリンクを挿入し、それによって生成されるものを拒否します。

## リソースと安全なプレビュー

`assets` 図面の内容は、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面の内容を、図面`component/alerts`, `utility/table-frame`図書館の名称(図書館の名称)`sample/quote`). `render` すべての文書のリソースセットを返し、ホストはリストのそれぞれを接続します:引用のないページは引用スタイルをダウンロードしません。`--sf-primary`, `--sf-on-surface`, `--sf-space-*`だから、テーマと暗黒の政権が続く。

HTMLレンダラーは、エディター内のプレビューブロックとしての機能に加え、読者のページのコンテンツを表示するため、それ自体は安全です。

- 各値が表示されている(`& < > " '`)
- 各アドレスは、ドキュメントのアドレスルールによって確認されています（相対的、一部、`http:`、`https:`、`mailto:`、`tel:`）。
- `script`、`style`、`iframe`、`object`、`embed`、`form`、`base`、`meta`、`link` および `template` の要素は一切ありません。また、`on*` や `style` の属性もありません。何も読み込んだり、実行されるものはありません。

（動作（カーソル、カウンター）は、ホストがリソースとして接続するユーザー要素であり、HTML内のスクリプトではありません。この検証は、各テキスト、アドレス、および組み込みフィールドに挿入された敵対的な値で、各例の出力を読み取ります (`output_element_forbidden`、`output_event_handler`、`output_unsafe_url`、`output_unsafe_style`）。

## バージョン

`version` で `type.json` ブロック版、そして `type_version` で `editor.json` 同じ文字を正確に(そうでないと) `editor_type_registration_mismatch`書類は、そのバージョンではなくタイプと呼ばれます:ブロックで保存されたすべてのドキュメントは、その名前の下のバージョンのそれぞれに同じように有効であり、それによって、バージョンは、合致確認セットと同じように変更されます。[バージョンと印刷](/ja/guide/layouts/reference/versions/)):

- レンダリングの修正パッチ。すべてのテストケースのHTMLを保持し、新しいテストケースと修正された単語を含みます。
- 軽微な変更 — オプションのデータキーまたはパラメータが追加され、選択肢のオプションが追加され、`max` のスロットが活性化されました。以前のすべてのテストケースは変更なしで正常に動作します。
- 保存されたドキュメントを逸脱または再描画するすべての要素：キーが削除または変更された、新しい必須キー、選択オプションが削除された、既存の例のHTMLが変更された。同じ名前を使用する場合、ホストはまずドキュメントを移動する必要があります。そうしない場合、新しい名前タイプになり、古い名前は、ドキュメントが存在する間、登録されたままになります。

検査の差は `case_html_mismatch`として表示されます: レンダーが間違っているか、変更が考えられているか - 例は `--update`から書き換え、バージョンをアップします。

## 未知の型をそのまま保持する仕組み

知らないホストは、決して彼を思い出さない。

- `validate`はこのノードに `type_unknown`を記載し、文書は無効であり、 `render`は何も描きません:ページは決して半分描かれません。
- 以前のコンテンツ編集者 `sf-editor-content`([コンテンツ編集](/ja/pro/editor/editor-content/))は、タイプ名の未知のノードを表示し、データとバイトスロットをバイトに保存し、単に移動または完全に削除します; テキスト編集者は、未知の内蔵要素を同様に処理します。
- ホストは、未知のタイプを失うことなく、確認時にその存在を知ります。

したがって、ブロックのドキュメントはこのブロックなしでホストを体験し、保存すると変更なしに戻ります。チェックは実行環境からそれを要求します:ブロックなしのホストは完全に例のドキュメント(`unknown_not_refused`、`unknown_drawn`)を拒否し、そのスロット内の未知のブロックタイプは同じように拒否され、到着したように保存されます(`unknown_child_accepted`、`unknown_child_drawn`、 `unknown_child_changed`)、レンダーはバイトの各ノード(`renderer_mutates_node`)を残します。

## テンプレートとジェネレーター

`node kits/block/new.mjs <製品>.<名称> <フォルダー>` テンプレート `kits/block/template/` (ブロック `product.block-name`) を新しいフォルダーにコピーし、ファイルが書かれているすべての形式でテンプレートの名前をブロック名に置き換える:タイプ名とレンダー、サインキー、フィールド所有者とリソース名(`<製品>/<名称>`)、クラスの名前。 SIMAI Framework ジェネレーターのスペース名は受け入れません(`block_namespace_reserved`)、空白のフォルダーは再記録されません(`block_folder_not_empty`)。

## 検証

`node kits/block/check.mjs <ブロックフォルダー>`は、コンポーネントSIMAI Frameworkの5つのグループを開始します。

| グループ | 何をチェックする |
|:---|:---|
| `manifest` | `type.json` 公開されたスケジュール、名前のスペース、認証者のキーワードを含む閉鎖されたスケジュール、 `editor.json` 通じて `validateEditorManifest` フィールドの種類 |
| `renderer` | `renderer.mjs`は機能を輸出し、登録なしにタイプは何も描き、登録後、その `id`とスロットでブロックを描く。 |
| `form` | 各必須のスケールには、各ノードに対してサンプルに基づいて形状が作成されます。各提案された値は、ドキュメントを有効に保ちます。 |
| `output` | 各コンプライアンスルールに関するサンプルテスト：`valid`、HTML、診断、リソース；すべての出力と、安全な範囲内の敵対的な値が示されています。 |
| `unknown` | 不透明性のルール |

実行できないグループはそう言います(`SKIP`原因)とブロックは通過しません。警告(`WARN`)は追加する価値があることを呼びます:フィールドなしのパラメーター、例を描かない選択肢、単語が欠けている、ブロックが偏見する例の欠如。

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

終了コードは、ブロックが完了した場合は0、完了しなかった場合は1、確認ができなかった場合は2です。 セットテスト（`tests/block-author-kit.test.mjs`）では、サンプル、テンプレート、およびサンプルの破損コピーに対して、サンプルとテンプレートで確認を行います。

## 関連項目

- [自分のタイプ](/ja/guide/layouts/reference/custom-type/) - タイプとレンダーの登録。
- [タイプのマニフェスト](/ja/guide/layouts/reference/type-manifest/) - フィールド `simai.composition.type-manifest`。
- [診断](/ja/guide/layouts/reference/diagnostics/) - 文書のエラーコードを読む方法
- [GitHub でブロックの作成者セット](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) - テンプレート、発電機、検査。
- [GitHubのブロックの例](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) — `sample.quote` で、 `sample.cards`.
