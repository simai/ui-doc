---
title: "コンテンツ"
description: "::before と ::after の content に空文字列または none を指定し、疑似要素を生成または非表示にします。"
---

# コンテンツ

これらのクラスは疑似要素 `::before` と `::after` の `content` を設定します。コンポーネントの装飾用疑似要素を取り除くには `*-none`、背景、枠線、寸法だけで描く疑似要素を生成するには `*-empty` を指定します。

## 使用例

この例では `demo-badge` と `demo-dot` のスタイルが疑似要素 `::before` を描きます。`before-none` は「新着」ラベルを取り除き、`before-empty` は点を表示します。`content` が設定されていないと疑似要素は生成されません。

:::example {id="utilities/typography/content" label="before-none および before-empty"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

仮要素は、 `content` が指定されたときだけ出現します。 `''` が空の内容で生成され、テキストは一切表示されません — 以降の表示は、あなたのスタイルで決定されます。

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">ネット上で</span>
```

`before-none` および `after-none` は、コンポーネントまたはプロジェクトが追加したポジショニング要素を削除しますが、そのスタイルは変更しません。

## 制限

- クラスは only `content` を定義します：サイズ、色、およびポジショニングは、パレット要素のスタイルを決します。
- スクリーンリーダーが読み上げるテキストは `content` に。意味のあるテキストはマークアップに、仮想要素には装飾のみを。
- ユーティリティのクラスはカスケードレイヤーに属するため、レイヤーの外で `content` を指定したスタイルが優先されます。

## 関連項目

- [カスケードレイヤー](/ja/guide/colour/cascade-layers/)
