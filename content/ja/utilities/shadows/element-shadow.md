---
title: "ボックスシャドウ"
description: "ページに置く要素、浮き上がった要素、ポップアップ、ウィンドウに、それぞれ対応する影を設定します。"
---

# ボックスシャドウ

クラス `shadow-{場所}` は、要素に4つの場所のいずれかの陰を設定します：ページ上、浮上、ポップアップ、ウィンドウ。陰だけが必要な場合に使用してください。要素がページの上に浮上する場合は、その場所の背景も追加してください： `bg-surface-popup shadow-overlay`（参照：[背景](/ja/guide/colour/surfaces/)）。

## 使用例

### 影を使う四つの場面

各サンプルの横に、シャドウクラスがあります。サイトのテーマを切り替えます：暗いテーマでは、シャドウが短く、その場所は表面を表示します。

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### ホバー

`hover:` プレフィックスで陰影がマウスオーバー時に変化します。カードにマウスを合わせると、カードがわずかに上昇します。

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:shadow-flat`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-ring-shadow` | テーマで指定 |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## 使い方

| クラス | 配置 | 適用先 |
| :--- | :--- | :--- |
| `shadow-flat` | ページ上では | 陰を削る。要素の端 — 線 `--sf-outline-variant` |
| `shadow-raised` | 引き上げられた | ポインターの上に表示されるカードリンク、スクロール時のヘッダー、ハンドル、ステッカー |
| `shadow-overlay` | ポップアップ | メニュー、ポップアップリスト、ポップアップ、ヒント、通知 |
| `shadow-modal` | ウィンドウ | 暗転の上にダイアログとスライド表示 |

各クラスは、テーマの2つの色から陰影を描きます：短いキーフォーム `--sf-shadow-key-color` と広いブレンド `--sf-shadow-ambient-color`。シフトとブレンドはサイズスケールの段階です。値と、どのコンポーネントがどこに位置するかは、[表面と陰影](/ja/guide/colour/elevation/)のガイドに記載されています。

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## 制限

- 濃いテーマでは影が散逸せず、僅かなキーワードだけが残る。展開されたパネルにはスペースを確保してください — `bg-surface-popup shadow-overlay`: 濃いテーマでは、その場所は明るく見える表面を示す。
- シャドウと[リング](/ja/utilities/outline/ring/)は1つのプロパティです：CSSで後から指定された値がその要素に残されます。`box-shadow`
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [背景色](/ja/utilities/background/background-color/)
- [ドロップシャドウ](/ja/utilities/shadows/drop-shadow/)
- [サーフェスと影](/ja/guide/colour/elevation/)
