---
title: "コンポーネント"
description: "各スマートコンポーネントのロールとキーボード操作を一覧にし、詳しいアクセシビリティ仕様へのリンクを示します。"
---

# コンポーネント

各スマートコンポーネントは、自身のロール、名前、状態を設定し、キーボード操作を処理します。以下は対象リリースのコンポーネント仕様に基づく一覧です。「ロール」は主要な要素に設定されるロール、「操作キー」はそのコンポーネントが処理するキーです。名前、状態の通知、フォーカスの動作は、リンク先の「アクセシビリティ」節で確認できます。

ロール欄の「—」は、コンポーネント全体に専用のロールを設定しないことを示します。ボタン、入力欄、リストなどの構成要素がそれぞれの役割を担います。

| コンポーネント | ロール | 操作キー |
|:---|:---|:---|
| [インラインエディター](/ja/smart/editor/inline-editor/#アクセシビリティ) | — | Enter, Escape, Shift+Enter, Mod+B, Mod+I … |
| [アバター](/ja/smart/content/avatar/#アクセシビリティ) | `img` | Tab |
| [アバター一覧](/ja/smart/content/avatars/#アクセシビリティ) | `group` | — |
| [アコーディオン](/ja/smart/content/accordion/#アクセシビリティ) | — | Tab, Enter, Space, ArrowUp, ArrowDown, Home, End |
| [バッジ](/ja/smart/feedback/badges/#アクセシビリティ) | — | — |
| [ドロワー](/ja/smart/overlays/drawer/#アクセシビリティ) | `dialog` | Tab, Shift+Tab, Escape |
| [タブ](/ja/smart/navigation/tabs/#アクセシビリティ) | `tablist` | Tab, Enter, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [時刻](/ja/smart/content/time/#アクセシビリティ) | `time` | Tab, Escape |
| [ポップオーバー](/ja/smart/overlays/popover/#アクセシビリティ) | `dialog` | Tab, Enter, Space, Escape |
| [トースト通知](/ja/smart/feedback/toast/#アクセシビリティ) | `status` | Tab |
| [検索による選択](/ja/smart/forms/lookup/#アクセシビリティ) | `combobox` | Tab, Enter, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, Backspace, Delete |
| [カードによる選択](/ja/smart/forms/input-choice/#アクセシビリティ) | `radiogroup` | Tab, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight |
| [プロフィール選択](/ja/smart/composite/profile-picker/#アクセシビリティ) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End |
| [言語選択](/ja/smart/navigation/language/#アクセシビリティ) | `radiogroup` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [ドロップダウン](/ja/smart/navigation/dropdown/#アクセシビリティ) | `combobox` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End, PageUp, PageDown |
| [ギャラリー](/ja/smart/content/gallery/#アクセシビリティ) | `list` | Tab, Enter, Space |
| [ツリー](/ja/smart/navigation/tree/#アクセシビリティ) | `tree` | Tab, Enter, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [ファイルアップロード](/ja/smart/forms/file-upload/#アクセシビリティ) | `button` | Tab, Enter, Space |
| [変更の表示](/ja/smart/content/change/#アクセシビリティ) | — | Tab, Enter, Space |
| [幅の変更](/ja/smart/overlays/resizer/#アクセシビリティ) | `separator` | Tab, Enter, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown |
| [アイコン](/ja/smart/content/icons/#アクセシビリティ) | `img` | — |
| [日付選択](/ja/smart/forms/datepicker/#アクセシビリティ) | `dialog` | Tab, Shift+Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown, Shift+PageUp, Shift+PageDown |
| [閉じるボタン](/ja/smart/actions/close/#アクセシビリティ) | `button` | Tab, Enter, Space |
| [コピーボタン](/ja/smart/actions/copy-button/#アクセシビリティ) | `button` | Tab, Enter, Space |
| [ボタン](/ja/smart/actions/buttons/#アクセシビリティ) | `button` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown |
| [アイコンボタン](/ja/smart/actions/icon-buttons/#アクセシビリティ) | `button` | Tab, Enter, Space |
| [確認コード](/ja/smart/forms/code-input/#アクセシビリティ) | `group` | Tab, ArrowLeft, ArrowRight, Home, End, Backspace |
| [国番号](/ja/smart/forms/country-code/#アクセシビリティ) | `textbox` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End |
| [数量](/ja/smart/forms/quantity/#アクセシビリティ) | `spinbutton` | Tab, Enter, Escape, ArrowUp, ArrowDown, Home, End, PageUp, PageDown |
| [プログレスリング](/ja/smart/feedback/progress-ring/#アクセシビリティ) | `meter` | — |
| [コンテキストメニュー](/ja/smart/navigation/context-menu/#アクセシビリティ) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [フィード](/ja/smart/content/list-feed/#アクセシビリティ) | `region` | Tab, ArrowUp, ArrowDown, Home, End |
| [ページ送り](/ja/smart/navigation/pager/#アクセシビリティ) | `navigation` | Tab, Enter, Space, ArrowLeft, ArrowRight, BracketLeft, BracketRight |
| [ウィザード](/ja/smart/composite/wizard/#アクセシビリティ) | `region` | Tab, Enter, Space, Escape |
| [メニュー](/ja/smart/navigation/menu/#アクセシビリティ) | `navigation` | Tab, Enter, Space, Escape |
| [複数行の入力欄](/ja/smart/forms/textarea/#アクセシビリティ) | `textbox` | Tab |
| [モーダルダイアログ](/ja/smart/overlays/modal/#アクセシビリティ) | `dialog` | Tab, Shift+Tab, Escape |
| [設定](/ja/smart/navigation/settings/#アクセシビリティ) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [エディターのオーバーレイ](/ja/smart/editor/composition-overlay/#アクセシビリティ) | `tree` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [目次](/ja/smart/navigation/contents/#アクセシビリティ) | `navigation` | Tab, Enter, Space, Escape |
| [ページネーション](/ja/smart/navigation/pagination/#アクセシビリティ) | `navigation` | Tab, Enter, Space |
| [スイッチ](/ja/smart/forms/switch/#アクセシビリティ) | `switch` | Tab, Space |
| [ドラッグによる並べ替え](/ja/smart/editor/sortable/#アクセシビリティ) | — | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [通知バー](/ja/smart/feedback/alert-bar/#アクセシビリティ) | `region` | Tab, Enter, Space, Escape |
| [指標タイル](/ja/smart/content/tile-metric/#アクセシビリティ) | `group` | Tab, Enter, Space |
| [ツールチップ](/ja/smart/feedback/tooltip/#アクセシビリティ) | `tooltip` | — |
| [ヘルプボタン](/ja/smart/feedback/help-mark/#アクセシビリティ) | `button` | Tab, Enter, Space, Escape |
| [確認](/ja/smart/actions/confirm/#アクセシビリティ) | `group` | Tab, Enter, Space, Escape |
| [変更の確認](/ja/smart/actions/confirm-change/#アクセシビリティ) | `region` | Tab, Enter, Space |
| [サイト内検索](/ja/smart/composite/search/#アクセシビリティ) | `dialog` | Tab, Enter, Escape, ArrowUp, ArrowDown, ArrowRight, Mod+K, Mod+Enter, Backspace |
| [画像フィールド](/ja/smart/forms/image-field/#アクセシビリティ) | `group` | Tab, Enter, Space |
| [ファイルのプレビュー](/ja/smart/content/file-preview/#アクセシビリティ) | `group` | Tab |
| [プログレスバー](/ja/smart/feedback/progress-bar/#アクセシビリティ) | `progressbar` | — |
| [空の状態](/ja/smart/feedback/empty-state/#アクセシビリティ) | `status` | Tab |
| [ラジオボタン](/ja/smart/forms/radio/#アクセシビリティ) | `radio` | Tab, Space, ArrowUp, ArrowDown |
| [セグメントコントロール](/ja/smart/actions/segmented/#アクセシビリティ) | `radiogroup` | Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [ファイルのダウンロード](/ja/smart/actions/download-file/#アクセシビリティ) | `link` | Tab, Enter, Space |
| [スケルトン](/ja/smart/feedback/skeleton/#アクセシビリティ) | — | — |
| [範囲スライダー](/ja/smart/forms/range-slider/#アクセシビリティ) | `slider` | Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown |
| [コンテンツスライダー](/ja/smart/content/slider/#アクセシビリティ) | `region` | Tab |
| [スピナー](/ja/smart/feedback/spinner/#アクセシビリティ) | `status` | — |
| [リスト](/ja/smart/content/list/#アクセシビリティ) | `list` | Tab, Enter, ArrowUp, ArrowDown, Home, End, F2, Shift+F10, ContextMenu |
| [説明リスト](/ja/smart/content/list-description/#アクセシビリティ) | `group` | Tab, Enter |
| [参照リンク](/ja/smart/content/reference-link/#アクセシビリティ) | `link` | Tab |
| [リストの行](/ja/smart/content/list-item/#アクセシビリティ) | — | Tab, Enter, ArrowUp, ArrowDown, Home, End |
| [タグ](/ja/smart/content/tags/#アクセシビリティ) | `button` | Tab, Enter, Space |
| [テキスト入力欄](/ja/smart/forms/inputs/#アクセシビリティ) | `textbox` | Tab |
| [要対応リスト](/ja/smart/feedback/list-attention/#アクセシビリティ) | `region` | Tab, Enter, Space |
| [通知](/ja/smart/feedback/alert/#アクセシビリティ) | `status` | Tab |
| [チェックボックス](/ja/smart/forms/checkbox/#アクセシビリティ) | `checkbox` | Tab, Space |
| [リッチテキスト](/ja/smart/forms/rich-text/#アクセシビリティ) | `textbox` | Tab, ArrowDown, ArrowLeft, ArrowRight, Home, End, Mod+B, Mod+I, Mod+K … |
| [パンくずリスト](/ja/smart/navigation/breadcrumbs/#アクセシビリティ) | `navigation` | Tab, Enter |
| [処理の進行状況](/ja/smart/feedback/progress-run/#アクセシビリティ) | `region` | Tab, Enter, Space |
| [タイムライン](/ja/smart/content/list-timeline/#アクセシビリティ) | `list` | Tab, Enter, Space, Escape |
| [色選択](/ja/smart/forms/color/#アクセシビリティ) | `group` | Tab, Enter, Space, Escape |
| [URLで指定したページ断片](/ja/smart/content/include/#アクセシビリティ) | — | Tab, Enter, Space |
| [ステップ](/ja/smart/navigation/steps/#アクセシビリティ) | `list` | Tab, Enter, Space |
| [サイトヘッダー](/ja/smart/composite/site-header/#アクセシビリティ) | `banner` | Tab, Enter, Space, Escape |
| [ページヘッダー](/ja/smart/composite/page-header/#アクセシビリティ) | — | Tab, Enter, Space |
| [進捗スケール](/ja/smart/feedback/progress-scale/#アクセシビリティ) | `progressbar` | — |

## キーの使い方

| キー | 一般的な動作 |
|:---|:---|
| Tab、Shift+Tab | 次のコンポーネントまたは前のコンポーネントに移動します。 |
| Enter、Space | 押す、開く、選ぶなどの操作を実行します。 |
| Escape | 閉じて、開いたときの要素にフォーカスを戻します。 |
| 矢印キー、Home、End | リスト、メニュー、タブの中を移動します。Home は先頭、End は末尾に移動します。 |
| PageUp、PageDown | カレンダーの月やリストのページなど、大きな単位で移動します。 |
| Mod | Mac では Cmd、ほかのシステムでは Ctrl を指します。 |
