---
title: "タブ"
description: "ページの同じ場所で関連するコンテンツパネルを切り替えます。"
profile: reference
---

# タブ

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

同じ階層にある複数のパネルを一度に一つずつ表示します。タブは文字列、子のマークアップ、またはデータで指定でき、キーボードとスクリーンリーダーにも対応します。

静的なマークアップには[タブの CSS クラス](/ja/components/navigation/tabs/)があります。外観は Smart コンポーネントと共通です。

## 使用例

:::example {id="components/tabs/smart-overview" label="タブの切り替え" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## マークアップ

グループ名、項目、対応するパネルを指定します。

```html
<sf-tabs aria-label="プロジェクトの資料" items="概要|チーム">
  <p slot="panel-0">プロジェクトの概要です。</p>
  <p slot="panel-1">チームのメンバーと役割です。</p>
</sf-tabs>
```

items に縦棒区切りの項目を指定するか、setData() で渡します。コンテンツは panel-0、panel-1 などのスロットに置きます。番号は宣言時の順番で、利用者が並べ替えたり隠したりしても変わりません。

項目の :: 以降にフィールドをコンマ区切りで指定します。先頭・末尾のアイコンは icon-start と icon-end です。

```html
<sf-tabs items="概要::icon-start=home|設定::icon-start=settings"></sf-tabs>
```

items の文字列はアイコンと disabled に対応します。key、count、href、pinned は setItems() で指定します（[アイコン、件数、リンク](#アイコン-件数-リンク)）。

タブ列はスクリプトが描画し、それまではスロットのパネルが通常のページ要素です。初回はローダーが覆います（[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)）。後から挿入するタブでは `@layer project` の `sf-tabs:not(:defined) > [slot] { display: none; }` でパネルが一斉に出るのを防げます。サーバーが sf-tabs に `data-sf-skeleton="block"` を付けると列の場所を確保します。高さは --sf-skeleton-block-size、既定はサイズ 1 のコントロール高です。

## バリエーション

### 表示形式

`type`・既定は下線・[属性の一覧](#属性)

基本の表示形式は次の二つです。

- **下線**。type を省略すると選択ラベルの下に 2px の主色の線を引きます。太字に必要な幅はあらかじめ確保するため、選択時に隣が動きません。行の高さ全体をクリックできます。
- **ピル**。type="pills" は選択項目を薄い背景で示し、他の項目は枠や塗りのないテキストです。

:::example {id="components/tabs/smart-appearance" label="下線とピル"}
:::

### サイズ

`size`, `type` • [属性の一覧](#属性)

size は 1/2、1（既定）、2 です。underline のラベルには左右の内側余白がなく、タブ間にそれぞれ 20、24、32px の間隔を取ります。クリック可能な高さは 32、40、48px、下線は 2、2、3px です。

:::example {id="smart-components/tabs/sizes" label="サイズ段階"}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、タブがボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/tabs/density" label="標準密度とコンパクト" preview=inline}
:::

### 配置

`type` • [属性の一覧](#属性)

type="vertical" はメニューのように縦に並べ、選択行を背景で示し、ラベルを開始端に揃えます。上下キーで移動し、携帯画面では「その他」付きの横並びになります。

:::example {id="smart-components/tabs/vertical" label="縦型タブ"}
:::

### アイコンのみ

`variant`, `items` • [属性の一覧](#属性)

variant="icons" はコンパクトなアイコンを表示し、items のラベルを読み上げ名に使います。

:::example {id="smart-components/tabs/icons" label="アイコンタブ"}
:::

## 状態

### 選択済み

`active-index` • 既定値 `0` • [属性の一覧](#属性)

active-index に宣言順で 0 から始まる初期タブ番号を指定します。

:::example {id="smart-components/tabs/active" label="2 番目を初期選択"}
:::

### 無効

項目に disabled を付けるとナビゲーションから除外します。

:::example {id="smart-components/tabs/disabled" label="無効なタブ"}
:::

## 動作

### キーボード

項目の並ぶ方向の矢印で、無効なものを飛ばして次のタブに移動します。縦型では上下です。詳しくはアクセシビリティの節を参照してください。

:::example {id="components/tabs/smart-keyboard" label="キーボード操作"}
:::

### 二つの値の切り替え

タブにはそれぞれ対応するパネルがあります。パネルなしで二つか三つの値を切り替える場合は、次のセグメント切り替えを使います。

```html
<sf-segmented appearance="track" aria-label="表示" value="edit"
  items='[{"value":"edit","label":"エディター"},{"value":"code","label":"コード"}]'></sf-segmented>
```

一つの Tab 停止点を持つ radiogroup で、矢印・Home・End で操作します。トラックの高さは同じ size の sf-button と揃います。ピル形式のタブはボタンの高さに合わせた構成ではありません。[セグメント切り替え](/ja/smart/actions/segmented/)を参照してください。

### タブが収まらない場合

既定の overflow="more" は収まらない項目を「その他 (n)」のメニューに移します。scroll は横スクロール、wrap は折り返しです。現在のタブと固定タブは行内に残し、メニューから選ぶとその項目が表に出ます。矢印で行末まで進むと「その他」へ移り、そこから前へは最後のタブ、次へは先頭のタブになります。

### アイコン、件数、リンク

setItems で icon、ラベルの後の count、リンク先 href を指定できます。[アイコンの一覧](/ja/components/content/icons/)から名前を選びます。

すべてのタブに href がある場合はパネルを使わず、nav 内の通常のリンクとして表示します。各セクションに URL がある詳細画面などに適しています。現在のリンクには aria-current="page" が付き、Command または Control を押しながら新しいタブで開けます。

```js
tabs.setItems([
  {key: 'all', label: 'すべて', count: 128},
  {key: 'mine', label: '自分の項目', count: 7, icon: 'person'},
  {key: 'archive', label: 'アーカイブ'},
]);
```

:::example {id="smart-components/tabs/links" label="リンクのナビゲーション"}
:::

### URL に選択を保持

`hash` • [属性の一覧](#属性)

hash は選択キーを `#<key>` として履歴に追加します。戻る操作、フラグメント付きの直リンク、再読み込みで選択を再現します。パネル内の要素へのリンクでも対応するタブを開きます。

### 固定表示と遅延描画

`sticky`, `lazy` • [属性の一覧](#属性)

sticky は長い詳細画面や設定画面でタブ列を上部に残します。余白は --sf-tabs-sticky-top で設定します。lazy はパネルを最初に開いたときだけ描画し、以降は状態を保つため重いパネルに向いています。

:::example {id="smart-components/tabs/sticky" label="URL と固定タブ列" preview=sandbox}
:::

### タブのカスタマイズ

configurable は行末に設定ボタンを表示します。マウス・タッチ・キーボードで並べ替え、チェックで表示を切り替えます。pinned の項目は隠せず、ハンドルの代わりにピンを表示します。固定項目は常に宣言順で先頭に残り、他の項目をその前に置くことはできません。保存された順序もこの規則で復元し、固定項目を「その他」に移しません。変更は即時適用します。

:::example {id="smart-components/tabs/configurable" label="タブの設定"}
:::

コンポーネントは設定を永続化しません。sf-tabs-settings-change に {order, hidden}、リセット時に sf-tabs-settings-reset を送り、アプリは保存済み設定を setSettings({order, hidden}) で戻します。

- 既にないキーは無視します。
- 保存順に存在しない新規タブは宣言位置に表示します。
- 非表示タブは「その他」には入りません。設定で戻せます。直リンクなどで非表示タブがアクティブになった場合はそのタブを表示します。
- リセット後はアプリが setSettings を呼ぶまで宣言順になります。setSettings({order: [], hidden: []}) で応答するか、そのままにできます。
- sf-tabs-settings-change の reason は並べ替えなら order、表示・非表示なら visibility です。
- イベントの時点で表示にはすでに反映されています。setSettings() を再度呼ぶ必要はなく、アプリは値を保存するだけです。

初回から保存順で表示するには、customElements.whenDefined("sf-tabs") の後、同じ処理の中で setItems() に続けて setSettings() を呼びます。[個人の表示設定](/ja/guide/smart-components/view-preferences/)として保存することもできます。

### 入れ子のタブ

各 sf-tabs は自身の直下の項目だけを管理するので、内側のグループの選択・フォーカス・パネルは独立します。

:::example {id="components/tabs/smart-nested" label="入れ子のグループ"}
:::

### データと独自の項目表示

setData({data}) の data に tabs と panels を渡します。項目に Smart コンポーネントの記述を指定できますが、読み上げ名とフォーカスは外側のタブだけが管理し、内部の表示は装飾として扱います。

:::example {id="components/tabs/smart-data" label="データからのタブ"}
:::

### コードで切り替える

goTo(index) は並べ替え後も宣言順の番号を使い、無効なタブには移動しません。戻り値は applied または refused と理由で、イベントは発行しません。利用者の切り替えでは sf-tabs-change が previous、current（宣言順の番号）、item（key、label、count など）、items を渡します。onTabChange のハンドラーの最初の引数は新しい番号です。

例ではボタンから goTo(2) を呼んで結果を表示します。利用者がタブをクリックした場合は onTabChange に届きます。

:::example {id="components/tabs/smart-go-to" label="コードで開くタブ" preview=sandbox log="sf-tabs-change" log_open=true}
:::

フラグメントの代わりにクエリパラメーターを使う場合は、キーを URL に書き戻して読み取ります。矢印は押すたびに切り替わるため replaceState、クリックには pushState が適しています。

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

サーバーが URL を把握している場合は active-index を初期マークアップに指定でき、最初の描画から正しいタブを表示します。

## アクセシビリティ

- sf-tabs に aria-label または aria-labelledby で名前を付けます。
- タブ列は Tab の停止点一つです。並ぶ方向の矢印でフォーカスと選択を循環させ、無効な項目と「その他」内の項目は飛ばします。最後の次は「その他」です。「その他」と設定ボタンは個別の Tab 停止点です。横並びの RTL では左右を反転します。Home・End は最初・最後の利用可能なタブです。
- アイコンのみでも items の表示名が読み上げ名になるのでラベルを指定します。
- count は読み上げ名に含まれ、たとえば「ディスク 3」と伝わります。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `type` | 文字列 | 空 | `underline`, `pills`, `full`, `vertical` | 既定の underline は下線、pills は塗りのある選択タブ、vertical は縦並び、full は全幅表示です。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | ラベル、行高、タブ間の余白のサイズ段階。 |
| `variant` | 文字列 | `buttons` | — | 通常のボタンまたは icons のアイコン表示。 |
| `top-position` | 文字列 | `start` | — | タブ列の位置。既定は開始側です。 |
| `active-index` | 整数 | `0` | 0 以上 | 宣言順で 0 から始まる現在のタブ番号。 |
| `top-class` | 文字列 | 空 | — | タブ列に追加するクラス。 |
| `panel-class` | 文字列 | 空 | — | パネルに追加するクラス。 |
| `overflow` | 文字列 | `more` | `scroll`, `wrap`, `more` | more はあふれた項目をメニューへ、scroll は横スクロール、wrap は複数行に折り返します。 |
| `fit` | 文字列 | `auto` | `auto`, `always`, `never` | 全項目が収まるとき行の幅を均等に分ける条件を auto・always・never で選びます。 |
| `fold` | 文字列 | `auto` | `auto`, `never` | 縦型が狭い場所で「その他」を持つ横並びに切り替わるかを指定します。 |
| `configurable` | 真偽値 | 偽 | — | タブを並べ替えたり隠したりできる設定ボタンを行末に追加します。 |
| `lazy` | 真偽値 | 偽 | — | 各パネルを初めて開くときに描画し、以降は状態を保ちます。 |
| `hash` | 真偽値 | 偽 | — | URL のフラグメントにキーを保存し、履歴やパネル内へのリンクから対象を開きます。 |
| `sticky` | 真偽値 | 偽 | — | パネルがスクロールしてもタブ列を上に固定します。上端は --sf-tabs-sticky-top。 |
| `selected` | 文字列 | 空 | — | 選択タブの識別子。キーがなければ宣言順の位置。 |
| `aria-label` | 文字列 | 空 | — | タブグループの読み上げ名。 |
| `items` | リスト | `[]` | — | setItems で渡す項目の配列。key、label、icon、count、href、pinned などを使用できます。安定した key は並べ替え後の設定保存にも使います。 |
| `settings` | オブジェクト | — | — | 利用者のタブ順と非表示キーの設定。 |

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
| `setData(args: object)` | オブジェクト | 現在のデータに data を統合して再描画します。更新関数には現在のデータを渡せます。 |
| `setPanels(args: object)` | オブジェクト | パネルを置き換えて再描画します。関数には現在のパネルを渡します。 |
| `goTo(args: object\|number)` | オブジェクト | 宣言順の番号で開きます。範囲外は 0 として扱い、無効な項目は開きません。 |
| `goToError()` | オブジェクト | エラーを含む最初のタブを開き、最初の不正な入力欄にフォーカスします。 |
| `getData()` | オブジェクト | 設定した tabs と panels などのデータを返します。未設定なら両方とも空の配列です。 |
| `setItems(items: array\|function, reason?: string)` | オブジェクト | タブ項目を配列または現在のタブを受け取る関数で置き換えます。 |
| `setState(nextState: object)` | オブジェクト | 各キーを kebab-case の属性名にして設定します。items 配列はシリアライズします。 |
| `onTabChange(handler: function, options?: object\|boolean)` | オブジェクト | sf-tabs-change を購読し、新しいタブ番号をハンドラーの最初の引数に渡します。 |
| `setSettings(settings: object)` | オブジェクト | {order, hidden} で保存済みのレイアウトを適用します。 |
| `setErrors(errors: object)` | オブジェクト | タブのキーを使ってパネルごとのエラー数を渡します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | 利用者がタブを切り替えたとき。 |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | 利用者が並べ替えまたは表示状態を変更したとき。アプリが設定を保存し、setSettings で復元します。 |
| `sf-tabs-settings-reset` | 空のオブジェクト | 宣言順へのリセットを要求したとき。アプリの応答までは宣言順を表示します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tabs>`、契約 `smart.tabs`、バージョン `1.7.3` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると初期領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きのタブです。Tab、矢印、Home、End、Enter、スペースで操作します。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## 関連項目

- [タブの CSS クラス](/ja/components/navigation/tabs/) — 静的なタブ。
- [セグメント切り替え](/ja/smart/actions/segmented/) — パネルのない少数の候補。
- [ドロップダウン](/ja/smart/navigation/dropdown/) — 多数の候補を折りたたんで表示。
- レシピ「[フォームの保存とエラー](/ja/recipes/edit/save-and-errors/)」。
