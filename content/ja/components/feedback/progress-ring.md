---
title: "プログレスリング"
description: "コントロールと同じサイズのリングに、処理の完了割合を表示します。"
profile: reference
---

# プログレスリング

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

進行円は、0から100までの値を円の形で表示します。ツールバー、リストの行、アバターの周囲に表示されます。このコンポーネントはスタイルのみで構成されています。値はブロックに変数として設定されます。スクリプトは必要ありません。進行中のタスクでは、[進行円](/ja/smart/feedback/progress-ring/)をスマートコンポーネントとして使用できます。同じ構造のHTMLを生成し、値、役割、名前を自動で管理します。ページ内の長いタスクには[進行](/ja/components/feedback/progress-bar/)が適しています。

## サンプル

:::example {id="components/progress-ring/basic" label="パーセント付きリング"}
:::

## マークアップ

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="ファイルのアップロード"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` — ループのフレーム。値 — 変数 `--sf-progress-ring--value`、0 から 100 の数値。
- `sf-progress-ring-indicator` — 自作リング：ルートと埋め込まれた部分。スクリーン読み上げ用の役割、意味、名前。
- `sf-progress-ring-content` — メディアの中央：パーセントまたは画像。スクリーンリーダーに表示されないパーセントの値：値そのものが円を示している。パーセントの前に非断離スペースを挿入して記述する。「62 %」
- 4桁の値（「100％」）を `sf-progress-ring-content--long` でマークしてください。これはテキストのステップを1つ減らします。
- ページの値は、変数および `aria-valuenow` を変更します。

## バリエーション

### サイズ

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [リファレンス](#クラス)

アバターの階段ステップ：各ステップでは、同じサイズのアバターのフレームがリングを占め、アバターとサインボタンと同じ行に配置されます。中央のパーセントは `2` のサイズで表示されます。小さなステップでは中央は空で、値はリングの名前を示します。

:::example {id="components/progress-ring/sizes" label="サイズの6段階"}
:::

### ステータス

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [リファレンス](#クラス)

ステータスは、ステータス辞書から指定された色で埋められた部分を塗り、ステータスが存在しない場合はテーマの基本色で表示します。リングは値からステータスを出力しません。80％以上の閾値では「注意」がページに設定されます。

:::example {id="components/progress-ring/status" label="ステータスのない状態と5つのステータス"}
:::

## 状態

### 値は不明です

`sf-progress-ring--indeterminate` • [リファレンス](#クラス)

未知の割合が存在する間、スパイラルがルートを沿って移動します。`aria-valuenow`およびパーセントを中央から削除します。システム設定による移動の減少時には、スパイラルは移動せず、リングは均一に塗られたルートに固定されます。

:::example {id="components/progress-ring/indeterminate" label="レポートを作成します"}
:::

## 使い方

### 中央にアバター

アバターの周囲のリングは、割当を占用しているか、プロフィールが埋まっているかを示し、画像をずらさない。アバターはリングより1段階小さい（`sf-avatar--size-1` リング内 `2`）で、中央を正確に埋め、線まで2pxの間隔を保つ。既知の境界内で使用される値は、占有されている領域であって、タスクの進捗ではなく、役割（`meter`）と呼ぶ。 `progressbar`の代わりに。

:::example {id="components/progress-ring/avatar" label="アバターと使用中の場所"}
:::

## アクセシビリティ

- `sf-progress-ring-indicator` では `progressbar`（タスクの手）または `meter`（範囲内の値）、`aria-valuemin="0"`、`aria-valuemax="100"` および現在の `aria-valuenow` が指定されます。値が未定義の間は `aria-valuenow` は存在しません。
- 名前 — あなたの部分： `aria-label`（「ファイルのアップロード」）または `aria-labelledby`（表示されるサイン）。値は言葉で（「5つのうち3つ」）指定され、 `aria-valuetext` に設定されます。
- スクリーンリーダーに中間のパーセントは隠し、値が2度語られるのを防ぐです。`aria-hidden="true"`
- 終了またはエラーの場合は別途ご連絡ください。`role="status"`: スクリーンリーダーより値の変更を1つずつ発表していません。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-progress-ring` |
| 構成要素 | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| モディファイザー | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| サイズ | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-progress-ring`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-progress-ring-size` | リングのフレーム：変数が指定されていない場合のコントロールのサイズの高さです。 | `var(--sf-ui-1--control-height)`; サイズに応じて変化する |
| `--sf-progress-ring-line-width` | 線の太さ。0 でも設定可能です。 | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | ラインとその中央にあるものの間のギャップ。0を指定することも可能です。 | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | 埋め込まれた部分。ステータスは、この変数が定義されていない場合にその色を設定します。 | `var(--sf-primary)`; ステータスに応じて |
| `--sf-progress-ring-track-color` | 埋め込まれた部分のペイン。 | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | 中央でパーセント。 | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-progress-ring`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | 未設定。モディファイアによる設定例：`.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | 未設定。モディファイアによる設定例：`.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## 関連項目

- [進行円（スマートコンポーネント）](/ja/smart/feedback/progress-ring/)
- [プログレスバー](/ja/components/feedback/progress-bar/)
- [スピナー](/ja/components/feedback/spinner/)
- [アバター](/ja/components/content/avatars/)
