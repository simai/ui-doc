---
title: "ステップ"
description: "順番に進める手続きの各段階を表示し、完了、現在位置、エラーなどの状態を示します。"
---

# ステップ

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

購入手続き、ドメインの接続、セットアップウィザードなど、利用者が順番に進める処理を表します。完了した段階はチェックマークを付け、現在の段階を強調し、その後に未着手の段階を並べます。サーバーで行う処理には[処理の進捗](/ja/smart/feedback/progress-run/)を使います。順不同で実行できる作業は通常のリストが適しています。

この要素は渡された項目から[ステップの CSS クラス](/ja/components/navigation/step/)を使ったマークアップを組み立てます。

## 使用例

:::example {id="smart-components/steps/overview" label="購入手続きの段階" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## マークアップ

各段階を JSON の配列にし、現在の段階を番号で指定します。

```html
<sf-steps aria-label="購入手続きのステップ" current="2"
  items='[{"label":"カート"},{"label":"配送"},{"label":"支払い"},{"label":"確認"}]'></sf-steps>
```

各項目は `{label, text?, state?, disabled?}` です。`label` に名前、`text` に日付、時間、「任意」、エラーの理由など 2 行目の情報を書きます。`current` は 0 始まりで、その前は完了、その後は未着手です。ステップ数と同じ値ならすべて完了しています。項目は HTML 属性、`items` プロパティ、またはサーバーが出力する埋め込み JSON で渡せます。

ステップ間は線で結びます。現在までの区間はプライマリーカラー、それ以降は細いグレーの線です。

## バリエーション

### レイアウト

`layout` • 既定値は `auto` • [属性の一覧](#属性)

- `row` — 横並びで、各マーカーの下にラベルを表示します。
- `column` — 縦並びで、各段階のラベルと 2 行目の `text` を表示します。
- `count` — 狭いカードやスマートフォン向けに、プログレスバーの上に「ステップ 2/4・配送」のような行を表示します。
- `auto` — 一列に収まる間は横並び、収まらない場合は縦並びです。幅が 20rem 未満なら件数表示になります。

:::example {id="smart-components/steps/layout" label="横並び、縦並び、件数表示"}
:::

### マーカー

`marker` • 既定値は `number` • [属性の一覧](#属性)

`number` はステップ番号を表示し、完了時はチェック、エラー時は「!」を表示します。`dot` はドットで示し、簡単な状態表示や狭いカードに適しています。いずれも塗りつぶしは完了、リング付きの塗りつぶしは現在、空の印は未着手です。

:::example {id="smart-components/steps/marker" label="番号とドット"}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

`1` は標準、`1/2` は密なカードやパネル用です。マーカーの高さはそれぞれの行高と同じ 24 px と 20 px です。

:::example {id="smart-components/steps/sizes" label="2 段階のサイズ"}
:::

## 状態

### 順序から決まる状態

`current` • 既定値は `0` • [属性の一覧](#属性)

状態を個別に指定しなければ、現在より前は完了、現在位置は現在、それより後は未着手になります。

:::example {id="smart-components/steps/current" label="最初のステップと全件完了"}
:::

### 個別に指定する状態

`items` • [属性の一覧](#属性)

位置だけで表せない状態は項目の `state` に指定します。`done` は完了、`skipped` はスキップ、`running` は実行中、`error` はエラーです。`ahead` を使うと現在より前でも未着手として表示できます。エラーの理由は 2 行目の `text` に書きます。

:::example {id="smart-components/steps/error" label="エラー、スキップ、実行中"}
:::

### 無効

`items` • [属性の一覧](#属性)

項目に `disabled: true` を指定すると、移動を許可している場合もその項目を押せません。

:::example {id="smart-components/steps/disabled" label="無効なステップ"}
:::

## 動作

### ステップ間の移動

`navigation` • 既定値は空 • [属性の一覧](#属性)

省略時は表示専用の一覧です。ページ側で「戻る」「次へ」のボタンを用意します。`navigation="visited"` では、現在より前にある完了、スキップ、エラーの段階をボタンとして選べます。`navigation="free"` では無効でない任意の段階が対象です。現在の段階はボタンになりません。

利用者が項目を押すと現在位置が変わり、`sf-steps-change` がバブリングします。`detail.previous` と `detail.current` は 0 始まりの位置、`detail.item` は選択した項目、`detail.items` は全項目です。スクリプトからの `goToStep(index)` ではこのイベントが発生しないため、移動できたらページ側で対応するパネルを表示します。

:::example {id="smart-components/steps/navigation" label="完了したステップに戻る" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const next = Number(steps.getAttribute('current')) + 1;
  if (steps.goToStep(next).outcome === 'applied') showPanel(next);
});
```

## アクセシビリティ

- `<sf-steps>` の `aria-label` に、何の段階かを示す名前を指定します。省略時はページ言語の既定名が使われます。
- 現在のステップは `aria-current="step"` で示します。スクリーンリーダーはラベルとともに、完了、現在、未着手、エラー、スキップ、実行中などの状態を読み上げます。文言は `completed-label`、`current-label` などで置き換えられます。
- `navigation` で選べるステップはネイティブボタンになり、`Tab` で移動し、`Enter` またはスペースキーで選べます。
- マーカーと線は支援技術から隠し、状態はテキストでも伝えます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1`, `1/2` | `1` は標準、`1/2` は密なカードやパネル用。マーカーは同じ段階のテキストの行高に揃い、デスクトップでは順に 24 px、20 px です。 |
| `marker` | 文字列 | `number` | `number`, `dot` | 番号、または簡潔な状態表示に適したドット。塗りつぶしは完了、外側にリングのある塗りつぶしは現在、空の印は未着手です。 |
| `layout` | 文字列 | `auto` | `auto`, `row`, `column`, `count` | `auto` は自身の幅に収まれば横並び、収まらなければラベルと補足付きの縦並びです。幅が 30rem 未満ならスクリプトの計測前から CSS で縦並び、20rem 未満なら `sf-progress-bar` の上に現在位置とラベルを表示します。`row`、`column`、`count` は指定の形式に固定します。固定の横並びが幅を超えると内部でスクロールします。 |
| `navigation` | 文字列 | 空 | 空、`visited`、`free` | 空なら操作できない一覧。`visited` なら現在より前のステップ、または完了・スキップ・エラーのステップに戻れます。`free` なら現在以外の有効なステップすべてがボタンになります。`sf-wizard` と同じ挙動です。 |
| `error-step` | 整数 | — | 0 以上 | エラーのあるステップを示す旧属性。2027-01-01 まで読み取って `SF.deprecations` に記録します。新しい実装では項目の `state` を `error` に設定します。 |
| `completed-label` | 文字列 | — | — | 完了した項目の名前に続けて読み上げる文言。省略時はページの言語を使います。 |
| `current-label` | 文字列 | — | — | 現在の項目を読み上げる文言。省略時はページの言語を使います。 |
| `ahead-label` | 文字列 | — | — | 未着手の項目を読み上げる文言。省略時はページの言語を使います（英語では “Upcoming”）。 |
| `error-label` | 文字列 | — | — | エラーのある項目を読み上げる文言。省略時はページの言語を使います。 |
| `skipped-label` | 文字列 | — | — | スキップした項目を読み上げる文言。省略時はページの言語を使います。 |
| `running-label` | 文字列 | — | — | 実行中の項目を読み上げる文言。省略時はページの言語を使います。 |
| `count-label` | 文字列 | — | — | 現在位置の表示に `{n}` と `{count}` を差し込む書式。省略時はページの言語を使います。 |
| `current` | 整数 | `0` | 0 以上 | 現在のステップを 0 始まりで指定します。ステップ数と等しい場合は全件完了で現在の項目はありません。 |
| `aria-label` | 文字列 | 空 | — | グループ名。省略時はページの言語を使います（英語では “Steps”）。 |
| `items` | リスト | `[]` | — | 順序付きの JSON 配列 `{label, text?, state?, disabled?}`。縦並びでは `text` を日付、時間、任意項目、エラー理由などの 2 行目として表示します。`state` には `done`、`skipped`、`running`、`error`、または現在より前の未完了項目を示す `ahead` を指定できます。省略時は位置に応じて `done`、`current`、`ahead` になります。旧値 `completed` と `default` は 2027-01-01 まで `done` と `ahead` の意味で受け付けます。 |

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
| `goToStep(args: object\|number)` | オブジェクト | 指定したインデックスへ移動します。範囲は一覧内に収め、無効な項目や現在と同じ項目への移動は拒否します。`navigation` は利用者の操作だけを制限します。メソッド呼び出しでは `sf-steps-change` は発行しません。 |
| `setState(nextState: object)` | オブジェクト | 各キーを kebab-case の属性として設定します。配列（`items`）は JSON に変換し、`false`、`null`、`undefined`、空の値は属性を削除します。`true` は空属性を設定します。 |
| `onStepChange(handler: function, options?: object\|boolean)` | オブジェクト | `sf-steps-change` にハンドラーを登録し、`(current, detail, event)` を渡します。関数以外のハンドラーは無視します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | 利用者が項目を押して現在位置が変わったとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-steps>`、契約 `smart.steps`、バージョン `1.5.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | リストとして読み上げられます。ラベルまたは `aria-label` を付けます。`Tab`、`Enter`、スペースキーで操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/steps` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-steps` |

## 関連項目

- [ステップの CSS クラス](/ja/components/navigation/step/) — 静的なマークアップで段階を表示。
- [パンくずリスト](/ja/smart/navigation/breadcrumbs/) — ページ階層の経路を表示。
- [タブ](/ja/smart/navigation/tabs/) — 順序を指定せずパネルを切り替える。
- 実装例：[購入手続き](/ja/recipes/edit/checkout/)、[注文や申請の状態](/ja/recipes/progress/order-status/)
