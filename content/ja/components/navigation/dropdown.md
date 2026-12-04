---
title: "ドロップダウン"
description: "リストを開き、1 つ以上の値を選択します。"
profile: reference
---

# ドロップダウン

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.4]{variant=outline scheme=on-surface size=1/2}

プルダウンリストはスペースを節約し、複数の値の中から1つまたは複数を選択できます。表示される項目のラベルは、その実際の値とは別に表示されます。選択肢が少ない場合、画面に収まる範囲であれば[ラジオボタン](/ja/components/forms/radio/)または[チェックボックス](/ja/components/forms/checkbox/)がより便利です。

## サンプル

:::example {id="components/dropdown/overview" label="都市の選択"}
:::

## マークアップ

上記の例は最小限の構成を示しています。構成は次の通りです: `sf-dropdown` → タイトル `sf-dropdown-label`、フィールド `sf-dropdown-field` およびリスト `sf-list`。

- ルート `sf-dropdown` は `sf-dropdown--size-{サイズ}` でサイズを指定し、フィールドの種類（`sf-dropdown--outlined` または `sf-dropdown--filled`）、選択の表示（`sf-dropdown--text` または `sf-dropdown--tag`）、およびユーティリティ（`flex flex-col`）を含みます。属性 `value` は初期選択を定義し、マシン値はコンマで区切って指定します。
- フィールドのサイン — `sf-dropdown-label` に `sf-dropdown-text` のテキストを設定します。
- `sf-dropdown-field` に `cursor-pointer items-cross-center transition flex relative` を付けます。内部には、選択値をフォームで送信するための `input`（型は `hidden`、クラスは `sf-dropdown-hidden-input`、名前は `name` で指定）、`placeholder` 付きのテキスト `input`、`keyboard_arrow_down` アイコンを持つ開閉ボタン `sf-icon-button … absolute` を配置します。
- 項目リスト `sf-list` → `sf-list-container-wrap` → `sf-list-container` → `sf-list-item`。項目のマシン値は `data-value` に、ラベルは `sf-list-item-container` に。
- スクリプトはボタンをリストと関連付け、ロールとステータスを設定し、選択された値をフィールドに表示し、イベントを送信します。呼び出しは必要ありません。

## バリエーション

### フィールドの種類

