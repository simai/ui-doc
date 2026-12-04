---
title: "ツールチップ"
description: "短いテキスト、補足説明、矢印を備えたツールチップを描画します。表示のタイミングと位置は呼び出し側で制御します。"
---

# ツールチップ

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

スライダーのつまみの値、数値の説明、キーボードショートカットなどを要素のそばに表示します。ツールチップ自身はポインターの位置を監視しません。[範囲スライダー](/ja/smart/forms/range-slider/)など、呼び出し側のコンポーネントが表示と配置を制御します。

ボタンやフィールドのホバー時とフォーカス時に表示する場合は、[クラスベースのツールチップ](/ja/components/overlays-media/tooltip/)を使います。

## サンプル

:::example {id="smart-components/tooltip/overview" label="ツールチップの表示例"}
:::

## マークアップ

表示するテキストを指定します。

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="変更を保存"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` は本文、`supporting-text` は補足説明やショートカットです。文は一、二文に収めます。同名のスロットを使うと文字列をマークアップに置き換えられます。`content` スロットは内容全体、`tail` スロットは矢印を置き換えます。

## バリエーション

### 外観

`appearance` • 既定値 `dark` • [属性](#属性)

既定の `dark` はコントラストの高い暗色の背景で、どの背景の上でも見分けやすくなります。`light` は境界線のない明るい背景で、暗色や有彩色の上に適していますが、明るい背景には溶け込みます。

:::example {id="smart-components/tooltip/appearance" label="明るい背景と暗い背景"}
:::

トリガーの大きさにかかわらず、文字サイズと行高は 12/16、内側の余白は縦 4 px、横 8 px です。旧属性 `size` は外観に影響しません。2027-01-01 までは `1/3` 以外の値が `SF.deprecations` に記録されます。

### 矢印の位置

`arrow` • 既定値 `none` • [属性](#属性)

矢印で対象の方向を示します。`bottom-center`、`bottom-inline-start`、`bottom-inline-end` は下辺、`top-center` は上辺中央、`inline-start` と `inline-end` は行の開始側と終了側に配置します。既定の `none` では表示されません。

:::example {id="smart-components/tooltip/arrow" label="矢印の位置"}
:::

## 動作

### 要素にツールチップを付ける

ホバーやフォーカスを受けてツールチップを表示するのはトリガー側です。[アイコンボタン](/ja/smart/actions/icon-buttons/#属性)では、`tooltip` 属性を指定するとマークアップを追加せずにボタンの名前を表示できます。独自のトリガーには[クラスベースのツールチップ](/ja/components/overlays-media/tooltip/)の `sf-tooltip` クラスを使い、`data-tooltip` と `aria-describedby` で関連付けます。

## アクセシビリティ

- ツールチップは要素の名前を補足します。アイコンボタンには `aria-label` で名前を付け、説明は `aria-describedby` で関連付けます。
- 表示を制御する側で、ツールチップに `role="tooltip"` を付け、その `id` をトリガーの `aria-describedby` に設定します。
- ツールチップはフォーカスを受けません。リンク、ボタン、入力欄を入れるには[ポップオーバー](/ja/smart/overlays/popover/)またはダイアログを使います。
- トリガーには `aria-expanded` や `aria-haspopup` を設定しません。ツールチップはユーザーが開閉して操作するポップアップとは異なります。
- 矢印は装飾であり、スクリーンリーダーからは隠されます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `appearance` | 文字列 | `dark` | `light`、`dark` | 暗色の反転背景か、浮き上がった明色の背景を選びます。 |
| `size` | 文字列 | `1/3` | `1/3`、`1/2`、`1`、`2`、`3` | 旧属性（C160 (3)、2027-01-01 まで）。外観は 12/16、余白 4 × 8 px で固定です。`1/3` 以外は `SF.deprecations` に記録されます。 |
| `arrow` | 文字列 | `none` | `none`、`top-center`、`bottom-center`、`inline-start`、`inline-end`、`bottom-inline-start`、`bottom-inline-end` | 矢印を配置する論理方向。 |
| `text` | 文字列 | 空 | — | 短い本文。 |
| `supporting-text` | 文字列 | 空 | — | 任意の補足説明。 |
| `shortcut` | 文字列 | 空 | — | `mod+b`、`shift+/` などのショートカット。ラベルの後に kbd コンポーネントの控えめなキートップで表示します。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tooltip>`、契約 `smart.tooltip`、バージョン `1.5.5` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | リリース済み。製品で使用されています。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ツールチップとして読み上げられ、名前は自動で設定されます。Esc で閉じてもフォーカスは移動しません。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tooltip` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tooltip` |

## 関連項目

- [クラスベースのツールチップ](/ja/components/overlays-media/tooltip/) — ホバーとフォーカスで開くツールチップ。
- [ポップオーバー](/ja/smart/overlays/popover/) — 操作できる内容を持つポップアップパネル。
