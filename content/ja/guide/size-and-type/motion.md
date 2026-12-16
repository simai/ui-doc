---
title: "モーション"
description: "トランジションの時間とイージング曲線を指定する変数、それを参照するクラス、プロジェクト全体または個々のブロックの速度変更について説明します。"
---

# モーション

SIMAI Framework はモーションの速度と変化の仕方を、`:root` の3種類の時間と4種類のイージング曲線で指定します。トランジションやアニメーションのクラスとコンポーネントはこれらの変数を参照するため、1か所で速度を調整できます。

## 使いどころ

要素に滑らかなトランジションを付けたいとき、画面全体の動きを速くまたは遅くしたいとき、独自のコンポーネントで Framework と同じイージング曲線を使いたいときに参照してください。

## 変数

| 変数 | 値 | 用途 |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | 短い反応: 色の変更、ホバー |
| `--sf-duration-normal` | `0.3s` | 通常のトランジション；デフォルトのクラスを使用します |
| `--sf-duration-slow` | `0.5s` | 大きな移動、広い面積 |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | クラスの曲線 `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | 場所を変えない；その場所にクラス遷移を適用します |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | 出現: 高速スタートと柔らかい停止 |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | 消滅：決然とした離脱、遅延なし |

出現と消失は異なるカーブ：同じカーブで入ってくるレイヤーが同じカーブで離れる場合、その動きは実際に感じられるより遅く見える。

## トランジションの対象

コアはすべての要素に対して遷移を定義しません。クラスが存在しない場合、プロパティは即座に変更されます。クラスが存在する場合、遷移が有効になります。

- `transition`, `transition-colors`, `transition-opacity`,
  `transition-transform` およびその他のクラス [遷移プロパティ](/ja/utilities/animation/animation-transition-property/) は、持続時間 `--sf-duration-normal` およびカーブ `--sf-ease-move` を取ります；
- `duration-fast`、`duration-normal`、`duration-slow` は変数の持つ持続時間を定義します。プロパティのトランジションはクラスが存在しない場合、すべてのプロパティを含みます。要素に `transition-*` クラスが適用された場合は、その2つは設置されません。両方とも持続時間を定義しており、勝敗はスタイルシートの順序に依存します。次の例のように、変数の持続時間を変更してください。
- `animation` は、持続時間 `--sf-duration-normal` で、補間曲線 `--sf-animation` でスムーズに出現するアニメーションを開始します。`animation-duration-fast`、`animation-duration-normal`、`animation-duration-slow` はその持続時間を変更します。

曲線 `--sf-ease-enter` および `--sf-ease-exit` クラスは存在しません。出現と非表示の遷移を持つコンポーネント（たとえば、通知やドロップダウンパネル）に使用されます。CSSで同様に使用してください。

コアはシステム設定の「動きを減らす」機能によって動的動きを無効にしません。必要であれば、自らルールを設定してください — 以下に例を示します。

## 使用例

パレットのアイテムにマウスを合わせると：色が異なる時間で変化します。

:::example {id="guide/fundamentals/motion" label="時間"}
:::

CSS での遷移 — 同じ変数です：

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

プロジェクト全体または1つのブロックで変数の上書きにより速度が変更されます。 `--sf-duration-normal` を含むすべての要素は遅くなります。

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

システム設定への移動：

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
