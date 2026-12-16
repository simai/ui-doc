---
title: "外観"
description: "設定、テンプレート、新しいコンポーネントによる外観の変更、ページから指定できる公開 CSS 変数とクラス、状態別の変数、複合コンポーネント内の変数の階層を説明します。"
---

# 外観

コンポーネントの外観は、設定、テンプレート、独自のコンポーネントの三つの方法で変更できます。変更内容に合わせて方法を選びます。このページでは公開 CSS 変数とクラス、状態ごとの変数、複合コンポーネントを通じて値を渡す仕組みを説明します。

## 設定、テンプレート、新しいコンポーネント

| 何が変わるか | 変更に使うもの |
|:---|:---|
| 色、サイズ、密度、丸み、マーク | **設定** 同じテンプレートで |
| 同じ部分の配置または、その部分を描くコンポーネント；インターフェースは同じです | **テンプレート** |
| ホストのインターフェースまたはポート | **新しいコンポーネント** で名前を指定する |

テンプレートは配置に基づいて — `rows`, `cards`, `rail` — と呼び、製品によっては呼びません。例 `sf-record-list` では、そのタグは提供セットに含まれていません。

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## ページから変更できるスタイル

コンポーネントは、外部から変更可能であるプロパティの種類を宣言します。

- `css-variables` — **必須**：5～10のオープン変数。それぞれのタイプと、その変数が表す状態。
- `parts` は任意で、ページ側から指定できるクラスを記述します。コンポーネントは通常の DOM に描画するので、`::part` ではなく CSS クラスを使用します。

この供給されたスイッチで宣言されています: `sf-switch`

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

その他は内部処理に属します。ページコンポーネントの内部クラスに直接アクセスすることはできません。テンプレートの変更があるたびに破綻します。

## 状態別の CSS 変数

- ページで見える状態を変更できる各状態は、その状態を表現する公開変数を持ちます。たとえば `--sf-switch-checked-background-color` です。
- スタイルルールは、開かれた変数の状態を読み、トークンの役割がその変数の備えとして機能します — たった一つのトークンではありえません。

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- ビューが分岐する状態はホストで反映され、 `host-states` で宣言されます — 参照: [マーキングとテンプレート](/ja/guide/smart-components/markup/)
- コードが読み取る変数は、形式 `--sf-<タグ>-<名前>` で、備え付け値が設定されています。 `css-variables` で宣言されていない場合、チェックは行われません。

## 変数の階層

変数は「テーマ → 外側の複合コンポーネント → 入れ子の複合コンポーネント → 部品」の四つの階層で設定できます。最も近い値が優先され、ある部品で指定した値は、同じタグを持つ隣の部品には影響しません。

```css
/* テーマ全体 */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* 個別の構成 */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* ロールで指定した構成内のパーツ */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## 複合コンポーネントを通じて変数を渡す

複合コンポーネントは、内部の部品のどの変数を外部に公開するか宣言します。ページ側では複合コンポーネントのホストか、ロールで絞り込んだ部品（`[data-sf-role=gift]`）に変数を設定します。ポータルから描画されるレイヤーには、ホストが公開した変数の計算済みの値を引き継ぎます。

## 関連項目

- [マークアップとテンプレート](/ja/guide/smart-components/markup/)：マークアップから参照できる状態。
- [命名と共通用語](/ja/guide/smart-components/names/)：タグ名に外観を含めない理由。
- [ウィンドウとパネル](/ja/guide/smart-components/layers/)：ポータルを経由して描画するレイヤー。
