---
title: "フロート要素"
description: "要素を行頭または行末に寄せ、反対側にテキストを回り込ませます。"
---

# フロート要素

クラス `float-*` は性質 `float` を定義します。要素は通常のフローから離れて、行の開始または終了に押し付けられ、テキストおよびブロック要素がその周りを囲みます。画像やテキスト中に挿入された図形に使用してください。

## 使用例

### 回り込みの方向

各サンプルの上に、画像に指定したクラス名を示しています。

:::example {id="utilities/layout/float" label="float-inline-start、float-inline-end および float-none"}
:::

### 回り込みと画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：幅 `md` まででは画像がテキストの上に配置され、幅 `md` からテキストがその周りに配置されます。

:::example {id="utilities/layout/float-responsive" label="float-none および md:float-inline-start"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:float-inline-end`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 論理方向

`float-inline-start` は要素を行の開始側に押し、`float-inline-end` は終了側に押し込みます。文書が左から右へと文字を書く場合、これは左端と右端に該当し、右から左へと文字を書く場合（`dir="rtl"`）は右端と左端になります。テキストからの余白は、論理的な側面と同じ側に設定します：`m-inline-end-*` は `float-inline-start` と `m-inline-start-*` は `float-inline-end` に。

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="写真">
<p>テキストは画像の別の側に沿って流れ、その下に続きます。</p>
```

### 広い画面だけで回り込みを有効にする

幅の狭い画面では、テキストに十分なスペースが確保されません。必要な幅で表示を有効にし、 `float-none` は基本値を維持します。

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="写真">
```

### コンテナーと後続のブロック

フロート要素は親要素の高さを伸ばさないでください。コンテナーがその要素を含むようにするには、コンテナーに [`flow-root`](/ja/utilities/layout/display/) を設定してください。次のブロックがフロート要素の下に開始されるようにするには、その要素にクラス [`clear-*`](/ja/utilities/layout/clear/) を設定してください。

## 制限

- フレックスコンテナーやグリッドコンテナーの直接の子には `float` は効きません。列を作るには[フレックス](/ja/utilities/layout/display/)やグリッドを使い、文字を回り込ませるときに `float` を使います。
- 状態のプレフィックスは存在しません。

## 関連項目

- [フロートの解除](/ja/utilities/layout/clear/)
- [要素の表示形式](/ja/utilities/layout/display/)
- [マージン](/ja/utilities/indents/margin/)
