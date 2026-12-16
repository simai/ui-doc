---
title: "文字の装飾線の太さ"
description: "下線などの装飾線の太さを指定します。"
---

# 文字の装飾線の太さ

テキストのボーダー線の太さを指定するクラス `decoration-*` は、数値で定義されています。メニューのアクティブな項目や、強調された用語など、線をより明確にしたり、より細くしたりする必要がある場合に使用してください。

## 使用例

太さが異なる線で強調されたテキスト。サンプルの上に表示されるラベルは、その上に適用されているクラスです。

:::example {id="utilities/text-formatting/text-formatting-thickness" label="厚さスケール"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 使い方

線の太さを表示しない場合：要素に `underline`、 `overline`、 `line-through`、またはリンクにクラスを追加してください。 `decoration-auto` はブラウザーに太さを任せるため、 `decoration-font` はフォントから太さを取得します。

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/ru/">アクティブなセクション</a>
```

## 制限

- `decoration-0` はゼロの厚さを設定します。線を確実に削除したい場合は `decoration-none` を使用してください。
- スケールの値は `rem` で指定され、フォントサイズの変更に伴って増加しません。

## 関連項目

- [文字の装飾線](/ja/utilities/text-formatting/text-decoration/)
- [装飾線のスタイル](/ja/utilities/text-formatting/text-decoration-style/)
- [装飾線のオフセット](/ja/utilities/text-formatting/text-decoration-offset/)
