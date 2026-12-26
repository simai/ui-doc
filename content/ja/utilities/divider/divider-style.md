---
title: "区切り線のスタイル"
description: "隣り合う要素の区切り線を、実線、破線、点線、二重線から選びます。"
---

# 区切り線のスタイル

クラス `divider-{スタイル}` をコンテナーに適用し、[分離線の太さ](/ja/utilities/divider/divider-width/) の外観を設定します。項目間の線が点線、点々線、または二重線になる場合に使用します。 `divider-none` では線を非表示にします。

## 使用例

`divider-y-3 divider-outline`; 各項目の横にスタイルクラス。

:::example {id="utilities/divider/divider-style" label="セパレータスタイル"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | ライン |
| :--- | :--- |
| `divider-solid` | フルスタイル — デフォルトのスタイル |
| `divider-dashed` | 線の描画 |
| `divider-dotted` | ポイント |
| `divider-double` | 2行。太さがわかりやすい `divider-y-3` |
| `divider-none`, `divider-hidden` | ラインは存在しません |

`divider-none` リスト内の改行を削除する。たとえば、共通テンプレートからセパレータクラスを受け取ったネストされたリストにおいて。

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

各クラスには、 `divide-` に `divider-` と代用します。マークアップでは `divider-` を記述します。

## 制限

- `divider-hidden` が `!important` で定義され、他の線のスタイルを上書きします。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [区切り線の太さ](/ja/utilities/divider/divider-width/)
- [区切り線の色](/ja/utilities/divider/divider-color/)
- [枠線のスタイル](/ja/utilities/border/border-style/)
