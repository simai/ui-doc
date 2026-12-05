---
title: "ボタングループ"
description: "関連するボタンを共通の外枠にまとめます。"
profile: reference
---

# ボタングループ

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

グループは、関連するボタンを1つのコンパクトな要素にまとめるものです。隣接する境界は融合され、外部の角はボタンの円角を維持します。1つのオブジェクトに対して類似した操作を行う場合に使用してください。複数の値の中から1つを選択するには、[スマートコンポーネント セグメントスイッチ](/ja/smart/actions/segmented/)を使用してください：ボタンまたは内蔵のトラック付きラベルで。

## サンプル

:::example {id="components/button-group/overview" label="ボタングループ"}
:::

## マークアップ

最小の構造は上記の例で示されている: コンテナー `<div class="sf-button-group">` および直接の子要素 [ボタン](/ja/components/actions/buttons/) `sf-button`。

- ボタンはコンテナーの直接の子要素として配置されます。グループはそのボタンのみを結合します。サイン付きボタン `sf-icon-button` は、ラベル付きボタンと同じように結合されます。
- コンテナーにアクセス可能な名前が必要です — `aria-label` または `aria-labelledby`。 ロール `group` は、ロールが存在しない場合、コンポーネントスクリプトが自動で設定します。
- スクリプトは、ボタンにセグメントクラス `segment-start`、`segment-middle`、`segment-end` を順番に割り当て、ボタンの追加または削除時にそのクラスを自動で更新します。クラスを手動で指定する必要はありません。
- すべてのグループ内のボタンは、同じサイズとデザインを共有します。グループ全体は1つの境界を持ち、すべてのボタンの周囲に細い灰色の枠線が描かれ、ボタンの境界部分には1本の線が描かれます。ボタンの外観は、その色だけが変更されます。したがって、透過的なボタンは、枠線を持つボタンのように見えます。
- メニューを表示するボタンは、グループではなく、[分離されたボタン](/ja/components/actions/buttons/#メニュー付きボタン)で実装します。

## バリエーション

### 方向

デフォルトではボタンは1行に並べられます。コンテナーに属性 `data-orientation="vertical"` を設定すると、ボタンは縦に並び、グループ全体の幅を確保し、1つの外側の境界を維持します。縦並びのグループは、狭いサイドバーに適しています。属性 `aria-orientation="vertical"` もスクリプトが認識しますが、その値は `data-orientation` に自動的に転送されます。

:::example {id="components/button-group/orientation" label="方向"}
:::

### アイコンボタン

グループは、アイコンボタンを結合します。フォーマットパネルを構成します。接合部では1本の線で接続され、内部の角は直角で、外部ではボタンの円弧で接続されます。1つのグループに、アイコンボタンとテキストラベルボタンを同じサイズで混在させることも可能です。

:::example {id="components/button-group/icon-buttons" label="グループ内のアイコンボタン"}
:::

### 幅で収まらない

コンテナーの幅よりもグループが広い場合、グループは全体の幅にわたって縦に並び、縦の線で表示されます。縦の境界線は、全体の境界と接合点で1本の線で描かれます。スペースが再び確保された場合、グループは横並びに戻ります。グループは横にスクロールされません。指定された `data-orientation` スクリプトでグループの並びを変更しません。

グループを1行に保つために、そのグループに `overflow="more"`: 暫定的に収まらないボタンは、同じサイズおよび外観の「さらに」（⋯）セグメントに移動します。このセグメントは、移動したボタンのアイコンと名前を表示するメニューを開きます。メニュー内の項目をクリックすると、そのボタンが再び表示されます。移動は末端から行われます。順序はボタンに属性 `priority` を設定することで決定されます： `priority="1"` は最も重要で、値が大きいほど先に移動し、属性が設定されていないボタンは最初に移動します。 `priority="pin"` は決して移動しません。メインボタンおよび押されたボタンも行に残ります。移動したボタンにはスクリプトがクラス `sf-button-group-out` を自動的に設定します。手動で記述する必要はありません。

:::example {id="components/button-group/overflow" label="狭いコンテナー：縦に並べ、「もっと」"}
:::

## 状態

### 押されたボタン

`aria-pressed="true"` またはクラス `active` のボタンは、隣接要素の上に浮かび上がります。その境界は、グループの共通境界の上に描かれます。`aria-pressed` は、実際にスイッチとして機能するボタンにのみ設定します。このボタンは、他の要素とは関係なく独自にパラメータをオン・オフできます。例外は、テーマ選択用のボタン `sf-theme-button` クラス `data-theme` のグループです。このグループでは、Frameworkが `aria-pressed` で設定します。選択されたモードのボタンが押された状態（[テーマ](/ja/components/tools/theme/) 参照）です。

:::example {id="components/button-group/state-pressed" label="ボタン式スイッチのグループ"}
:::

### フォーカス

Tabキーでフォーカスリングを移動させると、フォーカスリングは現在のボタンの内部に描画され、全体の境界線の上に配置されるため、隣接するセグメントがそのリングを切り詰めない。マウスでクリックするとリングは表示されない。例では、フォーカスは `focus-visible` クラスで示され、CSSは `:focus-visible` クラスと同様にそのクラスを読み取る。

:::example {id="components/button-group/state-focus" label="フォーカス中のグループボタン"}
:::

## アクセシビリティ

- `group` ロールとアクセシブルな名前をコンテナーに指定すると、関連するボタンのまとまりであることが伝わります。
- 各ボタンは別々のTabポイントとして残り、本来の動作を維持します。グループはクリックを取得しません。
- 複数の値の中から1つを選択する場合、手動でラジオセマンティクを組み立てないでください。Smart Button Group は `radiogroup` を生成し、1つのTabポイントで管理します。ロール `toolbar` は、完全なキーボード操作モデルを備えた実際のツールバーにのみ設定してください。
- `aria-orientation` スクリプトは、その機能をサポートする役割のみを残します（`toolbar`、`radiogroup`、`tablist`、`menu`、`listbox`、`tree`）。役割 `group` に対してはそのスクリプトを削除します。
- 右から左へ書くとき、セグメントの外角および境界が鏡像対称になるです。

## JavaScript

コンポーネントのスクリプトは、ページロード時にグループ `.sf-button-group` を検出し、ロール、方向、セグメントクラスを設定し、グループの構成変更を監視します。以降に挿入されたマークアップに対しては、2つの機能を提供します。

- `SF.ButtonGroup.init(target)` — `target` 内のすべてのグループを接続し、そのグループである場合、 `target` も接続します（デフォルトで `document`）。
- `SF.ButtonGroup.sync(group)` — 1回、グループの役割、方向性、セグメントを再計算します。

コンポーネントがイベントを送信しません。オブジェクト `SF.ButtonGroup` は、コンポーネントスクリプトと共に出現します。Loaderは `.sf-button-group` を検出するとそのオブジェクトを接続します。 `SF.Loader` は `window` で `sf-loader-init` イベントに出現し、 `SF.Loader.ready('ButtonGroup', callback)` はコンポーネントが登録された際に関数を呼び出します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-button-group` |
| 構成要素 | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| モディファイザー | `sf-button-group--invalid` |

同じスタイルシートには[セグメント切り替え](/ja/smart/actions/segmented/#開発者向けの補足)のトラック用クラスも含まれます。次のクラスは `sf-segmented` が設定するもので、ボタングループの設定には使用しません。`sf-button-group--backdrop-color`、`sf-button-group--backdrop-media`、`sf-button-group--folded`、`sf-button-group--full-width`、`sf-button-group--on-surface`、`sf-button-group--plate-raised`、`sf-button-group--primary`、`sf-button-group--radius-default`、`sf-button-group--radius-rounded`、`sf-button-group--radius-square`、`sf-button-group--secondary`、`sf-button-group--segmented`、`sf-button-group--size-1/2`、`sf-button-group--size-1/3`、`sf-button-group--size-2`、`sf-button-group--size-3`、`sf-button-group-count`、`sf-button-group-icon-only`、`sf-button-group-label--hidden`、`sf-button-group-narrow`、`sf-button-group-plate`、`sf-button-group-segment`。

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-button-group`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-button-group-background-color` | 穏やかな状態でのセグメント構造の歩道塗装。 | `var(--sf-surface-container)`; タイプに応じて |
| `--sf-button-group-padding` | セグメントタイプの外側マージンはすべての方向に設定され、セグメント間の間隔を意味します。パッドのカーブは中心に保たれます。 | `var(--sf-a4)`; タイプやサイズに応じて |
| `--sf-button-group-radius` | トラックの角丸の半径。既定では隣接するボタンと同じシステムの半径を使います。セグメントと選択インジケーターの半径は、角が同心になるように、トラックの半径から内側の余白を引いた値です。ただし、最小値は `a2` です。`radius` 属性を指定すると、その値が優先されます。 | `var(--sf-button-radius, var(--sf-radius--ui))`; タイプやサイズによって異なります |
| `--sf-button-group-color` | 選択されていないセグメントのサインとアイコンの色は、落ち着いた状態で表示されます。マウスオーバー、クリック、非利用状態ではその色は変更されません。 | `var(--sf-on-surface-container-variant)`; タイプに応じて |
| `--sf-button-group-plate-background-color` | 選択されたセグメントに合わせたパラスの塗りつぶし。非表示性はそのままである。 | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`; サイズや構成により異なります |
| `--sf-button-group-plate-color` | 選択されたセグメントのサイン、アイコン、および数値の色。 | `var(--sf-place--on-plate, var(--sf-on-surface))`; サイズや構成により異なる |
| `--sf-button-group-count-color` | 選択されないセグメントの数字の色。選択されたものはプレートのコンテンツの色を採用します。 | `currentColor`; タイプに応じて |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-button-group`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-button-group--count-gap` | 未設定。モディファイアによる設定例：`.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | 未設定。モディファイアによる設定例： `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | 未設定。モディファイアによる設定例：`.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | 未設定。モディファイアによる設定例： `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | 未設定。モディファイアによる設定例： `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | 未設定。モディファイアによる設定例：`.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | 未設定。モディファイアによる設定例：`.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | 未設定。モディファイアによる設定例： `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | 未設定。モディファイアによる設定例：`.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | 未設定。モディファイアによる設定例：`.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | 未設定。モディファイアによる設定例：`.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## 関連項目

- [ボタン](/ja/components/actions/buttons/)
- [セグメントスイッチ — スマートコンポーネント](/ja/smart/actions/segmented/)
