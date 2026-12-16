---
title: "セグメント切り替え"
description: "レポートの期間、一覧の表示、フィルター、テーマなど、複数の候補から一つを選びます。トラックまたは連結ボタンで表示できます。"
---

# セグメント切り替え

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

レポート期間、一覧の形式、フィルター、テーマなどから一つを選び、その場で反映します。既定はトラック上の選択項目にプレートを置く形式です。連結ボタンでは選択項目の背景を塗ります。選択、キーボード、イベント、フォームの扱いは共通です。

同時に組み合わせて押せる独立した操作は[ボタングループ](/ja/smart/actions/buttons/#ボタングループ)、静的なマークアップは[ボタングループの CSS クラス](/ja/components/actions/button-group/)を使います。

## 使用例

:::example {id="smart-components/button-group/overview" label="タスク一覧の表示" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="レポート期間"}
:::

グループ名、候補、選択値を指定します。appearance を省略するとトラック、`appearance="buttons"` は連結ボタンになります。

```html
<sf-segmented aria-label="レポートの期間" value="week"
  items="day::日|week::週|month::月"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="レポートの期間" value="week"
  items="day::日|week::週|month::月"></sf-segmented>
```

value がなければどの項目も選択状態にしません。

## 適している用途

- **2～5 個から一つ選ぶとき**。期間、ビュー、モード、フィルターなど、選択ですぐページが変わります。
- **操作の目立ち方**。主な選択なら連結ボタン、主操作のそばの補助的な選択ならトラックが適しています。
- **短いラベル**。長い候補や多数の選択肢には[ドロップダウン](/ja/smart/navigation/dropdown/)または[ラジオボタン](/ja/smart/forms/radio/)を使います。
- **表示パネルの切り替え**には[タブ](/ja/smart/navigation/tabs/)を使います。
- **独立した操作**は[ボタングループ](/ja/smart/actions/buttons/#ボタングループ)にまとめます。
- **ボタン一つ分の場所**で速度や順序などを順送りするには[値を循環するボタン](/ja/smart/actions/buttons/#複数の値を順に切り替える)を使います。

## よくある使い方

### テーマの切り替え

`theme-switch` • [属性の一覧](#属性)

システム設定、ライト、ダークの 3 種類をアイコンだけで選べる組み込みの切り替えです。

:::example {id="smart-components/segmented/theme-switch" label="テーマの切り替え" preview=sandbox log_console=true log_open=false}
:::

この例のテーマはドキュメントサイトが固定しているため、選択も change も変化しません。自分のページでは選ぶとすぐテーマに反映します。

items は不要です。名前と各項目のラベルはページ言語に従います。選んだテーマを記憶し、変更後に change を送ります。システム設定を選んだ場合、OS がダークでも選択位置はシステム設定のままです。ページの別の場所でのテーマ変更にも追従します。

一つのボタンで順番に切り替える場合は[ボタン](/ja/smart/actions/buttons/#複数の値を順に切り替える)または[アイコンボタン](/ja/smart/actions/icon-buttons/#複数の値を順に切り替える)の theme-cycle を使います。

### ヘッダーで二つの言語を選ぶ

候補が二つなら両方を見せてワンクリックで選べます。例ではヘッダーのナビゲーションも選択言語に合わせて切り替わります。

:::example {id="smart-components/segmented/language" label="ヘッダーで JA と EN を選択" preview=sandbox log_console=true log_open=false}
:::

JA、EN のようなコードは短く、現在のページ言語に左右されません。ページが change を受けて SF.language.use(value) を呼び、文書の lang を設定します。

### 項目に件数を表示

`items` の `count`・[属性の一覧](#属性)

ラベルの後ろに件数を添えると、各フィルターに該当するレコード数が分かります。

:::example {id="smart-components/segmented/counts" label="件数付きのフィルター" preview=sandbox log_console=true log_open=false}
:::

件数は読み上げ名と event.detail.item に含まれます。items を JSON 配列で指定する場合に使えます。

## 外観

[ボタンの外観](/ja/smart/actions/buttons/#外観)と同じく、形式、色、サイズ、輪郭を別々の属性で指定できます。

### 表示形式

`appearance` • 既定値 `track` • [属性の一覧](#属性)

外観だけを選びます。選択やキーボード操作の動作は共通です。

:::example {id="smart-components/button-group/appearance" label="二つの表示形式" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `track` | 選択項目の下にプレートを置く控えめな標準表示。 |
| `buttons` | 枠線を共有するボタン。選択項目を塗り、他のボタンの隣でも目立たせます。 |

### 色

`scheme` • 既定値 `primary` • [属性の一覧](#属性)

ボタンでは選択したボタン、トラックでは選択プレートの色を指定します。

:::example {id="smart-components/button-group/scheme" label="配色の比較" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `primary` | 近くに主操作がなく、選択を目立たせる場合。 |
| `secondary` | 主操作の隣で控えめに見せる場合。track 専用。 |
| `on-surface` | プロジェクトのアクセント色を使わない中立色。 |

### 選択プレート

`plate`・既定は `raised`・トラックのみ・[属性の一覧](#属性)

選択位置を、浮き上がった面または色付きの背景で示します。

:::example {id="smart-components/segmented/plate" label="プレートの形と色" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `raised` | 影付きの中立色。アクセント色を主操作に残す既定の表示。 |
| `scheme` | scheme の色を使うプレート。同じ画面で一つの切り替えを強調するとき。 |

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

周囲の入力欄やボタンと同じサイズ段階で揃えます。

:::example {id="smart-components/button-group/sizes" label="サイズ段階" preview=inline}
:::

トラックの外側の高さは同じ段階のボタンと一致します。内側の各項目は一段階小さく、差をトラックの余白に使います。

:::example {id="smart-components/segmented/sizes" label="ボタンとトラックの高さ" preview=inline}
:::

### 高さ

`height` • 既定値 `default` • [属性の一覧](#属性)

[ボタン](/ja/smart/actions/buttons/)と同様に low、default、high、highest を指定できます。文字とアイコンの大きさを保ったまま高さと横の余白が変わり、同じ設定のボタンと揃います。

:::example {id="smart-components/segmented/height" label="四つの高さ" preview=inline}
:::

### 密度

`data-sf-density`・[表示密度](/ja/guide/size-and-type/density/)

画面やパネルに `data-sf-density="compact"` を付けると、ボタン・入力欄とともに一段階小さくなります。この部品専用の密度属性はありません。

:::example {id="smart-components/segmented/density" label="標準密度とコンパクト" preview=inline}
:::

### 角丸

`radius` • [属性の一覧](#属性)

外側の角は既定でコントロールと共通の丸みです。square は直角、rounded は両端を丸くします。

:::example {id="smart-components/button-group/radius" label="連結ボタンの角丸" preview=inline}
:::

トラックとプレートの丸みは同心になります。square なら両方が四角、rounded なら両方がカプセル形です。

:::example {id="smart-components/segmented/radius" label="トラックの角丸"}
:::

### 向き

`orientation` • 既定値 `horizontal` • [属性の一覧](#属性)

項目を横または縦に並べます。どちらでも左右・上下の矢印で操作できます。

:::example {id="smart-components/button-group/options" label="横並びと縦並び" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="縦型のトラック" preview=inline}
:::

### アイコン

`items` の `icon`、`icon-only`・[属性の一覧](#属性)

アイコンをラベルの前に置くか、ラベルの代わりに表示します。

:::example {id="smart-components/segmented/icons" label="アイコンの表示" preview=inline}
:::

icon-only はラベルを視覚的に隠します。アイコンだけの項目には aria-label で読み上げ名を付け、リスト、グリッド、テーマなど意味の明確なアイコンに限定してください。

### 親幅いっぱいに表示

`full-width`・トラックのみ・[属性の一覧](#属性)

トラックを親の幅いっぱいに広げ、項目を均等割りにします。カードの見出しの下などに使えます。

:::example {id="smart-components/segmented/full-width" label="カード幅の切り替え" preview=inline}
:::

### 幅の狭いコンテナ

トラックは折り返しません。項目が収まらない場合は内部だけをスクロールし、ページ幅は広げません。

:::example {id="smart-components/segmented/narrow" label="狭い列に五つの候補" preview=inline}
:::

頻繁に収まらない場合はラベルを短くする、アイコンにする、ドロップダウンにするなどを検討してください。

### 色のカスタマイズ

トラック、項目、プレートの公開 CSS 変数は sf-segmented 自身または祖先に指定します。

:::example {id="smart-components/segmented/variables" label="色の変数"}
:::

| 変数 | 用途 |
|:---|:---|
| `--sf-button-group-background-color` | トラックの背景。 |
| `--sf-button-group-padding` | トラックの内側の余白と項目間隔。 |
| `--sf-button-group-radius` | セグメントとプレートの角丸。外側は余白を加えます。 |
| `--sf-button-group-color` | 未選択項目のラベルとアイコン。 |
| `--sf-button-group-plate-background-color` | 選択プレートの背景。 |
| `--sf-button-group-plate-color` | プレート上のラベル・アイコン・数値。 |
| `--sf-button-group-count-color` | 未選択項目の件数。 |

--sf-secondary-container や --sf-on-secondary などテーマの役割色を使うと明暗両方で読めます。未選択ラベルとトラック背景のコントラストは 4.5:1 以上を確保します。radius 属性は --sf-button-group-radius より優先します。

## 状態

ホバー、押下、フォーカスは自動で表示します。他の状態は属性または各項目のデータで指定します。

### 無効

`disabled` • [属性の一覧](#属性)

要素の disabled は全体を無効にし、個別項目の disabled はその項目だけを無効にします。

:::example {id="smart-components/button-group/state-disabled" label="無効な項目" preview=inline}
:::

無効な項目は選択できず、矢印キーでもスキップします。

### 読み込み中

`items` の `loading`・[属性の一覧](#属性)

処理中の項目はスピナーを表示し、操作できません。

:::example {id="smart-components/button-group/loading" label="読み込み中の連結ボタン" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="読み込み中のトラック項目" preview=inline}
:::

スピナーはアイコンの位置、アイコンがなければラベルの上に出るので幅は変わりません。完了時は loading を外した items を設定し直します。

## スクリプトからの利用

通常の要素と同じように JavaScript から作成し、イベントを購読して状態を変更できます。

### 候補の指定

`items` • [属性の一覧](#属性)

items は短縮文字列または JSON 配列を受け取ります。

:::example {id="smart-components/button-group/items" label="候補の指定方法" preview=inline}
:::

短縮形式では候補を縦棒、値・ラベル・フラグを :: で区切ります。複数フラグはコンマ区切りです。例：`day::日|year::年::disabled`。icon=名前 でアイコンを追加できます。

| JSON のフィールド | 内容 |
|:---|:---|
| `value`, `label` | 値と表示名。 |
| `icon`, `icon-only` | ラベルの前にアイコン、またはアイコンのみ。 |
| `count` | ラベルの後の件数。 |
| `aria-label` | アイコンのみの項目の読み上げ名。 |
| `disabled`, `loading` | 無効または読み込み中。 |
| `lang` | ラベルがページの言語と異なる場合の言語。例：Deutsch をドイツ語で読み上げます。 |

value は重複できません。同じ値がすでにあれば後の項目をスキップします。

### 選択

`value` • [イベント](#イベント)

クリックや矢印で選ぶと change がバブリングします。コードの `select({value})` と `clear()` でも同じイベントが発行されます。

:::example {id="smart-components/button-group/events" label="コードから選択" preview=sandbox log_console=true log_open=false}
:::

| detail のフィールド | 内容 |
|:---|:---|
| `previous` | 変更前の値。未選択なら空文字。 |
| `value` | 新しい値。clear() の後は空文字。 |
| `item` | 選択中の項目データ。clear() の後は null。 |

既に選択中の値や無効な値を選んでも変更しません。選択の保存とビューへの適用はページ側で行います。

```js
const group = await SF.createAsync('segmented', {
  ariaLabel: 'レポートの期間',
  appearance: 'track',
  items: 'day::日|week::週|month::月',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### フォームで使う

`name` • [属性の一覧](#属性)

name を指定すると、選択した値をフォームと一緒に送信します。

:::example {id="smart-components/button-group/form" label="フォーム送信" preview=sandbox log_console=true log_open=false}
:::

フォームは選択項目を name=value として受け取ります。リセットで初期値に戻し、無効なグループは送信しません。

## アクセシビリティ

グループには aria-label で名前を付けます。個別ラベルはグループ名の代わりになりません。テーマ切り替えには既定の名前があります。アイコンのみの項目には、視覚的に隠したラベルまたは aria-label を使います。

全体で一つの radiogroup となり、Tab は選択中の項目で一度止まります。矢印・Home・End は操作可能な候補間を移動し、同時に選択します。

選択中は色だけでなく `aria-checked="true"` で示します。フォーカスリングはセグメントの内側に置き、隣を隠しません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `name` | 文字列 | 空 | — | フォームで選択値を送る名前。リセットで初期値に戻り、無効なら送信しません。 |
| `theme-switch` | 真偽値 | 偽 | — | システム・ライト・ダークのアイコン切り替えを表示します。ラベルはページ言語に従い、利用者が選んだ設定を適用・記憶します。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | すべてのボタンのサイズ段階。1/3 が最小、3 が最大です。 |
| `height` | 文字列 | `default` | `low`, `default`, `high`, `highest` | 同サイズの sf-button と高さを揃えます。文字やアイコンを変えず、高さと左右の余白を調整します。 |
| `scheme` | 文字列 | `primary` | `primary`, `secondary`, `on-surface` | 選択ボタンまたはトラックの選択背景の配色。secondary はトラックで使用します。 |
| `appearance` | 文字列 | `track` | `track`, `buttons` | track は半透明のトラック内で選択位置をプレートで示し、buttons は枠線で連結したボタンの選択項目を塗ります。 |
| `plate` | 文字列 | `raised` | `raised`, `scheme` | track で選択項目の背景を、影の付いた中立色（raised）または選択した配色（scheme）にします。 |
| `backdrop` | 文字列 | `surface` | `surface`, `color`, `media` | トラックの背景に合わせて surface、色付きの color、画像などの media を選びます。 |
| `full-width` | 真偽値 | 偽 | — | トラックを親幅いっぱいに広げ、各項目の幅を均等にします。 |
| `radius` | 文字列 | 空 | 空、`default`, `square`, `rounded` | 外側と選択プレートの角丸。既定はコントロール共通、square は直角、rounded はカプセル形です。 |
| `orientation` | 文字列 | `horizontal` | `horizontal`, `vertical` | 水平または垂直。どちらでも両方向の矢印で移動できます。 |
| `disabled` | 真偽値 | 偽 | — | グループ全体を無効にします。 |
| `invalid` | 真偽値 | 偽 | — | グループの枠またはトラックの輪郭をエラー色にし、aria-invalid を付けます。 |
| `error-message` | 文字列 | 空 | — | エラー時に欄の下に表示する理由。 |
| `value` | 文字列 | 空 | — | 選択中の値。 |
| `aria-label` | 文字列 | 空 | — | スクリーンリーダーが読むグループの名前。 |
| `items` | オブジェクトのリスト | `[]` | 例： `[{"value":"list","label":"リスト","icon":"list"},{"value":"grid","label":"グリッド","icon":"grid_view"}]`, `[{"value":"all","label":"すべて","count":24},{"value":"light","label":"ライト","count":17},{"value":"dark","label":"ダーク","count":7}]` | 候補の配列または短縮記法。各項目に value、label、icon、icon-only、count、aria-label、disabled、loading、lang などを指定できます。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `select(args: object)` | オブジェクト | 利用可能な項目を値で選択します。 |
| `clear()` | オブジェクト | 選択を解除します。 |
| `focus()` | オブジェクトまたは null | 選択中のボタン、なければ最初の利用可能なボタンにフォーカスします。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | 利用者または select()・clear() で選択が変わったとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-segmented>`、契約 `smart.segmented`、バージョン `1.8.6` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で使用しています。他の製品ではこれから検証するため、今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前の付いたラジオグループです。Tab、左右・上下の矢印、Home、End で操作します。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### 開発者向けの補足

**コードからの候補指定**。文字列または JSON 配列をシリアライズして属性に渡してください。配列を SF.create に直接渡すと空白区切りの値に変換されます。

**テーマ**。テーマ切り替えは Framework の SF.Loader.setTheme を呼びます。ローダーがない場合、選択は変わりません。

**トラックのクラス**。[ボタングループ](/ja/components/actions/button-group/)の sf-button-group を使い、sf-button-group--segmented、sf-button-group-segment、sf-button-group-plate、sf-button-group-count と各配色・角丸・サイズ・状態のクラスを付けます。

**旧名称**。sf-button-group タグと appearance の segmented・default は 2027-01-01 までの互換名です。新しいマークアップには sf-segmented、track、buttons を使ってください。

## 関連項目

- [ボタン](/ja/smart/actions/buttons/) — 個別操作や連結ボタン。
- [値を循環するボタン](/ja/smart/actions/buttons/#複数の値を順に切り替える) — 一つのボタンで順送り。
- [タブ](/ja/smart/navigation/tabs/) — コンテンツパネルの切り替え。
- [ボタングループの CSS クラス](/ja/components/actions/button-group/) — 一つの輪郭に独立した操作を並べる。
- [テーマ](/ja/components/tools/theme/) — テーマと sf-theme-button のクラス。
- レシピ（英語）：[色とテーマ](/ja/recipes/edit/brand-theme/)、[一覧ツールバー](/ja/recipes/find/list-toolbar/)、[レポート期間](/ja/recipes/find/report-period/)、[システムバー](/ja/recipes/notify/system-bar/)、[レコード一覧](/ja/recipes/find/resource-list/)、[通知一覧](/ja/recipes/notify/notifications/)。
