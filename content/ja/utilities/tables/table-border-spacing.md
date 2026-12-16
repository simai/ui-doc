---
title: "テーブルの境界線とセル間隔"
description: "隣接するセルの境界線を一つに結合するか、それぞれ独立させて間隔を空けるかを指定します。"
---

# テーブルの境界線とセル間隔

クラス `border-collapse` および `border-separate` は、隣接するセルの境界線が一つの線に融合されるかどうかを定義し、 `border-spacing-*` はセル間の間隔（マージンスケール）を指定します。グリッド全体に線を適用するか、あるいはセルを間隔をもつプレートのように表示したい場合に使用します。

## 使用例

### 結合する境界線と分離する境界線

各セルには独自の枠があります。 `border-collapse` では隣接セルの枠が1本の線に統合され、 `border-separate` では各セルに独自の枠が残ります。

:::example {id="utilities/tables/table-border-spacing" label="border-collapse と border-separate"}
:::

### 間隔のスケール

スケールのセル間の間隔。各テーブルの下にクラスを設定します。

:::example {id="utilities/tables/table-border-spacing-scale" label="border-spacing スケール"}
:::

### 一軸だけ指定する

`border-spacing-x-*` は列と列の間隔を、`border-spacing-y-*` は行と行の間隔を広げます。

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x と border-spacing-y"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{値}` | `border-spacing: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{値}` | `border-spacing: var(--sf-space-{値}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{値}` | `border-spacing: 0 var(--sf-space-{値})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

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

インターバルは、分離境界モードでのみ動作するため、`border-spacing-*` は `border-separate` と共に設定されます。

```html
<table class="border-separate border-spacing-2">…</table>
```

ページにクラス [`table`](/ja/utilities/tables/tables-default-parameters/) を持つテーブルがある場合、そのページ上のすべての要素 `table` は `border-collapse: collapse` になります。 `border-separate` により、テーブルが分割モードに切り替わります。

インテリバルスケール — マージンと同じで、幅の大きい画面ではより大きく表示されます:

| クラス | `lg` 未満 | `lg` 以上 |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

値は `1rem = 16px` にて示される。

## 制限

- `border-spacing-x-*` は水平方向のインターバルを設定し、垂直方向をゼロにします。 `border-spacing-y-*` は逆です。そのため、`border-spacing-x-4 border-spacing-y-2` は加算されません：1つのクラスが有効になります。軸ごとの異なるインターバルに対応するには、`border-spacing` でそれぞれのルールを設定してください。
- 幅 `lg` の隣接する段差 `1/3` と `1/2`、 `2` と `3`、 `5` と `6` は同じ間隔をもつです。
- クラスはテーブルおよび `display: table` および `inline-table` の要素にのみ適用されます。
- これらのクラス群は画面幅や状態の接頭辞に対応していません。

## 関連項目

- [テーブルの境界線](/ja/utilities/tables/table-border/)
- [テーブルの既定値](/ja/utilities/tables/tables-default-parameters/)
- [テーブルのレイアウト](/ja/utilities/tables/table-layout/)
