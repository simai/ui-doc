---
title: "コンテキストメニュー"
description: "ページ、ファイル、表の行などの対象に使える操作を短い一覧で表示し、キーボードで選択できます。"
---

# コンテキストメニュー

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

ページ、表の行、ファイル、プロフィールなどの対象に使える操作をまとめます。項目をデータで渡し openFor を呼ぶと、ボタンのそばで開閉とキーボード操作を管理します。フォームの値を選択するには[ドロップダウン](/ja/smart/navigation/dropdown/)、設定専用の画面には[設定パネル](/ja/smart/navigation/settings/)を使います。

JavaScript のない静的な表示は[コンテキストメニューの CSS クラス](/ja/components/navigation/context-menu/)を参照してください。

## 使用例

:::example {id="smart-components/context-menu/overview" label="ファイルの操作"}
:::

## マークアップ

読み上げ名と項目を指定します。開くまでメニューを隠すには popup を付けます。

```html
<sf-menu-context popup aria-label="ページの操作"></sf-menu-context>
```

操作メニューは entries と popup を指定し、toggleFor({anchor: button}) でボタンのそばに開きます。同じボタンでもう一度呼ぶと閉じます。項目の選択は sf-menu-context-select で通知します。

:::example {id="smart-components/context-menu/standard" label="操作メニュー"}
:::

### データで項目を指定する

entries に配列をプロパティまたは JSON 属性で渡します。items と子のマークアップより優先され、type のない項目は通常のメニュー項目です。

- id はイベントで項目を識別するキー、text は名前です。
- icon は前に置く Material Symbols 名、caption は 2 行目の補足です。
- value は現在の設定値、shortcut はキーの組み合わせを末尾に表示します。どちらも表示用です。
- kind: check または radio はチェック・単一選択、checked は選択状態です。チェックは先頭のアイコン列、ラジオは背景で示します。
- submenu は子パネルの項目配列です。
- danger は取り消せない操作、disabled は使用不可、current は現在の場所です。
- href でリンクにし、lang で表示名の言語を指定します。
- avatar は先頭のアイコンの代わりの画像（ロゴ、顔写真など）です。画像がなければ initials を使えます。

区切り線は {type: "separator"}、グループ名は {type: "heading", text}。アイコンを持つ項目が一つでもあれば全行がその列を確保し、ラベルが揃います。

### マークアップで項目を指定する

entries がなければ content スロットに sf-button、button、リンクを配置できます。通常は sf-button に ghost、on-surface、size="1/2" を指定します。同じメニュー内でサイズを揃えます。ラベルは行頭揃えです。

items には {component, props} の配列も渡せます。sf-button の props には text、type（表示形式）、scheme、size、iconLeft、iconRight、ariaLabel、disabled、クリックハンドラー @click を指定できます。項目なしで text のみ指定すれば単純なテキストを表示します。

## バリエーション

### 項目のサイズ

size="1/2"（既定）または 1 を指定できます。行は同サイズの入力欄と揃い、文字・アイコン・余白・検索・フッターも連動します。子メニューには親のサイズが継承されます。

:::example {id="smart-components/context-menu/sizes" label="サイズ 1/2 と 1"}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、メニューの行がボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/context-menu/density" label="標準密度とコンパクト" preview=inline}
:::

## 状態

### 無効

disabled にした項目は選べず、矢印移動から外れます。危険な操作には danger、現在位置には current を指定します。

:::example {id="smart-components/context-menu/state-disabled" label="無効な項目"}
:::

### チェック状態

