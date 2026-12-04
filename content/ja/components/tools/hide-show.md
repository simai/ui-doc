---
title: "表示と非表示"
description: "2027-01-01 に廃止予定です。開閉可能なセクションにはアコーディオンを、簡単な開閉には details と summary を使用してください。"
profile: reference
---

# 表示と非表示

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

`sf-hide-show` が SIMAI Framework から離れる：彼は 2027-01-01 まで、以前と同じように描きながら作業し、ページの最初の使用は `SF.deprecations` に記録されます。新しい構成ではその機能を取り除きます。

| ありました | なりました |
|:---|:---|
| 展開可能なセクションまたはセクションのグループ on `sf-hide-show` | [アコーディオン](/ja/components/content/accordion/) |
| シンプルな「表示／非表示」ブロック | ネイティブ `details` および `summary` |

以下は以前の構成です — まだその構成を使用しているページ向けです。

## サンプル

:::example {id="components/hide-show/overview" label="表示と非表示のボタン"}
:::

## マークアップ

最小の構成は上記の例のように：ルート `sf-hide-show`、属性 `data-action` を持つボタンおよびその中にある属性 `data-content` を持つコンテンツ。

- `data-action` は `show`、`hide`、または `toggle` を受け取ります。ボタンとコンテンツは1つのルート内に配置され、内側の `sf-hide-show` は自らの部分のみを管理します。
- コンテンツは複数存在できます — すべてが一括して表示および非表示されます。 `data-content` が存在しない場合、ルートのすべての子要素（ボタンを除く）がコンテンツとみなされます。
- スクリプトは `data-state` ルートに `shown` または `hidden` を書き込みます。
- コンポーネントには独自のCSSがありません。非表示はネイティブ属性 `hidden`、展開はユーティリティを使用します。

## バリエーション

### ボタン

2つのボタン `show` および `hide` は、アクションのテキストが異なる場合に適しています。スクリプトは、すでに実行されたアクションのボタンを非表示にし、フォーカスを2つ目のボタンに移します。1つのボタン `toggle` は状態を切り替え、場所を維持します。

:::example {id="components/hide-show/toggle" label="1つのスイッチボタン"}
:::

## 状態

### 非表示

ロード時にコンテンツが表示されないよう、ルートまたはコンテンツに `data-state="hidden"` または `hidden` 属性を設定してください。これにより、スクリプトが実行されるまでコンテンツが飛ばされません。

:::example {id="components/hide-show/initial-hidden" label="非表示"}
:::

## アクセシビリティ

- 各ボタンは、コンテンツのリスト `aria-controls`、その状態に基づく `id`、および `aria-expanded` を受け取り、 `id` がなければスクリプトがそのコンテンツを自ら設定します。
- 見えないコンテンツは `hidden`: 画面読み上げ機では表示されず、読み込まれません。
- ペアボタンがクリックされた後隠れるとき、フォーカスは2つ目のボタンに移され、失われません。
- ボタンのテキストは動作またはコンテンツを表す必要があります。「条件の表示」ではなく「さらに」です。

## JavaScript

スクリプトはページ読み込み時とその後に追加されたマークアップで `.sf-hide-show` を探します。状態が変わる直前にルートでバブリングする `sf-hide-show:change` イベントが発生します。`detail` には `action`（`show`、`hide`、`toggle`）、`hidden`、`shown`（変更後の状態）が含まれます。`preventDefault()` を呼ぶと変更を取り消せます。

:::example {id="components/hide-show/cancel" label="非表示の解除"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

コンポーネントは `HideShow` クラスを登録します。`new HideShow(root).init()` は指定したルートを手動で初期化します。`show()`、`hide()`、`toggle()` でも同じイベントを通じて状態が変わります。`SF.Loader.ready('HideShow', callback)` は `sf-loader-init` の後でクラスを渡します。`sf-show`、`sf-hide`、`sf-hide-show-content` は、それぞれ `data-action="show"`、`data-action="hide"`、`data-content` の別名です。

## 関連項目

- [アコーディオン](/ja/components/content/accordion/)
