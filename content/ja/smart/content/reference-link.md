---
title: "参照リンク"
description: "実際のリンク先と、そのパス、出典、セクションなどの短い補足を並べて表示します。"
---

# 参照リンク

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

リンク先の名前の横にパス、出典、文書番号などを表示します。移動前に行き先の詳細を確認できるようにしたい場合に使います。本文中の通常のリンクや、移動先のない操作には専用コンポーネントは不要です。

この要素は[クラスベースの参照リンク](/ja/components/content/reference-link/)を使って描画します。静的なマークアップでは JavaScript を使わずに同じ表示を作れます。

## サンプル

:::example {id="smart-components/reference-link/overview" label="カードと枠なしリンク"}
:::

## マークアップ

ラベルとリンク先を指定します。

```html
<sf-reference-link label="ガイド" text="ui.simai.io/ja/guide/" href="https://ui.simai.io/ja/guide/"></sf-reference-link>
```

`label` には「開く」のような操作名ではなく移動先の名前を、`text` にはパス、ドメイン、セクション番号などの補足を指定します。移動できるリンクには `href` が必要です。省略すると、ラベルはリンクではなく文字列として表示されます。`label` と `text` のスロットを使うと、それぞれをマークアップに置き換えられます。

`target` はリンクを開くウィンドウで、既定値は `_self` です。別のウィンドウで開く場合、コンポーネントは `rel="noopener noreferrer"` を自動的に追加します。`target="_blank"` のときはラベルの後に新しいタブのアイコンが表示され、アクセシブルな名前にはページの言語で「（新しいタブで開きます）」という語が追加されます。

## バリエーション

### 枠なし表示

`appearance` • 既定値 `card` • [属性](#属性)

表示する場所に合わせて外観を選びます。

- `card` は枠、背景、内側の余白を持つ独立したリンクです。これが既定です。
- `plain` はテキストの幅に合わせた枠なしリンクです。レコードカードのフィールドや表のセルなど、すでに枠がある場所に適しています。

:::example {id="smart-components/reference-link/plain" label="card と plain"}
:::

### アイコン

`icon` • 既定値 `arrow_forward` • [属性](#属性)

ラベルの前に表示するアイコンです。既定では矢印 `arrow_forward` を使います。`icon=""` にすると非表示になり、別のラベルに添えるリンクなどで使えます。

:::example {id="smart-components/reference-link/icon" label="アイコン"}
:::

### サイズ

`size` • [属性](#属性)

フォームのフィールドと同じ行に並べるには、`size` に `1/2`、`1`、`2` のいずれかを指定し、高さをそろえます。

:::example {id="smart-components/reference-link/sizes" label="サイズ 1/2、1、2"}
:::

### テキスト行に合わせる

`line` • [属性](#属性)

`line` に `1/2`、`1`、`2` を指定すると、枠なしリンクをそのサイズのテキスト1行に収められます。表のセルに入れても行の高さを変えません。

:::example {id="smart-components/reference-link/line" label="テキスト行の高さに合わせたリンク"}
:::

## 状態

### 無効

`disabled`、`href` • [属性](#属性)

`disabled` はラベルをリンクにせず表示します。フォーカスを受けず、クリックしても移動しません。行き先がないリンクには `href` を残さないでください。

:::example {id="smart-components/reference-link/state-disabled" label="移動先がない無効なリンク"}
:::

## 動作

### クリック

`onClick(handler)` は通常の `click` イベントにハンドラーを登録します。コンポーネント独自のイベントはありません。リンクを押すと、例のハンドラーが移動をキャンセルし、アドレスをログに書き込みます。

:::example {id="smart-components/reference-link/click" label="クリックのハンドラー" preview=sandbox log_console=true log_open=false}
:::

## アクセシビリティ

- 読み上げ用の名前は `label` です。隣の `text` は名前に含まれません。補足なしでは意味が分からない場合は、両方の情報を含む `aria-label` を指定してください。
- 新しいタブで開くリンク（`target="_blank"`）は、そのことを自分で伝えます。名前に「（新しいタブで開きます）」という語が追加されます。
- アイコンは装飾としてスクリーンリーダーから隠されます。
- Tab の停止位置は一つで、Enter で移動します。無効なリンクは Tab の順序に含まれず、`aria-disabled="true"` が付きます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `appearance` | 文字列 | `card` | `card`、`inline`、`plain` | card は枠付きの独立したブロックで、名前は最大2行、ホバー・フォーカス時は下線を表示します。inline は本文の文字サイズを継承して文と一緒に折り返し、常に下線を表示します。指定したアイコンや番号も名前とともに表示します。plain はテキスト幅の枠なしリンクで、ホバー時に下線が付きます。line または size があれば1行に収め、末尾を省略します。 |
| `copy` | 真偽値 | 無効 | — | カードの末尾にコピーボタンを表示し、完全な URL をコピーします（コピーコンポーネントの `data-sf-copy`、C48）。 |
| `disabled` | 真偽値 | 無効 | — | フォーカスと移動を無効にします。 |
| `href` | 文字列 | 空 | — | 実際の移動先。利用できるリンクには必須です。 |
| `icon` | 文字列 | `arrow_forward` | — | 名前の前に表示するアイコン。省略時はカードおよびサイズ指定のあるリンクでは矢印、inline ではアイコンなしです。空文字列の指定はすべての形式で非表示にします。 |
| `label` | 文字列 | 空 | — | リンク先を示す表示名。 |
| `line` | 文字列 | 空 | 空、`1/2`、`1`、`2` | 指定サイズのテキスト行と同じ高さで枠なし表示します。 |
| `size` | 文字列 | 空 | 空、`1/2`、`1`、`2` | フォームや表のセルに合わせるサイズ。省略時はカードの余白を使います。 |
| `state` | 文字列 | 空 | 空、`missing`、`forbidden` | 対象が削除済み、または権限不足の場合に指定します。リンクを無効にし、控えめな文字色とリンク切れアイコン、名前に続く理由をページの言語で表示します。空の場合は通常のリンクです。 |
| `target` | 文字列 | `_self` | — | ブラウザーの移動先コンテキスト。`_blank` では末尾に `arrow_outward` を表示し、別のタブで開くことをページの言語で読み上げ用の名前に追加します。 |
| `text` | 文字列 | 空 | — | パス、出典、番号などの短い補足。カードや行では反対側の端、本文中では名前の後に控えめな色で表示します。 |
| `aria-label` | 文字列 | 空 | — | 表示名だけでは文脈が足りないときに使う読み上げ用の名前。省略すると表示名を使います。 |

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
| `onClick(handler: function, options?: object\|boolean)` | オブジェクト | 要素の `click` リスナーを登録します。 |

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-reference-link>`、契約 `smart.reference-link`、バージョン `1.3.6` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | リンクとして読み上げられます。ラベルまたは `aria-label` を指定してください。Tab で移動できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## 関連項目

- [クラスベースの参照リンク](/ja/components/content/reference-link/) — 静的なマークアップで同じリンクを表示できます。
