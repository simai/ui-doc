---
title: "プレースホルダーの不透明度"
description: "空の入力欄に表示されるプレースホルダーの色を保ったまま、不透明度を変更します。"
---

# プレースホルダーの不透明度

クラス `placeholder-opacity-*` は、テキストヒント（`::placeholder`）の不透明度を、`0` から `full` のスケールで設定します。ヒントを弱めるか、状態で非表示にし、ロールの色を維持するために使用します。

## 使用例

### スケール

どのフィールドにも同じ色 `placeholder-primary` を使い、不透明度だけを変えています。各フィールドの下にクラスを示しています。

:::example {id="utilities/forms/placeholder-opacity" label="ヒントの透過性スケール"}
:::

### ホバーとフォーカス

最初のフィールドにマウスを合わせると、ヒントが濃くなるです。2つ目のフィールドをクリックすると、ヒントが薄くなります。

:::example {id="utilities/forms/placeholder-opacity-states" label="hover:placeholder-opacity-* および focus:placeholder-opacity-*"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `placeholder-opacity-1` | `.placeholder-opacity-1::-webkit-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-moz-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1:-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::placeholder { opacity: var(--sf-opacity-10, 0.1) }` | — |
| `placeholder-opacity-2` | `.placeholder-opacity-2::-webkit-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-moz-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2:-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::placeholder { opacity: var(--sf-opacity-20, 0.2) }` | — |
| `placeholder-opacity-3` | `.placeholder-opacity-3::-webkit-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-moz-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3:-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::placeholder { opacity: var(--sf-opacity-30, 0.3) }` | — |
| `placeholder-opacity-4` | `.placeholder-opacity-4::-webkit-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-moz-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4:-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::placeholder { opacity: var(--sf-opacity-40, 0.4) }` | — |
| `placeholder-opacity-5` | `.placeholder-opacity-5::-webkit-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-moz-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5:-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::placeholder { opacity: var(--sf-opacity-50, 0.5) }` | — |
| `placeholder-opacity-6` | `.placeholder-opacity-6::-webkit-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-moz-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6:-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::placeholder { opacity: var(--sf-opacity-60, 0.6) }` | — |
| `placeholder-opacity-7` | `.placeholder-opacity-7::-webkit-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-moz-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7:-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::placeholder { opacity: var(--sf-opacity-70, 0.7) }` | — |
| `placeholder-opacity-8` | `.placeholder-opacity-8::-webkit-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-moz-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8:-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::placeholder { opacity: var(--sf-opacity-80, 0.8) }` | — |
| `placeholder-opacity-9` | `.placeholder-opacity-9::-webkit-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-moz-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9:-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::placeholder { opacity: var(--sf-opacity-90, 0.9) }` | — |
| `placeholder-opacity-full` | `.placeholder-opacity-full::-webkit-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-moz-placeholder { opacity: 1 }; .placeholder-opacity-full:-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::placeholder { opacity: 1 }` | — |
| `placeholder-opacity-0` | `.placeholder-opacity-0::-webkit-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-moz-placeholder { opacity: 0 }; .placeholder-opacity-0:-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::placeholder { opacity: 0 }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`focus:`、`hover:`。例：`focus:placeholder-opacity-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## 使い方

ステップ `placeholder-opacity-{n}` は不透明度 `n × 10%` を提供します: `3` — 30%, `6` — 60%. `placeholder-opacity-full` — 100%, `placeholder-opacity-0` はヒントを非表示にします。

```html
<input class="placeholder-primary placeholder-opacity-6 focus:placeholder-opacity-3"
       placeholder="カタログを検索">
```

ヒントの色はクラス [`placeholder-*`](/ja/utilities/forms/placeholder-color/) で指定します。透過性はその上に適用されます。

## 制限

- ブラウザーはデフォルトで透過性を持つヒントを描きます。このクラスはその透過性を置き換え、よって `placeholder-opacity-full` はクラスが適用されない場合よりもより濃いヒントを表示できます。
- 低い透過性はコントラストを低下させます：ステップの下部のヒントは背景に溶けてしまいます。`6`
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [プレースホルダーの色](/ja/utilities/forms/placeholder-color/)
- [不透明度](/ja/utilities/filters/opacity/)
