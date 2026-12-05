---
title: "管理画面"
description: "admin セットは SIMAI Framework に管理メニュー、ページの枠組み、通知、バックグラウンドタスクのインジケーターを追加します。"
---

# 管理画面

`admin` セットは管理画面のシェルです。管理メニュー `<sf-admin-menu>` がナビゲーションポートからアプリの応答を受け取り、セクションバー、セクション内メニュー、検索、お気に入り、通知、プロフィールを表示します。ページフレーム `<sf-admin-shell>`、通知一覧 `<sf-admin-notifications>`、バックグラウンドタスクのインジケーター `<sf-admin-activity>` については、セットのサイト [admin.simai.io](https://admin.simai.io/) を参照してください。

## 組み込み

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

管理画面に描かれる表やカードは、`view`というツールを使って作成します。これらの表やカードが必要なページは、`data-sf-sets="admin view"`と表示されます。

## ページ

- [管理メニュー](/ja/sets/admin/admin-menu/) - アプリケーションの回答に基づく管理者のナビゲーション:セクションのレイク、セクションの列、検索、選択、通知、プロフィール。

## セットのリリース

出版物のカタログから収集された情報 `@simai-studio/sets` パスポートのセット。

- バージョン **1.3.0**。リリース `admin-5e9efe2d552a`（2026年11月30日）、SIMAI Framework `ui-23a7f858ed53`（Core `>=1.67.0`）上でビルド。
- コンポーネント：`sf-admin-menu` 1.18.0、`sf-admin-shell` 1.1.0（プレビュー）、`sf-admin-notifications` 1.0.0（プレビュー）、`sf-admin-activity` 1.0.0（プレビュー）
- npm パッケージ：`@simai-studio/admin`。ページ上の指定：`data-sf-sets="admin"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- [セットのサイト admin.simai.io](https://admin.simai.io/)
