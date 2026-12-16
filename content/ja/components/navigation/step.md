---
title: "ステップ"
description: "順番に進む工程と、利用者が現在いる位置を示します。"
profile: reference
---

# ステップ

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

ステップは注文、公開、初期設定など、利用者が順に進める作業で完了済み・現在・今後の工程を示します。順序が決まった 3 工程以上の作業に適しています。順序のないセクションには[タブ](/ja/components/navigation/tabs/)を使います。「1. 設定を開く、2. ボタンを押す」のように読むための[手順](/ja/components/content/procedure/)には専用のコンポーネントがあります。番号の外観は似ていますが、`sf-steps` で組み立てる必要はありません。

## サンプル

:::example {id="components/step/overview" label="注文の手順"}
:::

## マークアップ

スマートコンポーネント [`sf-steps`](/ja/smart/navigation/steps/) がステップを描画します。クラスを使う場合は、サーバー側で同じマークアップを出力します。`sf-steps` 内にリスト `ol.sf-steps-container` を置き、各ステップ `li.sf-step` に `sf-step-body` を配置します。その中にマーカー `sf-step-marker` と本体 `sf-step-content` を置き、ラベルを `sf-step-container` に入れます。

- ルート `sf-steps` はメタラベル（`sf-steps--marker-number` または `sf-steps--marker-dot`）およびキーボードレイアウト（`sf-steps--layout-row`、`-column` または `-count`）を保持します。
- リスト — `ol` で `role="list"` および `aria-label` でプロセスの名前。
- ステップは状態 `sf-step--state-<語>` を持つ。現在のステップ以前のステップは `sf-step--passed`：その次の線はターン色で描かれる。現在のステップは `aria-current="step"`。
- ステップ間の線は、各ステップが自身で描きます。別々の分離線は存在しません。
- 装飾用マーク（`aria-hidden="true"`）、状態語は `sr-only` 内のキャッチコピーに再び出現します。

## バリエーション

### ステップの状態

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [リファレンス](#クラス)

状態は色だけではなく、ラベルの形状からも確認できます。完了したステップはチェックマーク付きの塗りつぶし、現在進行中のステップはギャップを介して円を描いた塗りつぶし、次のステップは空の輪郭、エラーはエラー色と「！」、スキップしたステップは点線です。実行中のステップは、ラベルにロードインジケータを表示します。このインジケータはスマートコンポーネントが描画します。ラインは現在のステップまでメインカラーで2pxの線、その以降は細い線です。

:::example {id="components/step/stages" label="進んだ、スキップ、エラー、現在、次"}
:::

### ラベル

`sf-steps--marker-number`, `sf-steps--marker-dot` • [リファレンス](#クラス)

デフォルトではステップが番号付きです。点（・）はシンプルなステータスと密集したカード用です。フォームも同じです：塗りつぶし、塗りつぶし＋リング、空。

:::example {id="components/step/markers" label="番号およびポイント"}
:::

### レイアウト

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [リファレンス](#クラス)

文字列 — 3〜6つの短いステップ用。カラムは、2行目（サブタイトル）に日付、時間、エラーの原因を表示します `sf-step-text`: ステップ2から5まで（配達）のステップを示す「カウント」レイアウトは、ボトルネック領域の進行バーの上に表示され、スマートコンポーネントは幅に応じて自動的にレイアウトを選択します `layout="auto"`.

:::example {id="components/step/state-current" label="2行目の列"}
:::

件数表示では、ルートのリスト上部に `sf-steps-count` を配置します。中の `sf-steps-count-line` に「4 ステップ中 2 ·」のような現在位置とステップ名を表示し、その下に段階 1/3 の[プログレスバー](/ja/components/feedback/progress-bar/)を置きます。この表示ではステップ一覧は隠れます。

:::example {id="components/step/count" label="4つのステップ中の2つ目"}
:::

### サイズ

`sf-steps--size-1/2`, `sf-step--size-1/2` • [リファレンス](#クラス)

サイズ 1 — デフォルト。マーク 24px。 `1/2` — 狭いパネルまたは密集した画面向け：マーク 20px、小文字。マークはその段階のテキスト行に等しいため、コンパクトな密度やスマートフォンでサイズ 1 のマークも 20px。ルート要素および各段階にクラスを設定します。

:::example {id="components/step/sizes" label="サイズ 1/2 および 1"}
:::

## 状態

### 無効状態

`sf-step--disabled` ステップを弱める。`aria-disabled="true"` を追加してください。

:::example {id="components/step/state-disabled" label="アクセスできないステップ"}
:::

### ステップへ進む

逆に進めるステップは、ネイティブのボタン `button.sf-step-body.sf-step-control` です。マウスでホバーするとハイライトされ、キーボードでフォーカスリングが付与されます。現在のステップはボタンで選択できません。

:::example {id="components/step/state-focus" label="進んだステップ — ボタン"}
:::

## アクセシビリティ

- ステップ — `ol` で指定された `aria-label` の順序付きリスト。現在のステップ — `aria-current="step"`。
- 状態は、記号 `sr-only` 内部の表現を繰り返します。ラベルのメタ情報はそのことを伝えません。
- ステップはスクリーンのヘッダーおよび「戻る」および「次へ」ボタンを補完するものであり、そのいずれかを置き換えるものではないです。
- キーボードでステップを選択し、イベント `sf-steps-change` を発生させることでスマートコンポーネント `sf-steps` を生成します。

## クラス

**`sf-steps`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-steps` |
| 構成要素 | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| モディファイザー | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| サイズ | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-step` |
| 構成要素 | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| モディファイザー | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| サイズ | `sf-step--size-1`, `sf-step--size-1/2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-steps`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-steps-gap` | 行内の2つのステップ間の間隔：次のマーカーまでに線が終了する距離は、ラベル後のステップ間の間隔と同じです。 | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | 現在のステップの後に2つのステップ分離した位置。 | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | ラベルおよびステップ番号の前にまたはスキップされたもの。 | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | 空のマーカーの境界（前進またはスキップ）。 | `var(--sf-outline)` |
| `--sf-steps-step-radius` | ステップマーカーの角の半径です。 | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | 現在のステップを示すマーカー（2pxの間隔で2px）。 | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | ターンの色：進んだステップと現在のステップのマーキングおよび現在のステップまでの線。 | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### 内部構造

その他の変数はコンポーネントの内部接続回路です。モディファイアが値を設定し、その一部は値を読み取ります。その名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-steps`, `.sf-step`）。その変数にはモディファイアが独自に値を設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | 未設定。モディファイアによる設定例：`.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## 関連項目

- [タブ](/ja/components/navigation/tabs/)
- [ステップ — スマートコンポーネント/ru/smart/navigation/steps/](/ja/smart/navigation/steps/)
