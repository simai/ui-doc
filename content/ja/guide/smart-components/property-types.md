---
title: "プロパティ型ギャラリー"
description: "SF.fieldRenderers がサポートするすべてのプロパティ型とバリアントについて、閲覧時と編集時の表示を比較できます。"
---

# プロパティ型ギャラリー

レコードカード、表、Larena のサイト設定、他の製品のフォームは、共通の[型別フィールドレンダラー](/ja/guide/smart-components/field-renderers/)でプロパティを描画します。次の一覧では、各型とバリアントの閲覧表示と編集表示を並べています。一覧は `SF.fieldRenderers.registry` から生成するため、リリースに型が追加されると自動で反映されます。

## すべての型

「読み取り専用」に切り替えると、値を変更できない場合のフィールドの表示を確認できます。変更は `setFieldValue` でホストのページに渡され、受け取った内容が表の下に表示されます。

:::example {id="guide/property-types/gallery" label="すべての型"}
:::

## ギャラリーの見方

- **タイプ** — 名前とコード `propertyType`。ドット以降は `variant`。
- **表示** — `renderViewField`: レコードカード内の値。値がなければページに破線で表示。
- **編集**には `renderEditField` をサイズ `1/2` で使用し、フィールドのコントロールを表示します。レコード選択フィールド（`user`、`record`、`relation`）はホストから候補を取得し、`lookup` は `options` の候補を使います。
- ギャラリー内のファイルは、のみ表示されます。ホストのアップロードには、方法 `startFieldUpload` および `getFieldUploads` を使用します。

各型が受け取る値と返す値は、[型ごとの値](/ja/guide/smart-components/field-renderers/#型ごとの値)と[ホスト経由の変更](/ja/guide/smart-components/field-renderers/#ホストと変更の受け渡し)の表で確認できます。
