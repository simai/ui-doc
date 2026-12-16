---
title: "Loader の仕組み"
description: "Loader がページ上のタグとクラスを検出し、必要なモジュールを読み込む仕組みを説明します。"
---

# Loader の仕組み

Loader は、ページ上のクラスとタグを調べ、必要な Framework モジュールだけを読み込みます。このページでは、読み込みルール、依存関係、キャッシュ、イベント、コンポーネントパッケージを説明します。

## 基本的な考え方

Framework のすべての機能を一つのページで使うことはまれです。Loader は、生成済みのマークアップに現れるクラスやタグを調べ、該当するモジュールの CSS と、必要な場合は JavaScript を読み込みます。

ページを作るときは、**個々のファイルを読み込む代わりに、Framework のクラスやタグをマークアップに記述します**。後から追加された要素も Loader が検出します（[ページの変更を監視する](#ページの変更を監視する)）。

## 読み込みルール

各モジュールのソースには `rule.js` ファイルがあります。どのマークアップを検出したらそのモジュールが必要かを定めます。ビルド時にルールを共通のレジストリ `SF.RuleLoader` にまとめます（配布物では `distr/rule/`）。コンポーネントパッケージには独自のルールファイルがあります（[コンポーネントパッケージ](#コンポーネントパッケージ)）。

ルールは次の 3 種類です。

**ユーティリティ。** クラス名に正規表現を適用します。ルールのキーにはモジュール名とブレークポイントを使います。

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

上記の正規表現は抜粋です。`gap-2` クラスが一致すると、Loader は `gap/default` モジュールを読み込みます。

**通常のコンポーネント。** 正規表現と読み込むファイルの種類を持つオブジェクトです。

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**スマートコンポーネント。** タグと依存関係を持つオブジェクトです。

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

スマートコンポーネントのルール名には `cl-` が付きますが、配布フォルダー名には付きません（`cl-input-date` → `smart/input-date/`）。これは内部名です。プロジェクトのマークアップやコードでは `<sf-input-date>` タグを使います。

リリースに含まれるルールの名前、タグ、種類、依存関係は `distr/rule/rule.json` にあります。Core の `distr/core/js/core-rules.js` にも同じルールが含まれます。

## ユーティリティモジュールとブレークポイント

ユーティリティは用途別のモジュール（`gap`、`display`、`font-size` など）に分かれ、各モジュールのファイルはブレークポイント別（`default`、`sm`、`md`、`lg`、`xl`、`xxl`）に分かれます。一部では状態別のファイル（`hover`、`focus`、`focus-visible`、`active`）も使います。`gap-2` クラスは `utility/gap/default/` だけを読み込みますが、条件付きの `md:` がある場合は `utility/gap/md/` も読み込みます。構文は[適用条件](/ja/guide/utilities/conditions/)を参照してください。

一部のモジュールには拡張版（`width-ext`、`background-size-ext`）があります。使用頻度の低い値を分け、その値がページに現れた場合だけ読み込みます。

Loader はモジュールの名前と種類から次のようにファイルの URL を決めます。

|対象|URL|
|:---|:---|
|ユーティリティ `gap/md`| `<sfPath>/utility/gap/md/css/md.min.css` |
|コンポーネント `buttons`|`<sfPath>/component/buttons/css/buttons.min.css` と `…/js/buttons.min.js`|
| Smart `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
|パッケージ `shop` のスマートコンポーネント `cl-catalog`|`<base>/catalog/js/catalog.min.js`。ここで `<base>` はパッケージのディレクトリです（[コンポーネントパッケージ](#コンポーネントパッケージ)）。|

表には Loader が既定で使う圧縮版の URL を示しています。デバッグ時は同じ URL から `.min` を取り除いたファイルを使います（[圧縮ファイル](#圧縮ファイル)）。

デフォルトでスマートコンポーネントは自らのCSSをロードしない：その外観は、依存関係として読み込まれる通常のコンポーネントのクラスによって提供される。

## 依存関係

`relation` フィールドには、コンポーネントの動作に必要なモジュールを列挙します。例えば `<sf-input-date>` は、通常のカレンダーコンポーネント、スマート入力、ボタン、アイコンボタン、アイコンを使用します。Loader はコンポーネント本体より先にこれらを読み込み、準備が整うまで待ちます。そのためページには一つのタグを書くだけで済みます。

複数のコンポーネントが同じ依存モジュールを使っても、ページごとの読み込みは一度だけです。

**遅延読み込みする依存モジュール。** フィルターエディターや日付選択、特定の型のセルエディターなど、初回表示では使わない機能があります。その場合はルールに `lazy: true` を指定します。次はパッケージ `pro` の `sf-table` のルールからの抜粋です。

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

コンポーネントの初期化とページの初回表示は、遅延モジュールを待たずに進みます。Loader は `sf-loader-ready` の後、ブラウザーの空き時間に少しずつ読み込みます。`SF.Loader.ensurePlugin('cl-input-date')` で要求された場合や、対応する要素がマークアップに現れた場合はすぐに読み込みます。その要素を生成して直後に操作するコードでは、まず `customElements.whenDefined('sf-input-date')` を待ちます。

## ページを開いたときの動作

1. **Core。** `core.js` は Cookie `sf-theme` またはシステム設定に合わせて `<html>` にテーマのクラスを設定し、`dir` がなければ追加します。スタイルが適用される前の画面が一瞬表示されるのを防ぐため、準備が整うまで `body` を非表示にします。
2. **ルールと Loader。** Core がルールのレジストリと Loader 本体を読み込みます。
3. **キャッシュ。** 閲覧済みのページで `cacheVersion` と `pluginListVersion` が設定されている場合、Loader はマークアップの解析を待たず、保存済みのリストを使ってモジュールの読み込みを開始します（[キャッシュと URL のバージョン](#キャッシュと-url-のバージョン)）。
4. **マークアップの解析。** ドキュメントの読み込み後、Loader は DOM を走査し、スマートコンポーネントのタグ、アイコン、属性、クラスをルールと照合します。`script`、`style`、`head`、`meta`、`link`、および `data-sf-observer="ignore"` を持つ要素は、子孫も含めて走査対象外です。インライン SVG は走査対象で、`<svg>`、`<g>` や図形（`svg-*`、`fill-*`、`stroke-*`）に指定したクラスのモジュールも読み込まれます。
5. **読み込み。** 検出したモジュールとその依存モジュールを並列で読み込みます。レイアウト用のモジュール（コンテナー、flex、grid、余白、サイズ）を優先します。最初のスマート要素がキューに入ると、Core は共通基盤を要求します（[スマートコンポーネントの共通基盤](#スマートコンポーネントの共通基盤)）。
6. **準備完了。** 最初のモジュール群の読み込みが完了し、共通基盤が必要な場合はそれも到着すると、Loader が `sf-loader-ready` イベントを発行し、`body` が表示されます。
7. **遅延依存モジュールの読み込み。** `sf-loader-ready` の後、Loader が遅延モジュールを読み込みます（[依存関係](#依存関係)）。

読み込みが 300 ミリ秒を超えるとインジケーターが表示されます。`SF_BOOT_CONFIG = {preloader: {enabled: false}}` で無効にできます。

## ページの変更を監視する

初回の走査後も、Loader は `MutationObserver` を使って要素の追加、クラスや属性の変更を監視します。変更は約 100 ミリ秒ごとにまとめて処理するため、大きな断片を挿入しても個々の要素に対して別々に走査を始めることはありません。

このため、AJAX で受け取ったマークアップ、クライアントのテンプレートが生成した要素、スクリプトが挿入した要素にも、初期表示時と同様にモジュールが読み込まれます。

第三者製のウィジェットやコードエディターなど、走査の対象外にしたい領域には `data-sf-observer="ignore"` を付けます。

Hotwire Turbo を利用している場合、ページ遷移時に Loader の状態をリセットし、新しいページを走査します。

## キャッシュと URL のバージョン

Loader が記憶する情報は 3 種類あります。

**ページに必要なモジュール一覧。** Loader は読み込み後に一覧を `localStorage` に保存します。一覧と、ファイルが見つからなかった記録が再読み込み後も残るのは、`cacheVersion` と `pluginListVersion` の両方を指定した場合だけです。指定しなければ、Loader は起動時に保存内容を消去します。キーにはページ URL を使い、末尾が識別子ならその部分を除きます。これにより、同種の詳細ページが一覧を共有できます。次にページを開くと、一覧に従ってすぐ読み込みを開始します。実際のマークアップも毎回走査し、不足するモジュールを追加します。

**URL のバージョン識別子。** `cacheVersion`（または `pluginListVersion`）を指定すると、すべてのファイル URL に `sf_v=<version>` が付きます。識別子を変えると URL が変わり、ブラウザーや CDN が古いファイルを返さなくなります。Loader は保存したモジュール一覧も消去します。

**識別子の値。** 空でない任意の文字列を指定できます。Loader は保存済みの文字列とそのまま比較します。自分で配信するときは、両方にリリース ID（例： `ui-22467e65a6a9`）を指定します。リリースを切り替えるときだけ識別子も変わります（[グローバル設定](/ja/guide/connection/project-setup/#グローバル設定)）。

**見つからなかったファイルの一覧。** モジュールの JavaScript が見つからない場合はそのことを記録し、再度リクエストしません。CSS の失敗は記録しません。読み込みに失敗した指定を取り除き、ページを再読み込みすると再試行します。

URL に `?loader_clear=Y` を付けてページを開くと一覧を消去できます。キャッシュの各項目には形式を示す接頭辞があります。異なる形式の項目は使用せず、キャッシュを作り直します。

## 本番ビルド用の読み込みプラン

動的検出では、初回表示の前に Loader がマークアップを解析します。ビルド工程があるプロジェクトなら、必要なモジュールを事前に特定して読み込めます。配布物 `ui` に含まれるプランナー `scripts/plan-framework-assets.py` は、最終 HTML と Loader が使うルールレジストリを読み、初回表示に必要なファイル一覧を出力します。

プロジェクトは Core の起動前に `window.SF_PRELOADED` を設定して、あらかじめ読み込んだモジュールを Loader に伝えます。この場合の Loader の動作は次のとおりです。

- 指定されたモジュールを読み込み済みとして扱います。
- `body` を隠さず、すぐに準備完了を通知します。
- `localStorage` からモジュール一覧を取得しません。
- 後からページに追加された要素は引き続き検出し、必要なモジュールを読み込みます。

ビルド工程がないプロジェクトでは設定の変更は不要です。`SF_PRELOADED` がなければ通常どおり動的に検出します。

## 圧縮ファイル

ローダーは`<name>.min.js`および`<name>.min.css`の圧縮版モジュールをロードします。ページの自体は、以下の2つの形式のいずれかで接続されます：`core/css/core.min.css`および`core/js/core.min.js`——圧縮されたもの、`core/css/core.css`および`core/js/core.js`——読みやすい形式；圧縮されたコアは、圧縮された部分をロードします。圧縮版が存在しないモジュールは、通常の形式で1回だけロードされます。

デバッグ用の可読版は、次のいずれかの方法で有効にできます。

- `core.js` より前に `window.SF_BOOT_CONFIG = {minified: false}` を指定する。
- ページの URL に `?sf-debug` パラメーターを付ける。
- `<html>` に `data-sf-debug` 属性を付ける。

これらの設定は Loader が読み込むモジュールに適用されます。Core 内部のファイルについては、ページに `core.js` を指定すると可読版、`core.min.js` を指定すると圧縮版を読み込みます。どちらの形式でも、ページが自分で読み込み済みのファイルを Loader が重複して読み込むことはありません。

可読版のモジュールがあるのは `ui` リポジトリの完全な配布物だけです。CDN で使用する npm パッケージ `@simai-studio/ui` では、ユーティリティ、通常のコンポーネント、スマートコンポーネントは圧縮版のみで、Core は両方の形式を含みます（[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)）。可読版が見つからない場合、Loader はスタイルシートでもスクリプトでも一度だけ圧縮版を読み込みます。そのため CDN でもデバッグモードで動作し、スマートコンポーネントを登録できますが、モジュールは圧縮されたままです。可読版が必要な場合は配布物を自前で配信してください。

## スマートコンポーネントの共通基盤

ページのスマートコンポーネントは、一つの基本的な構造に基づいています — `core/js/smart-base.js`（簡略表現で`smart-base.min.js`）。この中には、Lit（スマートコンポーネントの基本クラス）、ページの言語、ポジショニング、コントロールのインデントが含まれます。この核心は、最初にロードキューに追加されたスマートエレメントが出現した時点で自動的にロードされます。その際、ファイルと同じフォーマットで、`core.min.js`の隣に`smart-base.min.js`、`core.js`の隣に`smart-base.js`が配置されます。スマートエレメントが存在しないページでは、この基本構造はロードされません。

スマートコンポーネントのモジュールは基本的な要素を含んでいません。モジュールは`SF.runtimeModule(id)`を介してその要素を待ち、要素が到着した時点で自身の要素を登録します。したがって、スクリプトのロード直後に要素が定義されるわけではありません。その代わり、`SF.whenDefined(name)`または`customElements.whenDefined(name)`を介して待つべきです。すぐにチェックしないでください。ベースが到着した時点で、`window`でイベント`sf-runtime-ready`が発生します。

スクリプトを自ら接続するページは、`smart-base.js`を`core.js`の後に設定し、Coreがなければスマートコンポーネントモジュールの前に設定する。

## アイコン

アイコンのフォント（Material Symbols）は非常に大きいため、ページに数十の記号が必要です。ローダーはページ内でアイコン（`.sf-icon`および`<sf-icon>`）を検出し、アイコンサービスにそのアイコンだけを含むフォントのサブセットを要求し、新しいサブセットが準備されたらフォントを置き換えます。新しいアイコンが追加された場合、拡張されたサブセットを要求します。3つのスタイル（`outlined`、`rounded`、`sharp`）は別々に扱われます。

サブセットにアイコンが追加されても、表示済みのアイコンは消えません。新しいフォントをすべて読み込んだ後で従来のフォントを置き換えるためです。テーマボタンが `light_mode` から `dark_mode` に切り替わったときなど、新しい名前を使うアイコンだけはフォントが届くまで非表示となり、通常のフォントで名前が表示されることもありません。

サービスが利用できない場合、Loaderは自らの配布物から完全なフォントを取得（`<sfPath>/component/icons/fonts/`）し、そのフォントのスタイルに対して1つの診断メッセージを表示する。アドレス`@latest`はLoaderが使用しない。アイコンのレイアウトはこれにより変化せず、必須設定も存在しない。細かい設定はキーワード`icons`に記載された`SF_BOOT_CONFIG`（有効化、デフォルトのスタイル、サービスのアドレス）で行われる。

リクエストのたびに、その時点までに検出されたすべてのアイコンを含むフォントが一つ返されます。データの到着後に初めて現れるアイコンには、通常は 2 回目のリクエストが必要です。名前または `{icon, weight, filled, grade, opticalSize, type}` 形式で `SF_BOOT_CONFIG.icons.preload` に事前登録しておけば、最初のリクエストに含められます。実行時にアイコンを特定するコンポーネントからは、同じ形式で `SF.Loader.preloadIcons([...])` に渡します。フォントの読み込み中はルートに `data-sf-icons="subset-pending"` が付き、アイコンは描画されません。詳しくは[アイコン](/ja/components/content/icons/#javascript)を参照してください。

## Loader のイベント

|イベント|発生場所|タイミング|
|:---|:---|:---|
| `sf-loader-init` | `window` |Loader の生成が完了し、`SF.Loader`、`SF.create`、`SF.createAsync`、`SF.whenDefined`、`SF.loadSmartBase`、`SF.smartBaseReady`、`SF.whenFieldRenderers`、`SF.RuleLoader.registerPackage` が使用可能になります。同時に `SF.ready` も実行されます。イベント発生後に追加したハンドラーは呼ばれないため、`SF.ready` を待ってください|
| `sf-loader-ready` | `window` |最初のモジュールパッケージが配布されました。イベントは1回だけ発生します：その後に追加されたハンドラーは動作しません|
| `sf-runtime-ready` | `window` |スマートコンポーネントの基本構造が完成しました — そのスクリプトが対象となるモジュール（詳細は[スマートコンポーネントの共通基盤](#スマートコンポーネントの共通基盤)を参照）|
| `sf-smart-base-ready` | `window` |スマートコンポーネントのベースクラスが読み込まれました：`SF.smart`；ページ上では1回のみ。イベントよりも信頼性の高いもの — `await SF.loadSmartBase()`：ベースデータが到着した時点で約束が実行されます|
| `sf-theme-change` | `window` |テーマが変更されたか、またはテーマの選択がされた；`detail: {theme, preference}`。ローダーが初めてテーマを選択したとき（参照[ページのテーマの選択](/ja/guide/colour/themes/#ページのテーマを決める方法)）に一度だけ発生する。|
| `component:ready` | `document` |通常のコンポーネントが登録されました（`detail.name` — レジストリ内の名前、たとえば `Inputs`）。この時点でオブジェクト `SF.<Name>` はすでに割り当てられています。|

**それぞれの`SF.*`がいつ利用可能になるか。** ジャンクは部分的にページに表示されます。`core.js`の実行直後にはAPIの一部しか存在しません；残りは後に届き、その前にアクセスすると`undefined`または`TypeError`が発生します。

| API |利用可能になるタイミング|待機方法|
|:---|:---|:---|
|`SF.Composition`、`SF.Position`、`SF.Mask`、`SF.RegionNavigation`（[ページ内の領域への移動](/ja/guide/layouts/building/region-navigation/)）、`SF.Effects`（[背景エフェクト](/ja/guide/layouts/building/background-effects/)）、`SF.Preferences`（[個人の表示設定](/ja/guide/smart-components/view-preferences/)）、`SF.notify` と `SF.notifications`（[通知](/ja/guide/functions/actions/notify/)）、`SF.language`、`SF.pageLanguage`、`SF.pageText`、`SF.deprecations`、`SF.loadRuntime`、`SF.runtimeModule`、`SF.ready`、およびルールオブジェクト `SF.RuleLoader`（この段階では空）|`core.js`の実行直後に|待機は不要|
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` |非同期ロード後、ローダーが実行され、すべてが同時に到着します。|`await SF.ready`（以下に示す例）|
|`SF.Loader.theme`（`light`または`dark`—ページ上のテーマ）および`SF.Loader.themePreference`（`system`、`light`または`dark`—人の選択）|`SF.Loader`と共に；ローダーが起動時にテーマを選択したときに値が出現します|イベント `sf-theme-change`: 最初に起動時に発生する|
|`SF.smart`（`SfBaseElement`、`html`、`nothing`およびヘルパー）|スマートコンポーネントのベースと共に：ページ内の最初のスマートエレメントまたは`await SF.loadSmartBase()`以降。スマートエレメントが存在しないページでは表示されません。|`await SF.loadSmartBase()` その後 `sf-loader-init`|
|クラス上のコンポーネントオブジェクト：`SF.Input`、`SF.Toast`、`SF.Tabs`など|ページのレイアウトに応じてローダーがコンポーネントをロードした後。レイアウトがない場合、オブジェクトのコンポーネントは存在しない。|`sf-loader-init` の後に `SF.Loader.ready('Inputs', () => SF.Input.setState(…))` を使います。読み込み済みの場合は即座に、それ以外の場合は登録が完了して `SF.<Name>` が設定された後に関数を呼び出します。第 1 引数はレジストリのコンポーネント名（`Inputs`、`Modal`）です。オブジェクト名（`SF.Input`）と異なる場合があります|
|ページ上のスマートコンポーネント|ロードおよびタグの登録後|`await SF.createAsync('input-date')`新しい要素用に；レイアウト内の要素用に — `await SF.whenDefined('sf-input-date')`、その後 `await element.whenRendered()`（参照：[準備完了を待つ](/ja/guide/smart-components/page/#準備完了を待つ)）|

ローダーとスマートコンポーネントのベースが待ちます。いつでも動作します：リリース`sf-loader-init`の前後。

```js
const SF = await window.SF.ready;   // window.SF, Loader すでに現場に到着しました
await SF.loadSmartBase();           // これで利用可能になります SF.smart
```

**`SF.ready` — ローダーの準備状態。** これは `window.SF` で `core.js` の実行後にすぐに存在し、次のスクリプトまで存在する。

- `await SF.ready`、`SF.ready.then(fn)`および`Promise.resolve(SF.ready)`は、ローダーが`sf-loader-init`を送信したその時点で値`window.SF`を持つ状態で実行される。その後に問い合わせを行うスクリプトは、すでに実行された約束を受け取る；拒否は発生しない。
- 関数`SF.ready(fn)`の呼び出しは、ローダーが準備ができてドキュメントが解析されたとき`fn`を実行します — 両方の条件がすでに満たされている場合は同期で実行されます。
- `SF.ready`1ページに1つ：2番目`core.js`またはそのコンポーネントのビルドは置き換えません。
- `core.js`までにスクリプトはまだ何の処理もしない。それは`SF_ON_READY`に関数をキューに入れ、`window.SF`で呼び出される。`SF.ready`が実行されたとき。

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

確認するポイント

- `SF.whenDefined()` 自体はモジュールを読み込みません。要素がすでにマークアップにあるか、別の方法でモジュールを読み込み、タグが定義された時点で Promise が解決します。ページにまだない要素には `SF.createAsync()` を使います。この API は要素を生成し、モジュールを読み込み、タグの登録を待ちます。
- `SF.create()`、`SF.createAsync()`、`SF.whenDefined()` に渡す短縮名は Framework の要素名です。例えば `'button'` は `sf-button` を意味します。パッケージのルールに含まれる完全な要素名（`shop-catalog`）は、そのまま使用されます（[コンポーネントパッケージ](#コンポーネントパッケージ)）。
- **パッケージのルールが届く前でもタグの登録を待てます。** パッケージルールの登録前に `SF.whenDefined('shop-catalog')` を呼ぶと、`shop-catalog` と `sf-shop-catalog` の両方を待ち、先に定義された方で Promise が解決します。ハイフンがない名前は常に Framework の要素名です。
- `core.js` の直後に `SF.RuleLoader.registerPackage()` を呼び出すスクリプトでは、まず `await SF.ready` を待ちます。

## コンポーネントパッケージ

**コンポーネントパッケージ** — 自分のディレクトリに配置されたスマートコンポーネントのセットで、独自のロードルールを持ち、Framework全体と同じローダーで接続される。パッケージ内のコンポーネントは、`ui`の配布物やそのロードルールに含まれない。製品のパッケージはこのように接続される（参照：[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）：製品は自らの名前でそのパッケージを宣言する。

現行の製品パッケージ `pro` には 17 個の要素があります。`sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu` のほか、会話用の `sf-chat-*`、メールエディターの `sf-mail-*` と `sf-content-editor` などです。これらは配布物 `ui` や Core のルールに含まれないため、使用するページでパッケージ `pro` を宣言します（[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）。`pro` のビルド済みパッケージは `simai/ui-pro` リポジトリのリリースとして公開されます（[ビルド済みの `pro` パッケージ](/ja/guide/introduction/structure/#ビルド済みの-pro-パッケージ)）。以下では、架空のパッケージ `shop` を使って同じ手順を示します。

元の名前で宣言された、`packages.larena`、ローダーは2027-01-01まで、宣言`pro`と見なして`SF.deprecations`に記録する（参照[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）。

パッケージは標準 `simai.component-package`（[コンポーネントパッケージ（`simai.component-package`）](/ja/guide/standards/map/#コンポーネントパッケージ-simai-component-package)）に準拠し、`sf-build`（[`sf-build` によるパッケージのビルド](/ja/guide/introduction/structure/#sf-buildによるパッケージのビルド)）でビルドします。Loader の拡張点はパッケージ宣言とルールファイルです。これにより Framework のファイルやコードを変更せず、独自のコンポーネントを追加できます（[基本原則](/ja/guide/introduction/principles/)の原則 8）。現行の標準は 1.1.1 で、パッケージのコンポーネントマニフェストを Framework と同じスキーマ 2.5.0 で検証します。旧版 1.0.0 が指定したスキーマは 2.2.0 でしたが、要件自体は変わっていません。

**パッケージの宣言。** ページは、各パッケージがどこにあるかを`window.SF_BOOT_CONFIG.packages`で宣言し、`core.js`までの接続までを示す。例では、Frameworkおよびパッケージ`shop`の自社コピーから接続を行う。

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

確認するポイント

- パッケージのルールファイルがページに接続されません：ローダーは、レイアウトの最初の解析まで`<base>/rule.js`を自動で読み込みます。
- パッケージコンポーネントのタグ（たとえば`<shop-catalog>`）は、スマートコンポーネントのタグと同じように記述されます。そのコンポーネントのファイルは、パッケージのディレクトリからローダーが取得します。
- パッケージのコンポーネントは`SfBaseElement`を継承するため、その言語はページの言語と同様に、Frameworkのコンポーネントと同じく、`SF.language.use()`時に再描画されます。

**パッケージ要素のプレフィックス。** パッケージ独自の要素には所有者のプレフィックス（`shop-catalog`）を使い、Framework 用の `sf-` は使いません（パッケージ標準は[コンポーネントパッケージ（`simai.component-package`）](/ja/guide/standards/map/#コンポーネントパッケージ-simai-component-package)）。Loader はパッケージルールに記載されたタグを読み込みます。`sf-` が付かないタグを割り当てられるのはパッケージルールだけです。これにより Framework の名前空間が保たれます。プレフィックスを別に設定する必要はなく、ルールにタグ名を記載します。`SF.create('shop-catalog')` は完全な名前をそのまま扱い、短縮名（`SF.create('button')`）は Framework の要素 `sf-button` を意味します。Framework からパッケージへ移管したコンポーネントは `sf-` を含む旧来の名前を保持します。例えばパッケージ `pro` の要素名は `sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu` です。

宣言に使用するフィールド

|フィールド|内容|
|:---|:---|
|名前（`packages` 内のキー）|小文字のラテン文字、数字、ハイフン；文字で始まる。この名前のもとにはパッケージのルールが保存される。|
| `base` |パッケージのコンポーネントをフォルダで構成したカタログ：`distr/smart/`：`<base>/<folder>/js/<folder>.js`および`<base>/<folder>/css/<folder>.css`|
| `rule` |ルールファイルのアドレス。必須ではない；デフォルトで `<base>/rule.js`|

**ルールファイル。** これは通常のスクリプトで、1つの呼び出し `SF.RuleLoader.registerPackage` を持つ。

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

パッケージのルールは、スマートコンポーネントFrameworkのルールと同様に記述される（参照[読み込みルール](#読み込みルール)）。ローダーはパッケージ名でそのルールをマークし、したがってコンポーネントのファイルはパッケージディレクトリから取得される。依存関係はそれぞれの場所で解決される：`cl-icons`に依存するパッケージルールは、Frameworkの`distr/smart/`配布物からアイコンを取得する。

2番目の引数`registerPackage`はパッケージのカタログを取ることも可能である：`{rules, base}`。 カタログが宣言された場所とページ上の宣言の両方に指定されている場合、ページを展開する側がファイルの場所を決定する。パッケージのビルドはその判断を取らない。

`registerPackage`ページのロード後に呼び出すことも可能であり、その場合、Loaderはページを再読み込みし、ルールが適用される前のレイアウトに存在していた要素が読み込まれる。

**パッケージが読み込まれない場合。** ローダーはFrameworkのスマートコンポーネントの中からパッケージのコンポーネントを検索しません。代わりに、ルールごとに1回だけコンソールに警告を出します。そのタグが読み込まれていないことと、その理由を示します。

- ルールはページが宣言していないパッケージを指す；
- パッケージに`base`ディレクトリが存在しません；
- ルールファイルがダウンロードされなかったか、何も登録されませんでした。

**存在しないファイル。** パッケージ内の存在しないファイルの記録は、そのパッケージ名とともに保存されます（`shop::cl-catalog`）。したがって、パッケージのディレクトリ内の答え`404`は、Frameworkに同じ名前のファイルを隠さず、逆にそのようなファイルが存在しない場合も同様です（参照：[キャッシュと URL のバージョン](#キャッシュと-url-のバージョン)）。

**言語。** パッケージのコンポーネントは、Frameworkのコンポーネントと同じページの言語を読みます。`SF.language.use()`はその両方に言語を変更します（詳細は[インターフェースの言語](/ja/guide/size-and-type/language/)を参照）。

**パッケージに関する説明書。** Framework のリリースには、パッケージに関するマシン可読な説明書 `distr/core/contracts/packages/<name>.package.json`が含まれる可能性があります。この説明書は、パッケージ内の要素、そのルール、フォルダ、およびFrameworkに各要素が求められる内容を記述します。この説明書にはコンポーネントのファイルは含まれません。パッケージのビルド証明書は、この説明書とルールを比較します。もし説明書が存在していても一致しない場合、ビルド証明書は発行されません（参照 [製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）。

ルール

- 必ず：パッケージの宣言を`core.js`まで、`SF_BOOT_CONFIG.packages`で；
- 必須: Frameworkのリリースをページで示すビルド証明書（参照[リリースの固定方法](/ja/guide/connection/versions/)）を含むパッケージのインストールを実施する。
- パッケージのソースコミットを含むビルド固有のパス（例 `/assets/pro/<package-commit>/smart`）から配信することを推奨します。このドキュメントの例もこの形式です。パッケージのファイルには Core と同じバージョン識別子が付きます（[キャッシュと URL のバージョン](#キャッシュと-url-のバージョン)）。ビルドごとにパスを変えることで URL を確実に更新できます。
- 不可能：パッケージファイルを`distr/smart/`に配置したり、Loaderがそれらを自動で見つけるのを待ち続けること。
