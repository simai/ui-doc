---
title: "要素のオーバーフロー"
description: "要素に収まらない内容を領域外に表示する、切り取る、またはスクロール可能にします。"
---

# 要素のオーバーフロー

クラス `overflow-*` は、両軸または `overflow-x` および `overflow-y` に対して性質 `overflow` を設定します。指定された高さまたは幅を持つ領域（リスト、テーブル、パネル、カードなど）に対して使用してください。その領域内のコンテンツが領域を超えている可能性がある場合です。

## 使用例

### 両方の軸

すべてのサンプルは同じ高さと同じテキストを持ち、サンプルの上にあるサインは、その上に適用されているクラスです。

:::example {id="utilities/layout/overflow" label="overflow-visible、overflow-hidden、overflow-auto および overflow-scroll"}
:::

### 一つの軸

`-x-` および `-y-` のクラスは、それぞれ横方向のブラウザーの横スクロールと縦方向のリストのスクロールに作用します。

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* および overflow-y-*"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:overflow-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 値の選び方

- `overflow-visible` — デフォルト値：コンテンツが要素の境界を越え、隣接要素を覆う可能性があります。
- `overflow-hidden` — 不必要な部分が切り取られ、スクロールは存在しない。画像付きの丸みのあるカードや、装飾レイヤーの切り抜きに適する。
- `overflow-auto` — スクロールバーは、コンテンツが表示領域を越える場合にのみ表示されます。ほとんどのスクロール可能な領域に適しています。
- `overflow-scroll` — スクロールバーは常に表示され、すべてが表示できる場合でもその場所は確保されます。コンテンツの変更に応じてレイアウトはシフトされません。たとえば、macOSではデフォルトでスクリーン外のスクリールバーはスクロール中にのみ表示されます。

### 幅の広いテーブルをスクロールする

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### 高さを固定したスクロールパネル

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### 指定した画面幅でスクロールを有効にする

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## 制限

- もし1つの軸が `visible` でない場合、ブラウザーはもう一方の軸における `visible` を `auto` として計算します。結合 `overflow-x-hidden overflow-y-visible` は垂直スワイプをもたらし、コンテンツが境界を越えないようにします。
- 切り捨てとスクロールは、領域のサイズが制限されている場合にのみ表示されます。高さまたは幅を設定してください。
- フォーカスを受けない内部要素を含むスクロール領域は、キーボードでアクセス可能である必要があります：この領域に `tabindex="0"` およびラベルを追加してください。
- `overflow-visible` 以外を指定すると、はみ出した子孫要素やその影は要素の端で切り取られます。絶対配置したツールチップやメニューも対象です。
- 状態のプレフィックスは存在しません。

## 関連項目

- [端に達したときのスクロール動作](/ja/utilities/overscroll/overscroll-behavior/)
- [テキストの切り詰め](/ja/utilities/typography/text-overflow/)
- [アスペクト比](/ja/utilities/layout/aspect-ratio/)
