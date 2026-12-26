---
title: "バージョン"
description: "サイトで使う Framework リリースと製品パッケージのバージョンを固定する方法を説明します。"
---

# バージョン

他の依存関係と一緒に、Framework のリリース ID、使用する各製品パッケージのビルド証明書、それぞれの読み込み先を記録します。例えば、プロジェクトリポジトリのルートに `simai-framework.lock.json` を置きます。形式はプロジェクトで選べます。このファイルを Framework が読み取ることはありません。ロックファイルがまだない場合は、ページが `distr/` を読み込むアドレスを調べます。CDN なら URL 内の npm バージョンからリリースを特定できます（パッケージの `simai` にリリースとコミットが記載されています。[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)を参照）。自前で配信する場合はコピー元の完全なコミット ID を使います。特定したリリースをロックファイルに記録してください。`VERSION` の番号だけではリリースを特定できません。次はリリース `ui-87018fb0417e` と、それに対応する製品パッケージ `pro` を固定する最小例です。

```json
{
  "framework": {
    "release": "ui-87018fb0417e",
    "commit": "87018fb0417e44798c45131c1a679827e6b441eb",
    "npm": "@simai-studio/ui@5.20261213.2224",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 リリース記録から転記>",
    "distr_tree": "<runtime_sources.core.runtime_tree リリース記録から転記>"
  },
  "packages": {
    "pro": {
      "receipt": "<パッケージのビルド証明書のパス>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-87018fb0417e",
      "manifest_sha256": "<output.manifest_sha256 ビルド証明書から転記>"
    }
  }
}
```

`commit` にはリリース記録にある完全なコミット ID（`runtime_sources.core.commit`、[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)を参照）を指定します。配布物を自前で用意するときは、このコミットを取得してください。リリース ID は Git タグとは異なります。`npm` は CDN の URL に含めるパッケージ名とバージョンです。バージョンはリリースのコミットから求めます（[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)）。配布物を自前で配信する場合、この項目は省略できます。

山括弧で囲んだ箇所を、山括弧ごと実際の値に置き換えます。`distr_archive_sha256` と `distr_tree` はリリース記録から、`manifest_sha256` はパッケージのビルド証明書の `output.manifest_sha256` から転記します。

確認するポイント

- 人が確認するにはリリース ID とパッケージ名で十分ですが、ツールには正確なリビジョンとハッシュが必要です。
- パッケージの `framework` は同じファイルで固定した Framework リリースと一致する必要があります。`source_revision` にはビルド証明書の `package_source.revision` を転記します。これはパッケージのビルドに使った `simai/ui-pro` リポジトリのコミットです。
- ドキュメントサイトの `/ai/framework-lock.json` が記録するのは、そのサイトが説明しているリリースです。プロジェクトで使うリリースは、プロジェクト独自のロックファイルに記録します（[機械可読の情報源](/ja/guide/standards/ai/#機械可読な情報源)）。

Framework の配布アーカイブのチェックサムと Git ツリー ID はリリース記録（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）で、パッケージ内の各ファイルのチェックサムはビルド証明書（[製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)）で確認できます。

ルール

1. 別のリリースに切り替えるときは配布物全体を置き換えます。異なるリリースのファイルを混在させないでください。
2. Framework のリリースと製品パッケージは一緒に固定します。パッケージのビルド証明書に記載された唯一の Framework リリースを使用してください。
3. 製品パッケージを使う場合、新しい Framework リリースを指定したビルド証明書が発行されてから、そのビルドと一緒に Framework を更新します。対応するビルドが提供されるまでは従来のリリースを使い続けます。
4. Core とユーティリティだけを使う場合も、使用するリリースを厳密に固定します。

配布物の変更内容は `ui` リポジトリの `CHANGELOG.md`、プロジェクト側で修正が必要な変更は変更レジストリ（[変更履歴](/ja/guide/connection/change-lifecycle/#変更履歴)）に記載されています。
