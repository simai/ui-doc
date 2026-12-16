---
title: "エフェクト"
description: "ページの背景にアニメーションを表示する sf-effect、描画エンジン、エフェクトカタログを提供します。Apache-2.0 ライセンスで無料です。"
---

# エフェクト

`effects` セットは背景アニメーション用の `<sf-effect>`、描画エンジン、エフェクトカタログを提供します。SIMAI Framework と同じ Apache-2.0 ライセンスで無料です。すべてのエフェクトと設定はセットのサイト [effects.simai.io](https://effects.simai.io/)、仕組みとページ内の領域への配置方法はガイドの [背景効果](/ja/guide/layouts/building/background-effects/) を参照してください。

## 組み込み

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

## セットのリリース

出版物のカタログから収集された情報 `@simai-studio/sets` パスポートのセット。

- バージョン **1.0.0**。リリース `effects-ad9823f83a56`（2026年11月3日）、SIMAI Framework `ui-eea8c0a97cc7`（Core `>=1.25.0`）上でビルド。
- コンポーネント：`sf-effect`（プレビュー）
- npm パッケージ：`@simai-studio/effects`。ページ上の指定：`data-sf-sets="effects"`
- ライセンス：SIMAI Framework と同じ Apache-2.0
- [セットのサイト effects.simai.io](https://effects.simai.io/)
