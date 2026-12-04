---
title: "表示設定"
description: "サイト全体の文字サイズ、配色、間隔、画像の表示、アニメーションを調整するボタンとパネルです。"
---

# 表示設定

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

端末の設定だけでは見づらい場合に、サイト側で文字を拡大し、配色や間隔を変え、画像をグレースケールにしたり非表示にしたり、動きを止めたりできます。パネルが選択を保存し、SIMAI Framework の Core がパネルのないページを含むサイト全体に適用します。学校、図書館、行政機関をはじめ、文字サイズやコントラストを利用者が調整したいサイトに使えます。このパネルの用途とアクセシビリティ対応の範囲は[表示設定ガイド](/ja/guide/accessibility/display-settings/)を参照してください。

## サンプル

図書館サイトのヘッダー、ニュース、お知らせ、カード、表、フォーム、コードを使った例です。ヘッダー上の「弱視の方向けの表示設定」を開き、文字を大きくしたり、間隔を広げたり、画像を隠したりすると、ページ全体に反映されます。Escape でパネルを閉じます。コードは JavaScript タブにあります。

:::example {id="smart-components/display-settings/overview" label="ヘッダー上に表示設定を置いたページ" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

この例のフレームではドキュメント側の色が優先されるため、配色の変更が正しく表示されません。実際のサイトではテキスト、境界、ボタン、選択マーク、リンクなど、ページ全体に配色が適用されます。

## マークアップ

```html
<sf-display-settings label="弱視の方向けの表示設定"></sf-display-settings>
```

- `label` はボタンのラベルとパネルの名前です。省略時は「表示設定」に相当する既定の文言になります。ロシアのサイトなどで従来から知られている「弱視の方向けの表示」という名前が必要な場合は、この属性で指定します。
- 追加の設定は不要です。パネルは選択を利用者のブラウザーに保存し、Core が各ページに適用します。

## バリエーション

### 開閉ボタンと常時表示パネル

`layout` • 既定値 `disclosure` • [属性](#属性)

| 値 | 用途 |
|:---|:---|
| `disclosure` | ヘッダーやフッターにボタンを置き、その下にパネルを開きます。 |
| `panel` | 設定専用ページやフッターに、ボタンを付けず開いた状態で置きます。 |

:::example {id="smart-components/display-settings/panel" label="ページ内に置いたパネル" preview=sandbox}
:::

### フォントとリンク

`show-font`、`show-links` • 既定では無効 • [属性](#属性)

サイトの制作者が有効にできる項目が二つあります。「フォント」ではサイトのフォント、サンセリフ、セリフから選び、「リンク」では下線を有効にできます。配色を指定した場合、リンクには常に下線が付きます。

:::example {id="smart-components/display-settings/extra" label="フォントとリンクを含む表示設定" preview=sandbox}
:::

## 動作

### パネルの設定項目

| グループ | 選択肢 |
|:---|:---|
| テキスト | ブラウザーの文字サイズを基準に 100、125、150、175、200% を選択します。利用者の文字サイズ設定を上書きしません。 |
| 配色 | サイトの配色、白地に黒、黒地に白、黒地に黄、水色地に青、クリーム色地に茶。 |
| 間隔 | 標準または広め。行、段落、文字、単語の間隔を WCAG 1.4.12 に合わせて調整します。 |
| 画像 | カラー、グレースケール、非表示。非表示の画像は `alt` の説明を表示します。 |
| 動き | システムに従うか、アニメーションとトランジションを停止します。 |
| 標準表示に戻す | すべてをサイトの既定に戻し、保存した選択を削除します。 |

システムの強制配色（`forced-colors`）が有効な場合、配色グループを無効にし、システムが色を管理していると表示します。端末ですでに動きを減らしている場合は、「動き」グループでその状態を伝えます。

### 選択の保存場所

選択は利用者のブラウザーの `localStorage` に保存します。Cookie は使わず、サーバーにも送信しません。Core は `<html>` の `data-sf-scheme`、`data-sf-text-scale`、`data-sf-text-spacing`、`data-sf-images`、`data-sf-motion`、`data-sf-font`、`data-sf-links` に選択を反映します。サイトからこれらの属性を設定することもできます。スクリプトでの読み書きには [`SF.displaySettings`](/ja/guide/functions/person/display-settings/) を使います。

### 変更イベントとリセット

利用者が変更すると `sf-display-settings-change` が発生します。`{settings, previous, setting}` の `setting` は変更した項目（`scheme`、`textScale`、`textSpacing`、`images`、`motion`、`font`、`links`）または `reset` です。イベントは変更が画面に反映された後に発生します。読み取り専用の `settings` プロパティで現在の設定を参照できます。`reset()` は標準表示に戻す操作と同じです。

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### 外観

公開 CSS 変数は `--sf-display-settings-background`（パネルの背景）、`--sf-display-settings-border-color`（境界）、`--sf-display-settings-label-color`（グループのラベル）、`--sf-display-settings-gap`（グループ間隔）、`--sf-display-settings-group-gap`（グループ内の間隔）です。

## アクセシビリティ

- トリガーは `aria-expanded` を持つ通常のボタンです。Escape で閉じるとボタンにフォーカスが戻ります。
- パネルは `label` を名前とするグループです。各設定にもグループ名を付け、選択ボタンは `aria-pressed` で状態を示します。「A−」「A+」にも「文字を小さく」「文字を大きく」に当たる名前が付きます。
- パネルは読みやすさを補う機能です。サイトの WCAG 適合性はページ自体で確保し、パネルのラベルや説明だけで適合をうたわないでください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | — | — | ボタンのラベルとパネルの名前。省略時は表示設定に相当する文言を使います。 |
| `layout` | 文字列 | `disclosure` | `disclosure`、`panel` | disclosure はボタンの下に開閉可能なパネルを表示します。Escape で閉じ、フォーカスを戻します。panel はボタンのない常時表示です。 |
| `open` | 真偽値 | 無効 | — | disclosure の開閉状態。ボタンで切り替え、Escape で閉じます。 |
| `show-font` | 真偽値 | 無効 | — | サイトのフォントとシステムのサンセリフ（`--sf-sans`）、セリフ（`--sf-serif`）を選ぶグループを表示します。 |
| `show-links` | 真偽値 | 無効 | — | リンクの下線を設定する項目を表示します。配色を指定した場合の下線は常に有効です。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `reset()` | オブジェクト | 保存済みの設定を削除してサイトの既定表示に戻し、`setting` が `reset` の変更イベントを発生させます。変更がない場合は `{reason: unchanged}` になります。 |

### イベント

イベントは要素自身から発生し、バブリングします。[共通の用語集](/ja/guide/smart-components/names/)と[コンポーネントモデルの基本インターフェース](/ja/guide/smart-components/model/#基本インターフェース)も参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | 変更またはリセットが画面とブラウザーの保存内容に反映された後。サーバーには送信されません。通知が必要なページでこのイベントを受け取ります。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-display-settings>`、契約 `smart.display-settings`、バージョン `1.3.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きグループとして読み上げられます。Tab で各ボタンへ移動し、Enter またはスペースキーで操作します。disclosure は Escape で閉じ、トリガーにフォーカスを戻します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## 関連項目

- [表示設定ガイド](/ja/guide/accessibility/display-settings/) — パネルの目的と適用範囲。
- [`SF.displaySettings`](/ja/guide/functions/person/display-settings/) — スクリプトからの設定。
- [設定](/ja/smart/navigation/settings/) — 製品のテーマ、言語、文字サイズなどの設定メニュー。
- [言語選択](/ja/smart/navigation/language/)
