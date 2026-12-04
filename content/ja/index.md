:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# SIMAI Framework で作れるもの

SIMAI Framework には、デザイントークンからスマートコンポーネントまで、画面を組み立てるための部品がそろっています。CDN から読み込むだけで使えます。npm のインストールやビルドは不要です。

[5 分で始める](/ja/guide/introduction/quick-start/)

[コンポーネント一覧](/ja/components/)
:::

## 実際に操作してみる

管理画面、チャット、エディターを試せます。タブを開くとデモが読み込まれ、クリックや文字入力ができます。

:::internal_preview {size=tall title="管理画面、チャット、エディター"}
[デモを開く](/ja/demos/home/showcase/)
:::

[管理画面を別のページで開く](/ja/demos/home/admin/)。管理画面、チャット、エディターは、以下で紹介する Pro ライセンスのコンポーネントセットです。SIMAI Framework 本体は Apache-2.0 ライセンスで公開されています。

## 3 ステップで使い始める

1. CDN からスタイルシートとスクリプトを読み込みます。
2. HTML にクラスまたはコンポーネントのタグを記述します。
3. ページを開きます。ローダーがページ内のクラスやタグを検出し、必要なモジュールを読み込みます。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js"></script>

<sf-button text="保存"></sf-button>
```

[クイックスタート：ページ全体のコードと動作確認](/ja/guide/introduction/quick-start/)

## 目的から探す

:::features
- **[導入](/ja/guide/connection/project-setup/)** CDN または手元のファイルから Framework を読み込みます。
- **[コンポーネント](/ja/components/)** CSS クラスでボタン、入力欄、カードを作成します。
- **[スマートコンポーネント](/ja/smart/)** タグを記述して、操作できるテーブル、メニュー、フォームを配置します。
- **[レイアウト](/ja/guide/layouts/)** セクションとブロックを組み合わせてページを作成します。
:::

:::features
- **[テーマ](/ja/guide/colour/themes/)** ライトテーマとダークテーマを使えます。1 色を基に独自テーマも作成できます。
- **[更新](/ja/guide/connection/updating/)** バージョンを固定し、変更履歴を確認して更新します。
- **[コンポーネントセット](/ja/sets/)** セットの内容、導入方法、バージョン、ライセンスを確認できます。
- **[AI ツールの利用](/ja/guide/standards/ai/)** インデックス `ai.json` と各ページのテキスト版を利用できます。
:::

## コンポーネントセット

コンポーネントセットは、特定の用途向けのスマートコンポーネントをまとめたものです。どのセットも SIMAI Framework 上で動作します。[セット一覧](/ja/sets/)で、各セットのバージョンと収録コンポーネントを確認できます。

:::features
- **[管理画面 — admin](/ja/sets/admin/)** 管理メニュー、ページの外枠、通知。Pro。詳細は [admin.simai.io](https://admin.simai.io/) をご覧ください。
- **[データ表示 — view](/ja/sets/view/)** テーブル、レコードの詳細表示、ボード、カード、カレンダー。Pro。
- **[チャット — chat](/ja/sets/chat/)** チャットウィンドウ、メッセージ、入力欄、会話一覧。Pro。
:::

:::features
- **[エディター — editor](/ja/sets/editor/)** ページを構成するブロックを一か所で編集できます。Pro。
- **[メール — mail](/ja/sets/mail/)** メール一覧、ブロック、構造表示、キャンバス、プロパティパネル。Pro。
- **[グラフ — chart](/ja/sets/chart/)** グラフと図表。Pro。
- **[エフェクト — effects](/ja/sets/effects/)** アニメーション背景。無料。詳細は [effects.simai.io](https://effects.simai.io/) をご覧ください。
:::

旧パッケージ `pro` は、バージョンを固定して使用しているプロジェクト向けに、2027 年 3 月 1 日まで提供されます。詳しくは [Pro](/ja/pro/) をご覧ください。

---

**SIMAI Framework** · リリース `ui-da57c86bfa12` ·
[GitHub](https://github.com/simai/ui-source) ·
[問題を報告](https://github.com/simai/ui-source/issues) ·
[バージョン](/ja/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
