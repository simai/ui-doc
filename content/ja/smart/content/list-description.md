---
title: "詳細リスト"
description: "サイトの概要、サーバー情報、レコードの要約、タスクの設定などを、項目名と値の組で表示します。"
---

# 詳細リスト

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

サイトの概要、サーバーやライセンスの情報、レコードの要約、タスクの設定などを、項目名と値の組で表示します。値をリンクにしたり、パスを等幅フォントで表示してコピーボタンを付けたり、状態アイコンや補足説明を添えたりできます。ページが持つデータを表示するコンポーネントで、読み込みや保存はページ側が行います。

その場で値を編集する場合は[レコードのプロパティ](/ja/sets/view/properties/)を参照してください。

## 使用例

:::example {id="smart-components/list-description/overview" label="サイト情報" preview=sandbox log_console=true log_open=false}
:::

## マークアップ

サーバーが出力する埋め込み JSON または `items` プロパティで行を渡します。

```html
<sf-list-description label="サイト情報">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "アドレス", "value": "example.jp", "href": "https://example.jp/"},
      {"label": "ドキュメントルート", "value": "/var/www/example/public", "mono": true, "copy": true},
      {"label": "証明書", "value": "12月12日まで有効", "status": "success",
       "hint": "Let's Encrypt により自動更新されます。"}
    ]}
  </script>
</sf-list-description>
```

各行の主なフィールドは次のとおりです。

| フィールド | 必須 | 説明 |
|:---|:---|:---|
| `label` | 必須 | 項目名。省略した行は表示しません。 |
| `value` | | JSON ではテキストとして扱い、HTML として解釈しません。数値はそのまま、リストはカンマ区切りで表示します。 |
| `id` | | 行の識別子。リンクのイベントに含まれます。 |
| `mono` | | パス、ハッシュ、キーなどを等幅フォントで表示します。 |
| `copy` | | 値の後にコピーボタンを表示します。 |
| `href` | | 値をリンクにします。 |
| `status` | | `success`、`warning`、`error`、`info` では値の前に状態アイコンを付けます。`neutral` または空ならアイコンはありません。 |
| `hint` | | 値の下の補足説明です。 |

項目名の列幅は最も長い項目名に合わせますが、`--sf-list-description-label-width`（40%）を超えません。値は隣の列の同じ位置から始まります。リストの上に見出しがなければ、要素の `label` でスクリーンリーダー用の名前を指定します。行がなければ何も表示しません。

## バリエーション

### レイアウト