`sf-dropdown--outlined`, `sf-dropdown--filled` • [リファレンス](#クラス)

`sf-dropdown--outlined` — フレーム付きのフィールド、`sf-dropdown--filled` — テクスチャ塗装付きのフィールド。フィールドはコントロール要素の円角（`--sf-radius--ui`）を採用し、リストパネルは大きな表面の円角（`--sf-radius--surface`）を採用する。リストの塗装が開かれていたり、フォーカスがリスト内にあるときは、フィールドはフレーム付きの外観となる。フォーム内の他のフィールドが採用しているスタイルを採用する。

:::example {id="components/dropdown/variants" label="枠と塗りつぶしを持つフィールド"}
:::

### 選択の表示

`sf-dropdown--text`, `sf-dropdown--tag` • [リファレンス](#クラス)

`sf-dropdown--text` は行の選択されたサインを表示し、`sf-dropdown--tag` は個別のタグで表示します。複数選択は `multiple` 属性（ `sf-dropdown--tag` ではデフォルトで有効）を含み、その場合、隠されたフィールドはコンマで区切られた文字列として値を送信します。

タグは、タグ自身に消しゴムアイコンをクリックまたはリスト内のその項目を再度選択することで削除されます。タグの長い説明は省略記号で短縮され、タグは改行され、展開ボタンを覆わないように配置されます。

:::example {id="components/dropdown/tags" label="1行でサブタイトルとタグ"}
:::

### サイズ

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [リファレンス](#クラス)

フォームのフィールドのように3段階： `sf-dropdown--size-1/2`、 `sf-dropdown--size-1` および `sf-dropdown--size-2`。サイズは高さ、マージン、テキスト、リスト項目、展開ボタンのすべてを変更します。リスト項目には、その段階と同じサイズの `sf-list-item--size-…` を設定します。値 `1/3` および `3` は、 `1/2` および `2` と読み取り、コンソールに警告を表示します。

:::example {id="components/dropdown/sizes" label="サイズ 1/2、1、2"}
:::

### 幅

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [リファレンス](#クラス)

フィールドの幅は、そのフィールドが対象とする値によって決定されます。 `short` — 20文字（日付、数字、コード）、 `medium` — 28文字（名前、電話番号）、 `long` — 44文字（パス、Eメール、住所）。フィールドにクラスをルートに設定します（`.sf-dropdown`）：フィールドはこの段の幅を超えず、そのコンテナーの幅を超えません。文字のサイズ、密度、電話画面に応じて記号が決まります。文字サイズが16、140、196、308pxのとき、それぞれ160、224、352pxになります。密度がコンパクトで電話画面ではその値が適用されます。クラスがなければ、フィールドはコンテナー全体の幅を占めます。スマートコンポーネント `sf-dropdown` は設定 `width="short | medium | long"` で同じクラスを適用するため、最初のフレームから幅が一致します。

:::example {id="components/dropdown/width" label="ドロップダウンリストの幅"}
:::

### 表示密度

領域または `<html>` に `data-sf-density="compact"` を指定すると、入力欄、リスト行、テキストが 1 段階小さくなります。段階 1 の入力欄は 40 px から 32 px になります。

:::example {id="components/dropdown/density" label="通常とコンパクトな密度"}
:::

### リストの項目

この項目はテキスト（`sf-list-item--text`）、アイコン（`sf-list-item--icon`）、チェックボックス（`sf-list-item--checkbox`）、アバター（`sf-list-item--avatar`）または色のラベル（`sf-list-item--color`）を含みます。内側のグラフィックは装飾的です。フォーカスと選択はすべての項目に属します。この項目は独立したボタンまたはチェックボックスではありません。役割、キーボード操作、および `aria-selected` はドロップダウンリストを定義します。

:::example {id="components/dropdown/options" label="ポイントの種類"}
:::

### 国旗付きの項目

[フラグ](/ja/components/content/flag/) は、ポイント `sf-list-item--icon` に配置され、アイコンの場所に置かれます。国コードを含む要素 `sf-flag sf-flag--rect` が `data-country` および `aria-hidden="true"` に存在します。選択されたフラグはフィールドに再表示されます。言語名はその言語で記述し、ポイントを属性 `lang` でマークしてください。フラグは国を示すものであり、言語を示すものではありません。同じ言語を持つ複数の国がある場合は、注釈で詳細を指定してください。たとえば「英語（UK）」。

:::example {id="components/dropdown/language" label="言語の選択"}
:::

サイトの言語切り替え用の完成済みスイッチ — スマートコンポーネント [言語の選択](/ja/smart/navigation/language/) (`sf-language`)：各言語をその言語で表示し、各言語のページへリンクし、ページの言語を自動で変更します。フラグは含まれません。

### 検索

検索欄はリスト上部の枠線のない `sf-list-search` です。アイコンと入力テキストはリスト行のアイコン、テキストと揃い、下端には幅いっぱいの線が入ります。ヘッダーは固定し、行だけがスクロールします。検索は表示ラベルで絞り込み、内部の値は変えません。検索欄の目安は 10 行以上です。項目が少ないリストには不要で、スマートコンポーネント `<sf-dropdown>` にも同じ基準を適用します。

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="一覧を検索" placeholder="検索">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="検索可能なリスト"}
:::

### グループ

文字列 `sf-list-heading` に記述されたテキストが `sf-list-heading-container` で始まる箇条目は、そのグループを形成します。このグループ内の項目はまとめて読み取られ、グループのタイトルは各項目内で再掲されません。ヘッダーは選択されず、フォーカスも取得しません。

:::example {id="components/dropdown/groups" label="グループ別項目"}
:::

### トリガー

リストフィールドの代わりに、グループのヘッダーにアイコン付きボタンまたはパネル上の「+」を表示できます。 `sf-dropdown-trigger` に `sf-dropdown-field` を置き換えてください。コンポーネントはそのボタンのクリックイベントだけを取得し、表示はあなたのままです。 `sf-list--free-width` はリストにトリガーの代わりに幅を提供します。

例では、リストはさらにグリッド構成で表示されています。 `sf-list-container--grid` は、1行に6項目を表示（項目数を `--sf-list-container--columns` で指定）、スクロール領域の高さを `--sf-dropdown--grid-height` で設定します。グリッド内の項目は画像を表示し、説明はその項目名をもとに検索やヒントとして使用されます `title`。

:::example {id="components/dropdown/trigger" label="トリガー"}
:::

### リストの配置

公開リストはページの上層に表示される（ネイティブなポップオーバー）、そのため、切り捨てられるコンテナーまたはモーダルウィンドウは影響を与えません。フィールドの下に展開され、下に収まらない場合は上に反転し、画面の端にずらされ、表示可能な高さで制限されます。属性 `portal="false"` はリストをページのフローに残します。

:::example {id="components/dropdown/portal" label="リストの配置"}
:::

## 状態

### 選択済み、非表示、必須

選択された項目はクラス `selected` および `aria-selected="true"` を取得します。スクリプトは、属性 `value` または選択でこれらを設定します。ルート（またはクラス `disabled`）に属性 `disabled` を設定すると、すべてのリストが非表示になります。項目にクラス `disabled` を設定すると、その項目のみが表示されます。属性 `required` は必須項目をマークします。説明の星を表示するには `sf-dropdown-required` を使用します。フォームのリセットは、接続時に設定された選択を元に戻します。

:::example {id="components/dropdown/states" label="必須です"}
:::

### エラー

ルートにクラス `error` を適用すると、[入力フィールド](/ja/components/forms/inputs/) と同じようにエラーが表示されます：境界線とラベルがエラーの色で、フィールドの下にメッセージ `sf-dropdown-message` が表示され、フィールドのテキストより少し小さいフォントで、アイコンは表示されません。フィールドとメッセージを `aria-describedby` で関連付け、フィールドに `aria-invalid="true"` を設定します。エラーの状態は、マウスオーバー、フォーカス、またはリストの開閉時も保持されます。

:::example {id="components/dropdown/error" label="選択のエラー"}
:::

## アクセシビリティ

- 表示されるサイン `sf-dropdown-label` — フィールド名。スクリプトはこれをボタンとリストにリンクします。 `placeholder` — 選択を促すだけの案内であり、サインではありません。
- 展開ボタンは `aria-haspopup="listbox"`、 `aria-expanded`、 `aria-controls` に、リストは `role="listbox"` および `aria-multiselectable` に、項目は `role="option"`、 `aria-selected`、 `aria-disabled` に設定されます。
- 展開ボタン — Tabの焦点。下向き・上向きの矢印、Enter、スペースキーでリストを開く。リスト内では、矢印キーで項目を移動、HomeとEndで最初と最後の項目に移動。Enterまたはスペースキーで項目を選択、Escapeでリストを閉じ、Tabでリストを閉じページのナビゲーションを継続します。
- 項目内のアイコン、フラグ、チェックボックスは `aria-hidden="true"` で非表示です。

## JavaScript

スクリプトは自動的に起動し、後から追加したものも含めて各 `.sf-dropdown` を処理します。スマートコンポーネント `<sf-dropdown>` が生成したルートは処理対象外です。

ルートの選択時にポップアップイベント `change` を発生させます。 `detail` では、選択された項目の `value` および `label`、 `values` はすべて選択された値、 `item` および `root` および `multiple` です。 削除ボタンを離すと、空の `value`、 `label` および `item: null` を持つ同じイベントを発生させます。

:::example {id="components/dropdown/change" label="配送都市および配達日" preview=sandbox log="change" log_open=true}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-dropdown` |
| 構成要素 | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| モディファイザー | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| サイズ | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-dropdown`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | 未設定。モディファイアによる設定例：`.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | 未設定。モディファイアによる設定例：`.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## 関連項目

- [コンテキストメニュー](/ja/components/navigation/context-menu/)
- [ドロップダウンリスト — スマートコンポーネント](/ja/smart/navigation/dropdown/)
- [言語の選択 — スマートコンポーネント](/ja/smart/navigation/language/)
