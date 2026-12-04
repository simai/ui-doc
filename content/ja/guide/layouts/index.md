---
title: "レイアウトと構成"
description: "ページ全体を検証できる JSON で記述し、サーバーまたはブラウザーで組み立て、エディターで編集して一括公開する方法を説明します。"
---

# レイアウトと構成

この部分は、**全体のページ**を設定する方法を説明しています。サーバーまたはブラウザで保存・検証・収集し、マウスで編集して公開する際、訪問者に結果の半分を表示させないよう保証します。

このフレームワークには**レイアウト**があります — ページの検証可能なJSON記述です。レイアウトに関連するすべての内容は、コード内で**コンポジション**（`SF.Composition`、スケマ `simai.composition.*`）と呼ばれます。

レシピのステータスは `experimental`（マニフェストのライフサイクル辞書）：標準が公開されていますが、外部プロジェクトでの利用はまだ承認されていません。

スループット例 — 2つのヘッダーのバリエーションを持つ記事。1つのRecipeは、ページ全体のテンプレート、ヘッダーの場所、および本文の場所を含みます。設定では、簡潔なヘッダーまたは詳細なヘッダーを選択し、記事の本文はプロジェクトから取得され、Frameworkはこれをもとに1つの準備されたDocumentを作成し、HTMLに変換します。

どう読むか：[レイアウトとその目的](/ja/guide/layouts/introduction/what-is-layout/)～[スロットと順序](/ja/guide/layouts/building/slots/)は、ページを構築するすべての人々に必要です。[テンプレート、インサート、バリエーション](/ja/guide/layouts/building/recipe-templates-and-variants/)～[コンテンツとデータ](/ja/guide/layouts/content-and-data/)は、レイアウトを製品とデータに接続する人向けです。[ページエディタ](/ja/guide/layouts/editor/)は、ページエディタを構築する人向けです。[参考トピック](/ja/guide/layouts/reference/)は参考トピックをまとめ、[例](/ja/guide/layouts/examples/)は例を解説します。

## 関連する章

この章は、レイアウトの設計に依拠している箇所が、ガイドでどこに記載されているかをリストアップしています。

- マイルドなコンポーネントは、[コンポーネントとは何か](/ja/guide/components/what-is/#コンポーネントとは)を参照。スマートコンポーネント、合成コンポーネント、ルーティング、ホストポートは[バインディング](/ja/guide/smart-components/assemblies/)および[サーバーからのデータ](/ja/guide/smart-components/data/)を参照。
- ワークインターフェイスのページをフリーズで構成し、コンテンツ領域の切り替えを完全なロードなしで実行 — [インターフェイスのフレグメント](/ja/guide/layouts/building/interface-fragments/) および [ページ領域間のナビゲーション](/ja/guide/layouts/building/region-navigation/)
- 生成されたHTMLを構成するためのフォーマットツール — [レイアウト](/ja/guide/utilities/layout/)
- リリースと更新の固定 — [バージョン: リリースを固定する](/ja/guide/connection/versions/) および [プロジェクトを更新する](/ja/guide/connection/updating/#プロジェクトの更新方法)
- 他の標準と並ぶComposition Recipe——[Recipe（`simai.composition-recipe`）](/ja/guide/standards/map/#recipe-simai-composition-recipe)。AIの検証と操作——[フレームワークが自身を検証する方法](/ja/guide/standards/framework-checks/) および [AIとの対話](/ja/guide/standards/ai/#ai-と連携した開発)

## この章のページ

- [レイアウト入門](/ja/guide/layouts/introduction/)
- [レイアウトの構築](/ja/guide/layouts/building/)
- [コンテンツとデータ](/ja/guide/layouts/content-and-data/)
- [ページエディター](/ja/guide/layouts/editor/)
- [リファレンス](/ja/guide/layouts/reference/)
- [レイアウトの例](/ja/guide/layouts/examples/)
