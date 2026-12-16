---
title: "リスト項目"
description: "ドロップダウンの選択肢や汎用のリスト行を表示します。補足の 2 行目、選択、並べ替えに対応します。"
---

# リスト項目

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

[ドロップダウン](/ja/smart/navigation/dropdown/)の選択肢として、値、ラベル、外観（テキスト、アイコン、チェック、アバター、色マーカー）を指定します。一覧、フォーカス、選択、フォームの値はドロップダウンが管理します。管理画面、チャット、エディターでは独立した[一覧の行](#一覧の行)としても使え、補足行、選択、キーボード操作、`sf-sortable` による並べ替えに対応します。

## 使用例

:::example {id="smart-components/list-item/overview" label="アイコンや色付きの項目" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## マークアップ

`<sf-dropdown>` の直下に `<sf-list-item>` を置き、表示名を `text`、送信用の値を `value` に指定します。

```html
<sf-dropdown name="owner" label="担当者" placeholder="担当者を選択">
  <sf-list-item value="aoi" kind="avatar" text="田中 葵" avatar-image-url="/team/aoi.jpg"></sf-list-item>
  <sf-list-item value="ren" kind="avatar" text="佐藤 蓮" avatar-image-url="/team/ren.jpg"></sf-list-item>
</sf-dropdown>
```

ドロップダウンは初回描画前に子要素の属性を読み取って選択肢を作ります。`value` はフォーム送信とドロップダウンの `change` イベントに渡す値です。省略すると `text` を使います。`text` は表示ラベルで、選択肢のアクセシブルな名前にもなります。同じ `group` を持つ連続した項目は一つの見出しにまとめます。

ドロップダウンの外で `interactive` も `sortable-item` も指定しない場合は、専用のロール、フォーカス、クリック動作のない静的な行です。ボタン、リンク、単独のチェックボックスとしては使えません。

## バリエーション

### 行の種類

`kind`、`text`、`icon` • [属性の一覧](#属性)

`kind` で行に何を表示するかを選びます。

- `text` — ラベルだけの標準の行。
- `icon` — ラベルの前に `icon` のアイコンを表示。
- `checkbox` — 選択状態を反映するチェックボックス。
- `avatar` — `avatar-image-url` の画像と `avatar-title` の名前（既定は `text`）。
- `color` — `color-class` に `bg-error` などの背景ユーティリティを指定した色マーカー。

この指定はドロップダウンの内外で共通です。

:::example {id="smart-components/list-item/kinds" label="5 種類の行"}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

`1/3`、`1/2`、`1`、`2`、`3` を選べます。指定しなければ所属するドロップダウンのサイズに従います。テキスト 1 行の項目は、同じサイズの操作部品と同じ高さです。

:::example {id="smart-components/list-item/sizes" label="1/3～3 のサイズ"}
:::

### 補足行

`supporting`、`text`、`icon` • [属性の一覧](#属性)

`supporting` 属性または `slot="supporting"` の子要素で見出しの下に補足行を表示します。補足の文字サイズは見出しより 1 段階小さく、行サイズが `1/3` または `1/2` なら `1/3`、`1` なら `1/2`、`2` なら `1`、`3` なら `2` です。補足行の高さだけ項目が高くなります。`text`、`icon`、`checkbox` の行に対応します。

:::example {id="smart-components/list-item/supporting" label="見出しの下の補足行"}
:::

## 状態

### 選択済み

`selected` • [属性の一覧](#属性)

初期表示で選択済みにします。ドロップダウン外の一覧では、選択された行に `aria-current="true"` が付きます。

:::example {id="smart-components/list-item/state-selected" label="選択された行"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

選択できない項目にします。矢印キーで移動するとその行は飛ばされます。

:::example {id="smart-components/list-item/state-disabled" label="無効な行"}
:::

## 動作

### 一覧の行

ドロップダウン外では、メール、会話、エディターのブロック、レコードなどの一覧の行を表せます。`leading`、`text`、`trailing` の配置は選択肢と共通です。ドロップダウン内では次の行専用の操作は無効になり、通常の選択肢として扱われます。

| 属性 | 動作 |
|:---|:---|
| `interactive` | 操作可能な行。ポインターを重ねた状態、キーボードフォーカス、`selected` を表示し、ポインターを手の形にします。クリックまたは `Enter` で `sf-list-item-open`（`detail: {id, trigger}`、`id` は `value`）を発行します。`trailing` のボタンなど内部の操作部品を押した場合は、その操作部品が処理します。 |
| `sortable-item="<id>"` | 周囲の `sf-sortable` の並べ替え項目になります。先頭にドラッグハンドルを表示し、行のブロックに `data-sf-sortable-item` を付けます。 |
| `pinned` | 移動できない固定行。ハンドルはなく、`sf-sortable` の移動項目にもなりませんが、同じ幅を確保してほかの行とテキストを揃えます。 |

:::example {id="smart-components/list-item/rows" label="操作できる行" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### キーボード操作

**一覧全体で `Tab` の停止位置は一つです。** 操作可能または並べ替え可能な行は、直近の `sf-sortable`、`[role="listbox"]`、`[role="list"]`、`[data-sf-list]` のいずれかを所属リストとし、なければ親要素を使います。`Tab` は最後にフォーカスした行、なければ選択行、それもなければ先頭に移ります。上下矢印キー、`Home`、`End` で無効な行を飛ばして移動します。`trailing` の操作部品は個別の `Tab` 停止位置です。一覧内の停止を一つに保つ場合はその部品に `tabindex="-1"` を指定し、行のコンテキストメニューなどから同じ操作を実行できるようにしてください。

### 行の並べ替え

スペースキーまたは `Enter` で行をつかみ、矢印キーで移動し、もう一度スペースキーまたは `Enter` で配置します。このため並べ替え可能な行を開くにはクリックを使います。ハンドルはポインターを重ねた行、フォーカスされた行、タッチ画面では常時表示します。ハンドルの幅を確保するため内容はずれません。`sf-sortable-move` で一覧を再描画するホストは `sf-list-item` 要素自体の順序を変えます。

## アクセシビリティ

- ドロップダウン内の項目には `role="option"`、`aria-selected`、`aria-disabled` が付きます。名前は `text` です。略称や曖昧なラベルは `aria-label` で置き換えます。
- キー操作はドロップダウンが管理します。矢印キーで選択肢間を移動し、`Home` と `End` で先頭と末尾、`Enter` とスペースキーで選択、`Escape` で閉じます。
- アイコン、アバター、色マーカー、チェックは装飾で、別のフォーカス位置を作りません。選択肢の操作は選択だけです。選択肢内にリンク、ボタン、入力欄を置かないでください。
- 色マーカーだけで選択肢を区別せず、表示ラベルにも名前を書きます。
- 一般の一覧ではリストがロールを持ち、選択行には `aria-current="true"`、無効な行には `aria-disabled="true"` が付きます。キーボードフォーカスは行の内側の枠に表示します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `value` | 文字列 | 空 | — | 行の ID。親の `sf-dropdown` が読む値で、行を開く要求にも含まれます。 |
| `kind` | 文字列 | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | 行の種類。テキスト、アイコン、チェックボックス、アバター、色から選びます。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | テキスト、画像、行高を合わせるサイズ段階。1 行表示は同じ段階の操作部品、2 行表示は次の段階の高さです。 |
| `text` | 文字列 | 空 | — | 行の見出し。 |
| `icon` | 文字列 | `person` | — | アイコン付きの行の先頭に置く Material Symbols 名。 |
| `disabled` | 真偽値 | 偽 | — | 無効な外観にし、押しても反応しません。 |
| `color-class` | 文字列 | `bg-tertiary` | — | 色マーカーの背景ユーティリティ。例：`bg-success`。 |
| `avatar-image-url` | 文字列 | 空 | — | アバター画像。空ならプレースホルダーを表示します。 |
| `avatar-title` | 文字列 | 空 | — | アバターのタイトル。空なら `text` を使います。 |
| `supporting` | 文字列 | 空 | — | 見出しの下の補足行。 |
| `interactive` | 真偽値 | 偽 | — | 操作可能な行にします。所属リストに一つの `Tab` 停止位置を作り、クリックまたは `Enter` で開きます。 |
| `sortable-item` | 文字列 | 空 | — | 周囲の `sf-sortable` 内で行を識別する ID。ドラッグハンドルを表示します。 |
| `pinned` | 真偽値 | 偽 | — | `sf-sortable` 内で固定した行にします。ハンドルは非表示にし、その幅だけ確保します。 |
| `divided` | 真偽値 | 偽 | — | 行の下に、テキストの開始位置から行末までの区切り線を引きます。最後の行には引きません（C148 (4)）。省略時は区切り線なし。 |
| `lines` | 文字列 | `1` | `1`, `2` | 省略記号までに見出しが使える行数。末尾で名前が異なる文書やレコードでは 2 行にできます（C148 (5)）。補足は常に 1 行で、省略された見出しの全文はツールチップに表示します。 |
| `checked` | 真偽値 | 偽 | — | チェック付きの行や複数選択リストの項目をチェックします。`selected` でもチェックが付きます。 |
| `selected` | 真偽値 | 偽 | — | 選択状態を表示します。選択肢は `aria-selected`、フォーカスを移動できる一覧の行は `aria-current` を持ち、チェックも付きます。 |
| `aria-label` | 文字列 | 空 | — | 表示テキストの代わりに使う、選択肢またはフォーカス可能な行の名前。選択肢の場合はツールチップにも使います。省略時はテキストを使います。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。 `value` 属性に対応するプロパティ名は `itemValue` です。

### メソッド

公開メソッドはありません。

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | 利用者が操作可能な行をクリックするか `Enter` で開いたとき。`id` は `value` です。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-list-item>`、契約 `smart.list-item`、バージョン `1.7.1` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。製品で使用されていますが、今後のリリースで変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="line"` を出力し、コード読み込み中は 1 行分のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 独自の読み上げロールはありません。ラベルまたは `aria-label` が必要です。上下左右の矢印キー、`Home`、`End`、`Enter`、スペースキー、`Escape` が使えます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-item` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-item` |

## 関連項目

- [ドロップダウン](/ja/smart/navigation/dropdown/) — 項目を管理する親コンポーネント。
- [ドロップダウンの CSS クラス](/ja/components/navigation/dropdown/) — 選択肢の行に使うクラス。
