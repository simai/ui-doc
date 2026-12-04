---
title: "色の選択"
description: "SIMAI Framework のパレット、製品の既存色、任意の色から選択します。継承色に戻す操作や、ブランドカラーからのテーマ生成にも対応します。"
---

# 色の選択

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.1]{variant=outline scheme=on-surface size=1/2}

色見本とコードを表示し、押すと SIMAI Framework のカラーピッカーが開きます。名前付きのパレット、製品の既存色、最近使った色、任意の色から選べます。タグやグラフの系列の色、サイトの配色、ヘッダーや外観設定でテーマの元になるブランドカラーを選ぶ場合に使います。

## 使用例

:::example {id="smart-components/color/overview" label="色の選択と継承" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## マークアップ

ラベルを付け、フォームで使う場合は名前も指定します。

```html
<sf-input-color name="accent" label="アクセントカラー" value="blue"></sf-input-color>
```

`label` は欄の上に表示する名前で、スクリーンリーダーにも使われます。表の行やツールバーでラベルを表示しない場合は `aria-label` を指定してください。`value` には blue、green などのパレット名か、任意色の `#rrggbb` を渡します。`#rgb` は小文字の 6 桁表記に展開します。

## バリエーション

### 表示形式

`appearance` • 既定値 `bordered` • [属性の一覧](#属性)

色見本の境界には `bordered`（既定の細い線）、`outlined`（入力欄の枠）、`plain`（枠なし）があります。いずれも色は見本の範囲内に収まります。

:::example {id="smart-components/color/appearance" label="色見本の外観"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

サイズは `1/3`、`1/2`、`1`、`2`、`3` です。隣のフォーム欄と同じ段階を選ぶと高さが揃います。

:::example {id="smart-components/color/sizes" label="サイズの比較"}
:::

### パレットと任意色

`palette`、`custom`・既定はいずれも `true`・[属性の一覧](#属性)

最初は SIMAI Framework の名前付きパレットを表示します。選択した色はどの言語でも `blue` のような共通名を保存し、実際のトーンはテーマに合わせます。たとえば暗いテーマでは同じ青を明るく表示し、タグが両方のテーマで読みやすくなります。

任意色の画面には彩度・明度の平面、色相スライダー、対応ブラウザーのスポイト、Hex・RGB・HSL・HSB の形式選択とコード入力があります。選んだ色は最近使った色に追加します。

`custom="false"` はパレットのみに限定します。指定色だけを使うタグやグラフに適しています。`palette="false"` はパレットを隠し、任意色の画面から開きます。

:::example {id="smart-components/color/palette" label="パレットのみと任意色あり"}
:::

### 製品の既存色

`swatches` • [属性の一覧](#属性)

製品ですでに使っている色を先頭に並べると、利用者が目分量で合わせる必要がありません。`#hex`、`#hex|表示名`、またはパレット名をコンマ区切りで指定します。例は `#3375d9|ブランドブルー, green|緑` です。表示名には空白も使えます。

例では各グラフ系列に対応する欄で製品色または任意色を選ぶと、その系列の棒が変わります。

:::example {id="smart-components/color/swatches" label="グラフ系列の色" preview=sandbox}
:::

### 透明度

`alpha` • 既定値 `false` • [属性の一覧](#属性)

`alpha` は不透明度のスライダーとパーセント入力を追加し、`#rrggbbaa` を受け付けます。見本の左半分は完全に不透明な色、右半分は市松模様の上に実際の透明度で表示するため、淡い色でも元の色相が分かります。

`alpha` なしで半透明のコードを渡すと、透明度だけを除いて保存します。

:::example {id="smart-components/color/alpha" label="半透明の色"}
:::

### テーマの色

`variant` • 既定値 `field` • [属性の一覧](#属性)

`variant="theme"` はサイトヘッダーなどに置く現在色の円形ボタンです。テキストなしで同じピッカーを開き、ドラッグ中もテーマを再計算して表示します。選択の確定時に値を保存できます。

`clearable` を加えると円の隣に元のテーマ色に戻すボタンを表示します。ページが独自の色を設定していなければ SIMAI Framework の色に戻ります。

:::example {id="smart-components/color/theme" label="ヘッダーのテーマ色"}
:::

### ブランドカラー

`variant`, `target` • [属性の一覧](#属性)

`variant="brand"` は外観設定のフォーム向けです。ボタン上の文字が読みにくい、エラー色に近い、ほぼグレー、ボタンには明暗を調整したトーンを使う、などの注意を下に表示します。テーマの計算は円形ボタンと共通です。

ブランドカラーはテーマの 4 パレットとヘッダー・カバーの色（`--sf-brand`、`--sf-on-brand`）に影響します。エラー、警告、成功、情報の状態色は連動しません。`target` に CSS セレクターを指定すると管理画面内のプレビューなど一部だけに適用できます。未指定ならページ全体です。theme と brand の値は常に不透明なコードです。

計算方法は[1色からパレットを生成する仕組み](/ja/guide/colour/palettes/#1色からパレットを生成する仕組み)を参照してください。

:::example {id="smart-components/color/brand" label="ブランドカラーとヘッダーのボタン" preview=sandbox log="change" log_open=false}
:::

## 状態

### 継承色

`value`, `inherited-value`, `clearable` • [属性の一覧](#属性)

選択がないときはテーマや親設定からの `inherited-value` が適用され、`value` は空です。見本には継承中と表示します。今回同じ色を明示している場合と未設定の場合は区別され、後者だけが親のテーマ変更に追従します。

`clearable` は欄に継承色へ戻すアイコンを追加します。brand の場合は SIMAI の色へ戻します。背景のないアイコンは通常は補助色、ホバー時は文字色になり、キーボードのフォーカスリングはアイコンを囲みます。theme では別の背景付きボタンです。リセット前の `sf-field-reset` を `preventDefault()` でキャンセルすると現在値を保てます。コードでは `resetToInherited()` が同じ処理、`clear()` は値の消去です。

:::example {id="smart-components/color/state-inherited" label="親の色を継承"}
:::

### エラー

`invalid`, `error-message`, `hint` • [属性の一覧](#属性)

`hint` は欄の下の補足です。`invalid` のときは枠と下線がエラー色になり、補足の代わりに `error-message` が表示されます。

:::example {id="smart-components/color/state-invalid" label="補足とエラーメッセージ"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

色は表示したまま、ピッカーを開けなくなります。

:::example {id="smart-components/color/state-disabled" label="無効な欄"}
:::

## 動作

### カラーピッカー

見本のクリック、またはフォーカスして Enter・スペースで開きます。矢印・Home・End で色を移動し、Enter・スペースで選択、Escape で選択せず閉じます。パレットや製品の色を選ぶとすぐ閉じます。[パレットと任意色](#パレットと任意色)の例で試してください。

`choose-label` と `clear-label` はページ言語の既定値を使います。見本とリセット操作の名前を変える場合に明示します。

### 値とイベント

色の平面やスライダーを動かす間はバブリングする `input` が連続して発行されます。見本を選ぶ、ドラッグを終える、コード欄から離れるか Enter を押す、継承色に戻すなどの確定時に `change` を 1 回送ります。両方の `event.detail` は同じ形式です。

| フィールド | 内容 |
|:---|:---|
| `value` | パレット名またはコード。空なら継承色が有効です。 |
| `name` | name 属性の値。 |
| `theme`, `variables`, `css`, `checks` | theme と brand で色があれば、テーマ・変数・:root の CSS 規則・色の検査結果を含みます。 |

[ブランドカラー](#ブランドカラー)の例でログを確認できます。`setValue(value)` は利用者の選択同様に色を設定し、変わった場合は change を送ります。`clear()` は `setValue('')` に相当します。

### フォームの値

`name` の名前で隠し入力をフォームに置きます。独自色を選んでいればその値、継承中は空文字なので「未設定」をそのまま送信できます。冒頭の例で試してください。

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### コードでテーマを扱う

`change` の detail.css は生成済みのテーマ規則です。サイトの CSS（通常は `@layer project`）に保存すれば、色の欄を置いていないページでもテーマを使えます。

`theme` または `brand` の色欄を読み込んだページでは `SF.ThemePalette` から同じ計算を呼べます。

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| 関数 | 用途 |
|:---|:---|
| `themeFromColor(color, options)` | #rgb または #rrggbb の色からテーマを生成。 |
| `themeFromHct({hue, chroma}, options)` | 色相とクロマからテーマを生成。 |
| `colorToHct(color)` | {hex, hue, chroma, tone} を取得。 |
| `themeVariables(theme)` | トーンや半透明段階の変数を名前と値のオブジェクトで取得。 |
| `themeToCss(theme, selector)` | 指定セレクター（既定は :root）の CSS 規則を生成。 |
| `applyTheme(theme, target)` | target のインラインスタイルに変数を設定し、元に戻す関数を返します。 |

サーバーやプロジェクトのビルドでも、公開リポジトリ [simai/ui-source](https://github.com/simai/ui-source) の `src/core/js/theme-palette.js` から同じ関数を使えます。HCT モデルは Google の material-color-utilities（Apache-2.0）に基づきます。

## アクセシビリティ

- グループの名前は label、表示ラベルがなければ aria-label で付けます。
- 見本はボタンです。Tab でフォーカスし、Enter・スペースで開き、Escape で閉じます。
- リセットアイコンは値の次の Tab 停止点です。継承色または SIMAI の色に戻すことを名前とヒントで示し、clear-label で変更できます。
- 色選択のボタンには「青」「カスタムカラー #1f6feb」などの名前があり、選択色も示します。彩度・色相・不透明度の入力では「色相 210°」「不透明度 50%」のように値を読み上げます。
- brand の検証結果はフィールド直下のテキストとして、入力欄とともに読み上げられます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 隣の sf-input と高さを揃えるサイズ段階です。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `outlined`, `plain` | 色見本の境界。bordered は細い線、outlined はフォームの枠、plain は枠なしです。 |
| `variant` | 文字列 | `field` | `field`, `theme`, `brand` | field は見本と値の通常の欄、theme はテーマ用の丸いボタン、brand はブランドカラーの編集と色の検査結果を表示します。 |
| `target` | 文字列 | 空 | — | theme と brand でテーマの CSS 変数を適用する要素のセレクター。管理画面内のプレビューだけを変更できます。省略時はページ全体です。 |
| `swatches` | 文字列 | 空 | — | 製品の既存色をコンマ区切りで指定します。各項目は 16 進値またはパレット名で、縦棒の後に表示名を付けられます。 |
| `palette` | 真偽値 | 真 | — | SIMAI Framework の 16 色の固定パレットを表示します。値は言語に共通の色名で、実際のトーンはテーマに従います。 |
| `custom` | 真偽値 | 真 | — | 任意色の設定を表示します。色の平面、色相スライダー、対応ブラウザーでのスポイト、コード入力を使えます。 |
| `alpha` | 真偽値 | 偽 | — | 任意色に不透明度のスライダーとパーセント欄を付け、8 桁の色値を許可します。 |
| `clearable` | 真偽値 | 偽 | — | 独自の色から継承色に戻す操作を表示します。theme では元のテーマ色に戻す独立したボタンです。 |
| `disabled` | 真偽値 | 偽 | — | 色の選択を無効にします。 |
| `readonly` | 真偽値 | 偽 | — | 色の見本と名前またはコードを読み取り専用で表示します。色を変更する操作はできません。 |
| `name` | 文字列 | 空 | — | 隠し入力のフォーム名。継承中の値は空文字として送ります。 |
| `label` | 文字列 | 空 | — | 欄の上に表示するラベルと読み上げ名。表示ラベルがない場合は aria-label を指定します。 |
| `hint` | 文字列 | 空 | — | 欄の下に一段階小さく出す説明。 |
| `help` | 文字列 | 空 | — | ラベルの後の「?」から開く詳しい説明。ラベル行の高さは変わりません。 |
| `invalid` | 真偽値 | 偽 | — | 枠と下部の線をエラー色にします。 |
| `error-message` | 文字列 | 空 | — | エラー時に補足の代わりに表示する文言。 |
| `choose-label` | 文字列 | — | — | 色見本の操作名。省略時はページ言語の既定値です。 |
| `clear-label` | 文字列 | — | — | 継承色や元のテーマの色に戻す操作の名前。 |
| `value` | 文字列 | 空 | — | 16 色のパレット名または #rrggbb。透明度ありなら #rrggbbaa も使えます。#rgb と #rgba は小文字の完全表記に正規化します。空は継承値、theme と brand は不透明なコードです。 |
| `inherited-value` | 文字列 | 空 | — | 独自の値が空のときに使う色。選択値と区別して継承中の表示にします。 |
| `inherited-text` | 文字列 | 空 | — | 値が空のときに表示する継承ラベル。未指定ならページ言語に従います。 |
| `reset-label` | 文字列 | 空 | — | 継承に戻すボタンの読み上げ名。clear-label でも指定できます。 |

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
| `clear()` | 真偽値 | setValue("") と同様に独自値を空にして継承色を使い、変化の有無を返します。 |
| `setValue(value: string)` | 真偽値 | 色を正規化して value に反映します。利用者の確定と同じく値が変われば change を送ります。 |
| `resetToInherited()` | 真偽値 | キャンセル可能な sf-field-reset を送り、独自値を消して欄にフォーカスを戻します。無効・読み取り専用・変更なし・キャンセル時は false。 |
| `openPicker(options?: object)` | 真偽値 | 現在色の取得元または指定した view（palette・own）のタブを開きます。anchor を渡すとその要素の位置に開き、閉じるとそこへフォーカスを戻します。無効なら false。 |
| `closePicker(options?: object)` | 真偽値 | 閉じてボタンにフォーカスを戻し、true を返します。restoreFocus: false でフォーカスの復元を省けます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | 色の確定時に一度。パレット選択、ドラッグ終了、コード確定、クリアなどで値とフォーム名を渡し、theme・brand ではテーマ、変数、CSS、検査結果も含みます。 |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | ドラッグ、色を表すコード入力、change の直前など、選択の途中の各変更で発行します。detail は change と共通です。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 継承に戻す直前。detail.tag で欄を識別できます。preventDefault() で元の値を保ち、それ以外は独自値を消去して change を送り、継承色を表示して欄にフォーカスを戻します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-color>`、契約 `smart.input-color`、バージョン `1.20.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると初期領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは aria-label を備えたグループです。Tab、Enter、スペース、Escape で操作できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-color` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-color` |

## 関連項目

- [パレット](/ja/guide/colour/palettes/) — 固定色と 1 色からのテーマ生成。
- [テーマ](/ja/guide/colour/themes/) — 明暗テーマとプロジェクト独自のテーマ。
- レシピ「[色とテーマの設定](/ja/recipes/edit/brand-theme/)」。
