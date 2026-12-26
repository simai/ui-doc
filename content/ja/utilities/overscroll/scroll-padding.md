---
title: "スクロールパディング"
description: "スクロール先を領域の端から内側にずらし、固定ヘッダーの高さやフィード端の余白を確保します。"
---

# スクロールパディング

クラス `scroll-p*` は `scroll-padding` を定義します — スクロール領域内のフィールドで、ブラウザーが要素にスクロールする際に参照するものです。アンカー付きリンク、 `scrollIntoView` またはスクロールのバインディングを通じて使用されます。すべての要素に同時にギャップが必要な場合、コンテナーに適用してください。たとえば、ページの固定されたヘッダーの下にギャップを設ける場合です。

## 使用例

両方のトラックを横にスクロールします。クラスが存在しない場合、カードはトラックの端に密着します。 `scroll-p-inline-start-4` がある場合、行の最初にフィールドが表示されます。

:::example {id="utilities/overscroll/scroll-padding" label="テールの端にバインドされる場所"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `scroll-p-{値}` | `scroll-padding: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{値}` | `scroll-padding-top: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{値}` | `scroll-padding-inline-end: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{値}` | `scroll-padding-bottom: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{値}` | `scroll-padding-inline-start: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{値}` | `scroll-padding-inline-end: var(--sf-space-{値}); scroll-padding-inline-start: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{値}` | `scroll-padding-top: var(--sf-space-{値}); scroll-padding-bottom: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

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
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-space-1\/4)`。

## 使い方

### コンテナーに付ける余白と要素に付ける余白

`scroll-padding` スクロール領域に適用し、その中のすべての要素に対して効果があります。[スクロール外側のマージン](/ja/utilities/overscroll/scroll-margin/)は別々の要素に設定します。固定ヘッダーを持つページでは、ルート要素に1つのクラスを適用する方が簡単です。

```html
<html class="scroll-p-top-8">
```

### 辺とスケール

| テンプレート | 側面 |
| :--- | :--- |
| `scroll-p-{値}` | すべての側面 |
| `scroll-p-top-{値}`, `scroll-p-bottom-{値}` | 上から、下から |
| `scroll-p-y-{値}` | 上と下 |
| `scroll-p-inline-start-{値}`, `scroll-p-inline-end-{値}` | 行の始めと終わりに |
| `scroll-p-x-{値}` | 行の始めと終わりに |

名前は通常の余白のように構成されています `p-*`。短い `scroll-pt-*`、`scroll-pb-*`、`scroll-py-*`、`scroll-pl-*`、`scroll-pr-*`、`scroll-px-*` は元のスケールの名前であり、2027-01-01まで使用されます。

メインスケール — 余白のステップ `0`、`1/4`、`1/3`、`1/2`、`1`…`8`（トークン `--sf-space-*`、ワイドスクリーンでは大きくなります）。拡張スケール — レイアウトトークン `a0`…`i9` で正確な値を指定、負のクラスも含む `-scroll-p-*`。その行の側面は `scroll-p-inline-start-*` と `scroll-p-inline-end-*` と呼ばれます。その中で `scroll-py-*` および `scroll-px-*` のクラスは存在しません。

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## 制限

- `scroll-p-inline-start-*` および `scroll-p-inline-end-*` は論理的側面（`scroll-padding-inline-start` および `-end`）を定義します。左から右への書き方では、その位置が入れ替わります。
- スクロールで要素に近づいた際にのみ動作します。コンテンツの展開には影響を与えません。ブロック内のフィールドについては、[内側のマージン](/ja/utilities/indents/padding/)を使用します。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [スクロールマージン](/ja/utilities/overscroll/scroll-margin/)
- [スクロールスナップの種類](/ja/utilities/overscroll/scroll-snap-type/)
