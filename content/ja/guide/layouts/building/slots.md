---
title: "スロットと並び順"
description: "スロットは、ノード内で子ノードを配置できる場所と、その表示順を定義します。"
---

# スロットと並び順

スロットは、ノード内のどこに子ノードを配置できるか、およびその出力順序を定義します。本章ではスロットのルールとページの領域について説明します。

## スロットとは何か？

**スロット** — ノード内の特定の場所で、子ノードを配置できる場所。スロットのリストは、ドキュメントの作成者ではなく、ノードの型を定義するものである。HTMLの外観からスロット名を推測することはできないです。

以下は、2つの階層の段落を持つカラムの例です。

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "絞り込み"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "商品"}]}}
  ]}
}
```

シンプルなコンテナには通常、`default` が十分です。カラム `layout.columns` は `columns` の領域を使用します。この領域の1つの子要素が1つのカラムです。1つのカラム内に複数のノードを配置することで `layout.section`（詳細は[インラインレンダラーが表示する内容](/ja/guide/layouts/introduction/levels/#組み込み型)を参照）が形成されます。

## 順序

要素の順序は、スロット配列内の順序と等しくなります。並べ替え用の特別なフィールドは存在しません。この順序は、DOM内の順序、読み取り順、およびキーボード操作による遷移順序にもなります。

## スロットのルール

マニフェストは各スロットを記述します。

- `min` および `max` — どのくらいの子供が許容されますか？
- `types` — どの種類が許可されています（たとえば、`layout.regions` では only `layout.region`）。
- `categories` は許可する型のカテゴリを指定します。指定できる値は `layout`、`content`、`component`、`smart` です。

タイプの種類 `leaf`（リスト）はスロットをまったく定義していません。ヘッダーおよび本文には埋め込まれたノードは存在しません。タイプの種類 `composite`（複合）はスロットを宣言します。

誤りは正確なコードを提供します：

| コード | 原因 |
|:---|:---|
| `slot_unknown` | マニフェストにスロットがありません |
| `slot_cardinality` | 子ども数が不正です |
| `slot_required` | 必須スロットが存在しません |
| `slot_child_type_forbidden` | 子要素の不正なタイプ |
| `slot_child_category_forbidden` | 子のカテゴリが不正です |
| `leaf_slots_forbidden` | リストのスロット |

## ページの領域

ページに複数の定常ゾーンがある場合（ヘッダー、メインコンテンツ、サイドバー、フッターなど）は、それらを `layout.regions` および `layout.region` で表します。

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "関連情報"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

このデバイスのポイントは：

- 領域の名前は作成者で指定します。 `header`、`main`、`aside` は通常の値であり、Frameworkの辞書ではありません。**意味は `landmark` で定義されます**：`banner` は `<header>` になります、`navigation` は `<nav>` になります、`main` は `<main>` になります、`complementary` は `<aside>` になります、`contentinfo` は `<footer>` になります、`region` は `<section>` になります、`none` は `<div>` になります。
- 配置 — `placement`。 `start`、`center` および `end` は、 sufficiently wide のコンテナー内で並び、`block` はすべての行を占めます。論理的なカラムは右から左へと表示されます。
- **領域はコンテンツを制限できます：** `accepts` はカテゴリを制限し、 `min_items` および `max_items` は要素数を制限します。
- アクセシビリティは確認されます：ドキュメントには1つの主要領域のみが存在します。同じ種類のオーディンは異なるサインを持つ必要があります。`banner`、`main`、および`contentinfo`は、`layout.page`の外および他のオーディンの外でのみ使用できます。`landmark: "region"`を含む領域は`label`のサインを必要とします。

`SF.Composition.describeRegions()` は各領域に対してそのサブツリーのハッシュを返します。プロダクトは、変更された領域に依存するものだけを再構成します。

## 関連項目

- [組み込み型](/ja/guide/layouts/introduction/levels/#組み込み型)で、各型とそのスロットを確認できます。
- [挿入ルール](/ja/guide/layouts/building/recipe-templates-and-variants/#挿入ルール) — テンプレートの場所に挿入するルール。
- [仕様書を取得する](/ja/guide/layouts/reference/specification/) — コンポジション リージョンのセット。
