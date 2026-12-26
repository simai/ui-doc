---
title: "アイテムの縮み方"
description: "コンテナーに収まらないとき、フレックスアイテムを縮めるかどうかを指定します。"
---

# アイテムの縮み方

クラス `shrink` および `shrink-none` は `flex-shrink` を定義します：要素がコンテナー内に収まらない場合、フレックス要素が基本サイズを下回るかどうか。アイコン、アバター、ボタンなどのサイズを変更できない要素には `shrink-none` を使用します。

## 使用例

### shrink と shrink-none

3つの要素で幅が `w-f0` です。 `shrink` では均等に収縮し、 `shrink-none` の要素は幅を維持し、隣接要素のみが収縮します。

:::example {id="utilities/flex/flex-shrink" label="shrink と shrink-none"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:shrink`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `shrink` — 要素は収縮できます。これはフレックス要素のデフォルト値です。クラスは、他のスクリーン幅で収縮がキャンセルされたときに収縮を再び適用するために使用されます。
- `shrink-none` — 要素はその基本サイズよりも小さくなりません。

### 長いテキストの横のアイコン

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">ユーザー名の長い文字列が改行される</span>
</div>
```

## 制限

- デフォルトのフレックス要素は、自身の最も長い単語または画像を収めるために縮小しません。その要素がコンテンツを収めるようにするには、`min-w-0`（そして `flex-col` では `min-h-0`）を追加してください。
- このクラスは、フレックスコンテナーの直接の子要素に対してのみ作用します。

## 関連項目

- [アイテムの伸び方](/ja/utilities/flex/flex-grow/)
- [フレックスアイテムの伸縮](/ja/utilities/flex/flexibility/)
- [フレックスアイテムの基準サイズ](/ja/utilities/flex/flex-basis/)
