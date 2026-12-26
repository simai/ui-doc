---
title: "バージョンと互換性"
description: "各セットのリリースは特定の SIMAI Framework を対象にビルドして共通カタログ @simai-studio/sets に登録します。Loader はページの Framework に適合するリリースを選びます。"
---

# バージョンと互換性

各セットは SIMAI Framework から独立したバージョンでリリースされます。セットのリリースごとに必要な Framework バージョンを記録し、共通カタログに登録します。Loader はこのカタログから、ページの Framework に適合するリリースを選びます。

## リリースの配布先

- 各セットは npm で `@simai-studio/<セット名>` として公開されます。例えば、`@simai-studio/effects` のように。これらのファイルは jsDelivr で `https://cdn.jsdelivr.net/npm/@simai-studio/<セット名>@<バージョン>/dist/smart/` にあります。
- すべてのセットのすべてのエピソードは、1つのカタログ—npmセットカタログ `@simai-studio/sets` にリストされています。このカタログは、セットの新しいエピソードのみで更新され、手動でカタログを編集するのではなく、記録されたエピソードは変更されません。

## 対応する SIMAI Framework のバージョン

カタログには各リリースについて次の情報を記録します。

- セットのバージョン;
- セットをビルドし、検証した SIMAI Framework のリリース。
- セットが動作する Core（`core.runtime`）の最小バージョン。例：`>=1.25.0`。
- セットの動作に必要な他のセット。
- リリースのアーカイブを検証するためのチェックサム。

カタログは `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json` にあります。次の例は一つのリリースの記録です。

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

この記録には、他にも様々な情報が含まれています（ソースの修正番号、チェックサムなど）。これらの情報は省略されています。

このバッチは、自身のSIMAI Frameworkと、より新しいすべてのフレームワークで動作します。ページがバッチを特定せずに参照した場合、Loaderは、そのバッチの最新版を、ページに必要なコア数がある場合に、カタログから選択します。ページがより古いSIMAI Frameworkで動作する場合は、そのバッチに必要なよりも新しいバージョンのものは除外されます。

## 更新手順

- `data-sf-sets` にバージョンを指定しない場合、新しいリリースの公開直後にページに反映されます。下書きやデモに適しています。
- 作業プロジェクトにおいて、設定のバージョンは固定され、SIMAI Frameworkのリリースと一緒に、プロジェクトのロックファイルに記録されます（`data-sf-sets="effects@1.0.0"`）。これは、[バージョン](/ja/guide/connection/versions/)に記載されている手順に従って行われます。
- 新しいSIMAI Frameworkに移行する際、既存のセットがそれに適しているかを確認します。新しいセットに移行する際には、あなたのSIMAI Frameworkがそれに十分対応しているかを確認します。
