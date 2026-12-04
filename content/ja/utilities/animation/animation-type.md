---
title: "アニメーションの種類"
description: "要素の描画時にフェードインまたは指定方向からのスライドを一度だけ、あるいは繰り返し再生します。"
---

# アニメーションの種類

`animation` を付けた要素は、ブラウザーで描画されるときにフェードインします。方向のクラスを追加すると左、右、または下から少し移動しながら現れます。`infinite` を追加すると繰り返します。ページに追加されるカードや通知などの表示に使います。

## 使用例

### 方向

各サンプルはループして、動きを確認します。サブタイルは、方向を指定するクラスです。

:::example {id="utilities/animation/animation-type" label="三面からの出現とシフト"}
:::

### 一回再生と繰り返し

`infinite` がなければ、要素の描画時にアニメーションを一度だけ再生します。「再生する」ボタンは左のサンプルから `animation` クラスを一度取り除き、再び追加します。

:::example {id="utilities/animation/animation-type-repeat" label="一回限りの、無限のアニメーション"}
:::

### 画面に入ったとき

クラス `animation-on-view` では、要素がスクリーンに15％以上表示されるまでアニメーションを待機し、1回だけ実行されます。スクロール領域をスクロールしてください。その際、領域に進入するたびにカードが表示されます。

:::example {id="utilities/animation/animation-on-view" label="スクリーンに表示されたときのアニメーション"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## 使い方

### 基本クラスと方向

`animation` は、名前、持続時間、カーブ、およびアニメーションの埋め込みを指定します。クラス `animation-from-*` は名前のみを変更します。したがって、方向は基本クラスとともに設定されます。方向がなければ、アニメーションの持続時間はゼロになり、動きは起こりません。

```html
<div class="animation">現れる</div>
<div class="animation animation-from-bottom">下から上がります</div>
```

わずかなシフト — `1rem = 16px`（トークン `--sf-b0`）で10px。要素は透過状態からその位置に戻る。

### 再生時間

デフォルトではアニメーションは `--sf-duration-normal`（0.3秒）で実行されます。別のDurationは、[アニメーションのDurationクラス](/ja/utilities/animation/animation-duration/)で設定します。

```html
<div class="animation animation-from-left animation-duration-slow">ゆっくり</div>
```

### 繰り返し

`infinite` アニメーションを無限に繰り返します。インジケーターやサンプルに適していますが、人間が読むコンテンツには向いていません。常に動き続けることにより、注意を分散させます。

```html
<div class="animation infinite">繰り返される</div>
```

### 画面に入ったとき

`animation-on-view` を `animation` と組み合わせ、必要に応じて方向のクラスを追加します。Framework のコアは、要素の 15% 以上が画面内に入ったときに再生を始めます。非常に背の高いブロックの場合は端が見えた段階で開始します。再生は一度だけで、逆方向にスクロールしても繰り返しません。後からページに追加された要素も、表示領域に入るまで待機します。

```html
<div class="animation animation-from-bottom animation-on-view">スクロール時に表示されます</div>
```

JavaScript が無効な場合や、ユーザーがシステムで動きを減らす設定（`prefers-reduced-motion: reduce`）を有効にしている場合、ブロックは待機せずにすぐ表示されます。このクラスは旧バージョンの Framework の `wow` に代わるものです。

### 開始を遅らせる

アニメーションは、クラスがドキュメントに含まれるか、要素にクラスが付与されたときに開始されます。ブロックを表示するにはスクリプトでクラスを追加します。アニメーションを再実行するには、クラスを削除してから再度付与します。

## 制限

- `animation-on-view` アニメーションは、要素がビュー領域に出現するのを待たず、最初のスクリーンより下のブロックはロード時にすぐに表示され、ユーザーがその状況を認識しない。
- 物理的向き： `animation-from-left` 左から来て、右から左に書く場合に。
- `animation-on-view` による待機を除き、このクラス群は動きを減らすシステム設定（`prefers-reduced-motion`）を自動では反映しません。動きが意味を伝えない場合は、プロジェクトの CSS で `prefers-reduced-motion: reduce` メディアクエリーを使って無効にしてください。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [アニメーションの再生時間](/ja/utilities/animation/animation-duration/)
- [トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)
- [移動](/ja/utilities/transform/transform-translate/)
