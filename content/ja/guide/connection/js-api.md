---
title: "JavaScript API"
description: "Framework の公開 API をレイヤー別に整理し、個別の解説に案内します。"
---

# JavaScript API

Framework は関数とオブジェクトを `window.SF` に公開します。この索引では、どのレイヤーが API をページに提供するかで公開名を分類しています。各項目から[関数](/ja/guide/functions/)の個別ページか、関連する解説に移動できます。コンポーネントのスクリプト API（`SF.Input`、`SF.Tabs` など）は、各コンポーネントのページを参照してください。

公開名の意味は維持されます。属性と同様、名前の変更や削除は変更レジストリで告知します（[変更のライフサイクル](/ja/guide/connection/change-lifecycle/)）。実行環境の内部名 `SF.__internal` はどのリリースでも変わる可能性があるため、ページから直接呼び出しません。`SF` に直接公開されていた旧名（`SF.send`、`SF.litHtml` など）は変更レジストリに記載された期限まで利用でき、使用状況は `SF.deprecations` に記録されます。

コンポーネントセット（pro、view、chat、mail、editor、effects、chart）の関数は `SF.package('<set>')` 経由で利用します。詳しくは各セットのドキュメントを参照してください（[セットの API](/ja/guide/functions/loading/package/)）。

## レイヤー別の API

この一覧はリリース契約 `ui-87018fb0417e`（`core/contracts/public-js-api.json`）に基づき、リリースとともに更新されます。

### コア

`core.js` の実行直後から利用できます。待機は不要です。

