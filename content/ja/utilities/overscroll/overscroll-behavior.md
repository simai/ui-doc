---
title: "端に達したときのスクロール動作"
description: "入れ子のスクロール領域が端に達したときに、親要素やページまでスクロールしないようにします。"
---

# 端に達したときのスクロール動作

`scroll-over-*` クラスは `overscroll-behavior` を定義します：スクロール領域が端に達した後、ユーザーがさらにスクロールを続けたときに何が起こるか。モーダルウィンドウ、サイドペイン、チャット、プルダウンリストなどに適用してください。その中でスクロールがページを下にずらさないようにします。

## 使用例

スクロールまたは指で内側のブロックを最後まで移動し、続けて： `scroll-over-auto` スクロールでは親領域に移動し、 `contain` および `none` では停止します。ボタンを押すと内側のブロックがすぐに最後まで移動し、カウンターは両方の領域の位置を表示します。

:::example {id="utilities/overscroll/overscroll-behavior" label="スクロールの連鎖"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 値の選び方

| クラス | 端に達したときの動作 |
| :--- | :--- |
| `scroll-over-auto` | 親領域でスクロールが続きます。ブラウザーの既定の動作です。 |
| `scroll-over-contain` | スクロールは領域内で止まります。端で跳ね返る、光るなどの視覚効果は残ります。 |
| `scroll-over-none` | スクロールは領域内で止まり、端に達したときの効果も表示されません。 |

通常は `scroll-over-contain` で十分です。ウィンドウの背後のページはスクロールせず、端に達したときの通常の反応は残ります。

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- パネルのコンテンツ -->
</div>
```

### 一つの軸

クラス `scroll-over-x-*` および `scroll-over-y-*` は、水平方向または垂直方向でのみ動作を定義します。たとえば、水平方向のタブはページを横にずらしませんが、垂直方向のスクロールはその中を通過します。

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- フィード内のカード -->
</div>
```

`scroll-over-none` ルート要素で、モバイルブラウザーでの「更新のために引っ張る」ジェスチャーを無効にします。

## 制限

- このクラスはスクロール可能な要素にのみ適用されます。 `overflow-auto` または `overflow-scroll` が存在しない場合、制限の対象になりません。
- プロパティはスクリプトによるスクロールやアンカー遷移に妨げません。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [スクロールの滑らかさ](/ja/utilities/overscroll/overscroll-behavior-smooth/)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
