---
title: "プロジェクトへの導入"
description: "配布物の配置、スタイルとスクリプトの読み込み順序、グローバル設定、導入後の確認方法を説明します。"
---

# プロジェクトへの導入

Framework を導入するには、ページテンプレートにタグを追加し、Core の読み込み前にグローバル設定を指定します。ここでは読み込み順序、各設定の役割、Framework が提供するコンポーネントとプロジェクト独自のコンポーネントの使い分けを説明します。

## プロジェクトへの導入

### 配布物の構成

`distr/` は次の 5 つの主要ディレクトリで構成されています。

```text
distr/
├── core/       コア: core.css, core.js そしてその部分、総合的な基盤
│               スマートコンポーネント smart-base.js, フォント、コントラクト
├── utility/    ユーティリティモジュール（モジュールとブレークポイントごとにディレクトリを分ける）
├── component/  通常のコンポーネント（コンポーネント単位のディレクトリ）
├── rule/       読み込みルールのレジストリ (rule.json)
└── smart/      スマートコンポーネント（コンポーネント単位のディレクトリ）。スクリプト js/<name>.js
                とマニフェスト smart.manifest.json
```

どのスタイルシートとスクリプトにも可読版と圧縮版があります。`core/css/core.css` と同じ場所に `core/css/core.min.css`、`core/js/core.js` と同じ場所に `core/js/core.min.js` が置かれます。モジュールも同様です（[圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル)）。以下の説明では `core.css` と `core.js` はいずれの形式も指します。

リリースの完全なコミット ID を指定して `simai/ui` リポジトリから配布物を取得し、リリース記録のチェックサムと照合します（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）。CDN を使う場合は、同じリリースの npm パッケージ `@simai-studio/ui` を使用します。パッケージには Core 全体が含まれ、ユーティリティ、通常のコンポーネント、スマートコンポーネントのモジュールは圧縮版のみを収録しています（[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)）。

ビルド済みの製品パッケージは `distr/smart/` と同じ構成です。コンポーネントごとにディレクトリがあり、読み込みルールのファイル `rule.js` が付属します（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。

ディレクトリ全体をコピーしてください。Loader はこの構成に基づいてファイルの URL を決めるため、一部のファイルを個別にコピーしても動作しません。

### 読み込み順序

次の 3 つを、記載の順序でページに追加します。

1. Core のスタイルシート `core.min.css`
2. グローバル設定（Core の実行前に指定）
3. Core のスクリプト `core.min.js`

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Core は起動時に設定を読み取るため、`core.js` の前に設定を置きます。`sfPath` を後から指定しても、その時点ですでに別の URL が選ばれています。

`core.css` は別途読み込みます。`core.js` はこのファイルを読み込みません。省略すると、ユーティリティやコンポーネントが読み込まれていても、トークンや基本スタイルが適用されません。

`core.css` は `body` に既定の背景 `--sf-surface-page`、文字色 `--sf-on-surface`、フォント、文字サイズ、行の高さを適用します（レイヤー `sf.base`、[カスケードレイヤー](/ja/guide/colour/cascade-layers/)を参照）。ページ側で指定する必要はありません。`body` の背景や文字色をカスタマイズする場合はプロジェクトのレイヤーで指定します。

ほかの Framework の CSS と JavaScript は Loader が読み込むため、手動で追加する必要はありません。

SIMAI Framework が対応するのは UTF-8 エンコーディングのページ（`<meta charset="utf-8">`）だけです。windows-1251 などほかのエンコーディングには対応していません。

### グローバル設定

