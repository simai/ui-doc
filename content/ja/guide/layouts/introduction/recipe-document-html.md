---
title: "Recipe、Document、HTML"
description: "ページには、組み立て規則、完成したツリー、最終的なマークアップという三つの形式があります。"
---

# Recipe、Document、HTML

1ページには3つのフォームがあります：構成ルール、完成したツリー、最終的なマークアップ。この章では、各フォームがどのようなデータを保持するか、およびどのフォームを保存するかを説明します。

## 三つの形式を使う理由

各ビューには独自の仕事があります。

| 表現 | 何を保持しているか | 誰が彼と協力していますか |
|:---|:---|:---|
| **Recipe** | ビルドルール：テンプレート、挿入位置、オプション、設定およびコンテンツへのリンク | 作者、編集者、製品 |
| **Document** | 完成された検証済みのツリー：選択されたオプション、データが代入され、ノードの識別子が安定しています。 | フレームワーク、キャッシュ、公開 |
| **HTML** | 最終的な構成 | ブラウザ |

要約：**Recipe — インストラクション、Document — セットアップ結果、HTML — 出力**

選択ルール：

- レシピは、ページが異なるように見える場合に必要です。
- オプションがなければ、Document をすぐに保存できます。
- HTML をページの元の記述として使用することはできません。

レシピを手動で作る必要はありません。プロダクトは自らのファイルからレシピを生成できます。たとえば、静的サイトジェネレーターはMarkdownファイルと設定ファイルを保持し、ビルド時にそれらをレシピに変換します。作者はソースコードを編集します。DocumentとHTMLは再生成され、手動で編集するための追加のページコピーにはなりません。

## 例：2つのヘッダーを持つ記事

レシピの記事では「共通のテンプレートを採用し、設定によるヘッダーを選択して記事のテキストを挿入してください」と指示しています。設定 `headerMode` は `compact` または `expanded` のいずれかを採用し、テキスト「共通の本文。」は両方のケースで同一のソースから来ています。

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

ビルド後、Documentはすでに選択されたヘッダーとテキストを含んでいます。 `expanded` そのDOM構造は、ページ → タイトル「拡張ヘッダー」とその説明「ヘッダーの追加行」というセクション → 「同じメインテキスト。」という段落 となります。 `compact` その説明は存在しません。Documentには「オプションを選択」コマンドは存在しません。選択はすでに完了しています。ブラウザでは、通常の記事の2つとして表示されます。

ワークイング例の設定を切り替え、«収集された Document»または«取得された HTML»を開いて、同じデータに対する3つの表示を比較してください。

:::internal_preview {size="tall" title="記事のヘッダーの設定"}
[動作する例を開く](/ja/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.ja.js" lang="javascript" title="index.js"}
:::

完全な Recipe、ソース、両方の設定セット、および期待される Documents は [検証用 JSON](/ja/demos/guide/composition-recipe/header-switch.json) に記載されています。AIまたは開発者はこのデータに基づいて再構築を行い、結果を確認します。データおよびソースへのリンクはプロジェクトが扱い、フレームワークはツリーを構築してHTMLを生成します。

## レイアウトドキュメント

ドキュメントは `simai.composition.document` の形式です。そのラッパーはどのツリーでも同じです。

| フィールド | 意味 |
|:---|:---|
| `schema` | フォーマットの名前 `simai.composition.document` として、以下のように指定します。バージョンは `schema_version` に含んでいます（バージョン付きの名前も受け付けます。詳細は [名前とバージョン](/ja/guide/standards/map/#名前とバージョン) を参照してください）。 |
| `schema_version` | フォーマットバージョン: `1` |
| `id` | ドキュメントの識別子 |
| `profile` | `ui-layout` — インターフェイス。`structured-content` — 自立した構造化された素材 |
| `locale` | ドキュメントの言語（任意） |
| `root` | 唯一のルートノード |
| `extensions` | 名前空間内のオプション拡張機能 |

ツリーの各ノードは `id`、 `type`、 `data`、 `props`、 `slots`、 `presentation`、 `bindings`、 `extensions` のフィールドから構成されます。他のフィールドは存在しません — 未知のフィールドは拒否されます。

- `type` — 登録済みノードの種類（[ノードの種類](/ja/guide/layouts/introduction/levels/#ノードの種類)）
- `data` — コンテンツ、たとえばヘッダーのテキスト。
- `props` — デザイン構成の設定、たとえばカラムの数。
- `slots` は子ノードの配置先となる名前付き領域です（[スロットと順序](/ja/guide/layouts/building/slots/)）。
- `presentation` — 閉じたリストからフォーマットを選択します： `view`, `preset`, `modifiers`.
- `bindings` — フィールドと外部データソースの関連付け（[ソースへのリンク](/ja/guide/layouts/content-and-data/data-sources/#ソースへのバインディング))

以下は、最小限の情報ページの例です。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "会社概要"}]}}
      ]}}
    ]}
  }
}
```

注意: ドキュメント内のすべての `id` は一意です。ドキュメントは、UTF-8で1MB未満、ネストの深さが32未満、ノード数が2,000未満、1スロット内の子要素数が500未満と制限されています。これらのフィールドおよび制限は、ジェネレータの生成、マッピングの保存、およびエラーの上層レベルの解析時に検証されます。

インスペクターの例から得られる最小情報ページ：

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.ja.json" lang="json" title="最小情報ページ"}
:::

**拡張。** 拡張のキーは `名前空間:名前` の形式です。未知の任意拡張は保存しますが、実行しません。`required: true` の拡張をハンドラーがサポートしていない場合は、ドキュメントの処理を中止します。

カタログのチェックドキュメントは、すべての外壳の要素を一括で表示します：構造化テキストにリンク、外部データへの紐づけ、セクションのフォーマット、および名前空間の拡張。これはFramework `tests/fixtures/composition/catalog-page.json`のチェック例です。ドキュメントはそのコピーをバイト単位で確認します。

## 関連項目

- [ビルドの流れ](/ja/guide/layouts/introduction/document-flow/)では、Recipe から Document と HTML を生成する仕組みを説明します。
- [レイアウトの階層](/ja/guide/layouts/introduction/levels/)でノードの種類を確認できます。
- [バージョンとフィンガープリント](/ja/guide/layouts/reference/versions/)では、それぞれの役割を説明します。
