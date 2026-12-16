---
title: "アウトラインのオフセット"
description: "要素の枠線とアウトラインの間を 1～4 ピクセル空けます。"
---

# アウトラインのオフセット

`outline-offset-{n}` は、要素の枠線とその外側のアウトラインとの間隔を `outline-offset` に設定します。フォーカス中のボタンなどで、アウトラインが背景や枠線と重なって見えにくくなるのを防ぎます。

## 使用例

マージンなしの境界 `outline-2 outline-primary` およびマージンありの境界 `1` … `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 使い方

| クラス | `1rem = 16px` のときのオフセット |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

クラスを指定しないとオフセットは 0 になり、アウトラインが枠線に接します。

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">リンク</a>
```

## 制限

- 0 および負のマージンを持つクラスは存在しません。
- このクラス群には画面幅や状態の接頭辞がありません。オフセットはあらかじめ指定し、状態ごとに線の太さや色を変えます。

## 関連項目

- [アウトラインの太さ](/ja/utilities/outline/outline-width/)
- [アウトラインの色](/ja/utilities/outline/outline-color/)
- [選択リング](/ja/utilities/outline/ring/)
