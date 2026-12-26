---
title: "装飾線のオフセット"
description: "下線を文字から離し、字形の下に伸びる部分に重ならないようにします。"
---

# 装飾線のオフセット

クラス `decoration-offset-*` はテキストと下線の間の距離を定義します。文字の出っ張り部や、下線がテキストより明らかに下に位置する場合に使用します。

## 使用例

異なるシフト量を持つ太字テキスト。サンプルの上に表示されるラベル — その上に適用されているクラス。

:::example {id="utilities/text-formatting/text-decoration-offset" label="シフトスケール"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 使い方

オフセットが効くのは下線だけです。`underline` を指定した要素またはリンクにクラスを追加してください。`decoration-offset-auto` でブラウザー既定のオフセットに戻せます。

```html
<a class="underline decoration-offset-2" href="/ru/">ドキュメント</a>
```

厚さ `decoration-*` とともにシフトを適用することで、強調表示をデザインの重要な要素として表現できます。たとえば、メニューのアクティブな項目に適用します。

## 制限

- ライン `overline` および `line-through` のシフトは動作しません。
- スケールの値は `rem` で指定されており、フォントサイズの変更に伴って増加しません。非常に大きなテキストの場合、そのずれは目視上小さく見えます。

## 関連項目

- [文字の装飾線](/ja/utilities/text-formatting/text-decoration/)
- [文字の装飾線の太さ](/ja/utilities/text-formatting/text-formatting-thickness/)