|名前|機能|詳細|
|:---|:---|:---|
| `SF.aliases` |要素が受け付けるイベント、設定、属性の旧名。|[名前と共通の文言](/ja/guide/smart-components/names/)|
| `SF.Assembly` |複合コンポーネントの実行環境。|[複合コンポーネント](/ja/guide/smart-components/assemblies/)|
| `SF.breakpoints` |スクリプトから使う画面幅のブレークポイント。|[ブレークポイント](/ja/guide/functions/screen/breakpoints/)|
| `SF.codeCopy` |本文中のコードを押したときにコピーします。|[本文中のコードをコピーする](/ja/guide/functions/actions/code-copy/)|
| `SF.Composition` |コンポジションとブロックエディター用のヘルパー。|[コンポジション API](/ja/guide/layouts/reference/api/)|
| `SF.copyFeedback` |独自のコピーボタンに結果を表示します。成功時はチェックマークと読み上げ用の「コピーしました」、失敗時はヒントを表示します。|[テキストのコピー](/ja/guide/functions/actions/copy-text/)|
| `SF.copyText` |テキストをクリップボードにコピーします。|[テキストのコピー](/ja/guide/functions/actions/copy-text/)|
| `SF.deprecations` |まだ使用できる旧名と、その置き換え先を返します。|[変更のライフサイクル](/ja/guide/connection/change-lifecycle/)|
| `SF.device` |コンポーネントの表示領域（スマートフォンまたはデスクトップ）とページのポインター種別を判定し、devices の指定に応じて項目を絞り込みます。|[端末のレイアウトとポインター](/ja/guide/functions/screen/device/)|
| `SF.displaySettings` |サイトで利用者が選んだ文字サイズ、配色、間隔、動きの設定。|[表示設定](/ja/guide/functions/person/display-settings/)|
| `SF.EarlyPort` |マークアップで宣言したポートから、コンポーネントのコードを実行する前に最初のリクエストを送ります。|[サーバーのデータ](/ja/guide/smart-components/data/)|
| `SF.Effects` |背景エフェクトエンジンの旧名。現在の名前は `SF.package('effects')` です。|[背景エフェクト](/ja/guide/layouts/building/background-effects/)|
| `SF.format` |日付、曜日、数値、ファイルサイズをページの言語で表示します。|[日付、数値、ファイルサイズ](/ja/guide/functions/text/format/)|
| `SF.FragmentRefresh` |ブロック内のリンクとフォームを処理し、ページ全体を読み直さずにそのブロックを更新します。|[ブロックの更新](/ja/guide/layouts/building/block-refresh/)|
| `SF.icons` |利用者が選択できるアイコンの一覧。|[アイコンの選択](/ja/guide/functions/person/icons/)|
| `SF.language` |ページ全体の言語と、コンポーネント用に追加した文言。|[ページの言語](/ja/guide/functions/text/language/)|
| `SF.loadRuntime` |Loader が呼び出し、スマートコンポーネントの共通実行環境を読み込みます。|[読み込みと共有環境](/ja/guide/smart-components/runtime/)|
| `SF.locales` | SIMAI の言語一覧と、その中からのシステム言語の選択。 | [ページの言語](/ja/guide/functions/text/language/) |
| `SF.longPress` |リスト、カード、ボードで共通のタッチ長押し処理。|[長押し](/ja/guide/functions/screen/long-press/)|
| `SF.Mask` |入力マスクを設定し、マスクに従って値の書式を整えます。|[入力マスク](/ja/guide/functions/text/mask/)|
| `SF.menu` |ボタンまたは指定位置にページ共通の操作メニューを開き、選ばれた項目を返します。|[コンテキストメニュー](/ja/smart/navigation/context-menu/#ページ共通のメニュー)|
| `SF.newTabLink` |新しいタブで開くリンクに印と説明を付け、必要に応じて再適用します。|[リンク](/ja/components/navigation/link/#新しいタブ)|
| `SF.notifications` |通知領域の設定と、表示されたメッセージ。|[通知](/ja/guide/functions/actions/notify/)|
| `SF.notify` |ページの通知領域にメッセージを表示します。|[通知](/ja/guide/functions/actions/notify/)|
| `SF.package` |コンポーネントセットが登録した関数を API として返します。|[セットの API](/ja/guide/functions/loading/package/)|
| `SF.pageLanguage` |ページ内のノードに適用される言語を返します。|[コンポーネントの文言](/ja/guide/functions/text/page-text/)|
| `SF.pageText` |ノードの言語でコンポーネントの文言を取得します。|[コンポーネントの文言](/ja/guide/functions/text/page-text/)|
| `SF.Position` |ポップオーバーをアンカーに合わせて配置します。|[アンカーへの配置](/ja/guide/functions/screen/position/)|
| `SF.Preferences` |利用者が選んだ並び順、幅、ソート順などの表示設定を保存します。|[ビューの設定](/ja/guide/functions/person/preferences/)|
| `SF.readingPosition` |スクロールできるカラム内で、読んでいた位置を保存します。|[読書位置](/ja/guide/functions/screen/reading-position/)|
| `SF.ready` |Promise またはコールバックで Loader の起動を待ちます。|[Loader の準備完了](/ja/guide/functions/loading/ready/)|
| `SF.RegionNavigation` |コンテンツ領域を差し替えてページ間を移動します。|[ページ内の領域への移動](/ja/guide/layouts/building/region-navigation/)|
| `SF.RuleLoader` |読み込みルールとコンポーネントパッケージを登録します。|[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)|
| `SF.runtimeModule` |ビルド済みスマートコンポーネントが使用する共通の実行環境モジュール。|[読み込みと共有環境](/ja/guide/smart-components/runtime/)|
| `SF.safeHref` |リンク先の URL をそのまま使用できるか判定します。|[外部の HTML](/ja/guide/functions/text/sanitize-html/)|
| `SF.sanitizeHtml` |外部から受け取った HTML をページへの挿入前にサニタイズします。|[外部の HTML](/ja/guide/functions/text/sanitize-html/)|
| `SF.shortcuts` | ページのキーボードショートカット：登録、競合、キーの記録。 | [ツールチップ：キーボードショートカット](/ja/smart/feedback/tooltip/) |
| `SF.tags` |改名されたスマートコンポーネントの旧タグ。|[名前と共通の文言](/ja/guide/smart-components/names/)|
| `SF.workspace` |一覧、メイン領域、パネルを含む作業領域を管理します。|[作業領域](/ja/guide/layouts/building/workspace/)|

### Loader

以下の API は Loader の起動後、`sf-loader-init` イベントまたは `await SF.ready` の後でまとめて利用可能になります。

|名前|機能|詳細|
|:---|:---|:---|
| `SF.create` |名前を指定してコンポーネントの要素を作成します。|[要素の作成](/ja/guide/functions/loading/create/)|
| `SF.createAsync` |要素を作成し、そのタグが定義されるまで待ちます。|[要素の作成](/ja/guide/functions/loading/create/)|
| `SF.Loader` |必要なコンポーネントを読み込み、新たに追加されたページの要素を監視します。|[オンデマンドでの読み込み](/ja/guide/functions/loading/loader/)|
| `SF.loadSmartBase` |スマートコンポーネントの基盤を読み込みます。|[スマートコンポーネント基盤の読み込み](/ja/guide/functions/loading/smart-base/)|
| `SF.smartBaseReady` |読み込み方法にかかわらず、スマートコンポーネントの基盤が準備できると解決する Promise。|[スマートコンポーネント基盤の読み込み](/ja/guide/functions/loading/smart-base/)|
| `SF.whenDefine` |`SF.whenDefined` の旧名。|[要素を待つ](/ja/guide/functions/loading/when-defined/)|
| `SF.whenDefined` |スマートコンポーネントの要素が定義されるまで待ちます。|[要素を待つ](/ja/guide/functions/loading/when-defined/)|
| `SF.whenFieldRenderers` |フィールドレンダラーのセットを読み込みます。|[プロパティ型に対応するフィールド](/ja/guide/smart-components/field-renderers/)|

### スマートコンポーネントの基盤

ページの最初のスマートコンポーネントが読み込まれたとき、または `await SF.loadSmartBase()` の後に利用可能になります。

|名前|機能|詳細|
|:---|:---|:---|
| `SF.html` |スマートコンポーネントの描画用テンプレートタグ。|[独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)|
| `SF.nothing` |テンプレート内の空の位置を表します。|[独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)|
| `SF.render` |指定したノードにテンプレートを描画します。|[独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)|
| `SF.SfBaseElement` |スマートコンポーネントの基本クラス。|[独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)|
| `SF.smart` |独自のスマートコンポーネントを作るための基本クラスとヘルパー。|[独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)|

### コンポーネントのスクリプト

コンポーネントのオブジェクトは、ページのマークアップに従って Loader が読み込んだ後に利用できます。各メソッドはコンポーネントのページで説明しています。

|名前|詳細|
|:---|:---|
| `SF.AdminMenu` |[管理メニューの基盤](/ja/components/internal/admin-menu/#javascript)|
| `SF.AnchoredBadge` |[バッジ](/ja/components/feedback/badges/#アンカー用のバージョン)|
| `SF.ButtonGroup` |[ボタングループ](/ja/components/actions/button-group/#javascript)|
| `SF.Carousel` |[カルーセル](/ja/components/overlays-media/carousel/)|
| `SF.Checkbox` |[チェックボックス](/ja/components/forms/checkbox/#javascript)|
| `SF.Clipboard` |[コピー](/ja/components/actions/clipboard/#javascript)|
| `SF.CompositionOverlay` |[エディターのオーバーレイ](/ja/smart/editor/composition-overlay/#メソッド)|
| `SF.CountryCode` |[国番号](/ja/components/forms/country-code/#javascript)|
| `SF.DownloadFile` |[ファイルのダウンロード](/ja/components/actions/download-file/#javascript)|
| `SF.fieldRenderers` |[プロパティ型に対応するフィールド](/ja/guide/smart-components/field-renderers/)|
| `SF.FileUpload` |[ファイルのアップロード](/ja/components/forms/file-upload/#javascript)|
| `SF.Flag` |[旗](/ja/components/content/flag/#javascript)|
| `SF.Gallery` |[ギャラリー](/ja/smart/content/gallery/#ギャラリー要素を置かずに開く)|
| `SF.Highlight` |[コードのハイライト](/ja/components/content/highlight/#javascript)|
| `SF.InlineEditor` |[インラインエディター](/ja/smart/editor/inline-editor/#メソッド)|
| `SF.Input` |[テキスト入力欄](/ja/components/forms/inputs/#javascript)|
| `SF.ProgressBar` |[進捗表示](/ja/components/feedback/progress-bar/#javascript)|
| `SF.ProgressScale` |[進捗スケール](/ja/components/feedback/progress-scale/#javascript)|
| `SF.Radio` |[ラジオボタン](/ja/components/forms/radio/#javascript)|
| `SF.RangeSlider` |[範囲スライダー](/ja/components/forms/range-slider/#javascript)|
| `SF.Resizer` |[幅の変更](/ja/smart/overlays/resizer/#メソッド)|
| `SF.Scrollbar` |[スクロールバー](/ja/components/tools/scrollbar/#javascript)|
| `SF.Slider` |[コンテンツスライダー](/ja/components/overlays-media/slider/#javascript)|
| `SF.Sortable` |[ドラッグによる並べ替え](/ja/smart/editor/sortable/#メソッド)|
| `SF.Spinner` |[スピナー](/ja/components/feedback/spinner/#javascript)|
| `SF.Switch` |[スイッチ](/ja/components/forms/switch/#javascript)|
| `SF.Tab` |[タブの旧名](/ja/components/navigation/tabs/#以前の名前)|
| `SF.Tabs` |[タブ](/ja/components/navigation/tabs/#javascript)|
| `SF.Textarea` |[複数行の入力欄](/ja/components/forms/textarea/#javascript)|
| `SF.ThemePalette` |[コードでテーマを設定する](/ja/smart/forms/color/#コードでテーマを扱う)|
| `SF.Toast` |[トースト通知](/ja/components/feedback/toast/#javascript)|
| `SF.Tree` |[ツリー](/ja/components/navigation/tree/#javascript)|
| `SF.Verification` |[確認コード](/ja/components/forms/verification/#javascript)|

## 関連項目

- [関数](/ja/guide/functions/)では、関数を用途別に、使用例とともに紹介します。
- [Loader の仕組み](/ja/guide/connection/loader/)では、ページを開いたときの処理と、各 API が利用可能になる順序を説明します。
- [変更のライフサイクル](/ja/guide/connection/change-lifecycle/)では、公開名の変更と削除の手順を説明します。
