---
title: "サイトのヒーローとプロモーション"
description: "サイトの目的と主な操作を伝えるヒーロー、ページ内のプロモーション枠、画像に重ねるテキストを実装します。"
---

# サイトのヒーローとプロモーション

大きな見出しでサイトの目的をひと言で伝え、二つのボタンで次の操作に案内します。背景の模様は控えめにし、ページ内の案内は一つのバナーにまとめます。このヒーローは公開サイト向けです。管理画面やフォームには使いません。

## 使用例

simai.io のトップページと、その下に置くプロモーションバナーの例です。「シンプルな表示」に切り替えると背景の模様と文字のグラデーションが消え、見出しとボタンが残ります。閉じるボタンでバナーを非表示にできます。

:::example {id="recipes/hero-and-promo/overview" label="トップページ simai.io" preview=sandbox log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| サイトのトップページ、製品のランディングページ | 見出しに `.title-9` を使用したヒーロー |
| ログイン、利用登録、サイト内の下層ページ | 高さを抑えたヒーロー。見出しには `.title-7` を使用 |
| ページ内や管理画面で一つの案内を表示 | 色付きの背景、アイコン、文言、操作ボタン、閉じるボタンを備えたバナー |
| 写真に添えるテキスト | 原則として写真の下にキャプションを配置。写真の上に載せる場合は下部を暗くするか、テキストの背面に帯を敷く |
| 管理画面、表、フォーム | ヒーローを使わず、プロモーションの代わりに [アラート](/ja/smart/feedback/alert/) を `status="info"` で表示 |

## バリエーション

### ログインと下層ページ

ログイン画面や下層ページではヒーローの高さを抑え、見出しを二段階小さくして `.title-7` を使います。

:::example {id="recipes/hero-and-promo/variants" label="ログイン： Larena" preview=sandbox}
:::

### 画像上のテキスト

通常は画像の下にキャプションを置きます。写真の上に重ねる場合は、下部を徐々に暗くして文字を読みやすくします。色や模様が複雑な写真に長い説明を載せる場合は、文字の背面に帯を敷きます。

:::example {id="recipes/hero-and-promo/variants-2" label="写真のキャプションと重ね文字" preview=sandbox}
:::

## 状態

:::example {id="recipes/hero-and-promo/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

最初のデモをスマートフォンの幅で開いてください。見出し `.title-9` は自動的にモバイル用のサイズになり、ボタンは幅いっぱいの縦並びになります。バナーの操作ボタンは本文の下に移り、閉じるボタンは隅に残ります。

## 表示密度

公開サイトのヒーローには標準の密度を使用します。Larena のコンパクトな管理画面でもバナーは使えます。操作ボタンと閉じるボタンを一段階小さくし、本文の文字も小さくします。

:::example {id="recipes/hero-and-promo/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- 見出しの上には「SIMAI Framework 5」「Larena」などの製品名やセクション名を置きます。
- 見出しは「サイトと管理画面を共通基盤で」のように、読者が得られるものをひと言で表します。グラデーションをかけるのは一〜三語だけです。
- 見出しの下には要点を補う一文を置き、機能をすべて列挙しません。
- ボタンには「はじめる」「ドキュメント」のように操作や移動先を示します。
- バナーには「独自ドメインを接続しましょう」と「接続する」のように、一つの案内と一つの操作を置きます。閉じるボタンの読み上げ名は「この案内を閉じる」にします。

## 構成要素

| 部分 | 使用する要素 | 指定方法 |
|:---|:---|:---|
| 淡い点模様 | ページの装飾 | `--sf-space-1` の間隔でドットを配置。プライマリカラーの透明度は 24（ダークテーマでは 32）とし、中央と文字の背後では徐々に薄くする |
| 見出しの上のラベル | テキスト | 小さめの文字、プライマリカラー、中程度の太さ |
| 見出し | `h1` と [文字サイズのユーティリティ](/ja/utilities/) | トップページとランディングページは `.title-9`、ログインと下層ページは `.title-7`。モバイルでは自動的に縮小。`text-wrap: balance` |
| 文字のグラデーション | ページの装飾 | プライマリカラーから紫へ。トーンはライトテーマで 50、ダークテーマで 80。`data-sf-style="expressive"` の場合のみ |
| ヒーローのスタイル | セクションに `data-sf-style` を指定 | `expressive` は模様とグラデーションを表示し、`strict` は管理画面と同じ簡素な表示 |
| ボタン | [ボタン](/ja/smart/actions/buttons/) | 主操作は塗りつぶし、補助操作は `appearance="outline"`。間隔は 8 |
| プロモーションバナー | 背景に `primary-container`、[ボタン](/ja/smart/actions/buttons/)、[閉じるボタン](/ja/smart/actions/close/) | 案内は一つ、操作ボタンは一つ。閉じるボタンで非表示 |
| 写真上のテキスト | [暗くするためのユーティリティ](/ja/utilities/background/gradient/) | 下からのグラデーションは `gradient-scrim`、帯は `gradient-scrim gradient-scrim-plate`。文字は自動的に白になる |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. ヒーローの見出しはページの `h1` です。スクリーンリーダーの見出し移動で直接移動できます。装飾の模様には `aria-hidden` を指定します。
2. Tab で「はじめる」「ドキュメント」、バナーの「接続する」、閉じるボタンの順に移動します。
3. バナーを閉じたらフォーカスを見出しに戻します。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| 見出し | 「サイトと管理画面を共通基盤で、見出しレベル 1」 | `h1`。グラデーションは読み上げる文字列に影響しません |
| バナー | 「ご案内」領域 | `aside` に指定した `aria-label` |
| 閉じるボタン | 「この案内を閉じる」 | `aria-label` |
| 写真 | 「丘陵のふもとのトウヒ林」 | `role="img"` と `aria-label` |

## 実装のポイント

:::example {id="recipes/hero-and-promo/do-dont" label="実装のポイント" preview=sandbox}
:::

- **バナーは一ページに一つまで。** 三つ続くと広告に見え、すべて読み飛ばされやすくなります。
- **キャプションは画像の下に配置します。** 写真に重ねる必要がある場合だけ、文字の背面を暗くします。
- **管理画面では装飾を控えます。** 模様とグラデーションは公開サイト向けです。管理画面には簡潔なコンポーネントを使います。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「サイトのヒーローとプロモーション」。対象リリース：ui-1ed6b6c9a040。
1. ページの見出しは h1 にする。トップページとランディングページは class="title-9"、ログイン・登録・下層ページは class="title-7"。改行は text-wrap: balance で整える。
2. 見出しの上に製品名、下に説明を一文置く。主操作には塗りつぶしの sf-button、補助操作には appearance="outline" を使う。間隔は gap-1/3、モバイルでは幅いっぱいの縦並びにする。
3. セクションの data-sf-style は "expressive" または "strict"。点模様と一〜三語のグラデーションは expressive の場合だけ表示する。--sf-space-1、透明度スケール、パレットのトーンを使い、装飾に aria-hidden を指定する。管理画面には使用しない。
4. バナーは一ページに一つ。aside に aria-label="ご案内"、背景に bg-primary-container、文字に color-on-primary-container を指定する。アイコン、本文、sf-button size="1/2" 一つ、sf-button-close aria-label="この案内を閉じる" を置く。閉じたら見出しにフォーカスを戻す。
5. 写真の説明は原則として画像の下に置く。画像上に重ねる場合は class="gradient-scrim" で下部を暗くするか、"gradient-scrim gradient-scrim-plate" で帯を敷き、文字を白にする。
6. デモ画像にはフラットなイラストを使用する。読み込み中もアスペクト比 16:9 の領域を確保し、背景には surface-container を使う。 -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">サイトと管理画面を <span class="hero-accent">共通基盤で</span></h1>
    <p class="hero-lead">Larena のサイト、ポータル、ドキュメントに使えるコンポーネント、テーマ、レシピ。</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="はじめる" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="ドキュメント" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="ご案内">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">独自ドメインを接続しましょう</p><p class="m-0 text-1/2">ビジネスプランでは無料です。</p></div>
  <sf-button size="1/2" text="接続する" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="この案内を閉じる"></sf-button-close>
</aside>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| simai.io | トップページ、製品ページ |
| Larena で構築したサイト | トップページ、ランディングページ、ログイン |
| Larena 管理画面 | 「独自ドメインを接続しましょう」バナー |

## 留意点

淡い点の模様は、例のようにシステムの値を使ってページ側で定義します。

## 関連項目

- [ボタン](/ja/smart/actions/buttons/) — 主操作と補助操作
- [アラート](/ja/smart/feedback/alert/) — 管理画面でプロモーションの代わりに使用
- [カード](/ja/components/content/card/) — 同じセクションにあるほかの案内
