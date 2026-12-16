---
title: "色の合成"
description: "廃止予定のクラスです。2027-01-01 までは従来どおり描画されます。新しいマークアップでは使用しないでください。"
---

# 色の合成

`mix-blend-*` は SIMAI Framework で廃止予定です（C187 (5)）。2027-01-01 までは従来どおり描画され、ページ内で最初に使用したときに Loader が `SF.deprecations` に記録します。新しいマークアップでは使用しないでください。

SIMAI Framework では、レイヤーの色の混合は使用されません。画像の上に表示される色は、役割の色およびグラデーションで設定されます。[`gradient-scrim`](/ja/utilities/background/gradient/)
