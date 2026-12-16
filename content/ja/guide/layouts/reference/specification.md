---
title: "仕様の入手先"
description: "Composition Recipe、スコープ、ルート、エディターのフィールドを規定するファイルの場所と、それを使ってビルド結果を検証する方法を説明します。"
---

# 仕様の入手先

ガイドはレイアウトの使用方法を説明しています。正確なルールは **Frameworkの規則集** にあります。

- **Recipe**（標準 `simai.composition-recipe`）— アルゴリズムまたはスケジュールの説明、入力と依存関係のリスト、制限、期待される結果をもつテストケース、およびすべての規格ファイルのハッシュ値を含むlockファイル。
- **Composition Regions**、**Composition Routing**、**プロパティフィールド** — リージョン、ルーティング、プロパティフィールドのそれぞれ用のセットです。Composition Routing セット（リビジョン 1.1.0）では、値のタイプはバージョンを含まない名前で表され、以前のバージョン付きのラベルは2026-12-01まで読み取られます（[タイプ名](/ja/guide/layouts/reference/value-types/#型名)）。

仕様一式は `ui` の配布物（`distr/core/contracts/composition-*`）と AI 向けドキュメントのカタログ（`/ai/standards/composition-recipe/<バージョン>/`）にあります。ルートの索引では `urn:simai:framework:composition-recipe:specification` で検索できます。カタログから得られるのは仕様情報です。データへのアクセスと公開の権限はプロジェクト側で管理します。

ドキュメントサイトにおけるレシピセット

| ファイルの形式 | どのようなチェックを実行するか |
|:---|:---|
| [アルゴリズムの説明](/ai/standards/composition-recipe/1.1.0/README.md) | 完全なビルドアルゴリズム。最初に読む |
| [レシピのスケマ](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | 構成の仕方 |
| [入力スキーマ](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | 承認されたデータおよびプロジェクト設定のスナップショット |
| [固定ファイル](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | すべての規則的なファイルの正確なフィンガープリント |
| [ヘッダーの例](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | どちらのヘッダーのための期待されるドキュメントおよび依存関係のリスト |
| [形式名](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | 両方の名前形式およびプロファイルのカノニカル化形式、バージョンなしのdigest形式 |

編集版 1.1.0 はバージョンなしのフォーマット名を採用します。Recipe スキーマ、テンプレートマニフェスト、入力、および依存関係リストのスキーマは、両方のフォーマットを受付します。

- 従来の識別子 `simai.composition.<名前>.v1` は、`schema_version` を省略するか、`"schema_version": 1` と組み合わせます。
- バージョンを含まない名前 `simai.composition.<名前>` は、`"schema_version": 1` と併用する場合に限り使えます。

カノニカル化プロファイルは `simai.recipe.canonical-json.v1` または `simai.recipe.canonical-json` と呼ばれます。これは1つのアルゴリズム名であり、名前の選択によるバイトやdigestは影響しません。コレクタは `executionContract.canonicalization` で2つの名前のいずれかを受け取り、依存関係の一覧にその名前を再現します。名前がなければ元の値を書き、別の名前を指定すると `incompatible_profile` のエラーが発生します。

レシピのフォームは結果の形式を決定します。以前のフォームのレシピは、Documentおよびdigestにおいて1.0.1版で定義されたものと同一のバイトを生成します。ヘッダーの例は変更されておらず、以前のフォームで記録されています。名前にバージョンが含まれないレシピは、Document（`simai.composition.document`）および依存関係のリスト（`simai.composition.dependencies`）を生成し、その名前にバージョンを含めません。digestの違いは、フィールド `schema`の違いによるもので、フォーマットの例に記録されています。したがって、`sf-upgrade`は保存されたレシピ、テンプレートのマニフェスト、および入力データを上書きしません。所有者は新しいdigestが準備された時点で、それらを更新します。1.1.0版のアルゴリズム、制限、値のスキーマは1.0.1版と同一です。

コントロール例を使用することで、自作のコレクターや、AIがフィールド、ノードのタイプ、データ取得方法を新たに生成していないかを確認できます。ヘッダーの例では、設定 `headerMode` でテンプレートを選択します。2つ目のオプションのソースは読み取れません。

| 値 `headerMode` | 使用されるテンプレート | 使用されていないソース |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

ドキュメントおよび依存関係の期待される内容と自分の結果を比較の上、サイトにインストールする前に確認してください。プロジェクト内でRecipeを作成したり、製品のアダプターを書いたり、AI（[AIの作業](/ja/guide/standards/ai/#ai-と連携した開発)）のタスクを渡した際にパッケージが展開されます。

スタンダードにおけるRecipeの位置づけおよびそれに基づく要件は、[Recipe (`simai.composition-recipe`)](/ja/guide/standards/map/#recipe-simai-composition-recipe)で説明されています。
