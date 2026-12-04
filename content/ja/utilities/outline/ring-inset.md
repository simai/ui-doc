---
title: "内側のリング"
description: "リングを要素の内側に移し、コンテナーのはみ出し処理で切り取られないようにします。"
---

# 内側のリング

`ring-inset` は[リング](/ja/utilities/outline/ring/)を要素の内側に描きます。`overflow-hidden` のコンテナー内にあるリスト項目、セル、タブなどでは、外側のリングは切り取られるため、内側のリングが適しています。

## 使用例

2 は、埋め込まれた領域で隠されたオーバーフロー状態で円環的に強調されています。領域の外側では端がカットされ、内側では完全に表示されます。

:::example {id="utilities/outline/ring-inset" label="ring-2 および ring-2 ring-inset"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`focus-visible:`、`focus:`、`hover:`。例：`focus-visible:ring-inset`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

`ring-inset` はリングの位置のみを変更します。厚さと色はクラス `ring-{n}` および `ring-{color}` で設定されます。状態プレフィックスにより、その状態のみでリングが内側に移動します。

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">項目</li>
</ul>
```

## 制限

- 内部リングは内側のマージン上に配置され、マージンのないコンテンツの端を覆す可能性があります。
- スクリーン幅のプレフィックスは存在しません。状態には `hover:`、`focus:`、`focus-visible:` があります。

## 関連項目

- [選択リング](/ja/utilities/outline/ring/)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
