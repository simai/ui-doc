---
title: "ページヘッダー"
description: "業務画面の先頭に、パンくず、見出し、戻るボタン、お気に入り、ページ操作、タブを配置します。"
---

# ページヘッダー

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

業務画面の上部にパンくず、見出し、お気に入りの星、ページ操作、タブをまとめます。管理画面、SIMAI Pro、メールなど、サイドメニューのあるアプリでは共通の上部バーを置かず、[管理メニュー](/ja/sets/admin/admin-menu/)の横にある作業領域をこのヘッダーから始めます。メニューはセクションの位置を、ヘッダーは開いているページとそこで実行できる操作を示します。一般のサイトには[サイトヘッダー](/ja/smart/composite/site-header/)を使います。

## 使用例

:::example {id="smart-components/page-header/overview" label="レコード一覧のヘッダー"}
:::

## マークアップ

見出しを指定し、パンくずと操作はスロットに渡します。

```html
<sf-header-page heading="ソリューションカタログ">
  <sf-breadcrumbs slot="path" aria-label="現在のページへの経路" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="新規作成"></sf-button>
</sf-header-page>
```

`heading` はページ名です。既定では `h1` として見出し段階 4（20/24、モバイルでは 16/18）で表示します。長い名前は 1 行に収め、末尾に省略記号を付けます。

`count` はフォルダーや設定セクションなど、集計を表のフッターに表示しないページで使います。「448 件中 1～50 件」のような集計が表にある場合は省略します。値が空なら件数は表示されません。

次のスロットを使用できます。

- `path` — 見出し行の上に置く経路。通常は[パンくずリスト](/ja/smart/navigation/breadcrumbs/)です。
- `actions` — 行末のページ操作。間隔は 8 px です。塗りのある主要ボタンを 1 ページにつき一つだけ最後に置き、その前に枠線や控えめなボタンをページ指定順に並べます。実際の要素を移動するので、読み上げ順と Tab 順は表示順と一致します。
- `start` — 見出しの前の要素。一覧から開いた詳細ページなら `arrow_back` の ghost アイコンボタン、モバイルならメニューボタンなどです。
- `tabs` — ページ内の表示を切り替える `sf-tabs type="underline"`。タブの線がヘッダーの下端になるよう、ヘッダーの外に置いたり間に余白を入れたりしないでください。

`actions` のボタンの外観はページ側で指定し、ヘッダーは順序と配置を受け持ちます。星や「すべてのサイトが対象」のラベルはコンポーネントがページ言語（標準ではロシア語・英語）から取得します。

## バリエーション

### 入りきらない操作

