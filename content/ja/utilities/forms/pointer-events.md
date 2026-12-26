---
title: "ポインターイベント"
description: "マウスやタッチの操作を背後の要素に通すか、要素自体が受け取るかを指定します。"
---

# ポインターイベント

クラス `pointer-events-none` および `pointer-events-auto` は性質 `pointer-events` を定義します：要素は、その下にある内容に対してタップ、マウスオーバー、タッチを無視するか、それらを自ら受け取るかのいずれかになります。ボタンやリンクの上に配置される装飾レイヤーに使用してください。

## 使用例

各ボタンの上に半透明なレイヤーがあります。マウスを合わせると、 `pointer-events-none` のレイヤーはマウスをボタンに伝え、 `pointer-events-auto` のレイヤーはそのマウスをキャッチします。

:::example {id="utilities/forms/pointer-events" label="ボタンの上に配置されるレイヤー"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

グラデーション、光沢、枠線などを重ねるときには、装飾レイヤーをポインター操作が通過できるようにします。背後のリンクやボタンを操作できるようにするためです。

```html
<div class="relative">
  <a href="/catalog/">カタログ</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` を継承します。そのブロック内で指標を1つの要素に再び設定するには、その要素に `pointer-events-auto` を設定します。

クラス名はCSSのプロパティを再現しています: `pointer-events-*`。 `pointer-event-none` および `pointer-event-auto` は以前の名前です。2027-01-01まで使用可能です。

## 制限

- クラスは要素を非表示にしません：Tabキーで移動したりEnterキーで操作したりできます。非表示のボタンには `disabled`、ブロックには `inert` を使用してください。
- 要素の `pointer-events-none` にはクラス `hover:` が適用されず、カーソルの外観 `cursor-*` が表示されません。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [カーソルの形](/ja/utilities/interactivity/cursor/)
- [タッチ操作](/ja/utilities/interactivity/touch-action/)
- [不透明度](/ja/utilities/filters/opacity/)
