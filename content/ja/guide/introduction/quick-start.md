---
title: "クイックスタート"
description: "パッケージのインストールやビルドツール、バックエンドの実装をせずに、最初のページを作成します。"
---

# クイックスタート

最初のページを作るのに必要なのは、ブラウザー、エディター、ローカル HTTP サーバーです。Framework のファイルはブラウザーが CDN から読み込みます。ページは UTF-8 で保存してください。SIMAI Framework が対応するのは UTF-8 だけで、windows-1251 などほかのエンコーディングには対応していません。

## Core を使ったページ

まず、スタイル、トークン、ユーティリティ、CSS クラスを使ったコンポーネントが動作する最小構成のページを作ります。

空のフォルダーを作り、次の内容を `index.html` として保存してください。CDN が配信するのは npm パッケージ `@simai-studio/ui` のファイルです。この例はリリース `ui-87018fb0417e` に固定しています。3 つの URL に含まれる `5.20261213.2224` が対応するパッケージバージョンです。別のリリースを使うときは、3 か所すべてを変更してください。[バージョンの固定方法](/ja/guide/connection/versions/)も参照してください。

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SIMAI Framework で作る最初のページ</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework を読み込みました</h1>
      <p class="sf-body-medium color-on-surface">
        スタイル、トークン、ユーティリティが適用されています。
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">CSS クラスで作ったボタン</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

このフォルダーでサーバーを起動します。

```bash
python3 -m http.server 8080
```

ブラウザーで `http://localhost:8080` を開きます。余白、背景、角丸、Framework の文字スタイルが適用されたカードに、ボタンが表示されます。

この例には、複数の[レイヤー](/ja/guide/introduction/levels/#framework-のレイヤー)が登場します。`p-4`、`radius-2`、`bg-surface-container` はユーティリティ、`sf-h-2` と `sf-body-medium` は Core の文字スタイル、`sf-button` はコンポーネントです。CSS クラスでボタンを作るには、ルートの `sf-button`、外観の `sf-button--default`、**配色**の `sf-button--primary`、サイズの `sf-button--size-1` の 4 つが必要です。外観には `tonal`、`outline`、`ghost` もあります。[ボタンの外観](/ja/components/actions/buttons/#種類)を参照してください。ラベルは `<span class="sf-button-text-container">` に入れます。配色クラスがないと、ボタンに色が付きません。文字スタイルは Core の CSS に含まれています。ユーティリティとコンポーネントは、Loader がクラスを検出して対応するモジュールを読み込みます。

`window.sfPath` の指定は任意です。省略すると、Core は自身のスクリプトの URL を基に、同じバージョンの `distr/` フォルダーを特定します。この例ではモジュールの読み込み元が分かるように明示しています。[グローバル設定](/ja/guide/connection/project-setup/#グローバル設定)を参照してください。

このページは、読みやすい形式の `core.css` と `core.js` を使用します。ユーティリティとコンポーネントについては、Loader が圧縮済みのモジュールを読み込みます。npm パッケージにはこれらのモジュールの圧縮版だけが含まれています。デバッグモード（`?sf-debug`）でもページは動作しますが、モジュールは圧縮版のままです。非圧縮版は配布物を手元に用意して使用します。[圧縮ファイル](/ja/guide/connection/loader/#圧縮ファイル)を参照してください。`<link rel="icon" href="data:,">` は、サイトアイコンのリクエストでコンソールに `404` が表示されるのを防ぐための指定です。

`window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` は、この例で読み込みインジケーターを無効にするための設定です。ページを開いてから `sf-loader-ready` までの間も、インジケーターを挟まずにカードが表示されます。実際のプロジェクトではこの設定を省略します。既定では、読み込みに 300 ミリ秒を超えるとインジケーターが表示されます。[ページを開いたときの動作](/ja/guide/connection/loader/#ページを開いたときの動作)を参照してください。

## 読み込みを確認する

ブラウザーの開発者ツールで次の点を確認します。

- Network タブで、Framework のファイルがすべて `cdn.jsdelivr.net/npm/@simai-studio/ui@<バージョン>` から取得され、`404` が発生していないこと。
- Console に読み込みエラーや、バージョンが固定されていない `main` ブランチに関する警告が出ていないこと。
- `window.SF?.Loader` を評価するとローダーが返ること。`undefined` なら読み込めていません。

## CDN からの初回読み込み

初めてページを開くと、ブラウザーは CDN から多数の小さなファイルを取得します。スマートコンポーネントが表示されるまで数秒かかることがあります。2 回目以降はブラウザーのキャッシュが使われ、待ち時間はほとんどありません。本番のプロジェクトでは Framework のファイルを自分のサーバーに配置してください。[CDN とセルフホスティング](/ja/guide/connection/project-setup/#cdn-とセルフホスティング)を参照してください。

## スマートコンポーネントを追加する

スマートコンポーネントは同じ配布物の `distr/smart/` にあります。Loader は `window.sfPath` を基にその場所を特定するので、[Core を使ったページ](#core-を使ったページ)に次のタグを追加するだけで使えます。

```html
<sf-button text="保存" scheme="primary" size="1"></sf-button>
```

Loader は `<sf-button>` を検出すると、スマートボタン、その外観を定めるボタンコンポーネント、そして[スマートコンポーネントの共通基盤](/ja/guide/connection/loader/#スマートコンポーネントの共通基盤)を読み込みます。共通基盤はページ全体で 1 ファイルだけです。配布物を自分で配置する場合は[読み込み順序](/ja/guide/connection/project-setup/#読み込み順序)を確認してください。npm パッケージ、CDN、手元のファイルの使い分けは [CDN とセルフホスティング](/ja/guide/connection/project-setup/#cdn-とセルフホスティング)、パッケージの追加は[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)、バージョンの管理は[リリースの固定](/ja/guide/connection/versions/)と[プロジェクトの更新方法](/ja/guide/connection/updating/#プロジェクトの更新方法)で説明しています。

## プロジェクトを作らずに試す

[SIMAI Playground](https://play.simai.io/) では、用意された例を開き、クラスを変更して、結果をすぐにブラウザーで確認できます。この手順は任意です。プロジェクトに Framework を導入するには、ここまでで作成したページがあれば十分です。