`overflow`、`priority` • 既定値 `more` • [属性の一覧](#属性)

行に収まらない操作は末尾の「⋯」メニューへ移ります。ボタンの大きさは他の操作と同じです。末尾側の操作から移り、`priority` の値は 1 が最優先で、大きいほど先に移ります。優先度のない操作が最初に移り、`priority="pin"` は行に残ります。主要操作とオン状態の切り替えは常に表示されます。残す操作と見出しが並ばなくなった場合だけ、操作を別の行に移します。行幅が 32rem 未満なら主要操作、オンの切り替え、pin だけを残します。`overflow="wrap"` はメニューへ移さず折り返します。

:::example {id="smart-components/page-header/overflow" label="広いヘッダーと狭いヘッダー"}
:::

### 戻るボタンとタブ

`start`、`tabs`

一覧から開く詳細ページでは、行頭の `start` に戻るボタンを置きます。ページ内のタブは `tabs` スロットに渡し、タブの下線をヘッダーの下端に揃えます。

:::example {id="smart-components/page-header/back-tabs" label="戻るボタンとタブを備えた注文詳細"}
:::

### 会話のヘッダー

`start`、`media`、`description`、`heading-level`

会話では `start` に戻るボタン、`media` に相手のアバター、`heading` に名前、`description` に「オンライン」「最終アクセス：昨日」などの状態、`actions` に会話の操作を置きます。サイズ未指定のアバターは、補足があると段階 1、見出しだけなら 1/2 です。既にページに h1 がある場合は `heading-level="2"` を指定します。外観を変えずに見出し要素だけを変更できます。AI との会話でアシスタント選択を置くなど、`heading` スロットには文字の代わりに操作要素も渡せます。

:::example {id="smart-components/page-header/conversation" label="会話のヘッダー"}
:::

### すべてのサイトを対象とするページ

`level="install"` で見出しの横に「すべてのサイトが対象」を示す印を付けます。ユーザー、パッケージ、更新など、インストール全体に適用されるページで使います。既定の `site` では表示されません。

:::example {id="smart-components/page-header/install" label="インストール全体のページ"}
:::

## 状態

### お気に入り

`star` を省略すると星は表示されません。`off`（または `false`）は未登録、`on`（または `true`）は登録済みです。実際にお気に入りに登録できるページだけに表示してください。

星は `sf-button-icon appearance="toggle"` を使った切り替えボタンです。オフは背景なし、オンは薄いプライマリー色の背景と内側の 1 px 枠で、星のアイコン自体は線画のままです。名前とツールチップは一定で、状態は `aria-pressed` で伝えます。

:::example {id="smart-components/page-header/state-star" label="お気に入りの未登録と登録済み"}
:::

## 動作

### 上端への固定

`sticky` • 既定は無効 • [属性の一覧](#属性)

`sticky` は作業領域のスクロール中もヘッダーを上端に残し、上下に半段階の余白を取ります。内容が下を通るようになると浮き上がった背景と影が付き、パンくずが折りたたまれて見出し行だけが残ります。

### 色を付けたヘッダー

`expressive` • [属性の一覧](#属性)

`expressive` は薄いプライマリー色を上から下にぼかす装飾です。ヘッダー幅が 30rem 未満の場合は通常の外観を保ちます。ルートまたはコンテナに `data-sf-style="expressive"` を指定するとその配下のヘッダーすべてに適用され、`data-sf-style="strict"` で解除できます。

### ページ内の配置とボタンサイズ

`actions` のボタンは隣の要素とサイズ段階を揃えます。`sf-input--size-1` のフィールドの横なら Smart ボタンは `size="1"`、CSS クラスでは `sf-button--size-1` です。アイコンのみの場合、`<sf-button-copy>` は `label`、クラスを使うボタンは `aria-label` で名前を付けます。

ヘッダー自体にはページ端の余白がありません。本文と同じ余白付きのコンテナ内に置くと、経路、見出し、操作がウィンドウの端に接するのを防げます。

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="ソリューション設定">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="リンクをコピー" label="ページのリンクをコピー" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### お気に入りの保存

`star`、`sf-header-page-toggle` イベント • [属性の一覧](#属性)

星を押すとキャンセル可能な `sf-header-page-toggle` が発行され、`event.detail.on` に希望する状態が入ります。通常はコンポーネントが `star` を切り替えます。サーバーに保存する場合はイベントをキャンセルし、保存結果を受け取ってから `star` を設定すると画面と保存状態が一致します。

:::example {id="smart-components/page-header/favourite" label="サーバーに保存するお気に入り" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

管理メニューにも同じページを表示している場合は、サーバーの応答後に `<sf-admin-menu>` の `refresh()` を呼び、お気に入りを再取得します。

## アクセシビリティ

- 既定はヘッダー内の `h1` がページ名です。同じページに二つ目の `h1` を置かないでください。
- 星は通常の Tab 順にある切り替えボタンです。お気に入りという名前と `aria-pressed` の状態が読み上げられ、Enter またはスペースで切り替えます。
- パンくず、星、操作の順にフォーカスが移動します。アイコンだけの操作には `aria-label` などで名前を与えてください。
- パンくずにも `aria-label="現在のページへの経路"` のような名前を付けます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `heading` | 文字列 | 空 | — | ページの名前。業務画面では見出し段階 4（文字サイズ 20 px、行高 24 px）で表示します。サイトのページはそのサイトの h1 を使います。 |
| `heading-level` | 整数 | `1` | 1～6 | 見出し要素のレベル。既定はページ自身の h1。既に h1 があるページ内の会話などは 2 を指定します。変わるのは要素名だけで、表示サイズは同じです。 |
| `description` | 文字列 | 空 | — | 見出しの下の補足。副次的な色と文字段階 1/3（12/16）で表示し、会話では相手の接続状態などを伝えます。空なら行を作りません。 |
| `count` | 文字列 | 空 | — | ホストが整形した件数（448、約 1,200 など）。フォルダーや設定画面など表のフッターがない場合に使い、一覧の集計は表のフッターに置きます。空なら表示しません。 |
| `level` | 文字列 | `site` | `site`, `install` | install で、すべてのサイトに共通のページであることを示します。 |
| `expressive` | 真偽値 | 偽 | — | 角丸と余白のある領域の上から下に、薄いプライマリー色（トーン 50、強さ 16、暗いテーマでは 24）を透明にぼかします。30rem 未満は通常表示です。既定は無効。ルートやコンテナの data-sf-style="expressive" で配下に適用し、strict で解除できます。 |
| `overflow` | 文字列 | `more` | `more`, `wrap` | more は収まりきらない操作を行末の「その他」メニューへまとめます。priority は 1 が最優先で、pin、主要操作、オンの切り替えは表示されたままです。wrap は複数行に折り返します。 |
| `sticky` | 真偽値 | 偽 | — | 最も近いスクロール領域（なければウィンドウ）の上端に固定します。行の上下には半段階の余白が付きます。先頭では平らに表示し、スクロール中は data-scrolled が付き、影を表示してパンくずを隠します。 |
| `star` | 真偽値 | 偽 | — | 省略時は星を表示せず、false または off は未登録、true または on は登録済みの星を表示します。 |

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
| `sf-header-page-toggle` | `{ on: boolean }` | 星を押してお気に入りへの追加（on が true）または解除（false）を要求したとき。アプリ側で処理する場合はキャンセルし、結果を star に設定します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-header-page>`、契約 `smart.header-page`、バージョン `1.12.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ヘッダー全体に独自の ARIA ロールはありません。名前は要素が設定します。Tab で星と操作に移動し、Enter またはスペースで星を切り替えます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## 関連項目

- [管理メニュー](/ja/sets/admin/admin-menu/) — ページヘッダーと並ぶ管理画面のナビゲーション。
- [パンくずリスト](/ja/smart/navigation/breadcrumbs/) — `path` スロットに置く経路。
- レシピ（英語）：[管理画面の基本レイアウト](/ja/recipes/navigate/admin-frame/)、[レコード詳細](/ja/recipes/edit/record-card/)、[タイルを使った概要画面](/ja/recipes/notify/dashboard/)、[空のセクションと最初の操作](/ja/recipes/progress/empty-state/)、[レコード一覧](/ja/recipes/find/resource-list/)、[設定フォーム](/ja/recipes/edit/settings-form/)。
