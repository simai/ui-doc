---
title: "トランジションの所要時間"
description: "要素の状態が滑らかに変化する時間を、高速、標準、低速から選びます。"
---

# トランジションの所要時間

`duration-*` は三つの時間トークンのいずれかを `transition-duration` に設定します。ホバー、フォーカス、クラス変更時に要素の見た目を滑らかに切り替え、その所要時間を指定したい場合に使います。

## 使用例

カーソルをトラックに合わせてまたはTabキーで移動してください：ポイントは同じ経路を進み、時間の長さだけが変化します。サブテキストはポイント上のクラスです。

:::example {id="utilities/animation/animation-transition-duration" label="遷移の持続時間（3つ）"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## 使い方

### 時間の選び方

| クラス | トークン | 値 |
| :--- | :--- | :--- |
| `duration-fast` | `--sf-duration-fast` | 0.1 秒 |
| `duration-normal` | `--sf-duration-normal` | 0.3 秒 |
| `duration-slow` | `--sf-duration-slow` | 0.5 秒 |

スムーズな遷移はマウスオーバーおよびクリックに適しています。通常の遷移は色と陰影の変更に、遅い遷移は大きな移動に適しています。

### タイミング関数と遅延を組み合わせる

`transition-*` がない場合、トランジションはすべてのプロパティに適用されます（`transition-property` の既定値は `all`）。曲線は `ease-*`、遅延は `delay-*` で追加します。

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">リンク</a>
```

### transition-* クラスの所要時間

[トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)のクラスは所要時間に `--sf-duration-normal` を設定します。特定の要素で時間を変更するには、その要素または祖先要素でトークンを上書きします。

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## 制限

- `duration-*` およびクラス `transition-*` は、同じ特異性を持つ1つのプロパティを定義します。どのクラスが優先されるかは、スタイルテーブルの順序で決まります。したがって、1つの要素に両方を適用しないでください — 上記の通り、トークンを使用してください。
- クラスは、動的縮小のシステム設定を考慮しません。（`prefers-reduced-motion`）
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)
- [トランジションのタイミング関数](/ja/utilities/animation/animation-transition-timing-function/)
- [トランジションの遅延時間](/ja/utilities/animation/animation-transition-delay/)
- [アニメーションの再生時間](/ja/utilities/animation/animation-duration/)
