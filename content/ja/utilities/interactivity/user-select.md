---
title: "テキスト選択"
description: "テキスト選択を禁止する、クリックでブロック全体を選択する、または通常の選択に戻すことができます。"
---

# テキスト選択

クラス `select-*` は性質 `user-select` を定義します：要素内のテキストをハイライトできるかどうか、そしてどのようにできるかです。ボタンやドラッグ可能な要素のテキストがランダムにハイライトされないようにし、コードや番号はワンクリックでコピーできるようにしてください。

## 使用例

マウスで各ブロックのテキストを選択してください。ブロック `select-all` をクリックすると、そのブロック全体が選択されます。3番目のブロックでは、注文番号の `select-text` を除き選択は禁止されています。

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 選択 |
| :--- | :--- |
| `select-none` | 禁止されています |
| `select-text` | 許可されています。特に `select-none` 内部においても同様です。 |
| `select-all` | クリックで要素内のすべてのコンテンツが選択されます |
| `select-contain` | 内部で開始された展開は、要素を越えてはなりません |
| `select-auto` | ブラウザーと親要素によって指定されます |

コピー用コマンド：

```html
<code class="select-all">npm install simai-framework</code>
```

カード全体をクリックでき、中の番号を選択してコピーできる例：

```html
<div class="select-none cursor-pointer">
  注文 <span class="select-text">4815-1623</span>
</div>
```

## 制限

- `select-none` コピーを防ぐことはできません：テキストはページのコードに残ります。読みやすいテキストのハイライトを禁止しないでください。
- `select-contain` すべてのブラウザーでサポートされていません。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [カーソルの形](/ja/utilities/interactivity/cursor/)
