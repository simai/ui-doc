---
title: "変更内容"
description: "フィールドの変更前後を「梱包済み → 配送業者に引き渡し」のように文中や一覧で表示します。長い値はボタンで二つのブロックに展開できます。"
---

# 変更内容

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

「梱包済み → 配送業者に引き渡し」のようにフィールドの変更前後を示します。以前の値は控えめな色、現在の値は本文色の太字で表示します。行内に枠が二つ並ぶのを避けるためバッジは使いません。誤りや削除と混同しやすい取り消し線も使いません。空の値はテキストで示します。タイムライン、ログの変更内容欄、通知、バージョン履歴などに適しています。

## サンプル

:::example {id="smart-components/change/overview" label="文中と一覧で表示する例" preview=sandbox}
:::

## マークアップ

単一のフィールドには `before` と `after` で値を、`label` で項目名を指定します。

```html
<p>加藤花さんが注文状況を変更しました：
  <sf-change label="注文状況" before="梱包済み" after="配送業者に引き渡し"></sf-change></p>
```

一度の更新で複数のフィールドが変わった場合は、`{label, before, after}` の一覧を `changes` に渡します。属性には JSON、スクリプトからはプロパティを使います。数値はテキストとして、`null` と空文字列は空であることを示す語で表示します。

```html
<sf-change layout="list"
  changes='[{"label":"重量","before":"4.2 kg","after":"4.6 kg"},
            {"label":"倉庫","before":"東京北","after":"東京南"}]'></sf-change>
```

表示する変更がなければ何も描画せず、要素に `data-empty` 属性が付きます。

## バリエーション

### インライン

`layout` • 既定値 `inline` • [属性](#属性)

`inline` は前後の値を文中に挿入します。矢印は新しい値の最初の語と一緒に折り返されるため、行末に取り残されません。単位付きの数値、電話番号、人名などの短い値はひとまとまりで表示し、長い値は幅に応じて折り返します。表のセルや通知で「担当者：…」のように項目名を付けるには `show-label` を指定します。文中ですでに項目名がある場合は省略できます。

:::example {id="smart-components/change/inline" label="文中の変更と項目名付きの表示" preview=sandbox}
:::

### 一覧

`layout` • 既定値 `inline` • [属性](#属性)

`list` は一度に変更した複数の項目を並べます。最も長い項目名に合わせて列幅をそろえ、変更前後の値を隣に配置します。幅が 24rem 未満になると項目名を値の上に表示します。

:::example {id="smart-components/change/list" label="一度に変更した四つの項目" preview=sandbox}
:::

### 長いテキスト

`reveal` • 既定値 `auto` • [属性](#属性)

80 文字を超える値は文中に直接表示しません。展開ボタンを押すと変更前と変更後の二つのブロックがその場に開き、もう一度押すと閉じます。`reveal="none"` を指定すると常に行内で表示します。

:::example {id="smart-components/change/long" label="長い値の展開とインライン表示" preview=sandbox}
:::

## 用途

### 変更の確認

[変更の確認](/ja/smart/actions/confirm-change/)は、適用する前の値と適用後の値を同じコンポーネントで表示します。承認待ちの変更もタイムラインに記録された変更も同じ形式で比較できます。

:::example {id="smart-components/change-confirm/overview" label="承認待ちの変更" preview=sandbox}
:::

## アクセシビリティ

- 矢印は `aria-hidden` で非表示にし、代わりに前後の値の関係を表す読み上げ専用の語を入れます。
- 一覧には説明リスト（`dl`）を使い、項目名を用語、変更前後の値を説明として扱います。
- 展開ボタンは `aria-expanded` で開閉状態を、`aria-controls` で対象を示します。各ブロックには変更前または変更後を示すラベルが付きます。
- 空の値も空であることを表す語として読み上げられます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `before` | 文字列 | 空 | — | 変更前の値。属性でのみ指定できます（C279）。`element.before` はブラウザーの ChildNode メソッドのため、スクリプトやサーバーの `data-sf-settings` からは単一の変更でも `changes` の配列で渡してください。設定ブロックは `before` を無視し、コンソールに警告を出します。 |
| `after` | 文字列 | 空 | — | 変更後の値。`element.after` も ChildNode メソッドのため属性専用です。スクリプトと設定ブロックでは `changes` を使います。設定ブロックに `after` を渡すと無視され、警告が出ます。 |
| `label` | 文字列 | 空 | — | 項目名。行内では `show-label` 指定時に表示します。一覧では各変更のラベルが用語になります。 |
| `show-label` | 真偽値 | 無効 | — | 表のセルや通知で、値の前に「注文状況：」のように項目名を表示します。 |
| `layout` | 文字列 | `inline` | `inline`、`list` | 文中に挿入するか説明リストで表示します。リストは幅 24rem 未満で項目名を値の上に移します。 |
| `reveal` | 文字列 | `auto` | `auto`、`none` | `inline` で 80 文字を超える値を展開ボタンにまとめます。`none` は常に行内表示です。 |
| `changes` | 配列 | `[]` | — | 一度の更新に対する `{label, before, after}` の一覧。プロパティ、サーバーの JSON 設定、JSON 属性のいずれでも指定できます。行内表示で `before` と `after` を省略すると最初の変更を表示します。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

`before` と `after` は属性専用です。スクリプトからは `changes` プロパティを使ってください。

### メソッド

公開メソッドはありません。

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-change>`、契約 `smart.change`、バージョン `1.2.5` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 固有の読み上げロールはありません。必要に応じてラベルまたは `aria-label` を指定します。Tab で長い値の展開ボタンに進み、Enter またはスペースキーで開閉できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/change` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-change` |

## 関連項目

- [日時](/ja/smart/content/time/) — 変更が行われた時刻を表示します。
- [タイムライン](/ja/smart/content/list-timeline/) — 変更を伴うイベントを時系列で表示します。
- [変更の確認](/ja/smart/actions/confirm-change/) — 適用前の変更について回答を求めます。