|設定|内容|既定値|
|:---|:---|:---|
| `window.sfPath` |`distr/`の配布物フォルダのアドレス|`distr/`に格納されたスクリプト（`core/js/core.js`または`core.min.js`）のディレクトリ；コアが自らのアドレスを特定できない場合 — CDN上の`simai/ui`リポジトリの`main`未固定ブランチ、コンソールに警告を表示|
| `window.sfSmartPath` |スマートコンポーネントが`distr/smart/`から提供されない場合、`smart/`が存在するフォルダのアドレス|平等 `sfPath`: スマートコンポーネントは `<sfPath>/smart/` から取得される|
| `window.SF_BOOT_CONFIG` |起動設定：`preloader`、`theme`（のみ`false`を受付；テーマの自動選択を無効にする、詳細は[テーマ](/ja/guide/colour/themes/#ページのテーマを決める方法)を参照）、`icons`、`smart`、`packages`（詳細は[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)を参照）、`minified`（詳細は[圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル)を参照）、`spinner`（ページ内のスパイラの旧表示；スパイラは1つの表示のみ、詳細は[スピナー](/ja/components/feedback/spinner/#マークアップ)を参照）、`cacheVersion`、`pluginListVersion`|空のオブジェクト|
| `window.SF_PRELOADED` |事前に接続されたモジュールのプラン（参照[本番ビルド用の読み込みプラン](/ja/guide/connection/loader/#本番ビルド用の読み込みプラン)）|いいえ|
| `window.SF_SMART_TEMPLATE_PATH` |スマートコンポーネントの外部テンプレートフォルダ（参照[プロジェクト独自のコンポーネントの責務](#プロジェクト独自のコンポーネントの責務)）| `/local/smart/templates` |

接続の3つのポイント。

**`sfSmartPath`通常は指定しない。** ローダーは`<sfPath>/smart/`でスマートコンポーネントを検索し、配布物`ui`ではその場所に存在しています。変数は、プロジェクトが別の場所からスマートコンポーネントを提供する場合にのみ必要です。空値は指定されていないものと扱われます。この変数のパッケージコンポーネントは関係ありません：そのアドレスはパッケージの宣言（参照[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）で指定されます。

**Core の構成ファイルは `core.js` と同じ場所から読み込まれます。** `core.js` 自体は小さく、ルール、Loader、スマートコンポーネントの共通基盤を自分と同じディレクトリから取得します。`core.min.js` は圧縮版を、`core.js` は可読版を取得します。ユーティリティとコンポーネントのモジュールは Loader が `sfPath` から読み込みます。`core.js` と `sfPath` が異なる配布物を指すと、ページに 2 種類の Framework が混在します。両方の URL が必ず同じ `distr/` ディレクトリを指すようにしてください。

**自前で配信する場合は、キャッシュ識別子にリリース ID を使います。** `cacheVersion` と `pluginListVersion` には任意の空でない文字列を使用できます。Loader は値を変換せずに `localStorage` に保存した値と比較します（[キャッシュと URL のバージョン](/ja/guide/connection/loader/#キャッシュと-url-のバージョン)）。自前の配布物では、両方に同じリリース ID（例 `ui-87018fb0417e`）を指定します。リリースの切り替えと同時にこれらを更新すると、Loader が保存済みのモジュール一覧を消去し、モジュールの URL に新しい `sf_v` パラメーターを付けます。

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` は省略可能です。** 省略すると Core は自分のスクリプト URL から `distr/` ディレクトリを特定します。例えば `…/distr/core/js/core.js` なら `…/distr/` です。`core.js` を npm パッケージの URL から読み込むページは同じバージョンのモジュールを、自前のコピーを使うページは同じコピーのモジュールを読み込みます。このドキュメントの例では、配信元を明示し、固定したリリースを確認しやすくするため、`sfPath` を記載しています。Core をプロジェクトのバンドルに組み込んだ場合や改名した場合など、配布物の `distr/core/js/` 以外に置く際にもこの指定が必要です。

`sfPath`が指定されていない場合かつコアスクリプトのアドレスを特定できないときは、コアはリポジトリ`simai/ui`の`main`ブランチからCDNからファイルを取得し、ブランチが固定されていないことについてコンソールに警告を表示します。警告の内容は以下の通りです。

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

ブランチ `main`はリリースではなく、jsDelivrからGitHubから配信可能なサイズのリポジトリ`simai/ui`です。GitHubからjsDelivrに配信するには、そのアドレスは一部のファイルを提供しません。警告が表示された場合、自社のコピー`distr/`またはNPMパッケージのバージョン（参照[CDN とセルフホスティング](#cdn-とセルフホスティング)）に`sfPath`を設定してください。この問題は、埋め込まれたフレーム内のサンプルにも影響します。各ドキュメントには独自の`sfPath`があります。

相対`sfPath`アドレスは、ドキュメントのベースアドレス（`<base>`タグを考慮して）から計算され、スクリプトのアドレスからではなく。

### CDN とセルフホスティング

|方法|いつ頃になるか|
|:---|:---|
|CDN: npm パッケージ `@simai-studio/ui` でバージョンリリース|導入、プロトタイプ、ドキュメント|
|プロジェクト内の配布物の独自コピー|ワークプロジェクト：自社キャッシュ、外部CDNに依存しない|

自前で配信する場合は、一つのリリースの `distr/` ディレクトリ全体を、プロジェクトの公開ディレクトリ（例 `public/assets/simai-framework/ui/distr/`）に置きます。異なるリリースのファイルを混在させたり、直接編集したりしないでください。

自前で配信する場合は、`simai/ui` リポジトリのリリースコミットを完全な ID で指定して配布物を取得します。アーカイブのチェックサムをリリース記録の `runtime_sources.core.archive_sha256` と照合し（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）、一致を確認してからプロジェクトの公開ディレクトリに展開します。リリース記録はリリースコミット自体ではなく、リポジトリの `main` ブランチにあります。同じチェックサムはこのサイトの [`/ai/framework-lock.json`](/ai/framework-lock.json) の `runtime.ui.sha256` にも記載されています。

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# 照合する値: runtime_sources.core.archive_sha256 リリース記録: simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# もう一つの照合先: runtime.ui.sha256 ファイル: /ai/framework-lock.json （このサイト）
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

`public/assets/simai-framework/ui/distr/` にディレクトリが作成されます。

CDN を使う場合、ページは npm パッケージ `@simai-studio/ui` のファイルを読み込みます。3 つの URL すべてに同じパッケージバージョンを指定します。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

`5.20261213.2224` はリリース `ui-87018fb0417e` のパッケージバージョンです。別のリリースのバージョンと、リリースコミットからバージョンを導く規則は [npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)を参照してください。同じパッケージは unpkg からも配信され、`https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` の形式の URL も同じように使えます。完成したページはクイックスタートにあります（[Core を使ったページ](/ja/guide/introduction/quick-start/#core-を使ったページ)を参照）。

NPMパッケージ内のユーティリティ・コンポーネント・スマートコンポーネントモジュールには、圧縮された形式のみが存在し、コピー `.gz`は存在しない。そのため、CDNから核心部を任意の形で読み込むことができる。デバッグモード（`?sf-debug`、`data-sf-debug`、`minified: false`）はパッケージのアドレスから動作するが、モジュールは圧縮された状態で残る：ローダーは読みやすいファイルが存在しないため、圧縮されたファイルを使用する。読みやすいモジュールは、配布物のコピー（参照[圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル)）にのみ存在する。製品パッケージは製品配布時に提供され、パッケージとして宣言される（参照[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。

静的サイトではこれらのタグはHTMLに含まれ、ウェブアプリではページの全体テンプレートに含まれます。Framework用のサーバーコンポーネントは必要ありません。

自前で配信する場合、Loader がモジュールの URL にバージョン識別子を付けるため、配布ファイルには長期キャッシュを設定できます（[キャッシュと URL のバージョン](/ja/guide/connection/loader/#キャッシュと-url-のバージョン)）。配布物を選択する HTML ドキュメント自体には長期キャッシュを設定しないでください。

### 読み込みの確認

1. ネットワークタブには`404`の回答がありません。すべてのFrameworkファイルは固定されたアドレスから配信されます。
2. コンソールにロードエラーまたは未マージブランチに関する警告`main`は存在しません。CDNに接続した際、すべてのFrameworkアドレスは同じパッケージバージョン`@simai-studio/ui`を含んでいます。
3. `window.SF?.Loader`ロードャーを返す。
4. メインページは、モバイルおよびデスクトップの幅、明るいおよび暗いテーマで確認されました。
5. リリース識別子（および各接続されたパッケージのビルド証明書）は、プロジェクトのその他の依存関係と共に記載されます。

## プロジェクト独自のコンポーネントの責務

プロジェクトはFrameworkの上に独自のコンポーネントを作成できます。境界は以下の通りです：**Frameworkが基本を提供し、プロジェクトは自らのファイルについて責任を負います。**

ローダーはFrameworkのルールおよびコンポーネントパッケージが宣言されたものだけを認識し、配布物およびそのパッケージのディレクトリ内のみでファイルを検索します（参照[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。プロジェクトの独自のコンポーネントは見つけることができず、ロードすることもできません——そして、すべきではありません：プロジェクトのファイルを`distr/`に配置することはできません（参照[ソースとビルド済みファイル](/ja/guide/connection/delivery/#ソースとビルド済みファイル)）。

どのようなプロジェクトに利用可能か：

- **独自のスマートコンポーネント。** プロジェクトのスクリプトで `await SF.ready` を待ち、`SF.loadSmartBase()` を呼び出し、`SF.smart.SfBaseElement` を継承したクラスを独自のタグ（例 `ProjectGreeting.define('project-greeting')`）で登録します。スクリプトはプロジェクト自身が読み込みます。タグは `sf-` で始めず、プロジェクト固有のプレフィックスを使います。`sf-` は Framework コンポーネント用で、将来のタグと競合するおそれがあります。`SF.whenDefined()` と `SF.create()` は、パッケージルールにない名前に `sf-` を付けます（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。独自タグの登録は `customElements.whenDefined('project-greeting')` で待ちます。タグを検出して Loader に読み込ませたい場合は、コンポーネントパッケージとして作成します（[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）。
- **Framework のスマートコンポーネントに外部テンプレートを使う。** コンポーネントの動作を複製せず見た目を変える場合は、プロジェクト側にテンプレートを置いて、そのディレクトリを `window.SF_SMART_TEMPLATE_PATH` に指定します。`<sf-button template="compact">` が `<folder>/button/compact/index.js` を読み込みます。テンプレートはプロジェクトが管理する信頼済みコードです。
- **Frameworkのクラスベースの通常コンポーネント。** サブセットのユーティリティとコンポーネントクラスによるレイアウト：ローダーはその中で使用されたすべての要素を接続します。

スマートコンポーネントおよびテンプレートの作成について詳しくは[コンポーネントのフォルダー](/ja/guide/smart-components/folder/#コンポーネントごとのフォルダー)、[コンポーネントの開発場所](/ja/guide/smart-components/folder/#コンポーネントの開発場所)、[マークアップとテンプレート](/ja/guide/smart-components/markup/)を参照ください。
