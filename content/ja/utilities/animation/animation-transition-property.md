---
title: "トランジションの対象プロパティ"
description: "色、影、変形、寸法など、指定したプロパティ群にテーマの所要時間と曲線でトランジションを適用します。"
---

# トランジションの対象プロパティ

`transition-*` は滑らかに変化するプロパティを選ぶと同時に、テーマの所要時間と曲線を設定します。ホバー、フォーカス、クラス変更に合わせて色、影、変形、サイズを切り替える場合に使います。

## 使用例

### プロパティのグループ

マウスをサンプルに合わせて動かすと：すべての項目でテキストの色、枠、陰影、スケーリングが変化します。ラベルはクラスです。スムーズに変化するのはそのクラスが含む要素のみで、その他の要素は急激に変化します。

:::example {id="utilities/animation/animation-transition-property" label="滑らかに変化するプロパティはどれですか"}
:::

### サイズ

ポインタをトラックバーに合わせるか、Tabキーで移動してください。その幅と高さが徐々に大きくなります。クラスに指定されたサイズのみがスムーズに変化します。

:::example {id="utilities/animation/animation-transition-property-size" label="幅と高さの遷移"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください。狭い画面では、幅 `md` から開始して急に色が変化します。その一方で、幅が広いと平滑に変化します。

:::example {id="utilities/animation/animation-transition-property-responsive" label="画面幅による遷移"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:transition-none`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## 使い方

### グループの選び方

除く `transition-none` 以外、各クラスは持続時間 `--sf-duration-normal`（0.3秒）および曲線 `--sf-ease-move` を定義します。

| クラス | スムーズに変化するもの |
| :--- | :--- |
| `transition` | 色、透過性、陰影、変形およびフィルター |
| `transition-colors` | テキスト、背景、枠、下線、塗りつぶし、ボーダー |
| `transition-opacity` | 透明性 |
| `transition-shadow` | 陰 |
| `transition-transform` | 変換 |
| `transition-all` | すべてのプロパティ |
| `transition-none` | 何も：遷移を無効にします |

狭いグループはブラウザーにとってより安価で、予測可能で、 `transition-all`: ただ設計された部分だけが順滑に変化します。

```html
<button type="button" class="transition-colors hover:color-primary">ボタン</button>
<div class="transition hover:shadow-overlay hover:scale-105">カード</div>
```

### サイズとフレックス

| クラス | スムーズに変化するもの |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | 幅、高さ、両方 |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | 制限 `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` および `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

`transition-layout` は、固定幅と `flex-1` の間で切り替わるパネルに適しています。

### 所要時間を変更する

保持時間およびクラスの曲線をトークンで定義します。1つのブロックでこれらの値を変更するには、そのブロック上でトークンを再定義します。

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## 制限

- クラス `duration-*` および `ease-*` は `transition-*` と同様のプロパティを定義し、同じ特異性を持ち、結果はスタイルテーブルの順序によって決まります。要素に `transition-*` を適用した際、持続時間およびカーブをトークンで変更します。
- 両端の数字にスムーズな遷移が必要です。 `auto`、`fit-content`、`max-content` に遷移したり、元の値に戻ったりする際、急激な変化が起こります。
- クラスは、動的縮小のシステム設定を考慮しません。（`prefers-reduced-motion`）
- 状態用のプレフィックスは存在しません。

## 関連項目

- [トランジションの所要時間](/ja/utilities/animation/animation-transition-duration/)
- [トランジションのタイミング関数](/ja/utilities/animation/animation-transition-timing-function/)
- [トランジションの遅延時間](/ja/utilities/animation/animation-transition-delay/)
- [拡大縮小](/ja/utilities/transform/transform-scale/)
