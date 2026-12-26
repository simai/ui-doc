---
title: "用語集"
description: "SIMAI Framework のガイドで使う用語を説明します。"
---

# 用語集

ガイドで使う用語を、英語名またはコード上の名前、短い定義、詳しく説明する章とともにまとめています。英字のまま使う名前は表の最後にあります。

| 用語 | 英語名・コード上の名前 | 定義 | 参照先 |
|:---|:---|:---|:---|
| レスポンシブスケールの段階 | `--sf-space-1`, `--sf-text--size-1` | モバイルとデスクトップの2つの値を持つ段階。 | [レスポンシブなサイズ](/ja/guide/size-and-type/adaptive-sizing/) |
| ブロック | block | 特定の用途のレイアウトをプロジェクトに保存し、Recipe のテンプレートとして再利用するもの。Framework 独自の型や階層ではなく、専用スキーマもありません。 | [レイアウトとブロック](/ja/guide/introduction/levels/#レイアウトとブロック)、[ブロック](/ja/guide/layouts/building/block/) |
| ブラウザーテスト | browser probe | 実際のブラウザーでページを開き、描画結果を測定する検証。 | [ブラウザーテスト](/ja/guide/standards/framework-checks/#ブラウザーでの動作検証) |
| 規約のバージョン | `version` | `id` とは別に記録する規約の完全な版番号。形式は `<major>.<minor>.<patch>`。 | [規約の共通形式](/ja/guide/standards/what-is/#最上位の構造)、[名前とバージョン](/ja/guide/standards/map/#名前とバージョン) |
| 形式のバージョン | `schema_version` | データ形式のメジャーバージョンを表す整数。互換性を保つ追加では変更しません。 | [名前とバージョン](/ja/guide/standards/map/#名前とバージョン) |
| 縦方向の寸法の規約 | `simai.vertical-sizing` | 文字サイズ、行の高さ、コントロールの高さ、余白を定める機械可読な規約。 | [縦方向の寸法の決まり](/ja/guide/size-and-type/adaptive-sizing/#縦方向の寸法の決まり) |
| リリース | release | プロジェクトが一式をまとめて固定して使う、検証済みの配布ビルド。 | [リリース](/ja/guide/introduction/structure/#リリース)、[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録) |
| 高さ（ページ面からの高さ） | elevation、`--sf-surface-popup` と `--sf-shadow-overlay` などの組み合わせ | 少し浮いた要素、ポップアップ、ウィンドウなどがページ面からどの高さにあるかを示すサーフェスと影の組み合わせ。 | [サーフェスと影](/ja/guide/colour/elevation/)、[ページ面からの高さ](/ja/guide/size-and-type/borders-and-radii/#ページ面からの高さ) |
| 保守側の検証ゲート | owner gate | Framework の変更が通過する一連の検証。コアでは `npm test` を使います。 | [保守側の検証ゲート](/ja/guide/standards/framework-checks/#保守側の検証ゲート) |
| ドキュメントの検証ゲート | docs gate | 公開契約を変更したとき、同じ配布物のドキュメントも更新するという規則。 | [ドキュメントの検証ゲート](/ja/guide/standards/framework-checks/#ドキュメントの検証ゲート) |
| コントロール境界 | `--sf-outline` | 操作対象を見つけるための境界線の役割。背景とのコントラスト比3:1を確保します。 | [境界線](/ja/guide/colour/colour-roles/#境界線)、[境界線](/ja/guide/size-and-type/borders-and-radii/#境界線) |
| 領域境界 | `--sf-outline-variant` | 領域の端や内側の区切り線を控えめに示す色の役割。 | [境界線](/ja/guide/colour/colour-roles/#境界線)、[境界線](/ja/guide/size-and-type/borders-and-radii/#境界線) |
| デザイントークン | design token, `--sf-*` | 1つのデザイン上の決定を保持する名前付き CSS 変数。 | [デザイントークン](/ja/guide/colour/design-tokens/) |
| 動的な複合コンポーネント | `simai.dynamic-composite-component` | 操作の意図を介してアプリケーションのデータを扱う複合コンポーネント。 | [サーバーから取得するデータ](/ja/guide/smart-components/data/)、[動的な複合コンポーネント（`simai.dynamic-composite-component`）](/ja/guide/standards/map/#動的な複合コンポーネント-simai-dynamic-composite-component) |
| コンポジションの Document | Document, `simai.composition.document` | バリエーションの選択とデータの適用が済み、検証を通過したページのツリー。 | [ページの3つの表現：Recipe、Document、HTML](/ja/guide/layouts/introduction/recipe-document-html/) |
| 変更のライフサイクル | `simai.change-lifecycle` | 公開名を廃止する手順。互換期間を経て、定められた日程で削除します。 | [変更のライフサイクルと互換性](/ja/guide/connection/change-lifecycle/)、[変更のライフサイクル（`simai.change-lifecycle`）](/ja/guide/standards/map/#変更のライフサイクル-simai-change-lifecycle) |
| 変更履歴 | `contracts/changes/journal.json` | 利用側で対応が必要な変更を記録する機械可読な一覧。 | [変更履歴](/ja/guide/connection/change-lifecycle/#変更履歴) |
| リリース記録 | release lock、`ui-<revision>.lock.json` | リビジョン、ソース、ビルドツール、チェックサムを記録した機械可読なリリースファイル。 | [リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録) |
| リリース ID | release id、`ui-<revision>` | ビルドのコミットの先頭12文字を使ったリリース名。 | [リリース](/ja/guide/introduction/structure/#リリース)、[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録) |
| 形式名 | `schema` | バージョンを含まない `simai.<name>` 形式のデータ形式名。 | [名前とバージョン](/ja/guide/standards/map/#名前とバージョン) |
| カスケードレイヤー | cascade layer, `@layer sf.*` | 優先順位をあらかじめ定めた名前付き CSS レイヤー。 | [カスケードレイヤー](/ja/guide/colour/cascade-layers/) |
| エフェクトカタログ | effects catalogue, `simai/ui-effects`, `SF_BOOT_CONFIG.effects` | コミットを固定した背景エフェクト集。それぞれのファイルをカタログインデックスの SHA-256 と照合します。 | [エフェクトカタログ](/ja/guide/layouts/building/background-effects/#効果カタログ) |
| パッケージのビルド記録 | package receipt | 製品パッケージのビルド時に、各ファイルのチェックサムと、ビルド・検証に使った Framework のリリースを記録する機械可読ファイル。 | [製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)、[バージョン：リリースを固定する](/ja/guide/connection/versions/) |
| フォーカスリング | focus ring, `--sf-focus--*` | キーボードフォーカスを示す共通の `outline`。2 px の実線を要素の縁から1 px 離して描きます。 | [フォーカス](/ja/guide/size-and-type/focus/) |
| コンポーネント | component, `.sf-*` | 決まった HTML 構造と外観を持つ再利用可能な要素。 | [コンポーネントとは](/ja/guide/components/what-is/#コンポーネントとは) |
| コンテナー（色の役割の一部） | `-container` | 役割の色調を使った控えめな半透明の背景。 | [役割、前景色、コンテナの関係](/ja/guide/colour/colour-roles/#役割-前景色-コンテナの関係) |
| 契約テスト | contract test | ソースや契約を参照し、動作を実現する仕組みを検証するテスト。 | [保守側の検証ゲート](/ja/guide/standards/framework-checks/#保守側の検証ゲート) |
| ブレークポイント | breakpoint, `sm:` … `xxl:` | レスポンシブユーティリティが適用され始めるビューポート幅。 | [画面幅のブレークポイント](/ja/guide/utilities/conditions/#画面幅のブレークポイント) |
| サイズスケール | size ladder, `size` | すべてのコンポーネントで共有する `1/3`、`1/2`、`1`、`2`、`3` の段階。 | [共通のサイズスケール](/ja/guide/size-and-type/size-ladder/)、[全コンポーネント共通のサイズスケール](/ja/guide/components/settings/#全コンポーネント共通のサイズスケール) |
| 論理方向 | logical side, `inline-start`, `inline-end` | 左と右の代わりに、書字方向に応じた行頭と行末を使う指定。 | [テキストの方向](/ja/guide/size-and-type/directions/) |
| レイアウト | layout, composition | ページの構成を検証可能な JSON で表したもの。 | [レイアウトの役割](/ja/guide/layouts/introduction/what-is-layout/) |
| スマートコンポーネントのマニフェスト | `smart.manifest.json`、規約 `simai.smart-component-manifest` | コンポーネントのプロパティ、イベント、状態、利用準備の段階を記述した機械可読ファイル。 | [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/) |
| 型マニフェスト | type manifest, `simai.composition.type-manifest` | レイアウトノードの型の契約。データ、設定、スロット、レンダラーを定めます。 | [型マニフェスト](/ja/guide/layouts/reference/type-manifest/) |
| 挿入位置 | insertSlot | 呼び出し元から内容を渡せる Recipe テンプレート内の位置。 | [Recipe の用語](/ja/guide/layouts/building/recipe-templates-and-variants/#recipe-の用語) |
| コンポーネントのモディファイア | `sf-<component>--<value>` | コンポーネントのバリエーションを選ぶクラス。 | [構成：ルート、部品、モディファイア、状態](/ja/guide/components/what-is/#構成-ルート-部品-モディファイア-状態) |
| 操作の意図 | intent | 利用者が求めた操作をコンポーネントから伝えるメッセージ。どう処理するかはアプリケーションが決めます。 | [サーバーから取得するデータ](/ja/guide/smart-components/data/)、[直接変更せず意図を伝える](/ja/guide/layouts/editor/overview/#編集操作の意図をアプリに伝える仕組み) |
| 検証スイート | conformance kit | 特定バージョンのホストポートを検証するためのデータ、操作の意図、期待される応答のサンプル。 | [検証スイート](/ja/guide/standards/ports/#検証スイート) |
| ページ領域 | `layout.regions`, `layout.region` | アクセシビリティのランドマークを持つ、ページの固定領域。 | [ページの領域](/ja/guide/layouts/building/slots/#ページの領域) |
| スマートコンポーネントの共通基盤 | shared Smart runtime, `core/js/smart-base.js` | Lit、スマートコンポーネントの基底クラス、共通モジュールを収めたページ共通のファイル。最初のスマート要素でコアが読み込み、各コンポーネントのモジュールには同梱しません。 | [スマートコンポーネントの共通基盤](/ja/guide/connection/loader/#スマートコンポーネントの共通基盤) |
| on 色の役割 | `--sf-on-*` | 対応する背景色の上に置く文字やアイコンの色。 | [役割、前景色、コンテナの関係](/ja/guide/colour/colour-roles/#役割-前景色-コンテナの関係) |
| 遅延依存関係 | lazy relation, `{name, lazy: true}` | `sf-loader-ready` 後にブラウザーが空いているとき、または要求された時点で Loader が読み込む依存関係。 | [依存関係](/ja/guide/connection/loader/#依存関係) |
| コンポーネントパッケージ | component package, `SF_BOOT_CONFIG.packages` | 独自のカタログと規則ファイルを持つスマートコンポーネントの集合。ページ上の宣言に応じて Loader が製品パッケージなどを読み込みます。規約は `simai.component-package`。現行の 1.1.3 は 1.1.0 から採用しているマニフェストスキーマ 2.5.0 を固定しています。版 1.0.0（スキーマ 2.2.0）は旧版です。 | [コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)、[コンポーネントパッケージ（`simai.component-package`）](/ja/guide/standards/map/#コンポーネントパッケージ-simai-component-package) |
| 製品パッケージ | product package、`SF_BOOT_CONFIG.packages.<name>` | 複合コンポーネントを含む、1つの製品のスマートコンポーネント群。コンポーネントリポジトリ（Larena の場合は SIMAI Pro、`simai/ui-pro`）のソースを Framework ソースのリビジョンに固定し、`sf-build` でビルドします。製品のライセンスで、ビルド記録とともに製品の配布物に同梱します。例は `simai/ui-pro` の `pro` パッケージです。 | [製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)、[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ) |
| パレット | palette | ほぼ白からほぼ黒までの、同じ色の16段階のトーン。 | [色のプリミティブとパレット](/ja/guide/colour/palettes/) |
| 依存関係一覧 | `simai.composition.dependencies` | Document のビルドに実際に使われたものの一覧。 | [依存関係一覧とキャッシュ](/ja/guide/layouts/content-and-data/snapshots-and-cache/#依存関係の一覧とキャッシュ) |
| コントロールの高さ | `height` | コントロールの内容の上下に確保する余白の量。 | [高さを指定する `height`](/ja/guide/size-and-type/size-ladder/#高さを指定する-height) |
| 領域の表示密度 | density, `data-sf-density="compact"` | 領域内またはアプリ全体のコントロールの高さ、余白、アイコン、文字を一緒に1段階小さくする設定。デスクトップでのみ有効です。 | [表示密度](/ja/guide/size-and-type/density/) |
| サーフェス（背景） | surface, `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card`, `--sf-surface-popup` | ページ、領域、カード、ポップアップなどの配置面に使うニュートラルな背景。 | [背景](/ja/guide/colour/surfaces/)、[サーフェスとその上のコンテンツ](/ja/guide/colour/colour-roles/#サーフェスとその上のコンテンツ) |
| ホストポート | host port, `simai.composite-host-port` | コンポーネントとアプリケーションが連携するための、明示的に宣言されバージョン管理されたインターフェース。 | [ポート](/ja/guide/smart-components/data/#ポート)、[ポートと検証スイート](/ja/guide/standards/ports/) |
| ルーティングポート | routing port | コンポジション内でコンポーネントを接続するための、型付きの入力または出力。 | [役割と接続](/ja/guide/smart-components/assemblies/#ロールと接続)、[複合コンポーネントとコンポーネント間の接続](/ja/guide/layouts/building/composite-smart-component/) |
| 配布物 | distribution, `ui` | プロジェクトが読み込む Framework のビルド済みファイル。圧縮版と可読版があります。製品パッケージは製品側の配布物に含まれます。 | [配布物とは](/ja/guide/connection/delivery/)、[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ) |
| 連携規則 | `simai.interaction-rules` | スマートコンポーネントが読み込み、他の要素との通信、描画を行う方法を定めた規約。 | [コンポーネント間の連携規則](/ja/guide/standards/interaction-rules/) |
| 旧名称 | alias | 互換性のために引き続き使える、属性、値、クラス、イベントの以前の名前。 | [移行の2段階](/ja/guide/connection/change-lifecycle/#移行の-2-段階)、[正式な名前と互換性](/ja/guide/components/settings/#正式な名前と互換性) |
| プリミティブ | primitive, `--sf-primary-40`, `--sf-a4` | テーマによらない具体的な値を持つトークン。 | [プリミティブ、役割、コンポーネントトークンの3階層](/ja/guide/colour/design-tokens/#プリミティブ-役割-コンポーネントトークンの3階層)、[基本単位とプリミティブのスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール) |
| 透明度のスケール | alpha scale | 3系統に共通する11段階の不透明度。 | [不透明度](/ja/guide/colour/transparency/) |
| コンポーネントの公開変数 | public variable, `--sf-button-radius` | コンポーネントがカスタマイズ用に公開する変数。ブロック名の後をハイフン1つで区切ります。名前は安定しており、変更は変更履歴を通じて行います。 | [コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数) |
| 型レジストリ | type registry | レンダラーを備えたコンポジションの型マニフェストの集合。 | [ノードの型](/ja/guide/layouts/introduction/levels/#ノードの種類) |
| ウィンドウモード | windows mode, `data-sf-effect-windows`, `capabilities: ["windows"]` | カード群の背面で1つの背景エフェクトを描き、ウィンドウとして設定したカード越しにだけ見せる表示方式。 | [ウィンドウモード](/ja/guide/layouts/building/background-effects/#ウィンドウモード) |
| エフェクトのテーマモード | theme mode, `data-sf-effect-theme` | 配置したエフェクトの配色を選ぶ `auto`、`dark`、`light` の設定。 | [テーマモード](/ja/guide/layouts/building/background-effects/#テーマモード) |
| レンダラー | renderer | Document のノードをマークアップに変換する、型ごとの関数。 | [ページが描画されるまで](/ja/guide/layouts/introduction/document-flow/#ページが組み立てられるまで) |
| 色の役割 | colour role, `--sf-primary`, `--sf-on-surface` | 色の用途を表し、テーマに応じて値が変わるトークン。 | [色の役割](/ja/guide/colour/colour-roles/) |
| セクション | `layout.section` | ページを意味のある単位に分ける、レイアウト内の領域。 | [セクション](/ja/guide/layouts/building/section/) |
| レイアウトのスロット | slot | 子ノードを置く名前付きの場所。使用できるスロットはノードの型マニフェストで定義します。 | [スロットと並び順](/ja/guide/layouts/building/slots/) |
| スマートコンポーネントのスロット | `slot="…"` | タグの利用者が渡したコンテンツを配置する名前付きの場所。 | [コンテンツとスロット](/ja/guide/smart-components/slots/) |
| 入力スナップショット | `simai.composition.inputs` | 1回のビルド全体で固定される設定とコンテンツ。 | [入力スナップショット](/ja/guide/layouts/content-and-data/snapshots-and-cache/#入力のスナップショット) |
| 複合スマートコンポーネント | composite smart component, `kind: "composite"` | ほかのスマートコンポーネントを共通のロジックで組み合わせたスマートコンポーネント。 | [複合スマートコンポーネント](/ja/guide/introduction/levels/#複合スマートコンポーネント)、[ビルド](/ja/guide/smart-components/assemblies/) |
| 規約 | standard, Standard Contract | 満たすべき要件を文書化し、ハッシュで固定したもの。 | [規約とは](/ja/guide/standards/what-is/#規約とは)、[規約の形式：Standard Contract](/ja/guide/standards/what-is/#標準の形式-standard-contract) |
| 寸法の規約 | geometry standard | 共通のサイズスケール、余白、整列軸を定め、実測で検証する規則。 | [寸法の規約と検証](/ja/guide/size-and-type/geometry/#寸法の規約と検証) |
| テーマ | theme, `theme-light`, `theme-dark` | `color-scheme` を設定し、各役割で `light-dark()` のどちらの値を使うかを決めるクラス。 | [テーマ](/ja/guide/colour/themes/#テーマ) |
| 値の型 | value type, `record-ids` | `layout.scope` のルートでやり取りできる値の型。定められた型の一覧から選び、それぞれにスキーマと検証があります。 | [ルート値の型](/ja/guide/layouts/reference/value-types/) |
| コンポーネントトークン | component token, `--sf-button--background-color` | コンポーネント内部の部品ごとの変数。バリエーションや状態に応じて外観を変えます。プロジェクトの公開設定には使いません。 | [プリミティブ、役割、コンポーネントトークンの3階層](/ja/guide/colour/design-tokens/#プリミティブ-役割-コンポーネントトークンの3階層)、[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)、[デザインの変更方法](/ja/guide/colour/themes/#デザインの変更方法) |
| 利用準備の段階 | readiness | スマートコンポーネントの検証状況。`inventoried` から `accepted` までの区分があり、`host-required` はホストポートが必要なことを示します。 | [コンポーネントの利用準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) |
| ユーティリティの条件 | condition, `md:`, `hover:`, `cq-md:` | ユーティリティを適用する状況を表すプレフィックス。 | [適用条件](/ja/guide/utilities/conditions/) |
| コンテナー条件 | container condition, `query-container`, `cq-*` | ウィンドウ幅の代わりにコンテナー幅で判定する条件。 | [コンテナーの幅](/ja/guide/utilities/conditions/#コンテナーの幅) |
| ユーティリティクラス | utility | 1つのプロパティを指定するプレフィックスなしのクラス。値はトークンから取得します。 | [ユーティリティ](/ja/guide/introduction/levels/#ユーティリティ)、[ユーティリティの役割](/ja/guide/utilities/what-is/) |
| 背景エフェクト | background effect, `simai.effect`, `effect.json`, `SF.Effects` | ページの特定領域をアニメーション表示する背景。マニフェストと `mount` を持つモジュールで構成され、対応する配色で描画します。領域には実際に描画した配色に合うテーマを適用します。 | [背景エフェクト](/ja/guide/layouts/building/background-effects/)、[配色、色、コントラスト](/ja/guide/layouts/building/background-effects/#配色-色-コントラスト) |
| フラグメント | fragment | パラメーターや挿入位置を持たない、再利用可能な Recipe の一部。 | [Recipe の用語](/ja/guide/layouts/building/recipe-templates-and-variants/#recipe-の用語) |
| インターフェースフラグメント | interface fragment, `simai.interface-fragment` | ページの名前付き領域に置く複合コンポーネント。領域、ポート、入出力、アクセス権、アドレスのキー、予算を記述します。Recipe のフラグメントとは別の概念です。 | [インターフェースフラグメント](/ja/guide/layouts/building/interface-fragments/)、[インターフェースフラグメント（`simai.interface-fragment`）](/ja/guide/standards/map/#インターフェースフラグメント-simai-interface-fragment) |
| Recipe テンプレート | template | パラメーターと挿入位置を備えた、ページまたはセクションの共通形式。 | [Recipe の用語](/ja/guide/layouts/building/recipe-templates-and-variants/#recipe-の用語) |
| スマートコンポーネントのテンプレート | template, `templateContext()` | 解決済みの値を受け取り、Lit のマークアップを返す関数。 | [マークアップとテンプレート](/ja/guide/smart-components/markup/) |
| 参照ホスト | reference host | コンポーネントの検証スイートを実行するための、テスト用ホストの実装。 | [参照ホスト](/ja/guide/standards/ports/#参照ホスト) |
| インターフェースの言語 | `lang`, `page-language.js` | コンポーネントが自身の文言に使う言語を選ぶ規則。 | [インターフェースの言語](/ja/guide/size-and-type/language/) |
| Core | `distr/core` | スタイル、トークン、テーマ、Loader、スマートコンポーネントの基盤を含む Framework のコア。 | [デザイントークンと Core](/ja/guide/introduction/levels/#デザイントークンと-core)、[ソースと配布物](/ja/guide/introduction/structure/#ソースと配布物) |
| Loader | `SF.Loader` | マークアップ内のクラスやタグに対応するモジュールを読み込む Core のモジュール。 | [Loader](/ja/guide/introduction/structure/#loader)、[Loader の仕組み](/ja/guide/connection/loader/) |
| Recipe | `simai.composition.recipe`、規約 `simai.composition-recipe` | テンプレート、バリエーションの選択、入力を使ってページを構築する規則。 | [3つの表現を使う理由](/ja/guide/layouts/introduction/recipe-document-html/#三つの形式を使う理由)、[テンプレート、挿入、バリエーション](/ja/guide/layouts/building/recipe-templates-and-variants/)、[Recipe（`simai.composition-recipe`）](/ja/guide/standards/map/#recipe-simai-composition-recipe) |
| スマートコンポーネント | smart component, `<sf-*>` | 独自の HTML タグで表現し、振る舞い、状態、イベントを持つ要素。 | [スマートコンポーネント](/ja/guide/introduction/levels/#スマートコンポーネント)、[スマートコンポーネント](/ja/guide/smart-components/) |
| `change` | イベント | すべてのコントロールに共通する、値の変更確定を通知するイベント。 | [機械的に置換できる変更履歴](/ja/guide/connection/updating/#機械的な置換ができる例)、[イベント `change`](/ja/guide/smart-components/page/#change-イベント) |
| `SF.deprecations` | — | スマートコンポーネントがページ上で読み取った旧名称の一覧。 | [動作中のページで旧名称を調べる](/ja/guide/connection/change-lifecycle/#ページ上で使用中の非推奨項目)、[旧名称のエイリアス](/ja/guide/smart-components/names/#旧名の別名) |
| `sf-upgrade` | `scripts/sf-upgrade.mjs` | 変更履歴に基づいてプロジェクトを更新するツール。 | [`sf-upgrade` ツール](/ja/guide/connection/updating/#sf-upgrade-ツール) |
| `sf-build` | `ui-builder/bin/sf-build.js`, `libs/api.js` | Framework とコンポーネントパッケージのビルドツール。バイト単位で一致する2回のビルド、パッケージのビルド記録、出力ディレクトリ `--out` に対応します。 | [パッケージのビルド：`sf-build`](/ja/guide/introduction/structure/#sf-buildによるパッケージのビルド) |
