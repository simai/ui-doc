---
title: "確認コード"
description: "ワンタイムコードを単一の入力欄で受け取り、各桁を個別の枠に表示します。"
profile: reference
---

# 確認コード

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

認証コードは、メッセージまたはアプリから一時的なコードを取得し、個別のセルに表示します。セルの下にはネイティブフィールドが存在するため、挿入、メッセージからの自動入力、パスワードマネージャー、画面読み上げソフトウェアがそのコード全体に対して動作します。

## サンプル

:::example {id="components/verification/overview" label="6桁のコード" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `div.sf-verification-form` → タイトル `label.sf-verification-form-label`, `sf-verification` と `input.sf-verification-input` およびヒント `sf-verification-form-hint`。

- サイズクラスの外殻 `sf-verification-form` は、設定をもつ： `data-length` — 文字数（デフォルトは6、最大12）、 `data-mode` — 入力可能な文字の種類。コンポーネントスクリプトは `.sf-verification-form` に基づいてコードを検出する。
- `sf-verification` 同じサイズのクラス——セルのフレーム。スクリプトは自動的にその中にセルを追加します `sf-verification-cell` そして、補助技術に対してはそれらを非表示にします。
- `type="text"` を持つ 1 つの `input.sf-verification-input` がコード全体を保持します。透明な入力欄が各桁の枠に重なります。属性が未指定の場合、スクリプトはコードの長さを `maxlength` に設定し、`autocomplete="one-time-code"` を追加します。数字のコードには `inputmode="numeric"` も指定します。
- `label` の `for` に入力欄の `id` を指定します。ヒントはラベルの隣に配置し、`aria-describedby` で入力欄と関連付けます。スクリーンリーダーはラベルを欄の名前として、ヒントを説明として読み上げます。
- ラベルとヒントは必須ではありませんが、ヒントがない場合、フィールドには `aria-label` が必要です。
- `sf-verification-separator` — セルグループ間の短い線、 `sf-verification-form-wrap` — 以前のレイアウトで各セルごとに別々のフィールド。CSSではまだ描画されているが、新しいレイアウトでは必要ありません。

## バリエーション

### 種類

`sf-verification--filled` • [リファレンス](#クラス)

セルのマージンがなければ、境界で分離されます。 `sf-verification--filled` から `sf-verification` までが、トーンの塗りつぶしでそれらを分離します。フォーカスがセル内にある間、セルは表面の背景と境界を取得します。次の文字が入るセルは、両方のモードでメインカラーでハイライトされます。

:::example {id="components/verification/styles" label="境界と塗りつぶしを持つセル"}
:::

### サイズ

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [リファレンス](#クラス)

五段階 — フレームでは `sf-verification--size-1/3` から `sf-verification--size-3` まで、そして同じように `sf-verification-form--size-*` がラッパーにあります。セルの高さはボタンおよびその段階のフィールドと同じで、28、32、40、48、56px（スマートフォンでは24、28、36、44、52px）です。セルとその中のテキストのサイズは、同じフォームのフィールドの段階に基づきます。

:::example {id="components/verification/sizes" label="ソースコードのサイズ"}
:::

### シンボル

`data-mode="numeric"`（デフォルト）は数字のみを残します。`data-mode="alphanumeric"`はラテン文字および数字を含み、その他の値はスペースを除くすべての記号を含みます。不要なスクリプトは入力および貼り付け時に削除されます。

類似する記号を含まない独自のアルファベット（0、O、1、I を含まない）、文字を大文字に変換し、グループ「3 + 3」を区切り、[スマート・ポリコード](/ja/smart/forms/code-input/) の属性 `charset`、`uppercase`、`groups` で実現します。

:::example {id="components/verification/modes" label="シンボル"}
:::

### 長さ

`data-length` はセルの数および入力の上限を指定します。これがない場合、長さは `maxlength` のフィールドから取得され、両方ともない場合、6文字になります。

:::example {id="components/verification/length" label="4文字と6文字のコード"}
:::

## 状態

アクセシビリティとフォーカスはネイティブフィールドを設定し、エラーはラッパー要素のクラスで示されます。マウスオーバーでコンポーネントが表示されます。

### エラー

ラッパーのクラス `error` は、セルおよびエラーメッセージを赤色に塗りつぶします。エラーメッセージのテキストをフィールドとリンクするには `aria-describedby` を使用し、フィールドに `aria-invalid="true"` を付与します。人がコードを再入力開始した時点で、スクリプトはそのクラスを削除し、 `aria-invalid` を実行します。

:::example {id="components/verification/state-error" label="不正なコード"}
:::

### 無効

ネイティブ `disabled` によるフィールドのセルの非表示は、フォーカスを取得せず、フォームから送信されません。

:::example {id="components/verification/state-disabled" label="利用できないコード"}
:::

### フォーカス

フォーカスは現在のセルを示します — 次に入力される文字が入るセルです。マウスでクリックしたときやTabキーで移動したとき、テキストフィールドと同じように、セルの枠がフォーカスカラーに変更され、内側では2pxの太さで表示され、外側には輪郭線は表示されません。セルのサイズは変更されません。例のフィールドにクリックまたはTabキーで移動してください。

:::example {id="components/verification/state-focus" label="フォーカス中のコード"}
:::

## アクセシビリティ

- 入力は1つのフィールドに与えられます。スクリーンリーダーはその内容を全体として読み上げます。セルはアクセシビリティツールから非表示になります。
- `autocomplete="one-time-code"` は、メッセージからコードを挿入できます。バッファからの挿入も、コードを全体で挿入します。
- コードの数字は、常に左から右へと並びます。右から左へ書く場合もその通りです。
- ヒントは、入力する文字数とコードをどこから取得するかを示します。エラーはテキストで報告してください。
- 強制色モードでは、セルとフォーカスの枠はシステム色で描かれます。

## JavaScript

最後の文字が入力されたとき、UIにプルーピングイベントが発生します `verification:complete`。 `detail.value` — 入力されたコード。フォームコンポーネントはデータを送信しません：アプリケーションがその処理を担当します。

:::example {id="components/verification/complete" label="コードのチェック" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` は 3 つの関数を提供します。 `target` — ウィンドウまたはその中にある任意の要素：

| 関数 | 効果 |
|:---|:---|
| `SF.Verification.getValue(target)` | 入力されたコードを `data-mode` でクリアした値として返す |
| `SF.Verification.setValue(target, value)` | コードを記述し、セルを再描画して `true` を返す。全コードの生成には `verification:complete` を使用する。 |
| `SF.Verification.initAll(root)` | `root` 内のコードを読み込みます。ページに新しいコードが存在する場合、スクリプトが自動的に読み込みます |

## クラス

**`sf-verification`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-verification` |
| 構成要素 | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| モディファイザー | `sf-verification--filled` |
| サイズ | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-verification-form` |
| 構成要素 | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| モディファイザー | `sf-verification-form--filled` |
| サイズ | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-verification`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-verification-background-color` | フォーカス時・エラー時・非アクセス可能フィールドのセルの塗りつぶし：borderedの表面、filledのトーン塗りつぶし。filledのコードにおいてフォーカス、エラー、非アクセス可能なフィールドはそれぞれ独自の処理。 | `var(--sf-transparent)`; タイプに応じて |
| `--sf-verification-border-color` | セルの静的状態。マウスオーバー、現在のセル、エラーおよびアクセスできないセルでは独自の、コードのfilledではそのようなものがないです。 | `var(--sf-outline)` |
| `--sf-verification-border-width` | セルの枠線の太さ。 | `var(--sf-px)` |
| `--sf-verification-radius` | セルの角の丸めと、セル周りのフォーカスリングの丸め。 | `var(--sf-radius--ui)` |
| `--sf-verification-color` | セル内の文字の色。エラーまたはアクセスできないフィールドの場合、そのプロパティです。 | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | セルの幅と高さ。指定されている場合、すべてのサイズで同じになります。 | `var(--sf-ui-1--control-height)`; サイズに応じて変化する |
| `--sf-verification-gap` | セル間の距離。 | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | コードエラー時のセルのフレーム。 | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### 内部構造

その他の変数はコンポーネントの内部接続回路です。モディファイカが値を設定し、その一部は読み取ります。その名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-verification`, `.sf-verification-form`）。その変数にはモディファイカが独自に値を設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | 未設定。モディファイアによる設定例：`.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | 未設定。モディファイアによる設定例：`.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## 関連項目

- [テキストフィールド](/ja/components/forms/inputs/)
