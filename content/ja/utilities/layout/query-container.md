---
title: "コンテナークエリー"
description: "要素をコンテナーとして指定し、その幅に応じて内部のレイアウトを変更できるようにします。"
---

# コンテナークエリー

クラス `query-container` は要素をクエリのコンテナーとして使用します。その内部の要素に付与されたプレフィックス `cq-sm:` … `cq-xl:` は、この要素の幅に基づいて動作し、ウィンドウの幅に基づくものではありません。幅の異なるカラーボックス、ウィジェット、パネルなど、幅の広いカラムと狭いカラムで表示されるものをこのクラスを使用してください。

## 使用例

### 狭いコンテナーと広いコンテナー

同じマーキング `grid grid-col-1 cq-sm:grid-col-2` を2つのコンテナーで使用。狭い（`max-w-g4`）カードでは縦に、広い場合は2カラムで表示。狭い画面では両方のコンテナーが狭い。

:::example {id="utilities/layout/query-container" label="query-container: 狭いと広い"}
:::

### 名前付きコンテナー

外部ブロック — 幅の広い `query-container/sidebar`、内部では狭い `query-container`。プレフィックス `cq-sm:` は近いコンテナー、つまり狭いものを見ており、その行は縦に並ぶ。プレフィックス `cq-sm/sidebar:` は名前が `sidebar` のコンテナーを見て、要素を横に並べる。

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar および cq-sm/sidebar:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### コンテナーと接頭辞

`query-container` をラップ要素に、そして `cq-*` というプレフィックスを持つクラスをネストされた要素に適用します。各クラスがどの幅から適用されるかについては、[コンテナーサイズに応じた適応](/ja/utilities/layout/query-layout/) のページで説明されています。

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### 名前付きコンテナー

`query-container/sidebar` はコンテナーに名前 `sidebar` を与える。プレフィックス `cq-sm/sidebar:` およびその変形形式が `md`、`lg`、`xl` に対して、その名前を持つ最も近いコンテナーを検索し、その間にある名前が無いコンテナーをスキップする。名前を持たないプレフィックス `cq-sm:` は、どの種類のコンテナーでも最も近いコンテナーを検索し、特に `sidebar` を含む。

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### コンテナーの幅と画面幅

prefixed `sm:` … `xxl:` はウィンドウの幅に基づき、 `cq-*` はコンテナーの幅に基づき動作します。ページ全体のレイアウトには、スクリーン幅のプレフィックスを使用し、複数のカラムに埋め込まれるブロックには、コンテナー用のクエリを使用します。

## 制限

- コンテナーは、コンテンツの幅に依存してはなりません： `query-container` は `container-type: inline-size` に設定されています。幅が指定されていないフローブロックまたはフロート・または絶対位置設定された要素は収縮します。コンテナーに幅を指定するか、親要素に拡張される要素にクラスを適用してください。
- 要素は自身の幅に対してクエリに応答していません：幅の外部コンテナーに付与されたプリフィックス `cq-*` クラスが動作しています。
- コンテナーの名前は一つです — `sidebar`。その他の名前は存在しません。
- クラスにはスクリーン幅や状態のプレフィックスはありません。

## 関連項目

- [コンテナーのサイズに合わせたレイアウト](/ja/utilities/layout/query-layout/)
- [コンテナー](/ja/utilities/layout/container/)
- [条件](/ja/guide/utilities/conditions/)
