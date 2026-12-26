---
title: "セクション"
description: "`layout.section` は、導入、特長、検索結果、お問い合わせなど、ページの意味上のまとまりを表します。"
---

# セクション

`layout.section` ページの関連部分をグループ化します：導入、メリット、カタログの提供、または連絡先。グループ内の要素が独自のテーマまたは目的を持つ場合、新しいセクションを追加します。以下は、タイトルと選択可能なデザインの例を示しています：

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "会社概要"}]}}
  ]}
}
```

`presentation` は、マニフェストのタイプで宣言されたオプションのみを受け取ります。セクションでは、プリセット `surface` および `contrast` と、モディファイカ `contained` および `spacious` が使用されます。リスト外の値は検証時に拒否されます。ビルトインレンダラーは、HTML構造に `presentation` の跡を残しません（詳細は [ビルトインタイプ](/ja/guide/layouts/introduction/levels/#組み込み型) を参照）。ドキュメントに任意のCSSクラスは渡されません。

パラメータのないセクションはすでに完成した状態です。上と下にマージンがあり、テキストはページの端に寄せられていません。これにより、レンダラーはデフォルト値（幅 `normal`、マージン `padding_y: 8`）に基づきSIMAI Frameworkのユーティリティを出力します。上の例ではこのような構成になります。

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">会社概要</h1>
    </div>
  </div>
</section>
```

- `frame` — ページコンテナーで、サイドフィールドが左右に配置され、中央に配置される。
- `content` — セクション内のコンテンツ。その中でブロックは互いに一定の間隔を保ちます。これは、間隔 `gap-y-3` を持つ `flex flex-col` コลムです。コンピュータでは24px、スマートフォンでは16pxです。 `gap` が指定されている場合は、その値が使用され、各画面で異なる間隔が適用されます。 `columns` が指定されている場合は、コンテンツはグリッドに変換され、その `gap` がグリッドの間隔を定義します。
- セクション内のコンテナは、2つのサイドペインを追加できません。それは `container-flush` を取得しているため、タブレットではそのテキストの幅がセクションと同じになります。

ドキュメントの値は、デフォルト値を上書きします。たとえば、 `"props": {"width": "full", "padding_y": 4}` セクションは `<section class="p-y-4" data-sf-composition-id="intro">` を表示し、 `frame` および `content` を部分として含めません。

セクションはデータをロードせず、プロジェクトの操作も実行せず、ネストされたノードの順序を保持します。[商品カタログ](/ja/guide/layouts/examples/catalog/)の例では、ヘッダー、導入文およびカラムは1つのセクションに属しています。JSONで順序を変更すれば、直ちに結果が表示されます。
