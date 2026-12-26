---
title: "ブランドカラーによる SVG の塗り"
description: "SNS やサービスのブランドカラーで SVG アイコンを塗ります。"
---

# ブランドカラーによる SVG の塗り

このグループのクラスはサービスのブランドカラーを定義します: `fill`, `fill-telegram`, `fill-vk`, `fill-youtube` など。SNSへのリンクアイコンに使用してください。

## 使用例

### 色

:::example {id="utilities/svg/svg-fill-brand" label="ロゴカラー"}
:::

### ホバー時

マウスをアイコンに合わせます。中立的なアイコンは、公式の色を採用します。

:::example {id="utilities/svg/svg-fill-brand-hover" label="hover:fill-* フィリメンテーションカラー"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:fill-fb`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### ホバー時に色が付くニュートラルなアイコン

SNSのアイコンは、中立的な色で表示され、マウスオーバー時に公式カラーが表示されます。

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

SNSボタンの背景色は、[背景色のファミリークラス](/ja/utilities/background/background-color-brand/)で設定されます。

## 制限

- 公式カラーは数字で指定され、テーマの変更に伴って変化しません。`fill-tiktok` および `fill-qq` は黒色、`fill-tumblr` はほぼ黒色です。暗い背景ではこれらは見えません。暗いテーマの場合は、背景の下にアイコンまたは中立的な色を指定してください。
- テキストのないリンクアイコンには、ラベルが必要です: `aria-label` にリンク。
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [塗りの色](/ja/utilities/svg/svg-fill-color/)
- [ブランドの背景色](/ja/utilities/background/background-color-brand/)
