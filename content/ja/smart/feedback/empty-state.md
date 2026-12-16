---
title: "空の状態"
description: "データがない、検索結果がない、アクセス権がない、読み込みに失敗したなど、リスト、パネル、ページに内容が表示されない理由を伝えます。"
---

# 空の状態

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

リスト、パネル、ページに表示できる内容がない理由を説明します。理由ごとにアイコン、見出し、説明文、必要に応じて操作を組み合わせます。

## サンプル

:::example {id="smart-components/empty-state/overview" label="四つの理由"}
:::

## マークアップ

理由を指定するだけで表示できます。`kind` を省略すると `no-data` になります。

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

`heading-level`（2～6、既定は3）は、ページの構造に合う見出しレベルを指定します。ページ全体なら通常は2、パネル内なら3または4です。レベルを変えても見出しの外観は変わりません。操作ボタンには `actions` スロットに任意の `sf-button` を置けます。

## バリエーション

### 理由

`kind`、`icon`、`heading` • [属性](#属性)

| `kind` | アイコン | 既定で伝える内容 |
|:---|:---|:---|
| `no-data`（既定値） | `inbox` | まだ何もなく、登録後はここに表示されること。 |
| `nothing-found` | `search_off` | 該当なし。検索語やフィルターの変更を提案。 |
| `no-access` | `lock` | アクセス権がないため、管理者への問い合わせを案内。 |
| `error` | `error` | 読み込みに失敗したこと、再試行の説明とボタン。 |
| `first-use` | `inbox` | 初めて開いたセクションの説明と主操作の作成ボタン。 |
| `offline` | `cloud_off` | オフラインの説明と再試行ボタン。接続復旧時には自動で再試行。 |
| `processing` | 読み込みインジケーター | ユーザー操作を必要としない処理の内容と待ち時間。`value` を指定すると進捗リングと割合を表示。 |

既定の文言はページの言語に従います。「車両がありません」「最初の車両を登録してください」など具体化するには `icon`、`heading`、`text` を使います。見出しには `heading` を指定してください。HTML 共通の `title` はブラウザーがホバー時のツールチップとして表示します。

:::example {id="smart-components/empty-state/kinds" label="理由と独自の説明文"}
:::

初回利用、オフライン、データの準備中も区別できます。

:::example {id="smart-components/empty-state/more-kinds" label="first-use、offline、processing"}
:::

### サイズ

`size` • 既定値 `1` • [属性](#属性)

- `size="1/2"` は表やパネルの中に使います。
- `size="1"` は既定のサイズです。
- `size="2"` はページ全体に使います。

アイコン、見出しの視覚的な大きさ、テキスト、間隔がサイズに応じて変わります。最大幅は 28rem で、`--sf-empty-state-max-inline-size` で変更できます。

:::example {id="smart-components/empty-state/sizes" label="空の状態のサイズ"}
:::

### コンパクト表示

`layout`、`size`、`text` • [属性](#属性)

`layout="inline"` または `size="1/3"` では、リスト行の余白とサイズ 1/2 のコントロールの高さに合わせて1行で表示します。小さなアイコンとテキスト（`text` を省略すると理由に対応する見出し）、必要に応じて最大一つのリンク操作を並べ、見出し自体は表示しません。メニュー、ドロップダウン、検索結果の一覧で使えます。`listbox` やメニュー内では、選択肢として読み上げられないようにリスト項目の外に配置してください。

:::example {id="smart-components/empty-state/inline" label="コンパクト表示"}
:::

## 動作

### 操作を追加する

`actions` スロットに `sf-button` を配置するか、`actions` プロパティに `[{id, text, appearance}]` を渡します。プロパティから作られるボタンはコンポーネントと同じサイズになり、押すと `sf-empty-state-action` と `{id}` を通知します。`kind="error"` で操作を指定しなければ既定の再試行ボタン（`id: retry`）が付きます。空の配列 `actions = []` やスロット内のボタンも独自の操作として扱うため、既定の再試行ボタンは表示されません。`actions = null` に戻すと再表示されます。

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## アクセシビリティ

- 既定の `live="auto"` は該当なしとエラーを穏やかに通知し（`role="status"`）、他の理由は自動で読み上げません。ユーザー操作によるエラーには `live="alert"`、ホスト自身が通知する場合は `live="off"` を指定します。
- `heading-level` に対応する実際の見出しを使うので、読み上げ時にもページの見出し一覧から状態を見つけられます。
- アイコンは装飾です。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `kind` | 文字列 | `no-data` | `no-data`、`first-use`、`nothing-found`、`no-access`、`error`、`offline`、`processing` | 理由に応じたアイコン、色、見出し、説明を選択します。first-use の既定の操作は create、error と offline は retry です。offline は接続復旧時にも再試行し、processing はインジケーターまたは進捗リングを表示します。 |
| `size` | 文字列 | `1` | `1/3`、`1/2`、`1`、`2` | 1/3 は常に1行、1/2 は表やパネル、2 はページ全体向けです。アイコン、見出し、テキストを調整し、余白は各サイズの sf-placeholder に合わせます。 |
| `icon` | 文字列 | 空 | — | no-data と first-use にはメニューと同じセクションアイコンを指定できます。省略時は inbox。フィルターに一致しない場合は filter_alt_off を指定できます。他の理由は既定のアイコンを持ちます。 |
| `heading` | 文字列 | 空 | — | 独自の見出し。 |
| `value` | 数値 | — | 0～100 | processing で使う整数の完了割合。指定時はアイコンの領域に割合付き sf-progress-ring、未指定時はスピナーを表示します。1行表示でもインジケーターは残ります。属性名は暫定です。 |
| `text` | 文字列 | 空 | — | 独自の説明文。 |
| `heading-level` | 整数 | `3` | 2～6 | ページ構造上の見出しレベル。外観はサイズに従います。 |
| `layout` | 文字列 | `block` | `block`、`inline` | inline は小さなアイコン、テキスト、最大一つのリンクを1行に表示します。 |
| `live` | 文字列 | `auto` | `auto`、`alert`、`off` | auto は該当なしとエラーのみを穏やかに通知し、alert は操作によるエラーを通知します。off はアプリケーションが通知する場合に使います。 |
| `expressive` | 真偽値 | 無効 | — | ページ全体（サイズ 2）の no-data と nothing-found でアイコンの背後に薄い primary 色の円を置きます。リスト、表、カードではシンプルなままです。ルートまたはコンテナの `data-sf-style="expressive"` で配下に適用し、`data-sf-style="strict"` で解除できます。 |
| `actions` | 配列 | — | — | 表示する操作の定義。 |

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

イベントは要素自身から発生し、バブリングします。[共通の用語集](/ja/guide/smart-components/names/)と[コンポーネントモデルの基本インターフェース](/ja/guide/smart-components/model/#基本インターフェース)も参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | 操作ボタンを押したとき。既定の id は error・offline が retry、first-use が create です。offline は window の online イベントで接続が戻ると `auto: true` でも通知します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-empty-state>`、契約 `smart.empty-state`、バージョン `1.6.10` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で動作し、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック型のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ステータスとして読み上げられ、名前はコンポーネントが設定します。Tab、Enter、スペースキーで操作できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## 関連項目

- [複合コンポーネントの空の状態](/ja/guide/smart-components/data/#空の状態)
- [スケルトン](/ja/smart/feedback/skeleton/)
- [データビュー](/ja/sets/view/table/)
- レシピ：[管理画面の構成](/ja/recipes/navigate/admin-frame/)、[リストの末尾](/ja/recipes/find/list-bottom/)、[はじめての操作](/ja/recipes/progress/onboarding-checklist/)、[ページの初期表示](/ja/recipes/progress/first-paint/)、[空のセクションと最初の操作](/ja/recipes/progress/empty-state/)、[レコード一覧](/ja/recipes/find/resource-list/)、[ドロワー内のフィルター](/ja/recipes/find/filter-drawer/)
