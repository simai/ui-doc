---
title: "段間の余白"
description: "余白のスケールを使って段と段の間隔を指定します。"
---

# 段間の余白

`col-gap-*` は余白スケール（`--sf-space-*`）を使って `column-gap` を指定します。段組み（[`layout-col-*`](/ja/utilities/layout-break/column/)）の段間、またはグリッドやフレックスの列間を空ける場合に使います。

## 使用例

### スケール

3つのカラムで異なる間隔。点線はカラム間の区切りを例示するもので、サンプルの上に表示されるラベルは間隔のクラスです。

:::example {id="utilities/layout-break/column-gap" label="中間柱間間隔スケール"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:col-gap-0`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 幅 lg 以上： var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 幅 lg 以上： var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 幅 lg 以上： 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 幅 lg 以上： var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 幅 lg 以上： var(--sf-e0)` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-space-1\/4)`。

## 使い方

### 複数段に組んだ文章

```html
<div class="layout-col-2 col-gap-4">
  <!-- 段落 -->
</div>
```

### グリッドとフレックス

`col-gap-*` はカラム間の距離のみを変更します。行間の距離は `row-gap-*` または全体の `gap-*` で設定されます。ある条件において `col-gap-*` は全体の `gap-*` を明確にします。 `gap-8 col-gap-2` では行は `8` のステップで、カラムは `2` のステップで区切られます。

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- グリッドアイテム -->
</div>
```

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- 段落 -->
</div>
```

## 制限

- ユーティリティの列間の線を描画しません。
- 状態のプレフィックスは存在しません。

## 関連項目

- [段組み](/ja/utilities/layout-break/column/)
- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
