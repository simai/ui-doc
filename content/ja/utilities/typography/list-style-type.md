---
title: "リストマーカーの種類"
description: "リストマーカーを丸印、番号、またはマーカーなしに設定します。"
---

# リストマーカーの種類

クラスはリストアイテムのマーカーの外観を定義します：点（`list-disc`）、番号（`list-decimal`）、またはそのない（`list-none`）。メニュー、タグ、またはカルトを表示するリストには `list-none` を使用します。

## 使用例

クラスはタグにかかわらずマーカーを変更します。例では `ol` で点を使用し、 `ul` で番号を使用します。

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

意味に応じてタグを選択してください： `ol`（順序が重要な場合）、 `ul`（順序が重要でない場合）。クラスはマーカーの外観をのみ変更します。

```html
<ul class="list-none p-0 flex gap-2">
  <li>ホーム</li>
  <li>カタログ</li>
</ul>
```

`list-none` はマーカー用の余白を取り除きません。余白も取り除くには `p-0` を指定します。

## 制限

- Safari で VoiceOver は `list-style-type: none` リストをリストとして認識しません。重要であれば、 `role="list"` に `ul` または `ol` を追加してください。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [リストマーカーの位置](/ja/utilities/typography/list-style-position/)
