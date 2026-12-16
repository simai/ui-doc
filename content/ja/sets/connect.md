---
title: "セットの組み込み"
description: "Core の script タグに data-sf-sets を指定してセットを読み込みます。複数セットの指定、バージョンの固定、独自の配布 URL も同じ場所で設定できます。"
---

# セットの組み込み

SIMAI Framework の Core を読み込む script タグに `data-sf-sets` 属性とセット名を指定します。各コンポーネントを列挙する必要はありません。Loader が対応するリリースを選び、ページで使われているコンポーネントだけを読み込みます。

属性 `data-sf-sets`は Loader SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) または新規を意味します。

## 一行での組み込み

例は、SIMAI Framework `5.20261213.2224` のリリースに効果セットを結び、ページに 1 つの効果を置く。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

このプロジェクトでは、`5.20261213.2224` の箇所には、`@simai-studio/ui` パッケージのバージョンが指定されており、このプロジェクトによって固定されています ([バージョン](/ja/guide/connection/versions/) 参照): `5.20261103.2154` 以降。このパッケージは、すべてのエピソードの共通カタログから選択されます。Loader は、この SIMAI Framework に合う最も新しいパッケージを選択します。例えば、Loader は `effects` のパッケージ 1.0.0 をカタログから探し、jsDelivr からダウンロードします。

## セットのバージョンを固定する

常に同じバージョンのセットを取得するために、そのページは、名前の後に `@` を付加することで記述されます。

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

固定版で、Loader はリリースカタログを読み取らないし、NPM パッケージから直接セットを取る。 `@simai-studio/effects@1.0.0`作業プロジェクトのセットを接続する方法: プロジェクトが変更した場合にのみバージョンが変更されます。

## 複数のセットを使う

セットの名前は、間隔を介してリストされます; 各自のバージョンを持つことができます:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

もし、一つのセットが別のセットに依存している場合（セット`view`のコンポーネント間の会話を表示）、そのページは両方のセットを記載します。 Loaderは、自動的に2番目のセットを接続しません。

## 独自の配布 URL

このセットは、CDNではなく、自身のサーバーまたはローカルコピーから取得できます。アドレスは、コアスクリプトの`SF_BOOT_CONFIG`に設定します。

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

で `SF_BOOT_CONFIG.packages` セットは、いずれかの方法で説明することができます:

| 設定例 | 動作 |
|:---|:---|
| `effects: true` | `data-sf-sets="effects"` と同じく、カタログから対応するリリースを選びます。 |
| `effects: '1.0.0'` | カタログを参照せず、指定したバージョンの npm パッケージを読み込みます。 |
| `effects: '/assets/sets/effects/dist/smart'` | 指定したパスからセットを読み込みます。 |

セットが `SF_BOOT_CONFIG`と `data-sf-sets`で名付けられている場合、 `SF_BOOT_CONFIG`が有効です。

## トラブルシューティング

接続設定のエラーがページを崩していません。他のコンポーネントは正常に動作し、Loaderはブラウザのコンソールに警告を表示しています。

| 状況 | Loader の動作 |
|:---|:---|
| ページでセットを宣言していない | コンポーネントのタグは未定義のままです。`SF.package('effects')` はエラーを返し、追加すべき宣言を示します。 |
| セットがカタログにない、または使用中の SIMAI Framework に対応するリリースがない | 理由を示す警告が出て、セットのコンポーネントは読み込まれません。バージョンを固定するか、配布先の URL を指定してください。 |
| `data-sf-sets` にセット名以外の値がある | 警告を出し、その値を読み飛ばします。 |
| セットのファイルを読み込めない | URL を示す警告が出て、セットのコンポーネントは読み込まれません。 |
| セットが依存する別のセットをページで宣言していない | デバッグモード（`?sf-debug`）で Loader が不足しているセット名を示します。 |