独立したチェックには kind: check、状態には checked を使います。先頭のアイコン列にチェックが付き、同じ階層の全項目はその幅を確保します。未選択時は自身のアイコンを置けます。状態の管理はアプリ側です（[項目の選択](#項目の選択)参照）。

:::example {id="smart-components/context-menu/state-checked" label="チェック状態"}
:::

### 選択中の行

kind: radio や階層表示の単一選択では、.sf-context-menu-item--chosen の淡い背景で現在値を示します。末尾のチェック欄を取らないので value は行末の余白に揃います。中立色のホバーとフォーカス枠は選択の背景と区別できます。

:::example {id="smart-components/context-menu/state-chosen" label="選択中の行"}
:::

## 動作

### ボタンのそばに開く

openFor({anchor: button, options}) はスクロール領域の切り抜きや表の重なりを避けてページの最上位に開きます。既定はボタンの下の行頭側で、画面端では反転・位置調整します。高さが足りないときは項目をスクロールし、子パネルの最初の項目は親項目に揃います。幅は原則として最長の項目に合わせ --sf-e8～--sf-g2 に収め、--sf-context-menu--min-inline-size で下限を上げられます。

options の side は block-end（既定）、block-start、inline-start、inline-end。align は start（既定）、center、end。focus は first（既定）、last、none。toggleFor は同じ位置なら閉じ、それ以外なら開きます。close() は子も閉じます。

openFor 使用時、Esc は 1 階層を閉じます。Tab、外側のクリック、項目選択は全体を閉じ、元のフォーカス位置かトリガーに戻します。開閉は sf-menu-context-open・sf-menu-context-close で通知します。openFor・toggleFor の Promise は {outcome: "applied", value}（開閉後の状態）、refused と prevented または invalid、開く位置がないと unavailable を返します。後続処理が結果に依存するときは await してください。

例では同じメニューを複数のボタンの異なる辺に開きます。開閉はログで確認できます。

:::example {id="smart-components/context-menu/open-side" label="ボタンの各辺に開く" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### 項目の選択

どの階層で選んでもメニューは sf-menu-context-select を 1 回送ります。detail の id と entry が選択項目です。チェック可能なら checked は要求する状態、それ以外は null。既定でメニューが閉じます。複数の変更を続けるには項目の keepOpen:true またはイベントの preventDefault() を使います。

check と radio の状態はアプリで管理します。選択後に entries の checked と value を更新してください。

例の列一覧は keepOpen:true で同じメニューのまま複数の列を有効にできます。

:::example {id="smart-components/context-menu/select" label="表で表示する列を選択" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### 幅とフッター

width 属性または openFor({anchor: button, options: {width}}) で幅を指定します。

- content（既定）は --sf-context-menu--min-inline-size と --sf-context-menu--max-inline-size の範囲で最長行に合わせます。
- trigger は開いたボタンと同じ幅にして長い文字列を省略します。サイト・プロフィールの選択などに適しています。
- 16rem などの CSS 長を直接指定することもできます。

content スロットで独自のパネルを作るときは .sf-context-menu-top に検索や見出し、.sf-context-menu-body にスクロールする項目を置きます。footer スロットはリセット・適用などの操作用です。フッターはスクロール領域の下に留まり、ボタンは均等幅になります。

```html
<sf-menu-context popup size="1/2" aria-label="設定">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="リセット"></sf-button>
  <sf-button slot="footer" size="1/2" text="適用"></sf-button>
</sf-menu-context>
```

サイトメニューはトリガー幅で長い項目を省略し、フィルターパネルは同幅のフッターボタンを表示します。

:::example {id="smart-components/context-menu/width-footer" label="トリガーに幅を合わせフッターを追加"}
:::

### ページが開閉を管理する

popup がなければその場で描画します。ボタンや右クリックでページ側が表示し、描画後に focus() します。Esc や選択時に非表示にしてフォーカスを戻す処理もページ側で行います。

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

例の「ファイル」ボタンで表示を切り替えます。Esc または項目選択で閉じてボタンにフォーカスが戻ります。

:::example {id="smart-components/context-menu/page-owned" label="ページが表示するメニュー"}
:::

### ページ共通のメニュー

標準の操作なら独自の要素を置かず SF.menu.open() を使えます。ボタンを指定するか、ビューポート座標にメニューの角を合わせます。ページで一つを共有し、初回に Loader が sf-menu-context を読み込みます。ダイアログ内から呼べばその内側で開きます。Promise は選択時に {id, entry}、閉じたときは null になり、reject しません。

```js
const choice = await SF.menu.open({
  anchor: button,                       // またはビューポート内の x、y 座標
  label: 'ファイルの操作',            // 読み上げ用のメニュー名
  entries: [{id: 'rename', text: '名前を変更'}, {id: 'delete', text: '削除', danger: true}],
  returnTo: row,                        // 閉じた後にフォーカスを戻す位置
});
if (choice?.id === 'delete') remove(row);
```

同じトリガーを押すと閉じ、別のメニューを開くと前の要求は null になります。entries は sf-menu-context と同じで、size の既定はトリガーから継承します。フォーカスは returnTo または以前の要素に戻ります。行のその他ボタン、ツールバー、右クリック、メニューキーで同じ操作を開けます。

:::example {id="smart-components/context-menu/page-menu" label="行の操作メニュー" preview=sandbox log_console=true log_open=false}
:::

### 同じパネルでサブメニューを開く

既定の submenu="flyout" は隣に子パネルを開きます。drill は同じパネルで行を入れ替え、上部に戻る矢印と親の名前を表示します。どの階層でもパネル幅は変わりません。

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="表示"></sf-menu-context>
```

drill で子を持つ項目の value は名前の下に表示します。長い値は省略して全文をヒントで表示し、矢印の位置を維持します。名前は 2 行に折り返せます。

Esc・左で 1 階層戻り、開いた項目にフォーカスします。最上位でのみ全体が閉じます。右・Enter は次の階層へ。マウス操作でもリングを表示せずフォーカスを移します。再度開くと最上位からです。コードからは drillInto(path)・drillBack() を使います。

popup のないページ管理メニューも Esc と左で 1 階層戻ります。内部階層では Esc を処理し、最上位のときにページで非表示にできます。

例で並べ替えを開くと同じパネルに候補が表示されます。長い現在値は省略され、上部の矢印で戻れます。

:::example {id="smart-components/context-menu/drill" label="同じパネル内の子メニュー" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### プロフィールメニュー

type: header には text の名前、caption の補足、avatar の写真を置けます。写真がなければ名前または initials からイニシャルを表示します。type: choice はテーマなどの options を横に配置します。選択時は直ちに強調し、選択肢の id と行の id（group）を通知します。行に keepOpen:false を付けない限り開いたままです。type: note は短い説明文です。

サブメニューに search: {placeholder, empty} を指定すると text、caption、keywords で検索します。結果がないと empty を表示し、マウスまたはキーボードで開くと検索欄にフォーカスします。

:::example {id="smart-components/context-menu/profile" label="プロフィールメニュー"}
:::

### 値を変更する行

type: switch・choice・range は値を表示・変更します。コマンドの中に少数の設定を混ぜるときに使います。書き込み前のキャンセル可能な sf-menu-context-change と、書き込み後の sf-menu-context-changed が発生します。setValue・setAll・show・reset も使えます。設定専用の[設定パネル](/ja/smart/navigation/settings/)は 3 種類の表示、トリガー・ページ内配置、設定の保存を備えます。

例は二つのコマンド、スイッチ、ズームのスライダーを組み合わせています。変更前後の値をログに表示します。

:::example {id="smart-components/context-menu/value-rows" label="コマンドと設定を同じメニューに配置" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### 検索

メニューの search: {placeholder, empty} プロパティまたは子項目の search はラベル、補足、keywords を検索します。該当なしの文言は empty で指定します。開くと検索欄にフォーカスし、下矢印で行に移動します。

検索欄はスクロールする行の上に固定し、どちらのサイズでも周囲に 8 px の余白を設けます。検索なしと同じ位置に行が並び、最上位、子パネル、階層表示でも同様です。

:::example {id="smart-components/context-menu/search" label="検索" preview=sandbox log_console=true log_open=false}
:::

### ホスト側で検索する

大量の候補はホスト側で検索できます。search に remote:true を指定するとローカル絞り込みを停止し、問い合わせごとに sf-menu-context-search の detail.query を通知します。ホストが結果を entries に設定します。子項目にも同じ設定を渡せます。閉じる操作では検索を要求しません。

```js
menu.search = {placeholder: 'サイトを検索', empty: '該当するサイトがありません', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

返す件数や古い要求の扱いはホストが決めます。例ではサーバーの遅延を再現して先頭 6 件を返し、後から届いた古い結果を破棄します。

:::example {id="smart-components/context-menu/host-search" label="サイト検索" preview=sandbox log_console=true log_open=false}
:::

### 一覧の設定パネル

一覧の表示、列、フィルターをセクションやタブに分ける場合は[設定パネル](/ja/smart/navigation/settings/)に look="panel" を指定します。

## 利用場面

### ヘッダーの言語選択

translate アイコンのボタンで開き、各言語名をその言語で記し lang を指定します。選択した radio 行に背景が付きます。ページが SF.language.use(code) を呼び document の lang・dir を設定します。例のアラビア語は右書きです。アイコンは変えず操作名で現在言語を伝えます。[インターフェースの言語](/ja/guide/size-and-type/language/)も参照してください。

:::example {id="smart-components/context-menu/language" label="言語選択メニュー"}
:::

## アクセシビリティ

- タッチ画面ではコマンド、チェック、選択の各行を高さ 44 px 以上にします。マウスではサイズ段階に従います。
- aria-label でメニューに名前を付けます。子は親項目の名前を使います。
- 項目には menuitem、menuitemcheckbox、menuitemradio と必要な aria-checked が付きます。子を持つ項目は aria-haspopup と aria-expanded を伝えます。プロフィール見出しや注記は通常のテキスト、choice はグループ内の menuitemradio です。
- Tab 停止点は一つです。上下で循環、Home・End で先頭・末尾、Enter・スペースで選択します。無効・非表示は飛ばします。
- openFor 時は右で子を開き、左・Esc で現在階層を閉じ、Tab で全体を閉じます。名前の先頭文字で移動し、choice 行では左右で候補を巡回します。
- 検索欄は入力中や左右矢印でフォーカスを保ち、下で候補に移動します。
- 選択済みの radio は背景に加えて aria-checked="true" で示します。
- トリガーは aria-haspopup="menu" と aria-expanded を持ちます。ページ管理の場合はページが後者を更新します。
- role が menu 以外では標準のキー操作が無効になるため、コマンド以外を構成する場合にのみ変更します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `text` | 文字列 | 空 | — | 単純なテキスト。 |
| `content-class` | 文字列 | 空 | — | コンテンツに付けるクラス。 |
| `popup` | 真偽値 | 偽 | — | openFor() で開くまで描画しません。省略時はページ内に描画し、openFor() で閉じてもその場に残ります。1.25.5 以降、この使い方はコンソールに 1 回警告します。 |
| `submenu` | 文字列 | `flyout` | `flyout`, `drill` | flyout は子パネルを横に開き、drill は同じパネル内で項目を入れ替え、戻る操作と親の名前を表示します。深くなっても幅は変わりません。 |
| `size` | 文字列 | `1/2` | `1/2`, `1` | 1/2 は通常行 32 px・文字 14 px、コンパクト時は 28・12 px、1 は通常 40・16 px、コンパクト時は 32・14 px。タッチ操作は 44 px 以上です。開くボタンまたは座標の下の領域から密度を取得し、子メニューは親のサイズを継承します。 |
| `width` | 文字列 | `content` | — | content は最長行に合わせ、既定は 10～18rem（コンパクト時 9～16rem）。list はトリガー幅以上でリストの最大幅、panel はパネル既定幅とトリガーの広い方、form・form-wide は対応するフォーム幅です。44rem 未満のフォームは背景幕付きの全幅ボトムシートになり、最初の欄にフォーカスし Esc で閉じます。trigger はトリガーと同じ幅で長文を省略します。CSS 長も指定でき、すべて画面に収まります。開いている間は --sf-context-menu-trigger-inline-size がトリガー幅を公開します。openFor の width が優先します。 |
| `active-tab` | 文字列 | 空 | — | 選択中のタブの ID または番号。ホストが content スロットに対応する行を描画します。 |
| `closable` | 真偽値 | 偽 | — | ヘッダーの末尾に閉じるボタンを表示します。 |
| `for` | 文字列または配列 | 空 | — | 一覧・表・ツリーの領域の ID を空白区切りで指定します。右クリック、メニューキー（Shift+F10）、長押しで、該当する行・option・treeitem・listitem・リスト項目、なければ領域自身の操作を開きます。行のその他ボタンと対象が共通です。選択中の行では全選択行を対象として件数を伝え、未選択ならその行だけを選びます。リンク、編集可能テキスト、テキスト入力・選択中の文字列、Shift+右クリックではブラウザーのメニューを維持します。1.27.3 以降はチェック、ラジオ、スイッチ、select、ボタンからも行のメニューを開けます。モバイルではシートを使います。Shadow DOM 内ではメニューのルート、トリガーのルート、document の順に ID を探します。menu.for = [table, ...] で要素を直接渡せ、文字列が代入されるまで有効です。1.27.0 以降は composed path の最初の要素を使います。 |
| `aria-label` | 文字列 | 空 | — | メニューの読み上げ名。 |
| `role` | 文字列 | `menu` | — | 既定は menu。別のロールにすると標準のメニュー用キー操作は無効になります。 |
| `items` | オブジェクトのリスト | `[]` | — | コンポーネントと props の配列。 |
| `entries` | オブジェクトのリスト | `[]` | — | メニューデータ。プロパティまたは JSON 属性で指定し、items と content スロットより優先します。項目形式は item_contract で定義されています。 |
| `search` | オブジェクト | — | — | 検索の placeholder、empty、remote をプロパティで設定します。既定はローカル絞り込み。remote:true は sf-menu-context-search で query を送り、ホストが設定した entries を表示します。子メニューにも設定できます。 |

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
| `openFor(args: object)` | `Promise<object>` | SF.Position が画面端で反転と位置調整を行い、最初・最後または指定なしのフォーカスで開きます。Esc・Tab・外側・選択で閉じ、以前の要素かトリガーにフォーカスを戻します。 |
| `toggleFor(args: object)` | `Promise<object>` | 同じアンカーで開いていれば閉じ、それ以外は openFor と同じです。 |
| `openAt(args: object)` | `Promise<object>` | 指定座標に隙間を空けず開き、画面端では反転・位置調整します。以降は openFor と同様で、閉じると指定対象または以前の位置に戻ります。 |
| `close(args: object)` | 真偽値 | メニューとその子を閉じます。 |
| `chooseTab(args: object)` | オブジェクト | 番号でタブを選び sf-menu-context-tab を送ります。 |
| `requestClose()` | 真偽値 | 自身で開いた場合は閉じ、ページが配置した場合はホストに閉じるイベントを送ります。 |
| `setValue(args: object)` | オブジェクト | 値を該当 entry にイベントなしで設定します。不明な ID は拒否します。 |
| `setAll(args: object)` | オブジェクト | ID ごとの値を一度に書き込みます。一致する項目がなければ拒否し、イベントは発行しません。 |
| `show(args: object\|string)` | オブジェクト | drill で該当項目までの階層を開き、行にフォーカスします。不明な ID は拒否、flyout は対象外です。 |
| `reset()` | オブジェクト | reset を要求し、キャンセルされなければ初期値に戻します。 |
| `focus(options?: object)` | 空 | 現在使用可能な項目にフォーカスします。ページが描画する場合は描画後に呼びます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | 任意の階層で項目を選んだとき。キャンセルすると開いた状態を保ちます。 |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | 設定行の変更要求。select がキャンセルされなかった場合に書き込み前に発行します。キャンセルすれば表示値を維持します。コマンドは select のみです。 |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | 設定値の書き込み後。reset では変更行ごとに発行し、setValue・setAll による外部からの代入では発行しません。 |
| `sf-menu-context-reset` | 空オブジェクト | 初期値に戻す前。キャンセル時は現在値を維持します。既定は戻した各行の changed を送ります。 |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | openFor・openAt・for 領域の操作で開く前。キャンセル可能で、要素境界を越えてバブリングし、対象と対象一覧を渡します。 |
| `sf-menu-context-opened` | 空オブジェクト | 開いた後。 |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | メニューを閉じるとき。閉じる理由と未保存の有無を伝えるイベントには detail の該当フィールドがあります。 |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 閉じた後。 |
| `sf-menu-context-search` | `{ query: string }` | ホスト検索に入力した query。 |
| `sf-menu-context-tab` | `{ id: string, index: number }` | 選んだタブの ID と番号。行はホストが表示します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-menu-context>`、契約 `smart.menu-context`、バージョン `1.29.1` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きメニュー。矢印、Home・End、Enter、スペース、Esc、Tab、先頭文字で操作します。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## 関連項目

- [ポップオーバー](/ja/smart/overlays/popover/) — ボタン横での開閉とフォーカス復元。
- [ドロップダウン](/ja/smart/navigation/dropdown/) — リストから値を選択。
- [コンテキストメニューの CSS クラス](/ja/components/navigation/context-menu/) — 静的なマークアップ。
- レシピ：[レコードカード](/ja/recipes/edit/record-card/)。
