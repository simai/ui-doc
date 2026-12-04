---
title: "アイコンボタン"
description: "一つのアイコンとアクセシブルな名前で操作を表すコンパクトなボタンです。"
---

# アイコンボタン

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

編集、共有、閉じる、メニューを開くといった操作をアイコンで表します。ツールバーや表の行など、ラベルを置ける幅が限られ、アイコンだけで操作がわかる場合に使います。意味が曖昧なら[ラベル付きボタン](/ja/smart/actions/buttons/)を使ってください。

JavaScript のない静的なマークアップには[アイコンボタンの CSS クラス](/ja/components/actions/icon-buttons/)も使えます。

## 使用例

:::example {id="smart-components/icon-buttons/overview" label="アイコンボタンを並べる"}
:::

ボタンにはアイコンと操作名を指定します。

```html
<sf-button-icon icon="edit" aria-label="編集"></sf-button-icon>
```

アイコンは名前の代わりにならないため aria-label が必要です。描画後に変更した名前もすぐに内部ボタンへ反映されます。

## 適している用途

- **見れば意味のわかる操作。** 鉛筆、ごみ箱、閉じる、その他など。意味を推測する必要があれば[ラベル付きボタン](/ja/smart/actions/buttons/)が適しています。
- **場所が限られるとき。** ツールバー、表の行、カードのヘッダーなど。
- **繰り返し現れる操作。** 各行で同じアイコンを使うと操作を見つけやすくなります。
- **操作と対象を示す名前。** 「ごみ箱」より「行を削除」が具体的です。

## 外観

