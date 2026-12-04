---
title: "AI と連携した開発"
description: "Framework の機械可読な情報源、優先順位、プロジェクトで Framework を使うときと Framework 自体を開発するときに AI が従う規則を説明します。"
---

# AI と連携した開発

この章は、FrameworkおよびAIがプロジェクトおよびFrameworkと対話する際のマシン可読なソースを説明しています。

## AI と連携した開発

フレームワークはソースコードを読まずに使用できます。各ルールにはマシンが読み取れるソースがあります。したがって、AIアシスタントは推測する必要がなく、標準やマニフェスト、および正式版の変更ログに従って動作します。このセクションではこれらのソースとAIが使用するルールについて説明します。

### 機械可読な情報源

| ソース | 使用箇所 | 役割 |
|:---|:---|:---|
| ドキュメントのインデックス | `/ai.json` サイトのルートでドキュメント | AI First 1.0 フォーマットのインデックス：公開されたページおよび規制ファイルのアドレス、言語、sha256（デバイス——以下） |
| ドキュメントページ | 各ページのフォルダ内: `ai.md` および `ai.json` | ページのテキストおよびデモコード、JavaScriptを含む |
| ドキュメントの公開 | `/ai/framework-lock.json` | ドキュメントサイトを記述するリリース：フィールド `runtime.pair_id` におけるリリースID、リビジョン、およびデリバリーのハッシュ。これはサイトのロックファイルであり、プロジェクトのものではありません。 `runtime.boot`（`core.css`、`core.js`、`smart-base.js`）内のパスは読み取り可能なファイルです。デリバリー内に圧縮された `.min` が隣接して存在し、ワークページがそれらを参照します（詳細は [圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル) を参照）。その中で `package_projections.<名前>.receipt` はパッケージの受領証の簡略版（フィールド `schema`、`framework_source`）であり、受領証のフォーマット `package-receipt.json` ではありません（詳細は [製品コンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ) を参照）。 |
| スタンダード | `/ai/standards/<id>/<バージョン>/` | スタンダードのコンバート、スタンダード・コントラクト・スキーマ、マニフェスト・スキーマ、ポート・スキーマ、フラグメント・デスクリプション・スキーマ、エフェクト・マニフェスト・スキーマ、コンポジション・レシピ。各ファイルは、発行された版に属します。たとえば `/ai/standards/simai.interface-fragment/1.1.1/standard.json`、`/ai/standards/simai.effect/1.5.0/standard.json`、`/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json`、`/ai/standards/effect-schema/1.3.0/effect.schema.json` |
| ポート | `ui` 配布物では `distr/core/contracts/ports/<ポート>/<バージョン>/`、ドキュメントサイトでは `/ai/ports/<ポート>/<バージョン>/` にあります。 | ポート宣言と検証セット。公開済みバージョンの完全な一覧は配布物に含まれます。 |
| コンポーネントのマニフェスト | 各コンポーネントの `smart.manifest.json` は、`ui` 配布物では `distr/smart/<フォルダー>/`、製品パッケージのソースでは `src/smart/<フォルダー>/` にあります。ドキュメントサイトはコンポーネントマニフェストを配信していません。該当リリースの URL は `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/smart/<フォルダー>/smart.manifest.json` です。`pro` パッケージの場合は、検証記録にあるパッケージのコミットで `simai/ui-pro` の `components/src/smart/<フォルダー>/smart.manifest.json` を参照してください。 | コンポーネントの契約およびセクション `ai_guidance` |
| パッケージの概要 | `distr/core/contracts/packages/<名前>.package.json` に `ui` | パッケージが提供する要素と、各要素に必要なFrameworkの内容です。 |
| 変更履歴 | `contracts/changes/journal.json` 開かれたリポジトリ `simai/ui-source` （参照：[変更ログ](/ja/guide/connection/change-lifecycle/#変更履歴)） | どの項目がリネームされたか、新しい名前は何か、削除されるタイミング、どう置き換えるか |
| ロードルール | `distr/core/js/core-rules.js` および `distr/rule/` は `ui` です | どのタグがどのフォルダに属するか：ルール `cl-<フォルダ>` は、フィールド `tags` に記載されたタグをリストアップし、たとえば `cl-buttons` → `sf-button`、フォルダ `distr/smart/buttons/` |
| 更新報告 | `node scripts/sf-upgrade.mjs <プロジェクト> --json` を checkout `simai/ui-source` でコミットされたソースコードのリリース版で実行（詳細は [ツール `sf-upgrade`](/ja/guide/connection/updating/#sf-upgrade-ツール) を参照） | プロジェクト内の古い名前はどこにあり、どう扱うべきですか？ |

ドキュメントサイトの `/ai/framework-lock.json` と[プロジェクトのロックファイル](/ja/guide/connection/versions/)は別々のファイルです。プロジェクトが利用するリリースは後者で確認します。AI はその値を `/ai/framework-lock.json` の `runtime.pair_id`（例：`ui-da57c86bfa12`）と照合し、異なる場合はサイトが別のリリースを説明していることを明示します。

マニフェストの `ai_guidance` ファイルには含まれます。

- `use_when` — コンポーネントをいつ使うか
- `do_not` — 何をすべきでないか
- `required_reads` — 使用前に読んでください。
- `minimal_example` — 最小限の構造化マーキング
- `owner_commands` — メンバーが変更を確認するためのコマンド。

詳しくは[AIについて](/ja/guide/smart-components/ai/)を参照してください。

サイトとAI出力は、同一のチームが同一のソースから構築します `composer docs:build`。検証 `composer docs:ai:check`はテキストとハッシュを再計算し、ファイルが変更されたか、または存在しない場合はその処理を中止します。エクスポートは、Recipeセット内の各ファイルを、定義された規則セットとその全体のハッシュと照合します。エクスポートは各フレーズの正確性を確認しません。動作の変更は、関連ページの内容を再検討することにより求められます。

### ドキュメントの参照先

ドキュメントの永続的なパブリックアドレスは [https://ui.simai.io/](https://ui.simai.io/) です。AIのインデックスはそのルートにあります: [https://ui.simai.io/ai.json](https://ui.simai.io/ai.json)、リリースファイルは `https://ui.simai.io/ai/framework-lock.json`、そしてページのテキストは `ai.md` にそのフォルダ内にあります。たとえば `https://ui.simai.io/ru/guide/standards/ai/ai.md`。

サイトは1つのリリースを説明しています——その名前が `/ai/framework-lock.json` に記載されたもの。アシスタントはそのアドレスを自ら見つけられません：タスクまたはプロジェクトのインストラクションファイル（以下）に渡してください。ローカルで収集されたサイトのコピーは、あなたの環境でのみ利用可能です。外部システムからは読み取れません。

### 索引の構造

インデックス `/ai.json` — AI First 1.0 フォーマットのドキュメント（`"format": "ai-first"`, `"formatVersion": "1.0"`, `"document": "manifest"`）。ドキュメントリソースを記述し、カテゴリ `/ai/catalogs/01.json`, `/ai/catalogs/02.json` および以降の各カテゴリ（100件ずつ）およびリリースファイル（`frameworkLock`）への参照を含む。各参照には sha256 が付与される。カテゴリの記録は1つの知識を記述する。

| フィールド | どのような内容を含んでいるか |
|:---|:---|
| `id` | 安定した識別子、たとえば `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` — ページまたは規則ファイル、`contract` — ポート |
| `title`, `description`, `language` | 名称、説明および言語 |
| `revision` | コンテンツのSHA256ハッシュ値 |
| `source`, `representations` | ファイルのアドレス。ビューでは `href`、`mediaType` および `sha256` です |
| `htmlPage` | 関連するサイトのページ |

各ページには、別々のファイルが存在します。Markdown形式のテキスト（`ai.md`）と、JSON形式の説明（`ai.json`）がページフォルダ内に配置されています。MarkdownテンプレートにはJavaScriptを含むデモコードが含まれているため、AIはHTMLページ内のタブの内容を正しく推測できません。ページをComposition Recipeに基づいて構成する際、AIはインデックス内で「知識 `urn:simai:framework:composition-recipe:specification`」を検出します。この知識は、アルゴリズムの完全な説明に結びつけられ、その周辺にはスケジュール、制約、および検証例が存在します（[仕様を取得する方法](/ja/guide/layouts/reference/specification/)）。

### 情報源の優先順位

ソースが矛盾する場合、以下の順序で処理されます：

1. **プロジェクトに取り込まれたリリースからの配布:** リリースコミットにおけるリポジトリ `simai/ui` のファイル `distr/` および `contracts/` 、製品パッケージについては、そのリリースの発行書に記載されたビルドから。いずれかの不一致が発生した場合、そのバイトは有効です。Framework のソースコード（`ui-source`）は、Framework の所有者からの出典です。そのソースから再現可能にビルドされます（[リリースの再現性](/ja/guide/standards/framework-checks/#リリースの再現性) を参照）。
2. **このバージョンのマシンコントラクト:** コンポーネントマニフェスト、スタンダードコンバート、ポート、変更ログ。
3. **ガイド** — コンポーネント、ユーティリティ、トークンのページ。
4. **ガイド** — 本テキストおよび規格ページです。
5. **例とPlayground** — 比喩であり、契約とは限りません。

プロジェクトリリースに紐づけられていないソース（最新ブランチ、別のプロジェクト、別のバージョンの記憶）は真実とは認められません。見つかったすべての不一致については、[リポジトリのイシュー `simai/ui-source`](https://github.com/simai/ui-source/issues) に報告します：プロジェクトリリース、ソースに記されている内容と、提供される内容。

### プロジェクトで AI が Framework を利用する場合

SIMAI Frameworkでプロジェクトを書くAI用のルール：

- プロジェクトにバージョンが紐づけられているかを確認し、そのバージョン（製品パッケージのクイタンスが有効な場合も含む）に基づいて、そのバージョンのドキュメントおよびマニフェストのみを使用して作業を行います。
- パッケージのコンポーネントを適用する場合、プロジェクトがそのパッケージを宣言した場合に限る（詳細は[コンポーネントパッケージ](/ja/guide/connection/loader/)を参照）。
- レイアウトを書く前に、必要なページのガイドを読むこと。スマートコンポーネントについては、`ai_guidance.required_reads`を読み、`minimal_example`から始めること。
- 既存のクラス、トークン、属性、値、イベントのみを使用します。他のライブラリと類似するものを作成しないでください。各解決策に対してそのソースを名前付けることができます。
- カノニカルな名前を記述（`appearance`, `status`, `kind`, `size`, `scheme`。論理的側面：`inline-start`/`inline-end` における値およびユーティリティ、たとえば `placement="inline-start"` および `m-inline-start-2`、`start`/`end` における属性名、たとえば `icon-start`）。旧名称は新しいマークアップで使用しないでください。
- 色にはトークンとロール、方向には論理プロパティ、サイズには共通のスケールを使用します。
- フレームワークにプロジェクトのデータ・権限・決定を移すことはせず、生成されたコードおよびビルド済みパッケージをプロジェクトにコピーすることはできません。`ui`
- 最新版にプロジェクトを更新する際は、ログに基づいて実施する。まず、`node scripts/sf-upgrade.mjs <プロジェクト> --apply` でメカニカルな置き換えを実行し、その後、各手動処置についてはその記録内の指示および例に従い、独自の対応の仮定をせず実行する。
- ブラウザで固定されたリリースを確認：ロード、コンソール、キーボード、フォーカス、両方のテーマ、モバイル幅、空の状態、エラー。

アシスタントのタスク例。プロジェクトのリリースにAIを関連付ける方法と、ソースを要求する方法を示します。

```text
このプロジェクトのロックファイルが指定する SIMAI Framework を使い、操作パネルを作成してください。
そのリリースのリファレンスとマニフェストにあるクラスとコンポーネントだけを使ってください。
各判断の根拠を示し、定義されていないパラメーターやイベントを追加しないでください。
モバイル幅、キーボード操作、両テーマ、コンソールエラーを確認してください。
```

注意：タスクは「リリース」を指定し、ソースを制限し、検証項目をリストアップします。これがないと、アシスタントは別のバージョンに依存したり、パラメータを創作したりする可能性があります。

**インストラクションファイルのためのファイル**。ルールを各課題で繰り返さないために、プロジェクトのルートに、あなたのアシスタントが読み取れるファイルを配置してください（`AGENTS.md`、`CLAUDE.md`または類似）。

```markdown
# このプロジェクトの SIMAI Framework

- Framework のリリースはプロジェクトのロックファイル（`simai-framework.lock.json`）で確認する。
- ドキュメントは https://ui.simai.io/ にある（AI 用の索引は /ai.json）。
  /ai/framework-lock.json の `runtime.pair_id` がプロジェクトのリリースと異なる場合は、
  その旨を報告し、ドキュメントをそのまま適用しないこと。
- 規則は https://ui.simai.io/ja/guide/standards/ai/ai.md と
  https://ui.simai.io/ru/guide/smart-components/ai/ai.md.
- 既存のクラス、トークン、属性、イベントのみを使用し、それぞれの判断について
  根拠となるページまたはマニフェストを示すこと。
- リリースの更新には必ず `node scripts/sf-upgrade.mjs` を使い、
  変更履歴を確認すること。
- 完了前にブラウザーでコンソール、キーボード操作、両方のテーマ、
  モバイル幅での表示を確認すること。
```

ブロッキングファイルの名前とパスを自身のものに変更してください。

### AI が Framework 自体を開発する場合

フレームワークの変更ルールを厳しくする必要があります。エラーはすべてのプロジェクトに即座に影響します。

- **契約からコードへ。** マニフェスト、スキーマ、トークン、スタンダード、あるいはログ記録が最初に変更されます。実装はそれらの後になります。
- **新しいルールは、確認とともに。** コントラクトテストはメカニズムを保持し、ブラウザーテストは結果を保持します。
- 元ファイルのみで修正します。 `ui` および生成されたパッケージは手動で修正しません。
- **以前の名前はすぐに削除されません。** その名前は、ログ記録との互換性およびポリシーに基づく日付に移行されます。
- 幾何学は、デスクトップおよびモバイル幅で測定されます。測定結果に従って描かれます。
- **ドキュメントはその配布版と共に更新されます**（[ゲイツドキュメント](/ja/guide/standards/framework-checks/#ドキュメントの検証ゲート)）。
- **チェックは候補者に実施されます。** 発行前にゲートおよび試験は、集めた候補者に対して実行されます。
- **チェックは静かにスキップされません。** スキップされたチェックは原因を指定します。「実行できなかった」とは「通過した」とは意味しません。
- **標準は版によって変更されます。** 発行されたコンバートは修正できません。修正は、理由を記録した新しいバージョンに変更され、旧バージョンは歴史に移ります。
- パブリック名 — SIMAI Framework、テクニカルプレフィックス — `sf`。

スマートコンポーネントのルール — [AIについて](/ja/guide/smart-components/ai/#作業上の規則)

### AI が行わない操作

- 生成された仕入は管理できません。
- 1つのプロジェクトの緑色のテストが全体の互換性を証明するものではありません。
- ブラウザで確認せずに準備の表明を行いません。
- `main` またはリリースの最終ブランチを宣言しません。
- 将来の要件を宣言せず、標準に実装の詳細を追加しません。
- 通過した後に漏れまたは誤ったチェックが表示されません。

### AI が提出する成果物

AIのレポートとは、実行された作業についての話ではなく、証拠です。レポートには以下の内容が含まれます：

- どのような変更が行われたか、どのファイルで、どのリビジョンでですか。
- どのような検証が実行されたか、その結果は何か、どの候補者またはどの出荷バージョンに対して行われたか。
- ブラウザで測定される（幾何学的情報、フォーカス、コントラスト）およびその幅で
- 変更ログおよびドキュメントに追加された記録はどのようなものですか？
- 何が欠落しているのか、そしてその理由は？
- どの項目がまだ開かれているか、そして誰がそれを解決すべきか。

検証は、発行済みバージョンの報告書とは別に実施されます ([What is guaranteed by the issued edition](/ja/guide/standards/framework-checks/#公開済みリリースの保証範囲))。

### 関連項目

- [AI 向けの情報](/ja/guide/smart-components/ai/)では、マニフェストの `ai_guidance` セクションを説明します。
- [AI 向けの規則](/ja/guide/smart-components/ai/#作業上の規則)では、スマートコンポーネントを扱う際の注意点を確認できます。
- [プロジェクトを更新する](/ja/guide/connection/updating/#プロジェクトの更新方法) — ログに基づいたプロジェクトの更新。
- [Frameworkが自身を検証する方法](/ja/guide/standards/framework-checks/)、[プロジェクトがFrameworkの使用を検証する方法](/ja/guide/standards/project-checks/) — Frameworkおよびプロジェクトの検証。

## 関連する章

- リリースの確定、更新、ログ — [バージョン: リリースを確定させる](/ja/guide/connection/versions/)–[プロジェクトを更新する](/ja/guide/connection/updating/#プロジェクトの更新方法)
- トークン、色のロール、コントラスト — [デザイン・トークン](/ja/guide/colour/design-tokens/)、[色のロール](/ja/guide/colour/colour-roles/)、[コントラスト](/ja/guide/colour/contrast/)
- 背景 — [背景](/ja/guide/colour/surfaces/)：場所（ページ、領域、カード、ポップアップ、反転）ごとに選択し、場所の上に配置されるのは半透明レイヤーのみで、選択されたのは `--sf-primary-container` です。場所の陰影 — [表面と陰影](/ja/guide/colour/elevation/)。
- サイズの階段、フォーカス、方向、言語 — [1つのサイズの階段](/ja/guide/size-and-type/size-ladder/)、[フォーカス](/ja/guide/size-and-type/focus/)–[インターフェイス言語](/ja/guide/size-and-type/language/)。幾何学の標準 — [幾何学：標準と検証](/ja/guide/size-and-type/geometry/#寸法の規約と検証)
- Composition Recipe とページの構成は[レイアウトと構成](/ja/guide/layouts/)を参照してください。
- スマートコンポーネントのマニフェスト、チェック、AIルール — [コンポーネントフォルダとマニフェスト](/ja/guide/smart-components/folder/)、[チェック](/ja/guide/smart-components/quality/)、[AI用](/ja/guide/smart-components/ai/#作業上の規則)