`layout` • 既定値は `auto` • [属性の一覧](#属性)

`columns` は常に 2 列、`stacked` は各項目の名前を値の上に表示します。`auto` は幅のある場所で 2 列、スマートフォンや狭いサイドパネルでは縦積みになります。

:::example {id="smart-components/list-description/layout" label="幅に応じたレイアウト" preview=sandbox}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

`1/2` はサイドパネル向け、`1` は標準、`2` は大きめです。項目名、値、補足、行高が変わり、1 行の項目は同サイズの入力欄の高さに揃います。

:::example {id="smart-components/list-description/sizes" label="サイズ 1/2、1、2" preview=sandbox}
:::

### 行の区切り線

`dividers` • 既定値は偽 • [属性の一覧](#属性)

長いリストや設定表の中では行間に細い区切り線を表示できます。

:::example {id="smart-components/list-description/dividers" label="区切り線の有無" preview=sandbox}
:::

### 長い値

`overflow` • 既定値は `wrap` • [属性の一覧](#属性)

`wrap` は長いパスやハッシュも折り返すため、ページ幅を押し広げません。`truncate` は値を 1 行に収め、末尾を省略記号にします。ツールチップで全文を確認でき、クリックまたは `Tab` でフォーカスしている間はその場でも展開します。

:::example {id="smart-components/list-description/overflow" label="折り返しと省略表示" preview=sandbox}
:::

## 状態

### 値が空の場合

`empty-text` • [属性の一覧](#属性)

値が空の行には `empty-text` を表示し、リンクやコピーボタンは表示しません。

:::example {id="smart-components/list-description/empty" label="空の値" preview=sandbox}
:::

## 動作

### リンクとコピー

値のリンクを押すと、まず `{id, href}` を持つ `sf-list-description-navigate` が発行されます。ルーターを使うページはイベントをキャンセルして自分で遷移できます。キャンセルしなければブラウザーが `href` に移動します。修飾キー付きクリックや中ボタンでは、ブラウザーの通常の別タブ等の動作を妨げず、このイベントは発行しません。冒頭の例ではイベントをキャンセルしてログに表示します。

[コピーボタン](/ja/smart/actions/copy-button/)はリストより 1 段階小さく、値の 1 行目の中央に配置され、行高を増やしません。

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## アクセシビリティ

- 内部に定義リスト `dl` を使い、項目名を `dt`、値を `dd` として対応付けます。スクリーンリーダーは組の数と対応関係を伝えられます。
- `label` を指定すると、その名前を持つグループになります。
- 状態は値の前に言葉で読み上げます。アイコン自体は装飾です。
- コピーボタンには「アドレスをコピー」のように項目名を含む名前を付けます。
- リスト全体はフォーカスを取りません。`Tab` はリンク、コピーボタン、省略された値を順に移動し、`Enter` はリンクを開くか値をコピーします。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | 空 | — | 直前の見出しでリスト名が示されていないときの、読み上げ用の名前。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | 項目名、値、補足、行高のサイズ段階。`1/2` はサイドパネル向けです。 |
| `layout` | 文字列 | `auto` | `auto`, `columns`, `stacked`, `grid` | `columns` は項目名を最長の名前に合わせた列（上限は `--sf-list-description-label-width`）に揃え、値を隣に表示します。`stacked` は項目名の下に値を置きます。`auto` は通常 2 列ですが、幅 20rem 以下のパネルや `md` 未満のスマートフォンでは縦積みになります。24rem のパネルでは横並びです（C180 (3)）。`grid` はレコード見出しの下に要約を置くための配置で、各項目の名前を値の上に表示します。1 列 11rem で収まる列数（上限 `columns`）を作り、値は 1 行で省略して全文を `title` に入れます。 |
| `columns` | 文字列 | `4` | `1`, `2`, `3`, `4` | `layout="grid"` 時の最大列数。実際には 1 列 11rem で収まる数になります。 |
| `dividers` | 真偽値 | 偽 | — | 各行の間に細い線を表示します。 |
| `overflow` | 文字列 | `wrap` | `wrap`, `truncate` | `wrap` はパスやハッシュも含め、列に収まるよう値を途中で折り返します。`truncate` は 1 行で省略し、ポインターやキーボードフォーカスで全文を表示します。 |
| `empty-text` | 文字列 | — | — | 値がなく、項目固有の `empty` もない場合の表示。既定は「未設定」に相当する文言です。 |
| `heading-level` | 整数 | `3` | 2～6 | セクションの見出しレベル。 |
| `items` | リスト | `[]` | — | 各項目は `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}`、セクションは `{type: "section", label, id?, action?}` です。配列プロパティまたは埋め込み JSON を使います。`value` はテキスト（数値なら等幅数字）です。プロパティでは DOM ノードまたは lit テンプレートの描画結果も渡せ、コピー時はそのテキストを使います。`slot` はアプリ側で値を描画するスロットです。空ならテキストに戻ります。スロット使用時は `href` リンクを付けず、`value` はコピーや省略表示の説明に使います。値もバッジもなければ `empty` または `empty-text` を表示し、リンク、コピー、状態マークを付けません。`mono` はパス等に等幅フォント、`numeric` は金額等に等幅数字、`copy` は常時表示のコピーボタン、`href` はリンクにします。`status` は `success`、`warning`、`error`、`info` のアイコンを値の前に置きます。`neutral` と `none` はアイコンなし。`none` とバッジの併用ではバッジだけが印になります。`badge` は `{text, status \| scheme, icon?}` を `sf-badge` で表示、`hint` は値の下の説明、`help` は項目名の後の `sf-help-mark` です。`action` は `{label, event?, href?}` のリンク風ボタンを一つ置き、空の値にも「設定」などの操作を付けられます。`href` があれば `navigate`、なければ `apply` を要求します。セクションは `heading-level` の見出しを持ち、アクションを見出し行の末尾に置きます。セクションをまたいですべての項目名が同じ列に揃います。ラベルのない項目は表示しません。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-list-description-navigate` | `{ id: string, href: string }` | 値のリンクまたは `href` 付きのアクションを押したとき。キャンセルすればルーターで処理でき、それ以外はブラウザーが遷移します。修飾キー付きクリックや中ボタンでは発行しません。 |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | 項目またはセクションの `href` のないアクションを押したとき。`action` は操作名（既定は `edit`）、`ids` と `id` は対象の識別子、`kind` は `item` または `section` です。ページがフォームやダイアログを開いて処理し、リストを再設定します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-list-description>`、契約 `smart.list-description`、バージョン `1.4.1` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | グループとして読み上げられます。ラベルまたは `aria-label` があると対象が分かりやすくなります。`Tab` は各セクションの操作、ヘルプ、値のリンク、コピー、各行の操作、省略された値を読み順に移動します。`Enter` でリンク、コピー、操作を実行できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-description` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-description` |

## 関連項目

- [リスト](/ja/smart/content/list/) — 選択、操作、名前変更などを行う行。
- [対応が必要な項目](/ja/smart/feedback/list-attention/) — 利用者の対応が必要な問題。
- 実装例：[レコードの詳細画面](/ja/recipes/edit/record-card/)、[購入手続き](/ja/recipes/edit/checkout/)
