---
title: "Framework の構成"
description: "ソース、配布物、リリース、製品のパッケージ、Loader、ドキュメントの関係を説明します。"
---

# Framework の構成

Framework を構成するソース、配布物、リリース、製品のコンポーネントパッケージ、Loader、ドキュメントの関係を説明します。

## ソースと配布物

Framework は一元管理されたソースから開発し、利用するプロジェクトにはビルド済みの配布物を提供します。

|リポジトリ|役割|手作業で編集するか|
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) |Core、Loader、ユーティリティ、コンポーネント、スマートコンポーネント、ホストのポート、その契約とテストのソース|はい。変更はここで行います|
| [`simai/ui-builder`](https://github.com/simai/ui-builder) |ソースから配布物とパッケージを再現可能にビルドするツール `sf-build`（[`sf-build` によるパッケージのビルド](#sf-buildによるパッケージのビルド)）|はい|
| [`simai/ui`](https://github.com/simai/ui) |Framework の配布物。Core、Loader、ユーティリティ、コンポーネント、スマートコンポーネント、読み込みルール（`distr/` ディレクトリ）|いいえ。自動生成されます|
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) |CDN から読み込めるリリースの npm パッケージ。Core はすべての形式を、モジュールは圧縮版のみを収録（[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)）|いいえ。`ui`から公開されます|
| [`simai/ui-doc`](https://github.com/simai/ui-doc) |公開ドキュメント|はい|

配布物 `ui` には、ページに必要なものがすべて含まれます。**Core**（`distr/core`）には基本スタイル、トークン、テーマ、Loader、スマートコンポーネントの共通基盤（`core/js/smart-base.js`）があります。共通基盤はページごとに一度だけ読み込みます。同じ配布物にユーティリティ（`distr/utility`）、コンポーネント（`distr/component`）、読み込みルール（`distr/rule`）、スマートコンポーネント（`distr/smart`）も含まれます。スマートコンポーネントの動作には Core が必要です。

`ui` は必ずソースから生成します。手で編集しても次のビルドで上書きされます。

`ui` の各リリースは npm パッケージ `@simai-studio/ui` としても公開します。パッケージのバージョンはリリースコミットの時刻から決まり、そのリリースからコミットを特定できます（[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)）。

一つの製品に固有のスマートコンポーネントは、これらのリポジトリには含めず、製品側で管理・配布します（[製品のコンポーネントパッケージ](#製品のコンポーネントパッケージ)）。

## リリース

配布物 `ui` は**リリース**単位で公開します。リリースとは、コア、ユーティリティ、コンポーネント、スマートコンポーネントをまとめて検証した一つのビルドです。識別子は `ui-<revision>` の形式で、リビジョンには `ui` のビルドコミットの先頭 12 文字が入ります。リリース記録は `contracts/releases/ui-<revision>.lock.json` です。識別子は Git タグではありません。URL やプロジェクトのバージョン固定にはリリース記録の完全なコミットハッシュを使います（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）。

プロジェクトはリリース全体を固定します。`main` ブランチや `latest` は予告なく更新されるため、リリースの指定には使えません。[配布物とは](/ja/guide/connection/delivery/)、[リリースの固定方法](/ja/guide/connection/versions/)、[プロジェクトの更新方法](/ja/guide/connection/updating/#プロジェクトの更新方法)を参照してください。

## 製品のコンポーネントパッケージ

**コンポーネントは提供元が管理します。** Framework 本体には汎用コンポーネントを収録します。複数の SIMAI 製品で使う管理画面や会話用のスマートコンポーネントは、公開リポジトリ `simai/ui-pro`（SIMAI Pro）で管理し、ビルド済みの**製品パッケージ**として提供します。現行の `pro` は、管理用の `sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu`、会話用の `sf-chat-window`、`sf-thread-list`、`sf-message-log`、`sf-chat-message`、`sf-chat-composer`、`sf-chat-interlocutor`、メールエディター用の `sf-mail-*` と `sf-content-editor` を含みます。各要素の詳細はスマートコンポーネントリファレンスを参照してください。変更確認用の `sf-confirm-change` は Framework 本体に含まれます。パッケージのソースは公開リポジトリ `simai/ui-pro` の `components` フォルダーです。ライセンスは PolyForm Small Business 1.0.0 または PolyForm Noncommercial 1.0.0 から選択できます。SIMAI の商用ライセンスは個別に申請できます。Larena に含まれる場合は Larena のライセンスが適用されます。パッケージは `simai.component-package` 標準（[コンポーネントパッケージ（`simai.component-package`）](/ja/guide/standards/map/#コンポーネントパッケージ-simai-component-package)）に準拠し、公開されている拡張ポイントだけを使います（[基本原則](/ja/guide/introduction/principles/)の第 8 項）。現行の標準 1.1.1 はマニフェストスキーマ 2.5.0 を指定します。旧版 1.0.0 ではスキーマ 2.2.0 を指定していましたが、要件は共通です。

旧パッケージ名は `larena` です。2027-01-01 までは、Loader は `SF_BOOT_CONFIG.packages.larena` を `pro` の宣言として受け付け、同じベース URL とルールを使用します。この宣言の使用は `SF.deprecations` に記録されます。同じビルドはリポジトリ `simai/larena-ui` の `larena-<12>` リリースから旧名でも取得できます。

製品パッケージの構成と仕組みを見ていきましょう。

- **ソースの配置。** 製品の UI リポジトリのルートまたは任意のサブフォルダーに置きます。構成は Framework のソースと共通です。`src/smart/<folder>/` の下にコンポーネントごとのフォルダーを作り、エントリーポイント `index.js`、読み込みルール `rule.js`、マニフェスト `smart.manifest.json`、テンプレートとスタイルを置きます（[コンポーネントのフォルダー](/ja/guide/smart-components/folder/#コンポーネントごとのフォルダー)）。`tests/` にはパッケージのテストを置きます。ビルド時にパッケージフォルダーから使われるのは `src/`、`tests/`、`docs/` だけです。コンポーネントが一つの場合の全体像は次のとおりです。

  ```text
  acme-ui/
    framework.lock.json              パッケージが使用する Framework のリビジョン
    sf-build.config.json             ビルド設定
    src/smart/acme-counter/
      index.js                       コンポーネントのクラス
      rule.js                        読み込みルール
      smart.manifest.json            マニフェスト
      js/templates/default.js        組み込みテンプレート
      js/templates/default.css       テンプレートのスタイル
    tests/acme-counter.test.mjs      パッケージのテスト
  ```

  各ファイルの内容は、このページの後半と[コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/)で説明します。[フォルダー構成の詳細](/ja/guide/smart-components/folder/)も参照してください。
- **インポートとスタイル。** 製品側のコンポーネントも Framework のコンポーネントと同様に、相対パスでモジュールをインポートします。基本クラスは `smart-base` のデフォルトエクスポートで、それ以外は名前付きエクスポートです。

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  `import {SfBaseElement} from '../../core/js/smart-base'` という書き方ではビルドは通りますが、クラスが定義されず、要素は登録されません。ビルド時にパッケージを Framework のソースに重ねるため、相対パスが解決されます。`lit` とそのディレクティブ、`smart-base`、`page-language`、`position`、`control-spacing` はコンポーネントのファイルに含めません。ページ上で[スマートコンポーネントの共通基盤](/ja/guide/connection/loader/#スマートコンポーネントの共通基盤)から取得します。それ以外のインポートはコンポーネントにまとめられます。

  スタイルはテンプレートと同じ場所（`js/templates/default.css`）に置き、テンプレートから `import './default.css'` で読み込み、ルールに `css: true` を宣言します。ビルド結果は `<folder>/css/<folder>.css` です。Framework のスマートコンポーネントと同様に、外観は `@layer sf.components`、状態は `@layer sf.states` のカスケードレイヤーに記述します（[カスケードレイヤー](/ja/guide/colour/cascade-layers/)）。
- **依存するリビジョン。** パッケージのルートにある `framework.lock.json` で Framework のソースを固定します。基本クラス、ヘルパーモジュール、フィールドのレンダラーはそのリビジョンのものを使用します。パッケージは機能を追加できますが、Framework のファイルは置き換えられません。

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "39688984276b8cce34ef32fbf382f658c6909503"
    }
  }
  ```

  `schema` は例と完全に一致する文字列、`source.repository` は常に `simai/ui-source` です。`source.revision` には対象リリースをビルドしたソースの完全なコミットハッシュを指定します（リリース記録の `build_inputs.source.commit`。[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)を参照。例はリリース `ui-87018fb0417e`）。`package` は任意です。指定する場合はビルドのパッケージ名に合わせます。その他のフィールドは読み取られません。
- **コンポーネントのルール。** `src/smart/<folder>/rule.js` には `cl-<folder>` というルールを一つだけ、データとして記述します。正規表現、関数、`package` フィールドは使いません。

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  `relation` には、このコンポーネントが描画する Framework の部品をすべて挙げます。スマートコンポーネントならタグ `<sf-icon>` に対応する `cl-icons`、通常のコンポーネントならテンプレート内の `sf-button` に対応する `buttons`、クラス `sf-icon` に対応する `icons` などです。ルール名はリリースの `distr/rule/rule.json` 内の `name` フィールドで確認できます。依存関係を省くと、同じ部品が既にあるページでしかスタイルが読み込まれず、空のページではパッケージのボタンにスタイルが適用されません。

  依存関係が抜けていると `sf-build package` と `sf-build verify package` が警告します。テンプレートのタグ、`createElement` や `SF.create` で作成する要素、`component: {type: …}` の記述を調べ、追加すべきルールを示します。`SF.Loader.ensureSmartElementLoaded` で自ら読み込む要素は対象外です。警告が出てもビルドは続行します。

  これらのファイルからパッケージ共通のルールファイルが生成されます（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。
- **要素名。** 新しい要素には提供元の接頭辞を付けます。`sf-` は使いません。例は `shop-catalog` で、`sf-catalog` ではありません。Loader はパッケージのルールに記載されたタグを読み込みます。`sf-` で始まらないタグを登録できるのはパッケージのルールだけです。Framework から移管した要素は `sf-` 付きの名前を維持します（[コンポーネントパッケージ（`simai.component-package`）](/ja/guide/standards/map/#コンポーネントパッケージ-simai-component-package)）。このため `pro` には `sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu` があります。フォルダー名も提供元の接頭辞を含むタグ名（`acme-counter`）と一致させます。ルール名はフォルダーに由来する `cl-acme-counter` となり、Framework のルールと衝突しません。
- **テスト。** `sf-build` はパッケージのテストを実行しません。利用前に、固定したリビジョンと実際のビルドを対象に自動テストとブラウザーでの確認を行います。作業ディレクトリの `wave-1/overlay` には、Framework のソースにパッケージの `src/`、`tests/`、`docs/` を重ねたツリーがあります。`--workspace` と `--keep-workspace` でこれを保持できます（[`sf-build` によるパッケージのビルド](#sf-buildによるパッケージのビルド)）。パッケージのテストでは Framework と同じパスを参照します。Node.js 標準のテストランナー向けに `tests/*.test.mjs` ファイルを作成します。`wave-1/overlay` の `tests/` には Framework のテストもあるため、ファイル名の共通部分を使って `node --test tests/acme-*.test.mjs` のように対象を明示します。同じツリーで `node scripts/sf-contract.mjs build` を実行し、終了コード 0 ならすべてのマニフェストがスキーマに適合しています。`wave-1/overlay` にはビルド時に依存関係がインストールされているので、テストや `sf-contract` のために再インストールする必要はありません。最小のテスト例ではマニフェストを確認します。

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter declares its tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```
- **ビルド方法。** `ui-builder` リポジトリの `sf-build` は、固定した Framework ソースにパッケージフォルダーを重ねて 2 回ビルドします（[`sf-build` によるパッケージのビルド](#sf-buildによるパッケージのビルド)）。結果はバイト単位で一致する必要があります。出力は `smart/` ディレクトリです。コンポーネントごとに `<folder>/js/<folder>.js` と、スタイルがある場合は `<folder>/css/<folder>.css`、Loader が既定で使う圧縮版 `.min.js` と `.min.css` が生成されます。パッケージのルールファイルは `rule.js` です。これらはビルド時に作成し、直接編集しません。
- **配布方法。** 製品はビルド済みの `smart/` ディレクトリを、そのビルドに使用した Framework リリースと一緒に配布します。ビルド専用の別リポジトリは設けず、生成物も Git にはコミットしません。`pro` のビルドは Larena の配布物、またはソースを管理する `simai/ui-pro` リポジトリのリリースから取得できます。対応する Framework リリースは証明書にあります（[ビルド済みの `pro` パッケージ](#ビルド済みの-pro-パッケージ)）。ページでは製品名を使って `SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}` で宣言します。ルールファイル `<base>/rule.js` は Loader が読み込みます（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。`base` はデプロイ時に設定します。スクリプトが `smart/` を証明書に記されたリビジョンを含むパス（`package_source.revision`）に配置し、そのパスをページ設定または `SF_BOOT_CONFIG` を出力するテンプレートに書き込むことで、パスと証明書を一緒に更新できます。
- **ビルド証明書。** ビルドごとに発行され、プロジェクトはこの証明書を使ってパッケージを固定します。各フィールドは下表を参照してください。
- **ライセンス。** パッケージのコンポーネントには製品のライセンスが適用されます。Framework（`ui`）は Apache 2.0 で配布します（[基本原則](/ja/guide/introduction/principles/)）。

**パッケージのビルド証明書**は `package-receipt.json` です。形式名 `simai.framework.product-package-receipt` は `schema` ではなく `schema_id` に、メジャーバージョンは `schema_version` に記録します。ビルド対象、基盤、使用ツール、結果を確認できます。

|フィールド|内容|
|:---|:---|
| `package` |パッケージ名|
| `loader` |ページでの宣言方法。設定 `SF_BOOT_CONFIG.packages.<name>.base`、ディレクトリ `smart`、ルールファイル `smart/rule.js`|
| `package_source` |パッケージのリポジトリ、リビジョン、フォルダーのパス、その Git ツリー|
| `licence` |パッケージのライセンス `{ref}`。ビルドしたリビジョンの `package.json` 内の `license` フィールドにある SPDX 識別子、`LicenseRef-…` または SPDX 式。`pro` では `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`。パッケージに `package.json` または `license` がない場合や、`UNLICENSED` を指定している場合は証明書を発行しません|
| `framework` |Framework ソースのリビジョンと、それを基にビルドしたリリース `ui-<revision>`（該当するリリースがなければ `null`）|
| `builder` |ビルダーのリビジョンと、作業ツリーに未コミットの変更があるかどうか|
| `node` |ビルドに使用した Node.js のバージョン|
| `output` |ファイル数、全ファイル一覧のチェックサム（`manifest_sha256`）、アーカイブ `package-<name>.tar` の名前とチェックサム（`archive_sha256`）|
| `required_files` |必須ファイル（ルールファイル、各コンポーネントのスクリプト、およびルールで宣言したスタイル）の SHA-256 とサイズ|
| `inventory` |コンポーネント数とルール数。各タグのルール、フォルダー、JS・CSS の有無、依存関係|
| `package_reference` |Framework リリース内のパッケージ情報との照合結果 `{path, release, status}`。`status` は `agrees`、`absent`、`no-release`、`not-checked` のいずれか。リリースにまだ情報がない新しいパッケージでは `absent` が通常で、ビルドは警告のみで続行します|
| `files` |SHA-256 および各パッケージファイルのサイズ|
| `claims` |`production_ready: false`。証明書は本番運用への適合性を保証しません|

`sf-build package` はパッケージを 2 回ビルドし、証明書を作成します。出力先にはビルド済みの `smart/` ディレクトリ、`package-receipt.json`、決定論的に生成されたアーカイブ `package-<name>.tar` が入ります（[`sf-build` によるパッケージのビルド](#sf-buildによるパッケージのビルド)）。

確認するポイント

- 検証を通過し、2 回のビルドがバイト単位で一致したときにだけ証明書を発行します。
- `--ui` を指定すると、パッケージのルールの依存先がすべてパッケージまたはリリースに存在することと、タグが Framework と重複しないことも確認します。リリースにパッケージ情報（`distr/core/contracts/packages/<name>.package.json`）があればルールと照合します。情報がない場合は警告だけが出ます。
- Framework リリースとパッケージは一緒に固定します（[リリースの固定方法](/ja/guide/connection/versions/)）。プロジェクトは証明書の `package`、`package_source.revision`、`framework.release`、`output.manifest_sha256`（または `output.archive_sha256`）と `required_files` のチェックサムを記録し、サーバーが配信するファイルと照合します。
- 新しいリリースへの移行では、まず Framework のリリースを待ち、パッケージの `framework.lock.json` をそのソースリビジョンに変更します。パッケージのテストを実行し、再ビルドして新しい証明書を取得します。

ホストのポートと適合テスト、フィールドのレンダラー、コンポジションエディターの部品は Framework に残ります。製品コンポーネントは公開ポート経由でデータを扱うため、アプリケーションは公開契約に沿ってホストを実装・検証できます（[ポート](/ja/guide/smart-components/data/#ポート)、[ポートと適合テスト](/ja/guide/standards/ports/)）。

### `sf-build`によるパッケージのビルド

**`sf-build`** は Framework とコンポーネントパッケージのビルドツールです。`ui-builder` リポジトリに CLI（`bin/sf-build.js`）と Node API（`libs/api.js`）があります。CLI は引数を解析して同じ API を呼び出すため、どちらを使っても結果は同じです。

**アクセス。** `ui-builder` と `ui-source` のリポジトリは公開され、配布物 `ui` と同じ Apache 2.0 ライセンスを使用します。ビルドには両方の作業コピーが必要です（後述の「実行条件」）。公開ソースから再現できるのは `ui-82fc0ba882ba` 以降のリリースで、そのリビジョンは `simai/ui-source` にあります。それ以前のリビジョンは非公開の履歴アーカイブにあり、利用するには Framework チームからアクセス権を取得する必要があります。

`sf-build` はパッケージの構成、ルール、再現性、ビルド証明書を検証します。コンポーネントのマニフェストが標準指定のスキーマ 2.5.0 に準拠するかは、パッケージのテストで検証してください（要件 `manifest-conforms`。[コンポーネントパッケージ（`simai.component-package`）](/ja/guide/standards/map/#コンポーネントパッケージ-simai-component-package)を参照）。

**コマンド**

|コマンド|処理|`--out`の出力|
|:---|:---|:---|
| `sf-build package` |`framework.lock.json` が固定した Framework のソースにパッケージを重ねて 2 回ビルドし、結果を比較して証明書を発行する|`smart/…`, `package-receipt.json`, `package-<name>.tar`|
| `sf-build framework` |`ui-source` の作業コピーから Core、コンポーネント、ユーティリティ、スマートコンポーネントを 2 回ビルドし、結果を比較する|`core/`、`component/`、`utility/`、`smart/`および報告書`build-report.json`|
| `sf-build verify package`, `sf-build verify framework` |2 回のビルドと結果の比較のみ|出力なし。`--workspace` を指定すると両方のビルドを保持する|
| `sf-build receipt --report <report.json>` |検証済みのビルドのレポートに基づき、パッケージの証明書を発行する|`--out` を指定すると `sf-build package` と同じ出力|

`sf-build --help`ではすべてのパラメータが記載されている。その中で主要なものは：`--config`、`--name`、`--package-root`、`--package-revision`、`--package-repository`、`--ui-source`、`--ui`、`--out`、`--replace-out`、`--workspace`、`--keep-workspace`、`--json`。

**設定ファイル `sf-build.config.json`**

製品はパッケージフォルダの近くまたはリポジトリのルートにファイル `sf-build.config.json`（フォーマット `simai.sf-build.config`、スキーマファイル `schemas/sf-build.config.v1.schema.json` は `ui-builder` に存在）を保持します。例として、フォルダ `resources/ui` からパッケージ `acme` をビルドします。

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

|フィールド|必須|設定内容|
|:---|:---|:---|
| `schema` |はい|例に示す形式名 `simai.sf-build.config` とバージョン識別子。[名前とバージョン](/ja/guide/standards/map/#名前とバージョン)を参照してください。|
| `package.name` |はい|パッケージ名。`SF_BOOT_CONFIG.packages` のキーであり、ルールファイルが登録する名前。英小文字で始め、英小文字・数字・ハイフンを使用する|
| `package.kind` |はい|パッケージの種類：`components` — コンポーネントパッケージ|
| `package.path` |いいえ|パッケージフォルダー（`framework.lock.json` と `src/smart/<folder>/` を含む）。既定値は設定ファイルのディレクトリ|
| `package.revision` |いいえ|ビルドするパッケージリポジトリのコミット。既定値は `HEAD`。ビルドが読み込むのはコミット済みのファイルで、作業ツリーの変更は含みません|
| `package.repository` |いいえ|証明書に記録するリポジトリ ID。例は `simai/acme`。既定では GitHub のリモート `origin` から取得する|
| `framework.source` |いいえ|パッケージの `framework.lock.json` に指定したリビジョンを含む `ui-source` の作業コピー|
| `framework.ui` |いいえ|`ui` の作業コピー。証明書には固定したリビジョンから作ったリリースが記録され、そのリリースとの照合が行われます。作業ツリーのリリース記録を検索するため、記録が既に存在するコミット（現在の `main` ブランチ）を使用します（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）。|
| `out` |いいえ|出力ディレクトリ|
| `workspace` |いいえ|2 回のビルドで使う作業ディレクトリ。実行ごとに新しい場所を指定し、`ui-builder`、パッケージリポジトリ、`ui-source` の外に置きます。既定では一時ディレクトリです|

設定ファイルのルール

- スキーマにないフィールドを追加すると、設定ファイルは拒否されます。
- 相対パスは設定ファイルのあるディレクトリを基準に解決します。
- CLI または API の引数、環境変数（`SF_BUILD_UI_SOURCE`、`SF_BUILD_UI`）、設定ファイルの順で優先します。ビルドサーバーではファイルを書き換えずに作業コピーを指定できます。
- `--config` を省略した場合、`package` と `verify package` はカレントディレクトリに `sf-build.config.json` があれば使用します。

**出力ディレクトリ `--out`**

`--out` または `out` フィールドで出力先を指定します。パッケージの出力は次のとおりです。

- `smart/` にはビルド済みコンポーネント（`smart/<folder>/js/<folder>.js`、`smart/<folder>/css/<folder>.css`）とルールファイル `smart/rule.js` が入ります。ページはこのディレクトリを `SF_BOOT_CONFIG.packages.<name>.base` に指定します（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。
- `package-receipt.json` は[製品パッケージの証明書](#製品のコンポーネントパッケージ)です。
- `package-<name>.tar` は同じビルドの決定論的なアーカイブです。

出力ディレクトリのルール

- 指定先に隣接する一時ディレクトリで結果を作成し、証明書のチェックサムと照合してから `--out` に配置します。
- 空でない `--out` を置き換えるには `--replace-out` を指定する必要があります。さらに、`sf-build` が生成した `package-receipt.json` または `build-report.json` が対象ディレクトリに必要です。`sf-build` が作成していないディレクトリは削除しません。
- `--out` はビルダー、パッケージフォルダー、`ui-source` の作業コピーを含むことができず、ビルドの作業ディレクトリ内にも置けません。
- 作業ディレクトリ `--workspace` はまだ存在しないパスを指定し、`ui-builder`、パッケージリポジトリ全体、`ui-source` の外に置きます。ソースの隣の `build/` のようにリポジトリ内を指定すると、コード `2`（`USAGE`）とメッセージ `workspace root must be outside the builder, the package repository and ui-source` で拒否されます。
- `sf-build package` には `--out` または `--workspace` が必要です。`--out` を指定しなければ、ビルドと証明書は作業ディレクトリに残ります。
- `--out` に結果を保存して正常終了すると一時作業ディレクトリを削除します。エラー時には原因を調べられるよう保持します。

**結果 `--json`**

`--json` を指定すると、標準出力に `simai.sf-build.result` 形式の JSON ドキュメントが一つ出力されます。Node API は同じ内容のオブジェクトを返します。`--json` を省略すると、進捗を標準エラー出力に、最後に短い結果を出力します。

|フィールド|呼び出し側での扱い|
|:---|:---|
| `status` |`PASS` または `FAIL`。成否の判定にはこの値を使う|
| `exit_code` |終了コード（下表）|
| `error` |成功時は `null`、失敗時は理由を表す `{code, message}`|
| `out.runtime` |`<out>/smart` のパス。製品はこのディレクトリを `SF_BOOT_CONFIG.packages.<name>.base` として配信する|
| `out.receipt` |`<out>/package-receipt.json` のパス。製品はこの証明書を固定する|
| `out.archive` |アーカイブへのパス `package-<name>.tar`|
| `output.manifest_sha256`, `output.archive_sha256` |ファイル一覧とアーカイブのチェックサム。証明書に記録した値と同じ|
| `framework.release` |固定したソースリビジョンからビルドした Framework リリース。特定できない場合は `null`|
| `package_reference` |リリース内のパッケージ情報との照合結果（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）|
| `warnings` |ビルドを停止させなかった警告|

**終了コード**

|コード|状況| `error.code` |
|:---|:---|:---|
| `0` |ビルドが成功し、2 回の結果が一致。証明書を発行し、出力を受理| — |
| `1` |ビルド失敗、または 2 回の結果が不一致| `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` |パラメータ、設定ファイルまたは出力ディレクトリのエラー| `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` |リリースとの不一致により、証明書がパッケージを拒否| `RECEIPT_REFUSED` |
| `4` |環境が一致しません| `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**Node API**

`<ui-builder>/libs/api.js` は関数 `buildPackage`、`verifyPackage`、`buildFramework`、`verifyFramework`、`writeReceipt`、`loadConfig`、`validateConfig` と、`EXIT_CODES`、`RESULT_SCHEMA`、`SfBuildError` をエクスポートします。CLI 引数に対応するパラメーターはキャメルケースで指定します（`packageRoot`、`packageRevision`、`packageRepository`、`uiSource`、`ui`、`out`、`replaceOut`、`workspace`、`keepWorkspace`）。さらに `config`、`cwd`（相対パスの基準）、`env`、`onProgress(message)` も指定できます。以下は Node.js の製品ビルドスクリプト（ES モジュール、`build-ui.mjs` ファイル）からの呼び出し例です。

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

ビルド失敗、証明書の拒否、引数エラーなど想定内の失敗では、関数は例外を投げず `status: "FAIL"` を含むオブジェクトを返します。呼び出し側のビルドは `status` を確認してください。

**製品のビルドから `sf-build` を呼び出す方法**

製品のビルドから `sf-build` を呼び出す方法は二つあります。

- ビルドスクリプトから、`sf-build.config.json` のあるディレクトリで `node <ui-builder>/bin/sf-build.js package --replace-out --json` を実行し、標準出力を JSON として読み取ります。
- Node.js からは、上の例のように `buildPackage` を呼び出します。

ビルドに成功したら、証明書が指定する Framework リリースと一緒に `out.runtime` ディレクトリを配信し、`SF_BOOT_CONFIG.packages.<name>.base` で参照します。`out.receipt` の証明書もリリースとともに固定します（[リリースの固定方法](/ja/guide/connection/versions/)）。

**実行条件**

- `sf-build` は `ui-builder` の作業コピーから実行します。`git clone` で取得するか、手元にあるコピーを使用して `yarn install --frozen-lockfile` を実行してください。レポートにはビルダーのコミットが記録されます。`.git` がないコピーは `BUILDER_NOT_A_CHECKOUT` で拒否されます。
- ビルダーもリリースと同様に固定します。Framework リリースに使用した `ui-builder` のコミットはリリース記録の `build_inputs.builder.commit` にあります（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）。そのリリース用のパッケージは、同じコミットまたはそれより新しいコミットでビルドします。証明書には `builder` として記録されます。
- Node.js 20.19.0 以上と `git` が必要です。
- 証明書を発行する `python3` は `package`、`receipt` の両コマンドで必要です。
- `ui-source` の作業コピーに、パッケージの `framework.lock.json` が固定したリビジョンが必要です。場所は `--ui-source`、`SF_BUILD_UI_SOURCE`、または `framework.source` で指定します。
- 2 回のビルドでそれぞれビルダーの固定済み依存関係をインストールするため、Yarn キャッシュまたはネットワーク接続が必要です。

#### テーマパッケージ

`sf-build` は、コンポーネントパッケージのほか、サイトや製品の独自の配色をまとめたテーマパッケージも作成します。Framework の標準テーマと同じ方法で色を算出します。テーマパッケージのフォルダーには次の二つのファイルを置きます。

- `framework.lock.json` は、コンポーネントパッケージと同様に `ui-source` のリビジョンを固定します。そのリビジョンのテーマ生成ルールを使います。
- `theme.json` には `{"schema": "simai.framework.theme-source", "schema_version": 1}` を記述し、`color`（`#rgb` または `#rrggbb`）もしくは `hue` と `chroma` の組を指定します。`selector`（既定は `:root`）と `palettes` は任意です。各パレット（`primary`、`secondary`、`tertiary`、`neutral`、`error`、`warning`、`success`、`info`）に独自の `{hue, chroma}` を指定できます。

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

固定したリビジョンの `src/core/js/theme-palette.js` が、[ブランドカラーの入力欄](/ja/smart/forms/color/#コードでテーマを扱う)と同じ方法で配色を算出します。2 回ビルドし、その出力をバイト単位で比較します。`--out` には次のファイルが生成されます。

|ファイル|内容|
|:---|:---|
| `theme/theme.css` |`selector` に対してテーマ変数を定義する一つの CSS ルール|
| `theme/theme.json` |テーマ全体: すべてのパレットとそのトーン|
| `theme-receipt.json` |ビルドの入力と各ファイルのハッシュを記録した証明書 `simai.framework.theme-receipt`|

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

パッケージの種類は `--kind theme` または `sf-build.config.json` 内の `package.kind: "theme"` で指定します。プロジェクトは `core.css` の後に `theme/theme.css` を読み込みます。

#### ビルド済みの `pro` パッケージ

`pro` の各ビルドは公開リポジトリ [`simai/ui-pro`](https://github.com/simai/ui-pro/releases)のリリースとして配布します。名前は `pro-` とパッケージコミットの先頭 12 文字を連結したものです。リリースにはアーカイブ `package-pro.tar`、その SHA-256 を収めた `package-pro.tar.sha256`、対応する Framework リリースを示す証明書 `package-receipt.json` が含まれます。証明書の `framework.release` がプロジェクトのリリースと一致するものを選び、次のように取得します。

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

`gh` を使わない場合は `https://github.com/simai/ui-pro/releases/download/<release>/<file>` から同じファイルを取得できます。アーカイブを展開すると `smart/` ディレクトリが作成されるので、その URL をページ側で `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}` のように宣言します。SHA-256 が一致しない場合は展開しないでください。

同じ条件で `sf-build package` を実行すると、公開版とバイト単位で一致し、SHA-256 も同じアーカイブが得られます。公開リポジトリは三つともリビジョンを固定します。ビルダーは `simai/ui-builder`（依存関係とコマンドは [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product)）、Framework ソースは `simai/ui-source`（パッケージの `components/framework.lock.json` に記されたリビジョン。このリリースでは `39688984276b8cce34ef32fbf382f658c6909503`）、パッケージソースは `simai/ui-pro` です。以下は `ui-87018fb0417e` の再現例です。`<ui-builder>`、`<ui-source>`、`<ui>` は各作業コピーのパスで、`<ui>` には現在の `main` ブランチを使います。

1. **ビルド。** パッケージのフォルダーはリポジトリ `simai/ui-pro` の `components` です。対象リリース用のパッケージをビルドしたコミットを指定します。これは `components` を最後に変更したコミットで、パッケージ証明書の `package_source.revision` に記録されています（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）。

   ビルダーは証明書のビルダー欄に記録されたコミットに固定します。Framework リリースに使用したビルダーより新しい場合もあります。このパッケージでは `git -C <ui-builder> checkout 3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` を実行します。

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **証明書の確認。** コマンドが終了コード `0` と `status: "PASS"` を返すことを確認します。`build/pro/package-receipt.json` の `framework.release` が `ui-87018fb0417e`、`package_source.revision` が手順 1 のコミット、`package_reference.status` が `agrees` であることを確認します。
3. **読み込み。** `build/pro/smart` ディレクトリをプロジェクトの公開フォルダー内に、コミットを含むパス（例： `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`）で配置し、`core.js` より前に次のように宣言します。

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   このビルドの証明書から `output.manifest_sha256` をプロジェクトのロックファイルに転記します（[バージョン](/ja/guide/connection/versions/)）。

## Loader

**Loader** は `core.js` で読み込まれる Core のモジュールです。個別のスクリプトを追加する必要はありません。起動後は `SF.Loader` として利用でき、次の処理を行います。

- 配布物の読み込みルールに従い、ページ内のユーティリティとコンポーネントのクラス、スマートコンポーネントのタグを検出します。
- 必要なモジュールだけを既定では圧縮版で読み込みます。`sf-button` クラスがあればボタンコンポーネントを、`<sf-button>` タグがあればスマートボタン、その依存関係、スマートコンポーネントの共通基盤を取得します。
- ページを監視し、サーバーの応答など、その後に出現した内容を読み込みます。

Loader は `core.js` より前に設定したグローバル変数 `window.sfPath` からファイルの場所（配布物の `distr/`）を特定します。変数を省略するとコアスクリプトの URL を使います。スマートコンポーネントは `<sfPath>/smart/` から読み込みます。`window.SF_BOOT_CONFIG` は読み込み動作や製品パッケージの宣言に使います（[製品のコンポーネントパッケージ](#製品のコンポーネントパッケージ)）。設定と既定値は[グローバル設定](/ja/guide/connection/project-setup/#グローバル設定)、モジュールの検出と読み込みは [Loader の仕組み](/ja/guide/connection/loader/)、パッケージは[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)を参照してください。

## ドキュメント

**ドキュメント**（`ui-doc`）は、ガイドと、ユーティリティ・コンポーネント・スマートコンポーネントの三つのリファレンスから構成されます。ガイドは使い方を、リファレンスは正確なクラス名、設定、イベントを説明します。対象の配布リリースを固定し、ページの記述とコードの差異を検証します。AI 向けに機械可読のインデックス `ai.json` と各ページの Markdown 版も公開しています。
