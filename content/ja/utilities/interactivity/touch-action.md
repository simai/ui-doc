---
title: "タッチ操作"
description: "タッチ画面で、軸方向のスクロールやズームなど、ブラウザーが処理するジェスチャーを指定します。"
---

# タッチ操作

クラス `touch-*` は性質 `touch-action` を定義します：ブラウザーが自ら処理するタッチジェスチャー（水平スクロール、垂直スクロール、2本の指でズーム）です。その他のジェスチャーはページスクリプトが処理します。カーティング、カーソル、描画フィールド、スライダーなどに使用してください。

## 使用例

タッチスクリーンまたは開発者ツールのタッチエミュレーションで、フィールドを指で異なる方向にスワイプしてください。マウスクラスは影響しません。

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | ブラウザーが自ら実行します |
| :--- | :--- |
| `touch-auto` | すべてのジェスチャー |
| `touch-none` | 何もない。スクリプトがジェスチャーを取得します |
| `touch-pan-x` | 水平方向のスクロール |
| `touch-pan-y` | 垂直スクロール |
| `touch-pan-left`, `touch-pan-right` | 左または右から開始されたスクロール |
| `touch-pan-up`, `touch-pan-down` | 上または下から開始されたスクロール |
| `touch-pinch-zoom` | 2本の指でスケーリング |
| `touch-manipulation` | スクロールとズーム、ズームはダブルタップで無効です |

ページを縦にスクロールできる横方向のカルーセル：

```html
<div class="touch-pan-y">…スクリプトがスライドを切り替えます…</div>
```

スクリプトがすべてのジェスチャーを処理するキャンバスまたはドロー領域です。

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` タッチイベントの遅延を削除し、ダブルタッチを検出するブラウザーが保持する遅延を除去します。

## 制限

- `touch-none` 大きなブロック上で指がブロックに触れ続けている間、ユーザーはページのスクロールと拡大縮小を失う。
- ブラウザーは `pan-left`、`pan-right`、`pan-up`、`pan-down` および `pinch-zoom` をそれぞれ異なる方法でサポートしています。ターゲットデバイスで確認してください。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [ポインターイベント](/ja/utilities/forms/pointer-events/)
- [端に達したときのスクロール動作](/ja/utilities/overscroll/overscroll-behavior/)
