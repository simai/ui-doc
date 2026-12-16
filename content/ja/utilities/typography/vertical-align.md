---
title: "縦方向の整列"
description: "行内要素をベースライン、上端、中央、下端のいずれかに揃えます。"
---

# 縦方向の整列

クラスは、行要素またはテーブルのセルの垂直配置を定義します。基準ライン、上、中央、行の下、または上・下インデックスとして使用します。マークアップやテキスト内のアイコンや画像、テーブルのセルに使用してください。

## 使用例

### 行内での位置

四角形はテキストの行内に配置される線形要素です。背景は行の高さを表示します。

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### 上付き文字と下付き文字

`text-sup` および `text-sub` は要素を上付き・下付きインデックスのように上げ下げします。

:::example {id="utilities/typography/vertical-align-indices" label="text-sup と text-sub"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

クラスを直接行単位の要素に適用し、親要素にしないでください：

```html
<p>保存されました<span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">テーブルの行の上端に隣接するセル</td>
```

意味的なインデックス（式、単位）については、 `sup` と `sub` を使用してください。インデックスが形式だけの場合は、 `text-sup` と `text-sub` を使用します。

## 制限

- クラスはブロック要素およびテーブルのセルに適用されます。フレックスおよびグリッドコンテナー内のブロックは、クラス `items-*` および `self-*` を揃えます。
- `text-sup` および `text-sub` はテキストを小さくしません：`text-1/2` を追加してください。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [文字揃え](/ja/utilities/typography/text-align/)