[ボタンの外観](/ja/smart/actions/buttons/#外観)と同様に、表示形式、配色、サイズ、形状は独立して指定できます。

### 表示形式

`appearance` • 既定値 `default` • [属性の一覧](#属性)

隣り合う操作との重要度の違いを表します。

:::example {id="smart-components/icon-buttons/appearance" label="表示形式" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `default` | パネルの主要な操作。 |
| `tonal` | 重要度が次に高い操作。 |
| `outline` | 主要ボタンの隣に置く補助操作。 |
| `ghost` | ホバーまでは背景も枠もありません。行内、ダイアログやカードの見出し、テキスト脇に適しています。 |
| `plain` | 常に背景と枠を省き、アイコンの色だけを変えます。入力欄内の操作、ヘルプ、コードのコピー、表の列設定など。 |
| `toggle` | オフは背景なし、オンは淡い背景と細い枠で示すトグル。アイコンはアウトラインのままです。 |

### 配色とステータス

`scheme`, `status` • 既定値 `scheme="primary"` • [属性の一覧](#属性)

配色はアクセントと補助操作を区別し、ステータスは危険な操作を示します。

:::example {id="smart-components/icon-buttons/scheme" label="配色" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `primary` | 強調する操作。 |
| `on-surface` | 行やツールバーの中立的な操作。 |
| `on-surface-variant` | 欄の横やパネルの見出しなどの補助操作。default では on-surface と同じです。 |

status="danger" は削除などの不可逆な操作を赤いエラー色で示します。通常のボタン同様に操作できます。

### アイコン

`icon`, `filled`, `kind` • 既定値 `icon="add"` • [属性の一覧](#属性)

アイコンは操作を表し、塗りつぶしで選択状態を示せます。閉じるボタンは専用の印を表示します。

:::example {id="smart-components/icon-buttons/content" label="アイコン" preview=inline}
:::

| 属性 | 内容 |
|:---|:---|
| `icon` | Material Symbols の名前。 |
| `filled` | 同じアイコンの塗りつぶし版。お気に入りに追加済みの状態など。 |

独自の画像は slot="icon" を持つ子要素で渡します。

閉じる操作には専用の[閉じるボタン](/ja/smart/actions/close/)があります。

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

周囲の行や入力欄に合わせてサイズを選びます。

:::example {id="smart-components/icon-buttons/sizes" label="サイズ" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `1/3` | 表のセルなど、最も密な配置。 |
| `1/2` | ツールバーやコンパクトなフォーム。 |
| `1` | フォーム、ダイアログ、パネル。 |
| `2` | ページ上の目立つ操作。 |
| `3` | 空の画面での主要操作。 |

同じ size のラベル付きボタンや入力欄と高さが揃います。

### 角丸

`radius` • [属性の一覧](#属性)

角丸を周囲のコントロールに合わせます。

:::example {id="smart-components/icon-buttons/radius" label="角丸" preview=inline}
:::

square は直角、rounded は円形。省略時は通常のコントロールと同じ角丸です。

### ボタングループ

`segment` • [属性の一覧](#属性)

関連するボタン同士をつなぎ、一つのまとまりとして表示します。各ボタンは独立した操作です。

:::example {id="smart-components/icon-buttons/segments" label="連結したアイコンボタン"}
:::

segment とアクセシビリティは[ボタングループ](/ja/smart/actions/buttons/#ボタングループ)を参照してください。複数の方式から一つだけ選ぶ配置には[セグメントコントロール](/ja/smart/actions/segmented/)を使います。

### 件数とドット

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [属性の一覧](#属性)

角のバッジは新着件数を、ドットは新着の有無だけを示します。

:::example {id="smart-components/icon-buttons/badge" label="件数とドット" preview=inline}
:::

| 属性 | 内容 |
|:---|:---|
| `badge-count` | 正の数を表示し、0 または空なら非表示。 |
| `badge-dot` | 件数のない新着ドット。 |
| `badge-cap` | 上限は既定で 99、超過時は 99+ などと表示。 |
| `badge-label` | 未読件数などの読み上げ文。{count} を件数に置換し、複数形は縦棒で区切ります。 |

大きいボタンではバッジも大きくなり、1/3 と 1/2 はドットを表示します。

:::example {id="smart-components/icon-buttons/badge-sizes" label="サイズごとのバッジ" preview=inline}
:::

操作名には常に正確な件数を含めます（例：「通知、未読 3 件」）。[バッジの配置](/ja/components/feedback/badges/)も参照してください。

## 状態

ホバー、押下、フォーカスは自動で表示します。その他の状態は属性で設定します。

### 無効

`disabled` • [属性の一覧](#属性)

現在実行できない操作は disabled で示します。

:::example {id="smart-components/icon-buttons/state-disabled" label="無効なボタン" preview=inline}
:::

無効なボタンは反応せず Tab の移動順から外れます。理由は近くのテキストに示してください。

### 読み込み中

`loading` • [属性の一覧](#属性)

処理中はアイコンをスピナーに替え、繰り返し押すことを防ぎます。

:::example {id="smart-components/icon-buttons/loading" label="各サイズの読み込み表示" preview=inline}
:::

アイコンと同じサイズのためボタンの寸法と名前を保ちます。[スピナー](/ja/smart/feedback/spinner/)は円弧を表示します。

### オンとオフ

`pressed`, `label-pressed` • [属性の一覧](#属性)

太字やお気に入りなど二つの状態を切り替える操作です。

:::example {id="smart-components/icon-buttons/toggle" label="トグルボタン" preview=sandbox log_console=true log_open=false}
:::

pressed はオン、pressed="false" はオフ、省略は通常のボタンです。状態はページのコードで更新します。

表示切り替えやパネル開閉には appearance="toggle" を使えます。オン時は薄い背景と内側の primary の 1 px 枠が付き、アイコンはアウトラインを維持します。色以外でも状態を識別できます。

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="リスト"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="カード"></sf-button-icon>
```

オン時に名前も変えるには label-pressed を使います。例えば「お気に入りに追加」が「お気に入りから削除」に変わります。選択中の外観は残り、スクリーンリーダーには押下状態の代わりに新しい名前を伝えます。

```html
<sf-button-icon pressed="false" icon="star" aria-label="お気に入りに追加" label-pressed="お気に入りから削除"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### 複数の値を順に切り替える

`cycle`, `theme-cycle`, `value` • [属性の一覧](#属性)

ボタンを押すたびにリストの次の値に進み、末尾に達すると先頭に戻ります。リピートやテーマに使えます。例のログで change を確認できます。

:::example {id="smart-components/icon-buttons/cycle" label="循環するボタン" preview=sandbox log_console=true log_open=false}
:::

ドキュメント内の例ではサイトがテーマを管理するため、テーマボタンを押してもテーマは変わらず change は発生しません。独立したページでは押すたびに次のテーマになります。

cycle は {value, label, icon, pressed?} の配列、value は現在値です。名前とアイコンが現在値を示し、ツールチップが現在と次の値を示します。cycle に別途 aria-label は不要です。操作後は change の {previous, value, item} で結果を取得できます。

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"リピート：オフ","icon":"repeat"},{"value":"one","label":"リピート：1 曲","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

theme-cycle は[ボタンのテーマ切り替え](/ja/smart/actions/buttons/#複数の値を順に切り替える)と同じ内蔵の設定です。cycle と併用する場合、pressed と label-pressed は作用しません。

## スクリプトからの利用

通常の要素と同じように JavaScript で生成・設定し、イベントを購読できます。

### 操作

`native-type` • 既定値 `button` • [属性の一覧](#属性)

押すと click が発生します。native-type="submit" はネイティブの送信ボタンと同様にフォームを送信します。

:::example {id="smart-components/icon-buttons/press" label="クリックとフォーム送信" preview=sandbox log_console=true log_open=false}
:::

onClick(handler) は click を購読し、要素を返します。

### プロパティとメソッド

| プロパティ・メソッド | 内容 |
|:---|:---|
| `loading`, `disabled`, `pressed` | 真偽値で表す状態。 |
| `setDisabled(true)` | 無効にして要素を返します。 |
| `dataAttributes` | タグで指定した data-* 属性。 |

その他は[メソッド一覧](#メソッド)を参照してください。

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: '行を削除',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## アクセシビリティ

アイコンは読み上げから隠すため各ボタンの aria-label に操作名を設定します。同じ操作が複数ある場合は対象も含め、「ごみ箱」ではなく「行を削除」などとします。

Tab で内部のボタンへ移動し、Enter・スペースで実行します。キーボード操作時にフォーカスリングを表示します。コードからはホストのメソッドでフォーカスできます。

```js
document.querySelector('sf-button-icon').focus();
```

通常のトグルは同じ操作名を保持し、aria-pressed で状態を伝えます。

Framework のツールチップに操作名を表示します。ホバー 0.5 秒、キーボードフォーカス、または長押しで表示し、Esc で閉じます。tooltip で独自の文言、tooltip="off" で非表示にできます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `kind` | 文字列 | `icon` | `icon`, `close` | icon は通常の操作、close は閉じる操作。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | アイコンとコントロールのサイズ。文字サイズ 1/2 に揃えるとボタンは 32 px、アイコンは 20 px。サイズ 1 なら 40 px と 24 px。行の密度を変えるとボタンの高さも対応します。 |
| `height` | 文字列 | `default` | `low`, `default`, `high`, `highest` | size のスケール内で low、default、high、highest を選び、ボタンの高さを周囲に合わせます。 |
| `appearance` | 文字列 | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | 強調度の順に default、tonal、outline、ghost。plain は常に背景と枠がなく、toggle はオン・オフの状態を示します。 |
| `scheme` | 文字列 | `primary` | `primary`, `on-surface`, `on-surface-variant` | primary はアクセント、on-surface は本文と同じ中立色、on-surface-variant は補助的な中立色。default 表示では二つの中立色は同じです。 |
| `status` | 文字列 | 空 | 空、`danger` | danger は削除や変更の破棄など、取り消せない操作をエラー色で示します。ボタンの動作は同じです。 |
| `segment` | 文字列 | 空 | 空、`start`, `middle`, `end` | グループ内の位置。グループが自動で設定します。 |
| `icon` | 文字列 | `add` | — | edit など、Material Symbols の名前。 |
| `filled` | 真偽値 | 偽 | — | アウトラインの代わりに塗りつぶしたアイコンを使います。 |
| `radius` | 文字列 | 空 | 空、`default`, `square`, `rounded` | square は直角、rounded は円形です。 |
| `loading` | 真偽値 | 偽 | — | 処理中にアイコンをインジケーターに替え、再操作を防ぎます。 |
| `disabled` | 真偽値 | 偽 | — | 無効状態。 |
| `native-type` | 文字列 | `button` | `button`, `submit`, `reset` | フォーム内の役割。button は独立した操作、submit は送信、reset は初期値へのリセットです。 |
| `href` | 文字列 | 空 | — | リンク先を指定するとネイティブリンクとして描画します。ダウンロードや別タブで開くなどブラウザーのリンク操作が使えます。 |
| `target` | 文字列 | 空 | — | リンクを開く先。_blank は新しいタブです。ボタンには作用しません。 |
| `rel` | 文字列 | 空 | — | リンクの rel。_blank で省略すると noopener noreferrer になります。 |
| `download` | 文字列 | 空 | — | リンク先をファイルとして保存します。ファイル名を指定するか、空属性でサーバー側の名前を使います。 |
| `badge-count` | 文字列 | 空 | — | 0 より大きい件数を表示します。空または 0 は非表示。上限を超えると 99+ などと表示し、読み上げ名には実数を含めます。 |
| `badge-dot` | 真偽値 | 偽 | — | 数字の代わりにドットを表示します。読み上げ名は新着を示し、badge-label で変更できます。 |
| `badge-cap` | 整数 | `99` | 1 以上 | 表示する件数の上限。超過時は上限に + を付けます。 |
| `badge-label` | 文字列 | 空 | — | ドットの説明文または件数の読み上げ文。件数には {count} を使い、言語ごとの語形を縦棒で区切れます。 |
| `pressed` | 真偽値 | 偽 | — | 内部ボタンの aria-pressed と選択中の外観を制御します。中立色の outline と ghost は primary-container と塗りつぶしアイコン（outline は枠を保持）、default は選択中の配色、toggle は薄い背景と 1 px の内枠にアウトラインアイコンを使います。他の表示形式は外観を維持し、警告を 1 回記録します。false はオフ、省略は通常のボタンです。単一選択には sf-segmented を使います。 |
| `label-pressed` | 文字列 | 空 | — | オン時の操作名。例えば「お気に入りに追加」を「お気に入りから削除」に替えられます。指定すると名前で状態を伝えます。 |
| `tooltip` | 文字列 | 空 | — | Framework のツールチップ。ホバー 0.5 秒、キーボードフォーカス、長押しで生成し、通常は下、画面下端では上に表示します。Esc または操作で閉じます。既定は aria-label、オン時の名前、または現在と次の値。ホストの title は文言を上書きしネイティブのヒントを抑えます。data-tooltip で関連付けたページ側のヒントに優先権があります。説明が別にある場合は off で無効にします。 |
| `theme-cycle` | 文字列 | 空 | — | 内蔵のテーマ切り替え。空属性では現在と逆のテーマ、もう一方のテーマ、システム設定の順に進みます。"light dark" はライトとダークのみ。contrast、light_mode、dark_mode とページの言語の説明を使います。cycle より優先します。 |
| `value` | 文字列 | 空 | — | サイクルの現在値。操作時に次の値が属性に入り、属性または change から読めます。value プロパティは設定オブジェクトを返します。 |
| `aria-label` | 文字列 | 空 | — | スクリーンリーダー向けの操作名。 |
| `button-attributes` | オブジェクト | — | — | プロジェクト独自のテンプレートで内部ボタンに渡す属性。組み込み表示では使いません。 |
| `cycle` | リスト | `[]` | 例： `[{"value":"off","label":"オフ","icon":"repeat"},{"value":"all","label":"すべて","icon":"repeat","pressed":true},{"value":"one","label":"1 曲","icon":"repeat_one","pressed":true}]` | {value, label, icon, pressed?} のリスト。押すたびに次の値に進み、最後の次は先頭です。名前とアイコンは現在値、ヒントは現在と次の値を表します。 |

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
| `setButtonAttributes(attributes?: object)` | オブジェクト | 独自テンプレート内のボタン属性を設定し、タグを返します。組み込み表示は使用しません。 |
| `onClick(handler: function, options?: object\|boolean)` | オブジェクト | click を購読し、タグを返します。 |
| `onFocus(handler: function, options?: object\|boolean)` | オブジェクト | focusin を購読し、タグを返します。 |
| `onBlur(handler: function, options?: object\|boolean)` | オブジェクト | focusout を購読し、タグを返します。 |
| `onMouseEnter(handler: function, options?: object\|boolean)` | オブジェクト | mouseenter を購読し、タグを返します。 |
| `onMouseLeave(handler: function, options?: object\|boolean)` | オブジェクト | mouseleave を購読し、タグを返します。 |
| `setDisabled(nextValue?: boolean)` | オブジェクト | true で無効、false で有効にし、タグを返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | cycle または theme-cycle のボタンを操作して次の値になったとき、ホスト要素から発行します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-button-icon>`、契約 `smart.button-icon`、バージョン `1.14.2` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ボタンとして読み上げます。操作名を付け、Tab、Enter、スペースで操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### 開発時の注意点

**データ属性。** ホストの data-* はサイズとフォーカスを持つ内部ボタンに移されるので、属性セレクターは内部ボタンを見つけます。ホストには closest('sf-button-icon') で戻れます。内部ボタンだけで属性を削除しても次の描画で戻るため、removeHostDataAttribute を使ってください。

```js
const inner = menu.querySelector('[data-search-toggle]'); // 内部ボタン
const tag = inner.closest('sf-button-icon');              // ホスト要素
tag.dataAttributes.searchToggle;                          // 属性値
```

ホストの focus() と blur() は内部ボタンに転送します。

## 関連項目

- [ラベル付きボタン](/ja/smart/actions/buttons/)。
- [閉じるボタン](/ja/smart/actions/close/) — ダイアログ、パネル、メッセージを閉じます。
- [アイコンボタンの CSS クラス](/ja/components/actions/icon-buttons/) — 静的な表示。
- レシピ：[管理画面の骨組み](/ja/recipes/navigate/admin-frame/)、[レコードカード](/ja/recipes/edit/record-card/)、[コピー](/ja/recipes/notify/copy/)、[通知一覧](/ja/recipes/notify/notifications/)、[削除](/ja/recipes/remove/delete/)、[サイトヘッダー](/ja/recipes/navigate/site-header/)
