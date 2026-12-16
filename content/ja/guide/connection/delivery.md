---
title: "配布物とリリース"
description: "ソースからビルド済みファイルが作られる仕組みと、リリース、コミット、npm パッケージの対応関係を説明します。"
---

# 配布物とリリース

プロジェクトに読み込むのは、同一リリースからビルドした配布ファイルです。ここではソースと配布物の違い、リリースとリリース記録の関係、npm パッケージでの配布方法、`main` ブランチではリリースを固定できない理由を説明します。

## ソースとビルド済みファイル

Framework のソースは `ui-source` リポジトリに集約されています。ビルダー `ui-builder` は、指定したリビジョンのソースから配布物を生成します。製品パッケージも同じビルダーを使用し、固定した Framework ソースの上に製品のコンポーネントディレクトリを重ねてビルドします（[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）。

|リポジトリ|それは何ですか|ファイルを格納するルートディレクトリ|
|:---|:---|:---|
| `ui` (Framework) |Core、トークン、ユーティリティ、通常のコンポーネント、スマートコンポーネント、Loader、読み込みルール| `distr/` |

`ui` は**自動生成されるリポジトリ**です。修正はソースに加え、配布物を再ビルドします。プロジェクト内で `distr/` を直接編集しても、次回の更新時に上書きされます。

プロジェクト側にビルダーを用意する必要はありません。配布物の CSS、JavaScript、フォント、JSON は、そのまま静的 Web サーバーや CDN から配信できます。モジュールのスタイルとスクリプトには、Loader が既定で読み込む圧縮版（`<name>.min.css`、`<name>.min.js`）とデバッグ用の可読版（[圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル)）があります。`ui` リポジトリには、圧縮済みファイルの配信に対応したサーバー用に、各ファイルと同じ場所に gzip 版 `.gz` があります。npm パッケージには `.gz` とモジュールの可読版が含まれません（[npm パッケージ](#npm-パッケージ)）。

## リリースとリリース記録

スマートコンポーネントは通常のコンポーネントのクラスで表示を組み立て、Core の基底クラスを使用します（[コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/)）。そのため配布物全体をひとまとめに検証し、**リリース**として配布します。プロジェクトで固定するのは、Core やスマートコンポーネントの個別バージョンではなく、一つのリリースです。

各リリースは `ui` のビルドコミット一つに対応します。リリース ID にはこのコミットの先頭 12 文字を使います。

|対象|リリース `ui-87018fb0417e` での値|
|:---|:---|
|リリース識別子| `ui-87018fb0417e` |
|完全なコミット `ui`（自社配布版、プロジェクトの確定）| `87018fb0417e44798c45131c1a679827e6b441eb` |
|npm パッケージのバージョン `@simai-studio/ui`(CDN アドレス)| `5.20261213.2224` |
|ソースコードのコミット `ui-source`（`framework.lock.json`パッケージ）| `39688984276b8cce34ef32fbf382f658c6909503` |
|コレクションスキャンナーのコミット `ui-builder`| `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
|リリース記録|`contracts/releases/ui-87018fb0417e.lock.json`リポジトリ`ui`に、コミット`27bb15097d45e54650b6782e134a3e1c380eafb2`で追加されました|
|このリリース用に作成された製品パッケージ `pro`|ソース — `simai/ui-pro`、コミット `cfaab360bb397013e3eadec139b60b9d9b9f14e4`（参照：[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）|

**リリース ID は Git タグではありません。** リリースにはタグがないため（リリース記録の `tag` は `null`）、`simai/ui@ui-87018fb0417e` 形式の URL は存在しません。自前で配信する場合は完全なコミット ID、CDN の場合はそのリリースの npm パッケージのバージョンを指定してください（[npm パッケージ](#npm-パッケージ)）。

各リリースごとに`ui/contracts/releases/`に**リリース記録**`ui-<revision>.lock.json`（スケマ`contracts/schema/framework-release-lock.v2.schema.json`）が存在する。その記録には、リリースのリビジョン、各配布物の最終記録を担当したコミット（`distr`および`distr/smart`）、リリースに使用されたソースコードおよびビルドツールのリビジョン、およびアーカイブのハッシュ値が記載される。この記録により、サーバー上のファイルが実際に検証されたリリースであることが証明できる。

**リリース記録はリリースコミットの後に追加されます。** `ui` への次の独立したコミットによって追加されるため、リリースコミットにはまだ `contracts/releases/ui-<revision>.lock.json` がありません。記録は `ui` リポジトリの現在の `main` ブランチから読み取ります。過去のリリース記録も同じ場所にあります。

**リリースの順序**。記録には日付が記載されておらず、識別子はハッシュであり、それらから順序を読み取ることはできません。リリースの順序は、その記録を追加したコミットの順序に一致します。新しいものは先に来ます。

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

記録内の必要なフィールドはどこですか？

|記録フィールド|それは何ですか|
|:---|:---|
| `compatibility_id` |リリース識別子 `ui-<revision>`|
| `runtime_sources.core.commit` |完全なコミット `ui`: これに基づいて配布版を取得し、その時点から npm パッケージのバージョンが導出される|
| `runtime_sources.core.tag` |`null`: リリースにタグが付いていない|
| `runtime_sources.core.runtime_tree` |このコミットのディレクトリ `distr/`のgitツリー識別子|
| `runtime_sources.core.archive_sha256` |アーカイブの SHA-256 ハッシュ値 `git archive --format=tar <commit> distr`|
| `runtime_sources.smart` |同様に`distr/smart/`についても|
| `build_inputs.source.commit` |完全なコミット `ui-source`、そのからビルドが実行されたもの；その確認は `framework.lock.json` パッケージ（参照 [製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）によって行われる。|
| `build_inputs.builder.commit` |コンミット `ui-builder`でビルドが実行された|

**リリースファイルの取得方法**。`distr/`ディレクトリは、リリースの完全なコミットからリポジトリ`simai/ui`から取得され、リリース記録と照合されます。

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# 照合する値: runtime_sources.core.archive_sha256
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# 照合する値: runtime_sources.core.runtime_tree
```

ファイル`VERSION`の番号は、変更リスト内で人間が向き合いやすくなるように助けますが、互換性はリリースIDを定義し、最も大きな番号とは限りません。

**製品パッケージのビルド**にはビルド証明書が付属します。証明書にはパッケージ内の各ファイルのチェックサムと、ビルドおよび検証に使用した Framework のリリースを記載します。パッケージのビルドには、そのリリースと同じ Framework ソースのリビジョンを使います（[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）。

## npm パッケージ

各リリースは npm パッケージ [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) として公開されます。CDN 経由で使う場合は、jsDelivr または unpkg の URL にバージョンを指定すると、そのパッケージ内の任意のファイルを取得できます。

| CDN |リリース `ui-87018fb0417e` の `distr/` ディレクトリの URL|
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

`window.sfPath` にディレクトリの URL を指定します。その中に Core のスタイルシート `core/css/core.css` とスクリプト `core/js/core.js` があります（[読み込み順序](/ja/guide/connection/project-setup/#読み込み順序)）。

**パッケージのバージョン。** バージョンはリリースコミットの UTC 日時から `5.<YYYY><MM><DD>.<HH><mm>` の形式で決まります。末尾の要素の先頭にゼロは付きません。09:05 UTC のコミットなら `905`、15:59 UTC なら `1559` です。リリースを特定するのはコミットで、バージョンは npm 上の参照先です。対応するリリースは、パッケージの `package.json` の `simai` フィールドで確認できます。

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**パッケージの内容。** リリースの `distr/` を含みますが、`ui` リポジトリとは二つの違いがあります。Core（`distr/core/`）には可読版と圧縮版の両方がありますが、ユーティリティ、通常のコンポーネント、スマートコンポーネントのモジュールには圧縮版（`<name>.min.css`、`<name>.min.js`）だけが含まれます。また、`.gz` のコピーは含まれません。Loader は既定で圧縮版を読み込み、デバッグ時も可読版がないモジュールは圧縮版を使うため、ページの動作は同じです。デバッグ用の可読版が必要な場合は `ui` リポジトリの完全な配布物を使います（[圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル)）。`distr/` と同じ場所にある `package-manifest.json` にはリリース、コミット、バージョンのほか、パッケージ内の各ファイルの SHA-256 が `integrity` 属性で使用できる `sha256-…` 形式で記載されています。

**npm にまだ掲載されていないバージョンを CDN にリクエストしないでください。** jsDelivr が `404` の応答をキャッシュすると、パッケージの公開後もその URL からファイルを取得できません。まず `npm view @simai-studio/ui versions` で公開済みのバージョンを確認してください。

配布物を自前で配信する場合は、`simai/ui` リポジトリの完全なリリースコミット ID を指定して取得します。可読版と `.gz` を含む `distr/` 全体が手に入ります（[CDN とセルフホスティング](/ja/guide/connection/project-setup/#cdn-とセルフホスティング)）。

## パッケージとリリースの対応

SIMAI Pro パッケージは特定の Framework リリース用にビルドされます。対応関係は[releases.json](https://github.com/simai/ui-pro/releases/download/package-index/releases.json)で確認できます。`by_framework` ではリリースごとに対応パッケージを新しい順に掲載しています。`packages` では `1.20261030.1242` 形式のバージョンから新旧を判別できます。パッケージの固定には `pro-<12>` のコードを使います。バージョンは対応表を読みやすくするためのものです。

## なぜ `main` と `latest` ではリリースを固定できないのか

`main` ブランチと `latest` の URL は、その時点のリポジトリの内容を指します。明日も同じ内容である保証はありません。`main` を参照するプロジェクトでは、そのプロジェクト向けにリリースされず、そのページと一緒に検証されてもいないビルドに、気付かないうちに切り替わるおそれがあります。

本番プロジェクトでは必ず Framework の参照先を特定のリリースに固定します。自前で配信する場合は完全なコミット ID、CDN の場合は npm パッケージの厳密なバージョンを使います。npm の `latest` タグではリリースを固定できません。製品パッケージを使う場合は、そのビルド証明書でも同じ Framework リリースを指定します。
