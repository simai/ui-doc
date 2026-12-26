---
title: "印刷時の表示と非表示"
description: "画面上の表示を保ったまま、印刷時の要素の表示・非表示を切り替えます。"
---

# 印刷時の表示と非表示

`print-invisible` と `print-visible` は印刷時だけ `visibility` を設定します。メニュー、ボタン、補足説明などを、周囲の配置を保ったまま印刷物から隠すときに使います。

## 使用例

### 元の位置を空けたまま非表示にする

画面上ではすべての要素が見えます。印刷プレビューを開くと（`Ctrl`+`P` または `Cmd`+`P`）、`print-invisible` を指定した「2」が消え、その位置に空白が残ります。二つ目の例では `print-invisible` の枠が消え、`print-visible` を指定した子孫要素だけが残ります。

:::example {id="utilities/print/display-visibility" label="print-invisible と print-visible"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `print-visible` | 印刷時：`visibility: visible` | — |
| `print-hidden` | 印刷時：`display: none` | — |
| `print-invisible` | 印刷時：`visibility: hidden` | — |
| `print-only` | 画面上：`display: none` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 印刷時に要素を隠す

`print-hidden` は要素とその子孫を印刷時のレイアウトから取り除きます。`print-visible-none` は `print-invisible` の別名で、どちらも空白を残して要素を隠します。

```html
<header>
  <nav class="print-hidden">サイトメニュー</nav>
</header>
```

### 非表示のブロック内で特定の子孫を表示する

`print-invisible` のブロック内でも、子孫要素に `print-visible` を指定すればその要素が印刷されます。

```html
<aside class="print-invisible">
  <p>画面用の補足説明</p>
  <p class="print-visible">印刷用の発行者情報</p>
</aside>
```

## 制限

- `visibility` で隠した要素は元の領域を占めます。一方、`print-block` など `display` を変更するクラスは画面上で要素を隠します。[印刷時の表示形式](/ja/utilities/print/display-print/)を参照してください。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [印刷時の表示形式](/ja/utilities/print/display-print/)
- [要素の表示と非表示](/ja/utilities/layout/visibility/)
