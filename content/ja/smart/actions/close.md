---
title: "閉じるボタン"
description: "×印のボタンでウィンドウ、パネル、メッセージを閉じます。"
---

# 閉じるボタン

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

ウィンドウ、サイドパネル、通知、バナー、タグ、入力値のクリア、写真ビューアーに共通して使える閉じるボタンです。`<sf-button-close>` はボタンとしてキーボードフォーカスを受け、Enter とスペースキーで押せます。既定の名前はページの言語で「閉じる」に相当します。ページ側で `click` を受け取ります。×印の線幅はどのサイズでも 2 px なので、小さなボタンでも視認できます。

JavaScript を使わない静的なマークアップでは[クラスベースの閉じるボタン](/ja/components/actions/close/)を使えます。

## サンプル

:::example {id="smart-components/close/overview" label="閉じるボタン" preview=inline}
:::

```html
<!-- ウィンドウ、パネル、通知、バナー -->
<sf-button-close aria-label="通知を閉じる"></sf-button-close>
<!-- タグ、検索欄のクリア、行からの取り外し -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="検索条件をクリア"></sf-button-close>
<!-- 写真や動画の上 -->
<sf-button-close appearance="media" size="1" aria-label="プレビューを閉じる"></sf-button-close>
```

## 使いどころ

- **ウィンドウやメッセージを閉じる、タグを取り外す。** `<sf-button-close aria-label="…">` 一つでボタンとサイズの合った×印を表示できます。
- **既存のボタン内で×印として使う。** `<button class="sf-icon-button …"><sf-button-close>` という旧形式にも対応します。このとき名前と操作は外側のボタンが持ちます。更新時は `<sf-button-close aria-label="…">` にまとめてください。
- **データの削除。** ×印は画面を閉じる、または表示を取り除くために使います。データを削除する場合はごみ箱アイコンのボタンを使います。

## 外観

### スタイル

`appearance` • 既定値 `ghost` • [属性](#属性)

| スタイル | 表示 | 用途 |
|:---|:---|:---|
| `ghost` | 周囲の文字色の×印。ホバーすると背景が付きます。 | ウィンドウ、パネル、通知、カード |
| `plain` | 背景は付かず、ホバー時に×印が濃くなります。キーボードフォーカス時はリングが表示されます。 | タグ、フィールドのクリア、行内の項目の取り外し |
| `media` | 半透明の暗い円に白い×印を表示します。ライト・ダーク両テーマで同じ外観です。 | 写真や動画の上 |

`radius="rounded"` は `ghost` の背景を円形にし、隣にある丸いアイコンボタンに合わせます。色付きのバーやバナーでは `backdrop="color"` を指定すると、その文字色を引き継ぎます。

:::example {id="smart-components/close/appearance" label="ghost、plain、media" preview=inline}
:::

### サイズ

`size` • 既定値 `1/3` • [属性](#属性)

コントロールのサイズは `1/3`、`1/2`、`1`、`2`、`3` の順に、デスクトップでは 28、32、40、48、56 px、スマートフォンでは 24、28、36、44、52 px です。同じ段階の `sf-button-icon` や `sf-button` の高さに対応します。既定の `1/3` はデスクトップで 28 px です。サイズ `1` のボタンに並べる場合は `size="1"` を指定してください。

:::example {id="smart-components/close/sizes" label="サイズ" preview=inline}
:::

`height` には `sf-button` と同じく `low`、`default`、`high`、`highest` を指定できます。×印のサイズを保ったまま正方形のボタンの高さを変更します。`size` のない `<sf-button-close height="low">` は 32 px、コンパクトな領域とスマートフォンでは通知の閉じるボタンと同じ 28 px です。

## アクセシビリティ

`<sf-button-close>` は Tab でフォーカスし、Enter またはスペースキーで押せます。`aria-label` を省略したときの名前はページの言語で「閉じる」に相当します。画面に複数ある場合は「通知を閉じる」のように対象も指定してください。`disabled` を付けるとどのスタイルでも無効表示になります。

ネイティブボタンの内側に置くと、要素は装飾用の×印になります。読み上げとフォーカスの対象から外れ、外側のボタンが名前と操作を受け持ちます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1/3` | `1/4`、`1/3`、`1/2`、`1`、`2`、`3`、`4`、`5`、`6`、`7` | コントロールの通常の段階は `1/3`～`3`。デスクトップの枠寸法は 28/32/40/48/56 px、スマートフォンは 24/28/36/44/52 px です。`1/4` と `4`～`7` は×印用のサイズで、ボタンの枠は最も近い段階を使います。線幅は常に 2 px です。 |
| `height` | 文字列 | `default` | `low`、`default`、`high`、`highest` | `size` で決めた×印を変えずに正方形の枠の高さを選びます。サイズ 1 のデスクトップは 32/40/48/56 px、スマートフォンは 28/36/44/52 px。`height` のみならその場所のサイズ 1 を基準とします。コンパクト領域では明示したサイズも縮小され、`data-sf-density="normal"` で通常に戻ります。両属性がない場合は `1/3`。外側のボタン内では `height` は無効です。未知の値は `default` になります。 |
| `appearance` | 文字列 | `ghost` | `ghost`、`plain`、`media` | ホバー・押下時に背景を表示する、背景なしで×印を強調する、メディア上に半透明の円を置くという三つの表示です（C14）。 |
| `radius` | 文字列 | `default` | `default`、`rounded` | `ghost` の背景を角丸の正方形または円にします。`plain` に背景はなく、`media` は常に円です。 |
| `scheme` | 文字列 | `on-surface` | `on-surface`、`on-surface-variant` | 本文色または控えめな色。ホバー時は本文色になり、`media` では常に白です。 |
| `backdrop` | 文字列 | `surface` | `surface`、`color` | ページ、カード、ウィンドウには `surface`。色付きの面には `color` を使い、その文字色を×印と状態レイヤー（8 / 12）に使います。 |
| `disabled` | 真偽値 | 無効 | — | 操作を無効にします。背景は付かず、×印は無効色になり、Tab の移動順から外れます。 |
| `aria-label` | 文字列 | 空 | — | ボタンの用途を示すアクセシブルな名前。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-button-close>`、契約 `smart.button-close`、バージョン `1.4.7` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ボタンとして読み上げられます。ラベルまたは `aria-label` を指定してください。Tab、Enter、スペースキーで操作できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-close` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-close` |

## 関連項目

- [アイコンボタン](/ja/smart/actions/icon-buttons/) — 他のアイコン操作。
- [モーダルダイアログ](/ja/smart/overlays/modal/) — 閉じるボタンを備えたダイアログ。
- [クラスベースの閉じるボタン](/ja/components/actions/close/) — 静的なマークアップで同じ×印を表示。
- レシピ：[サイトのファーストビューとプロモーション](/ja/recipes/decorate/hero-and-promo/)
