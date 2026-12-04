---
title: "目次"
description: "ページ内の見出しをリンクで一覧表示し、スクロールに合わせて現在位置を示します。縦型、折りたたみ、欄外の目印、横並びのアンカーから選べます。"
---

# 目次

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

ページ内の各節へのリンクをまとめ、スクロールに合わせて読んでいる節を示します。ドキュメント、ヘルプ、長い記事や設定フォームに合わせて四つの形式を選べます。別のページへ移る場合は[前後のページへのナビゲーション](/ja/smart/navigation/pager/)、サイト内の各セクションには[メニュー](/ja/smart/navigation/menu/)を使います。

## 使用例

:::example {id="smart-components/contents/overview" label="縦型の目次" preview=sandbox}
:::

## マークアップ

タグを一つ置きます。

```html
<sf-contents target="#article"></sf-contents>
```

既定ではページの `<main>`（なければ `<body>`）内の `h2` と `h3` を集めます。`target` には別のブロックを CSS セレクターで指定できます。記事の横に置く場合のグリッドは[固定表示に必要な高さ](#固定表示に必要な高さ)を参照してください。

- `levels` は対象の見出しレベルです。単一値（`2`）か範囲（既定は `2-3`）を指定します。下位の見出しは字下げされます。
- `id` のない見出しには見出しの文字から ID を付けます。`[hidden]` や `[data-sf-contents-skip]` の内側は対象外です。
- `label` は目次の見出しとナビゲーションの名前です。既定値はページ言語の「このページの内容」に相当する文言です。

一覧が既にある場合は `items` プロパティまたは要素内のリンクで渡せます。[目次の項目の取得元](#目次の項目の取得元)を参照してください。

## バリエーション

`layout` は配置だけを変更します。項目とページ移動の動作は共通です。

| `layout` | 表示 | 用途 |
|:---|:---|:---|
| `column` | 縦の線に沿って項目を並べ、現在位置を太い線で表示。スクロール時は固定 | 広い画面のドキュメントやヘルプ |
| `sheet` | 現在の節と読了位置を示すボタンから一覧を開く | 携帯画面や狭い列 |
| `rail` | 欄外の短い線で各節を表し、現在の線を長く表示。ホバーやフォーカスで節名を表示 | 記事やランディングページ |
| `bar` | 横並びのアンカーを上端に固定し、現在位置に下線 | 長い設定ページやフォーム |
| `auto` | `collapse` 以上なら縦型、それ未満なら折りたたみ | 画面幅が変わるドキュメント |

縦型の見本は冒頭の[使用例](#使用例)にあります。

### 折りたたみ

`layout` • 既定値 `auto` • [属性の一覧](#属性)

`layout="sheet"` は現在の節名と読了位置の線を一つのボタンにまとめます。押すと全項目が開きます。項目の選択、Escape、領域外のクリックで閉じます。

:::example {id="smart-components/contents/sheet" label="一覧を開くボタン"}
:::

### 欄外の目印

`layout` • 既定値 `auto` • [属性の一覧](#属性)

`layout="rail"` は節ごとに短い線を並べ、現在の節を長い線で示します。見出し名はホバーやフォーカスで表示し、スクリーンリーダーには常にリンクの名前として伝わります。

:::example {id="smart-components/contents/rail" label="欄外の目印"}
:::

### 横並びのアンカー

`layout` • 既定値 `auto` • [属性の一覧](#属性)

`layout="bar"` は節の上にリンクを並べ、現在の節に下線を引きます。スクロール時も上端に残ります。すべての入力項目が同じページにある長いフォームに適しています。

:::example {id="smart-components/contents/bar" label="横並びのアンカー"}
:::

収まらない項目は元の順番のまま行末の「その他 (n)」へ移します。[タブ](/ja/smart/navigation/tabs/)と同様に現在の項目は常に表示します。`overflow="scroll"` なら横スクロールに切り替わります。

:::example {id="smart-components/contents/bar-narrow" label="幅の狭い画面の「その他」"}
:::

### 画面幅に合わせる

`layout`, `collapse` • [属性の一覧](#属性)

既定の `layout="auto"` では `collapse` 以上で縦型、それより狭いと折りたたみます。切り替え点は SIMAI Framework の `sm`（32rem）、`md`（44rem）、`lg`（60rem、既定）、`xl`（72rem）です。CSS の `@media` が決めるため最初の描画から正しい形です。例は `collapse="sm"` です。プレビューの幅を狭めてください。

:::example {id="smart-components/contents/auto" label="画面幅に合わせた目次" preview=sandbox}
:::

### サイズ

`size` • 既定値 `1/2` • [属性の一覧](#属性)

文字と折りたたみボタンのサイズには `1/2`（既定）と `1` があります。

:::example {id="smart-components/contents/sizes" label="二つのサイズ"}
:::

### 線

`line` • 既定値 `own` • [属性の一覧](#属性)

縦型では細い線に沿って項目を並べ、現在の節を太い線で示します。`own` は目次の線を描き、`edge` は目次を列の区切りに密着させて位置の印を区切り線に重ねます。`none` は線を省き、文字色などで示します。

:::example {id="smart-components/contents/line" label="専用の線、列の区切り、線なし"}
:::

### 入れ子の項目

`expand` • 既定値 `all` • [属性の一覧](#属性)

`expand="all"` はすべてのレベルを表示します。`expand="current"` は現在読んでいる枝だけを開き、他は最上位の項目にまとめます。長い目次をスクロールしなくても概要を把握できます。rail と bar は常に全項目を表示します。

:::example {id="smart-components/contents/expand" label="全階層と現在の枝のみ"}
:::

## 動作

### 固定表示に必要な高さ

固定要素が動ける範囲は親ブロックの中だけです。縦型、欄外、アンカーバーを表示し続けるには、目次のセルを隣の本文と同じ高さにします。グリッドの既定ではセルが伸びます。`align-items: start` やセルの `align-self: start` を指定すると目次自身の高さまで縮み、スクロールで画面外に出ます。

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* align-items: start を指定せず、aside を記事の高さまで伸ばす */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

flex の横並びでも `aside` は `align-self: stretch` にします。固定位置は画面上端から `--sf-contents-inset-block-start`（既定は `--sf-space-1`）だけ下です。固定ヘッダーがある場合はその高さに合わせてください。`sticky="false"` で固定を解除できます。

### 目次の項目の取得元

次の順に、最初に見つかったデータを使います。

1. サーバー側で節が分かっている場合は `items` に `[{id, text, level?}]` を渡します。Docara はこの形式を出力します。リストは属性に書かず、プロパティまたは内部の JSON で渡します。`level` の既定は 2 です。
2. 要素内に記述した `<a href="#id">見出し名</a>` を一度読み取ります。下位の見出しには `data-level="3"` または `aria-level` を使えます。
3. 最後に `target` 内の `levels` に該当する見出しを集めます。

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "はじめに", "level": 2},
    {"id": "cdn", "text": "CDN の利用", "level": 3}
  ]}</script>
</sf-contents>
```

出力されるのは通常のリンク（`<a href="#intro">`）なので、スクリプトなしでもブラウザーが目的の節に移動します。サーバーはスナップショット（`static/default/*.html`）を基に、タグ、JSON、`data-sf-static` 付きの一覧を出力します。

### 現在の節

スクロール領域の上端に達した最後の見出しを現在の節とします。最下部では最後に見えている節を選びます。上端には `scroll-padding-top` を考慮します。固定ヘッダーがあるページでは `html { scroll-padding-top: … }` を指定すると、移動と位置判定が揃います。節が独立したスクロール領域にある場合は、最も近いスクロール可能な祖先を追跡します。このページの例もその構成です。

- 現在の節のリンクには `aria-current="location"` が付きます。
- `current` プロパティはその `id` です。
- スクロールまたは選択で節が変わると、`detail: {id, previous}` を持つ `sf-contents-change` を送ります。初期位置を決めたときは送りません。

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

例では節が独立したブロック内でスクロールします。下の行は `sf-contents-change` から読んだ節を記録します。同じイベントをアクセス解析でも使えます。

:::example {id="smart-components/contents/change" label="現在の節の変更" preview=sandbox log="sf-contents-change" log_open=false}
:::

### 節への移動とアドレス

リンクを選ぶと節まで滑らかにスクロールし、フォーカスを移します。動きを減らす設定では即座に移動します。`tabindex` のない節には `tabindex="-1"` を付けます。既定の `hash="choose"` は選択時に `history.replaceState` で URL を `#id` に更新し、履歴を増やしません。`hash="scroll"` はスクロール時にも更新します。このページの例は `hash="false"` で URL を保ちます。修飾キーを押しながら選んだ場合はブラウザー本来の動作を使います。

### 操作

- `refresh()` は本文が変わった場合に見出しを集め直します。
- `toggle()` は折りたたみ形式の目次を開閉します。他の形式では操作を拒否します。

### 外観

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-contents-color` | リンクの色 | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | 現在のリンクとその線・目印・下線、読了位置の線 | `--sf-primary` |
| `--sf-contents-line-color` | 縦の線、アンカーバーの下端、進捗の背景 | `--sf-outline-variant` |
| `--sf-contents-background-color` | アンカーバーと開いた目次の背景 | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | 下位項目の字下げ | `--sf-space-1/2` |
| `--sf-contents-gap` | リンクの間隔 | `0` (縦型), `--sf-space-1/2` (欄外), `--sf-space-1/4` (アンカー) |
| `--sf-contents-inset-block-start` | 固定表示する目次の上端の余白 | `--sf-space-1` |
| `--sf-contents-z-index` | アンカーバーと開いた一覧の重なり順 | `--sf-z-index-5` |

## アクセシビリティ

- 要素は `label` で名前を付けた `<nav>` を描画します。外側にもう一つ `<nav>` を置く必要はありません。
- Tab でリンクを順に移動できます。現在の節には `aria-current="location"` が付きます。
- 折りたたみ形式のボタンの名前は「目次の名前：現在の節」です。`aria-expanded` が状態を伝えます。Enter・スペースで開き、Escape で閉じるとボタンにフォーカスが戻ります。項目の選択や外側のクリックでも閉じます。
- 欄外の目印はホバーやフォーカスで節名を表示し、読み上げ名は常に使えます。
- 読了位置の線は装飾なので支援技術から隠します。
- 移動先の節にフォーカスが移るため、その次の Tab は節の内容から続きます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `layout` | 文字列 | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | column は縦型、sheet はボタンから開く目次、rail は欄外の目印、bar は横並びのアンカーです。auto は画面幅に応じて column と sheet を切り替えます。sheet は md（44rem）未満では画面下から開きます。携帯画面の記事の冒頭に一度だけ置くなら column と sticky="false" を使えます。旧値 compact は 2027-01-01 まで sheet として動作し、SF.deprecations に記録されます。 |
| `collapse` | 文字列 | `lg` | `sm`, `md`, `lg`, `xl` | auto の切り替え位置。sm は 32rem、md は 44rem、lg は 60rem、xl は 72rem。この幅未満は sheet になります。 |
| `target` | 文字列 | 空 | — | 見出しの収集先の CSS セレクター。items がなければ指定先、指定がなければ main、main がなければ body を検索します。id のない見出しには付与します。 |
| `levels` | 文字列 | `2-3` | — | 対象の見出しレベル。2 のような単一値か 2-3 のような範囲を指定し、深いものは字下げします。 |
| `size` | 文字列 | `1/2` | `1/2`, `1` | テキストと sheet 内のボタンのサイズ段階。 |
| `sticky` | 真偽値 | 真 | — | 目次をスクロール時に固定します。すべてのレイアウトで position: sticky と --sf-contents-inset-block-start を使い、シートのボタンにはページと同じ背景を敷きます。 |
| `line` | 文字列 | `own` | `own`, `edge`, `none` | own は 1px の線を描きます。edge は親の区切り線に密着させ、現在位置の 2px の印を開始端（bar では下端）に重ねます。none は線と印を省き、文字色と太さだけで示します。文字と線の間隔は --sf-contents-inset-inline です。 |
| `expand` | 文字列 | `all` | `all`, `current` | column と sheet で入れ子を常に展開するか、現在の上位項目の配下だけを展開するかを指定します。rail と bar は常に全項目を表示します。 |
| `overflow` | 文字列 | `more` | `more`, `scroll` | bar の幅に収まらない項目を順番に「その他 (n)」へ移し、現在項目は表に残します。scroll は代わりにスクロールバーのない横スクロールを使います。 |
| `hash` | 文字列 | `choose` | `choose`, `scroll`, `false` | history.replaceState でフラグメントを更新する条件。choose は選択時、scroll はスクロール時も更新、false は更新しません。true と値なしの属性は choose 相当です。 |
| `label` | 文字列 | — | — | 目次の見出しとナビゲーション領域の名前。未指定ならページ言語の既定値です。 |
| `heading-level` | 整数 | `2` | 2～6 | column に表示する目次の見出しのレベル。role="heading" と aria-level で示します。どのレイアウトでも領域の名前に使います。 |
| `items` | リスト | `[]` | 例： `[{"id":"intro","text":"はじめに","level":2},{"id":"cdn","text":"CDN の利用","level":3,"count":2,"status":"error"}]` | サーバー側で決まっている項目の配列。見出しを収集せず指定 id の要素を追跡します。level の既定は 2。正の count と status（error、warning、success）でテキストに合わせたバッジと読み上げ名（例「連絡先、エラー 2 件」）を付けられます。エラー項目では最初の不正な入力欄にフォーカスします。リンクで指定する場合は data-count と data-status です。 |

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
| `refresh()` | オブジェクト | 本文が変わったときに見出しを収集し直します。 |
| `toggle()` | オブジェクト | sheet の一覧を開閉します。他のレイアウトでは理由 not-compact を返して操作を拒否します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | スクロールまたは選択で現在の節が変わったとき。初期判定では発行しません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-contents>`、契約 `smart.contents`、バージョン `1.9.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると読み込み前の領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前の付いたナビゲーションです。Tab で節を選び、Enter で移動してフォーカスを合わせます。折りたたみボタンは Enter・スペースで開き、Escape で閉じてフォーカスを戻します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/contents` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-contents` |

## 関連項目

- [前後のページへのナビゲーション](/ja/smart/navigation/pager/) — 隣のページへ移動。
- [メニュー](/ja/smart/navigation/menu/) — サイト内の各セクション。
- [タブ](/ja/smart/navigation/tabs/) — ページ内の同じ場所でパネルを切り替える場合。
