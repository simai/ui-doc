---
title: "一括操作"
description: "選択件数と一括操作を一覧に表示します。全件選択、危険な操作の確認、進捗と結果の通知に対応します。"
---

# 一括操作

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

一覧で項目を選ぶと、選択した件数、最大三つの操作ボタン、残りをまとめる「⋯」メニュー、選択解除ボタンを表示します。表、カード、ギャラリー、ツリー、リストで共通に使えます。選択や操作の実行は一覧側が担当し、バーは選択状況、危険な操作の確認、結果を表示します。

## 使用例

複数の注文を選んで操作してください。アーカイブは通知から取り消せます。「⋯」メニューの削除では実行前に確認します。コードは JavaScript タブにあります。

:::example {id="smart-components/bulk-actions/overview" label="注文の選択と一括操作" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## マークアップ

一覧の後にバーを置き、現在の選択件数を渡します。

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` は現在の選択件数。0 ではバーが非表示になり、選択が変わるたびに一覧側で更新します。
- `page-count` は表示中の件数、`total` は絞り込みに一致する総件数です。ページ全体を選択し、他のページにも対象があれば「全 240 件を選択」などの操作を表示します。
- `count-text` はカスタムの集計テキストです。
- `actions` は操作の一覧。スクリプトのプロパティまたは `<script type="application/json" data-sf-settings>` の設定で指定します。

```js
bar.actions = [
  {id: 'publish', text: '公開', icon: 'public', 'done-text': '公開済み'},
  {id: 'archive', text: 'アーカイブ', icon: 'archive', undo: true},
  {id: 'delete', text: '削除', icon: 'delete', status: 'danger'},
];
```

| 操作のフィールド | 内容 |
|:---|:---|
| `id`, `text`, `icon` | イベントで使う識別子、表示名、アイコン。モバイルではアイコンのみを表示し、アイコンのない操作はメニューに移ります。 |
| `status: 'danger'` | 削除などの危険な操作。常に「⋯」の末尾に赤で表示し、対象件数と取り消せないことを示して実行前に確認します。 |
| `confirm` | true は既定の確認、オブジェクトは question・accept-text・consequence の文言を指定します。false は危険な操作の確認を省きます。 |
| `undo: true` | 直ちに実行し、結果の通知に取り消し操作を表示します。 |
| `done-text` | 結果に使う語（例：「削除済み：5 件」）。既定は完了を表す語です。 |
| `long` | true はバックグラウンド、false は件数にかかわらずバー内で処理します。 |
| `min`, `max`, `reason` | 選択件数に応じて利用可否を決め、ツールチップで理由を示します。 |
| `disabled` | 操作を無効にしますが、フォーカスできます。 |
| `priority` | 値が小さいものからボタンとして表示します。pin は先頭に固定。危険な操作は常にメニュー内です。 |

## バリエーション

### 配置

`place` • 既定値 `dock` • [属性の一覧](#属性)

| 値 | 用途 |
|:---|:---|
| `dock` | 一覧の下に全幅で表示し、スクロール時は画面下端に固定します。 |
| `top` | 一覧上のツールバーの位置に置きます。 |
| `float` | ウィンドウ下端中央に浮かせます。固定の行を持たないギャラリーやカード向けです。 |
| `inline` | 通常の流れの中の行として置きます。 |

一覧側は dock と inline の場合は後ろ、top の場合は前に要素を配置します。

:::example {id="smart-components/bulk-actions/place" label="一覧の上下と行内の配置"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

size はボタンと件数の段階（1/2、1、2）です。省略時は周囲の一覧など、サイズを持つ最も近い要素から引き継ぎます。ボタンの高さに上下 4 px ずつの余白を加えた高さになります。

:::example {id="smart-components/bulk-actions/sizes" label="三つのサイズ段階"}
:::

## 状態

### 絞り込み結果の全件を選択

`all-selected` • [属性の一覧](#属性)

count が page-count に等しく total の方が多い場合、「全 240 件を選択」のように全件選択を提示します。モバイルで幅が足りなければメニューに置きます。選ぶと all-selected が付き、次の操作は scope: all になります。「このページのみ（12 件）」または選択の変更で元に戻ります。100 件を超える操作は通常バックグラウンドで実行し、開始をバーに短く表示して結果を通知します。

:::example {id="smart-components/bulk-actions/all" label="全 240 件を選択" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### 進捗と結果

`progress()`、`result()` • [メソッド](#メソッド)

短い処理では progress({done, total}) が「12 件中 4 件を処理済み」のように表示し、完了まで操作を無効にします。result({id, ok, failed}) を渡すと、成功時は 4 秒間、件数に代えて結果を表示します。一部失敗は「12 件中 10 件完了、2 件失敗」と表示し、詳細では対象と理由、再試行では失敗分だけを処理します。一覧側は失敗した項目を選択したままにします。

:::example {id="smart-components/bulk-actions/result" label="一部のページを公開できなかった場合" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## 動作

### 操作イベント

操作を選ぶと（確認がある場合は承認後）、sf-bulk-actions-action が {id, scope, count, long} とともに発行されます。scope は選択中の項目なら selection、全件なら all。long はバックグラウンド処理かどうかです。一覧が処理して result() で結果を通知します。

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

preventDefault() でイベントをキャンセルすると要求は受理されず、取り消し可能な操作の通知も表示されません。

### 結果の表示先

- **短い処理**はバーの選択件数の位置に結果を表示します。
- **長い処理**（100 件超または long: true）はバックグラウンドで実行し、結果を通知します。エラー通知は閉じるまで残り、詳細を確認できます。進捗は[処理の進捗](/ja/smart/feedback/progress-run/)で表示します。100 件超の progress() は拒否されます。
- **取り消せる操作**の成功は取り消し付きの通知で 1 回だけ伝えます。sf-bulk-actions-undo を受けたら一覧が項目を復元します。
- **失敗**は SF.notify から source: sf-bulk-actions の sf-notification として製品の通知センターに記録されます。

### 選択を解除

×、Escape、clear() はそれぞれ button、escape、api の reason で sf-bulk-actions-clear を発行します。一覧は選択を解除して count="0" にします。Escape は一覧またはバーにフォーカスがあり、メニュー、ダイアログ、入力欄が操作中でない場合に働きます。

### 外観の調整

公開変数は `--sf-bulk-actions-background`、`--sf-bulk-actions-border-color`、`--sf-bulk-actions-color`、`--sf-bulk-actions-gap`、`--sf-bulk-actions-radius` です。

## アクセシビリティ

- バーは名前付きの領域（role="region"）です。label で独自の名前にできます。
- Tab で全件選択、各操作、「⋯」、解除の順に進み、Enter またはスペースで実行します。
- 項目を選んでもフォーカスはバーに移りません。確認ダイアログを閉じると元の操作へ、メニューを閉じると「⋯」へ戻ります。
- 選択が確定してから件数、全件選択、解除、処理状況と結果を読み上げます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `count` | 整数 | `0` | 0 以上 | 現在の選択件数。選択が変わるたびにアプリが設定します。0 でバーが消えても、選択解除を伝える読み上げ領域は残ります。 |
| `page-count` | 整数 | `0` | 0 以上 | 現在のページに表示された件数。count と一致し、total がこれより大きければ全件選択を提示します。0 は不明です。 |
| `total` | 数値 | — | 0 以上 | 絞り込みに一致する総件数。未指定または 0 は不明（カーソル式一覧など）として全件選択を提示しません。 |
| `all-selected` | 真偽値 | 偽 | — | 絞り込みに一致するレコードがすべて選択されています。カウンターは「240 件すべて選択済み」、選択肢は「このページのみ（12 件）」に変わり、操作の `scope` は `all` になります。`row` では「選択解除」で全件を解除します。「N 件すべて選択」で有効になり、「このページのみ」、選択の解除、または `count` と `page-count` が一致しなくなったときに無効になります。 |
| `count-text` | 文字列 | 空 | — | 既定の件数表示を置き換える文字列。例：「3 件選択中（子項目を含めると 48 件）」。 |
| `place` | 文字列 | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` は一覧の下端に全幅で配置し、スクロール中は下端に固定します。`top` はメインコンテナーのツールバーを置き換えます。`float` はウィンドウの下端中央に配置し、`inline` は通常の行として配置します。`row` はビュー行の直下に同じ高さで独立した背景付きの行を表示します。閉じるボタンが先頭、アクションがカウンターの直後に並び、選択オプションは常に表示されます。スクロール時はアプリの固定ヘッダーの下に留まり、結果は通知に表示されます。`dock` と `inline` は一覧の後、`top` は一覧の前、`row` は一覧ヘッダー内のビュー行の下か一覧の直前に配置します。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | ボタンと件数のサイズ段階。バーの高さは操作要素の高さに上下の space-1/4 を足した値で、1/2 は 42 px、1 は 50 px です。省略時は周囲で最も近い要素の段階を引き継ぎ、なければ 1 です。 |
| `label` | 文字列 | — | — | 領域の名前。省略時は選択項目に対する操作を表す既定名です。 |
| `actions` | リスト | `[]` | — | 操作の配列。幅に合わせてラベル付きの枠線ボタンを最大三つ（モバイルはアイコンボタン一つ）表示し、残りは共通メニュー SF.menu.open にまとめます。危険な操作は常にメニューの最後です。 |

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
| `progress(args: object)` | オブジェクト | 短い処理の進捗をバーに表示します。done が total に達するか result() が呼ばれるまで操作は無効です。100 件超は {reason: long} で拒否するため、バックグラウンド処理と sf-progress-run を使います。total がなければ {reason: invalid} です。 |
| `result(args: object)` | オブジェクト | 結果を渡します。失敗は [{id, text, reason}]。短い処理の全件成功は done-text と件数を 4 秒間表示します。一部失敗は成功・失敗件数、詳細、失敗分だけの再試行を提示します。選択が変わると結果が消えるため、失敗分はアプリが選択したままにします。長い処理の結果は通知で示し、失敗は詳細を開くまで残ります。失敗はいずれも SF.notify から sf-notification（source: sf-bulk-actions）を通知センターに記録します。短い処理の失敗は二重にポップアップせず、取り消し可能な操作の成功も再通知しません。 |
| `clear()` | オブジェクト | × ボタンと同じく、reason: api で選択解除を要求します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | 操作の選択後、または確認の承認後。対象を処理して result() を渡します。イベントをキャンセルすると取り消し通知も表示されません。 |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | 通知で取り消しを選んだとき。アプリが対象を復元します。 |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | 絞り込みに一致する全件を選んだとき。all-selected が付きます。 |
| `sf-bulk-actions-select-page` | `{ count: number }` | 現在のページだけの選択に戻したとき。all-selected が外れます。 |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | ×、Escape、clear() で選択解除を要求したとき。アプリは選択を解除して count を 0 にします。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-bulk-actions>`、契約 `smart.bulk-actions`、バージョン `1.4.1` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きの領域です。Tab で全件選択、各操作、その他、選択解除へ移動し、Enter・スペースで実行します。メニューやダイアログ、入力欄の操作中を除き、一覧またはバー内の Escape で選択を解除します。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## 関連項目

- [リスト](/ja/smart/content/list/) — 選択対象の行。
- [ページネーション](/ja/smart/navigation/pagination/) — 選択対象のページ。
- [操作の確認](/ja/smart/actions/confirm/) — その場での実行確認。
- [処理の進捗](/ja/smart/feedback/progress-run/) — バックグラウンド処理の状況。
