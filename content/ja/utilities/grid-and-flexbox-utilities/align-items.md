---
title: "セル内の各要素を交差軸に沿って揃える"
description: "フレックスまたはグリッドのアイテムを交差軸の始点、中央、終点、ベースラインに揃えるか、いっぱいに伸ばします。"
---

# セル内の各要素を交差軸に沿って揃える

クラス `items-cross-*` は `align-items` を定義します：フレックスコンテナーの各行で要素が縦に配置される方法、およびグリッドのセル内でセルが縦に配置される方法です。中央寄せやアイコンとテキストの並びを調整する場合、またはカードが隣接する要素の高さに拡大されないようしたい場合に使用します。

## 使用例

### 値

高さが指定されたフレックスコンテナー。2番目の要素には2行のテキストが表示されます。サンプルの上に表示されるラベルは、コンテナークラスです。

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### ベースライン

異なるサイズのテキスト。要素の中央を中央に、各行のベースラインを基準に配置します。

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center および items-cross-baseline"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:items-cross-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `items-cross-stretch` — 要素は行の高さに拡大されます。デフォルト値です。このクラスは、画面の幅が異なる場合にその幅に戻すために使用されます。
- `items-cross-start`, `items-cross-center`, `items-cross-end` — 自身の高さの開始部、中央、または終端に配置されます。
- `items-cross-baseline` — 1行にテキストを表示：大きな数字の横にラベルを配置し、フォームのフィールドに異なるサイズのラベルを適用します。

### アイコンとラベル

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  プロフィール
</a>
```

個別の要素はクラス [`self-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-self/) で揃えます。両軸同時の揃え方はクラス [`items-*`](/ja/utilities/grid-and-flexbox-utilities/place-items/) で指定します。

## 制限

- [`flex-col`](/ja/utilities/flex/flex-direction/) で横軸が水平になる場合、クラスは幅に沿って揃えます。
- `items-cross-stretch` 高さが指定された要素には、伸ばさない。

## 関連項目

- [一つの要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-self/)
- [主軸に沿ったコンテンツの整列](/ja/utilities/grid-and-flexbox-utilities/justify-content/)
- [両軸に沿った要素の整列](/ja/utilities/grid-and-flexbox-utilities/place-items/)
