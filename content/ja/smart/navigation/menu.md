---
title: "メニュー"
description: "データやリンクのリストからサイト内ナビゲーションを作成します。縦並びでは枝を展開し、横並びではパネルを開きます。"
---

# メニュー

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

サイト、セクション、管理画面のナビゲーションを構成します。現在のページを示し、子セクションを開閉できます。項目はデータまたはリンクの入れ子で指定します。サイトのヘッダー、サイドバー、目次に使えます。選択した項目に対する操作には[コンテキストメニュー](/ja/smart/navigation/context-menu/)、管理アプリのナビゲーションには[管理メニュー](/ja/sets/admin/admin-menu/)を使います。

JavaScript を使わない静的なマークアップには[メニューの CSS クラス](/ja/components/navigation/menu/)を使えます。

## 使用例

:::example {id="smart-components/menu/overview" label="現在のセクションに線を引き、収まらない項目を「その他」にまとめたサイトナビゲーション"}
:::

メニューが示すのは現在表示しているページです。通常はリンク先で現在位置を示します。この例ではページ遷移を取り消し、例のスクリプトが印を移します。[リンクとイベント](#リンクとイベント)を参照してください。

## マークアップ

items に {id, label, href, icon, badge, current, disabled, open, children} の配列を渡します。プロパティには配列を、HTML 属性には同じ配列を JSON として指定します。

```html
<sf-menu label="セクション" items='[{"id":"about","label":"会社案内","href":"/about/"}]'></sf-menu>
```

items がなければ、sf-menu 内の ul、li、a を読み込みます。このリンク一覧はスクリプトを無効にしても使えます。コンポーネントが読み込まれると開閉や現在位置の表示が加わります。

:::example {id="smart-components/menu/markup" label="リンクから作成したメニューで「お問い合わせ」を現在ページに指定"}
:::

## バリエーション

### 横並び

orientation="horizontal" は最上位を横一列に配置します。第 2 階層は下に、それ以降は横にパネルを開きます。幅が足りなければメニューボタンから縦の一覧を開けます。collapse は auto、always、narrow、none。overflow="more" は末尾から収まらない項目を「その他」にまとめます。マウスでは open-on="hover"（既定）または click で開きます。タッチとキーボードは矢印ボタンを使います。

スマートフォンでは[サイトヘッダー](/ja/smart/composite/site-header/)がセクションをドロワーに移し、中のメニューをツリー表示にします（[スマートフォン](#スマートフォン)参照）。以下の例ではヘッダーに collapse="md"、メニューに collapse="none" を指定します。狭い画面でヘッダー内を横並びのまま維持する構成は未対応です。

第 2 階層は下、第 3・第 4 階層は横に開きます。画面端では逆方向に開きます。現在位置までの経路はパネル左端の 2 px 線と太字で示し、› は子があることだけを示します。例では open(id) であらかじめ展開しています。

:::example {id="smart-components/menu/horizontal" label="カタログ直下のパネルと、その横に開く子パネル"}
:::

### メガメニュー

最上位項目の region・[属性の一覧](#属性)

最上位項目に region: "catalog" を指定するとヘッダー全幅の領域が開きます。メニュー内の `<template slot="region-catalog">` を使い、省略時は子セクションを見出し、そのページを配下に並べた段組みになります。子を持たないセクションは下端に並びます。矢印ボタンまたは 0.5 秒のホバーで開きます。

:::example {id="smart-components/menu/mega" label="カタログの子セクションを列に分けたメガメニュー"}
:::

### サイトの縦型メニュー

`bordered`, `search` • [属性の一覧](#属性)

appearance="navigation" を縦向きにすると最大 4 階層を表示します。階層ごとに字下げし、現在のページまでの枝を開き、そのページに背景色を付けます。bordered は外枠を追加し、現在のページを含む枝が閉じている場合でも枠の 2 px 線が場所を示します。search は列の上に検索欄を追加します。

:::example {id="smart-components/menu/column" label="枠と検索欄を備えた 4 階層のメニュー"}
:::

### 管理画面

管理画面には 2 階層の縦型メニューを使えます。最上位にアイコンを付け、親に data-sf-density="compact" を指定します。第 2 階層は第 1 階層の文字の位置に揃い、グループ見出しは同じ大きさで落ち着いた色になります。

:::example {id="smart-components/menu/admin" label="最上位にアイコンを付けたコンパクトな管理メニュー"}
:::

### スマートフォン

[サイトヘッダー](/ja/smart/composite/site-header/)はモバイルで各セクションをドロワーに移します。メニューは縦のツリーになり、現在位置までの枝が開きます。例のメニューボタンを押してください。

各行の高さはタッチ操作に適した 44 px です。

:::example {id="smart-components/menu/phone" label="スマートフォンのサイトメニュー"}
:::

### ドキュメントツリー

appearance="documentation-tree" は枠を付けず、階層ごとに字下げした目次を表示します。

:::example {id="smart-components/menu/documentation-tree" label="ドキュメントツリー"}
:::

### アイコンレール

appearance="rail" は最上位のアイコンだけを表示します。リンクの名前は読み上げ用に残り、枝は開きません。

:::example {id="smart-components/menu/rail" label="アイコンレール"}
:::

### ヘッダーナビゲーション

前の例は appearance="navigation" を使用しています。通常の項目は枠も背景もなく、ホバー時に薄い背景色、現在のページにはプライマリ色の背景と太字を使います。高さ・余白・文字・角丸は通常行と同じで、共通のフォーカスリングを使います。default と同様に orientation が横・縦を切り替え、枝やパネル、メニューボタン、キー操作を利用できます。

横並びでは indicator="line"（既定）が現在のセクションの名前を太字にし、ヘッダー下端に 2 px の線を引きます。写真上や透明なヘッダーには indicator="fill" で背景を付けられます。開いただけのセクションはグレーになります。

:::example {id="smart-components/menu/navigation" label="現在のセクションを線または背景色で示す"}
:::

| 状態 | 背景 |
|:---|:---|
| 通常 | 透明 |
| ホバー | `--sf-surface-state-hover`（4%） |
| 押下中 | `--sf-surface-state-active`（12%） |
| 横並びで展開中 | `--sf-surface-state-select`（8%） |
| 現在ページ | `--sf-primary-container-active`（ライトは 20%、ダークは 32%） |

現在ページの背景はホバーしても変わりません。強制カラーでは枠を付けます。行間は --sf-menu-gap がなければ --sf-space-1/4 です。

### セクションのグループ

items 内の group、collapsible、open・[属性の一覧](#属性)

サイト、レコード、設定画面などのセクションをグループにまとめられます。最上位項目の group: true がグループを表し、label が見出し、items または children が配下の項目です。項目は字下げせず、見出しと行は位置・高さ・フォントが揃います。見出しだけ落ち着いた色です。

グループは open: false を設定しない限り開きます。collapsible: true では見出しがボタンになり、Enter・スペースで開閉してグループ ID を含む sf-menu-toggle を送ります。省略時は折りたためません。現在位置を含むグループは自動で開きます。HTML では li の data-group と data-collapsible を使います。

横並びとアイコンレールではグループの見出しを省き、同じ位置に項目を表示します。

:::example {id="smart-components/menu/groups" label="二つのグループ" preview=sandbox log_console=true log_open=false}
:::

### ステータスと件数

items 内の status、count・[属性の一覧](#属性)

status は行末に success、warning、error、info、neutral の色付きドットを表示します。意味を表す「正常」「警告」「エラー」「新着あり」「データなし」は非表示ですが、スクリーンリーダーが項目名とともに読み上げます。count は数値の badge と同じで、99 を超えると 99+、0 は非表示です。両方指定するとドット、件数の順です。

:::example {id="smart-components/menu/status" label="五つのステータス"}
:::

## 状態

### 現在の項目

current に現在のページの項目 ID を設定します。そのリンクには aria-current="page" が付きます。current-from-location はアドレスから探します。

現在ページの祖先は名前のウェイトを上げます。横並びの最上位ではヘッダー下端の 2 px 線か背景色を使い、bordered の列と横並びのパネルでは経路上の各項目の枠に 2 px の線を引きます。列の検索欄は search で表示します。

:::example {id="smart-components/menu/state-current" label="「ノートパソコン」を現在の項目に指定"}
:::

メニューが示すのは現在表示しているページです。通常はリンク先で現在位置を示します。この例ではページ遷移を取り消し、例のスクリプトが印を移します。[リンクとイベント](#リンクとイベント)を参照してください。

### 無効な項目

disabled: true の項目は操作できません。

:::example {id="smart-components/menu/state-disabled" label="無効な項目"}
:::

## 動作

### データソースからのデータ

`data-sf-source` • `data-sf-fields`

属性 `data-sf-source` を指定すると、メニューはサーバー上のデータソースから項目を自分で読み込みます。取得中はメニューの位置にスピナー付きの行「メニューを読み込んでいます」が表示され、`aria-busy` が付きます。ボタンに折りたたまれたメニューでは、この行はボタンのパネルに表示されます。読み込みに失敗すると、「メニューを読み込めませんでした」と「再試行」、「アクセス権がありません」、またはサーバーのメッセージが表示されます。データソースがない場合は、設定 `loading` とメソッド `loadFailed()` で同じ表示ができます。詳しくは[ページのデータ](/ja/guide/smart-components/data/#ページのデータ-data-sf-source)を参照してください。

```html
<sf-menu label="セクション" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### リンクとイベント

同じタブで遷移する前に sf-menu-navigate が id、href、item を通知します。preventDefault() で遷移を取り消し、アプリのルーターに任せられます。修飾キーや中央ボタンで別タブを開く場合は通知しません。sf-menu-toggle は枝の開閉を通知します。

:::example {id="smart-components/menu/navigate" label="リンクを押した項目に現在位置を移す" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### 枝の操作

open(id)、close(id)、toggle(id)、isOpen(id)、closeAll() で操作します。先頭の三つは open({id}) のようにオブジェクトも受け取ります。状態を変更すると {outcome: 'applied'}、変更できないと {outcome: 'refused', reason} を返します。unknown は該当なし、compact はレール表示、disabled は無効、already はすでに要求した状態、fixed は固定グループです。

## アクセシビリティ

- 実リンクを含む nav の名前は label で指定します。枝の開閉ボタンは aria-expanded と aria-controls を持ち、枝自体がページの場合はリンクの隣に配置します。
- Tab は順に移動し、Enter・スペースで開閉します。Esc は最も深いパネルを閉じ、元のボタンにフォーカスを戻します。縦型にパネルはなく、Esc はグループを閉じずページに渡ります。
- WAI-ARIA ナビゲーションパターンを使います。アプリケーション用の menu ロールは付けません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `loading` | 真偽値 | 偽 | — | 最初の読み込み中。空のメニューの代わりに、スピナーと「メニューを読み込んでいます」の一行（sf-empty-state processing inline、`loading-text`）を表示し、`aria-busy` を付けます。`items` と `load-failed` で終了します。sf.data のデータソース（`data-sf-source`）は自動で設定します。メニューがボタンに折りたたまれているときは、ボタンが開くパネルにこの行を表示します。 |
| `orientation` | 文字列 | `vertical` | `vertical`, `horizontal` | vertical は子をその場で展開する縦並び、horizontal は第 1 階層を横に並べ、Framework が子パネルを下または横に配置します。 |
| `appearance` | 文字列 | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default` は枠なしのサイトナビゲーションです。現在のページを縦並びでは背景色、ヘッダーの横並びでは 2 px の線で示します。`documentation-tree` は枠なしのツリーで、階層ごとに字下げします。`rail` は 2027-01-01 まで使える `first-level="rail"` の旧名です。第 1 階層のアイコンと名前のツールチップを表示し、枝はフローティングパネルで開きます。利用は `SF.deprecations` に `value-menu-appearance-rail-to-first-level` として記録されます。`navigation` はヘッダー内の各セクションを `orientation` に従って縦または横に並べます。通常は枠も背景色もなく、ポインターの下に状態レイヤーを表示し、現在のページに目印を付けます。`framed` は行ごとに 1 px の枠を付け、現在のページに目印を付けない旧既定表示です。2027-01-01 まで使用でき、生成される `sf-menu--framed` クラスは `class-c238-menu-default-navigation` として記録されます。従来の `compact` は 2027-01-01 まで `rail` の別名として使え、`value-menu-appearance-compact-to-rail` として記録されます。現在の `compact` は表示密度だけを指します。 |
| `first-level` | 文字列 | `expanded` | `expanded`, `overlay`, `rail` | デスクトップで第 1 階層をどのように表示するかを指定します。`expanded` は名前とアイコンを通常のフロー内に表示します。`overlay` はアイコンバーを表示します。ポインターを 300 ms 置くか、キーボードでフォーカスを移すと、第 1 階層がコンテンツの上の最前面レイヤーに展開します。ポインターが離れてから 150 ms 後に閉じます。`rail` はアイコンのみを表示し、名前と件数はツールチップ、第 2 階層はフローティングパネルに表示します。タブレットでは md から xl まで `adapt="auto"` が `expanded` を `overlay` に切り替えます（R10）。スマートフォンでは、`collapse="none"` でない限り縦型メニューが「メニュー」ボタンから開くドロワーになります（R11）。タッチ画面では `overlay` が `rail` として動作します（R14）。実際の表示（`expanded`、`overlay`、`rail`、`drawer`）は `data-first-level`、適用されたルールは `data-resolved` に反映されます。 |
| `panels` | 文字列 | `one` | `one`, `two` | `one` は第 1・第 2 階層を同じパネルに表示します。`two` は管理メニュー `sf-admin-menu` 用です。`sf-menu` では `one` として表示します（R1）。 |
| `branches` | 文字列 | `inline` | `inline`, `flyout`, `drill` | 1 パネル構成の第 2 階層以降の開き方です。`inline` はアコーディオンのようにその場で開きます。`flyout` はルートの横にパネルを開き、細いアイコンバーでのみ使えます（R7）。`expanded` と `overlay` では `inline` になります（R8）。`drill` は枝の中へ移動し、「戻る」行を表示します。スマートフォンでは `flyout` が `drill` になります（R12）。横型メニューはこの属性を無視します（R6）。 |
| `side` | 文字列 | `start` | `start`, `end` | 縦型メニューを置くページの論理的な端です。右から左へ書く場合は左右が反転します。オーバーレイとフローティングパネルはその端からページの内側に向かって開き、スマートフォンのドロワーはその端からスライドします。`data-side` に反映されます。横型メニューはこの属性を無視します（R6）。 |
| `adapt` | 文字列 | `auto` | `auto`, `none` | `auto` は md から xl までのタブレットで、コンテンツの表示領域を確保するために `expanded` を `overlay` として表示します（R10）。`none` はスマートフォン向けの表示に切り替わるまで設定したモードを保ちます。スマートフォンのルール（R11）はどちらにも適用されます。 |
| `remember` | 文字列 | 空 | — | Cmd/Ctrl+B と固定ボタンによる状態を保存する名前です。SF.Preferences のキーは `sf-menu/<remember>`、値は `{v: 1, collapsed, from}` です。初回描画前に読み込み、`from` が設定された `first-level` と異なると保存値を破棄します。空の場合もショートカットは使えますが、状態は保存しません。 |
| `current-from-location` | 真偽値 | 偽 | — | current がなければ現在の URL に一致するリンクを選びます。ページ内リンクは該当セクションを表示中だけ選択され、履歴移動にも追従します。 |
| `collapse` | 文字列 | `auto` | `auto`, `always`, `narrow`, `none` | auto は利用可能な幅に応じて横並びとボタンを切り替えます。always は常にボタン、narrow は md 未満で現在項目の名前とアイコンを示す選択ボタン、none は折りたたみなしです。 |
| `overflow` | 文字列 | `collapse` | `more`, `collapse`, `none` | more は末尾の項目を「その他」にまとめます。現在の項目は幅が許す限り残り、他に何も入らないと「その他」がメニューボタンの名前を使います。既定の collapse は md 以上で「その他」、md 未満でメニューボタンになります（collapse が auto の場合）。none は横一列を維持します。隠れた項目は sf-menu-overflow が通知します。 |
| `more-label` | 文字列 | — | — | 「その他」を開く枝の名前。省略するとページの言語で表示します。 |
| `keep-current` | 真偽値 | 真 | — | 現在のセクションは最後に表示する項目と入れ替え、「その他」と並べられる限り行に残ります。false なら通常の順で退避し、「その他」に現在位置の印と読み上げ名を付けます。 |
| `open-on` | 文字列 | `hover` | `click`, `hover` | hover はマウスが 300 ms（メガメニューは 500 ms）留まると開き、枝とパネルの両方から離れて 500 ms で閉じます。click はクリックのみ。タッチ、ペン、キーボードでは矢印ボタンで展開します。リンクを持つ枝では名前と展開ボタンを分けます。 |
| `indicator` | 文字列 | `line` | `line`, `fill` | line は現在の最上位セクションにヘッダー下端の 2 px 線と太字を使います。fill は境界のないヘッダーで背景を塗ります。開いただけのセクションは中立色です。 |
| `label` | 文字列 | 空 | — | nav のアクセシブルな名前。省略時はホストまたは子 nav の aria-label を使います。 |
| `toggle-label` | 文字列 | — | — | 折りたたみ時のボタン名。省略時はページの言語で「メニュー」と表示します。 |
| `sticky` | 真偽値 | 偽 | — | スクロール中もメニューを表示し、ウィンドウより高ければメニュー内をスクロールします。 |
| `bordered` | 真偽値 | 偽 | — | 縦並びを outline-variant の角丸枠で囲み、項目との間に 1/4 ステップの余白を設けます。現在ページを含む閉じた枝は枠の開始辺に 2 px の線と太字で示します。枠なしは文字のみ、横並びのパネルには常に線があります。 |
| `search` | 真偽値 | 偽 | — | 列の上に検索欄を表示します。既定はオフです。大文字と小文字を区別せず、ロシア語の U+0435 と U+0451 を同じ文字として扱います。項目名やグループ名を入力中に絞り込み、一致した親は開き、子は閉じて残します。グループ名の一致ではグループ全体を残します。一致箇所は ::highlight(sf-menu-match) と --sf-mark で強調します。下矢印で結果へ、上下矢印で移動し、先頭から上で検索欄に戻ります。Esc は欄をクリアするか結果から欄へ戻ります。 |
| `search-placeholder` | 文字列 | — | — | 検索欄のプレースホルダー。 |
| `current` | 文字列 | 空 | — | 現在のページの項目 ID。current-from-location を使う場合は URL から判定します。 |
| `aria-label` | 文字列 | 空 | — | — |
| `items` | オブジェクトのリスト | `[]` | 例： `[{"id":"about","label":"会社案内","href":"/about/"},{"id":"catalog","label":"カタログ","children":[{"id":"solutions","label":"ソリューション","href":"/catalog/solutions/"}]},{"id":"contacts","label":"お問い合わせ","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"サイト","group":true,"items":[{"id":"address","label":"アドレス","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"コード","href":"#code","icon":"code"}]},{"id":"data","label":"データ","group":true,"collapsible":true,"items":[{"id":"tables","label":"テーブル","href":"#tables","count":12}]}]` | 項目は {id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?}、最上位のグループは {group: true, label, collapsible?, open?, items}。プロパティには配列、属性には同じ配列の JSON を渡します。省略時は子の ul、li、a と li の data-group、data-collapsible、data-status を読み取ります。 |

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
| `open(args: object\|string)` | オブジェクト | 指定した枝を開きます。横並びではその祖先以外のパネルを閉じ、変化した各枝が sf-menu-toggle を送ります。結果は applied または拒否理由です。 |
| `close(args: object\|string)` | オブジェクト | 指定した枝を閉じます。横並びでは子パネルも閉じます。結果は applied または拒否理由です。 |
| `toggle(args: object\|string)` | オブジェクト | 開閉を切り替え、applied または拒否理由を返します。 |
| `closeAll()` | オブジェクト | 横並びのパネルと折りたたみボタンのパネルを閉じます。縦のグループは保持します。変更時は applied、それ以外は refused と already です。 |
| `isOpen(id: string)` | 真偽値 | 指定した枝が開いているかを返します。 |
| `loadFailed(args: object)` | オブジェクト | 最初の読み込みに失敗し、表示するものがない場合。空のメニューの代わりに sf-search と同じ一行のエラー（sf-empty-state inline）を表示します。`error`：データソースが利用できない。「メニューを読み込めませんでした」と、`retry` を送る「再試行」。`no-access`：アクセス権がない。`refused`：ホストのメッセージ（`text`）、押す操作はありません。次の `items` で消えます。sf.data のデータソース（`data-sf-source`）は自動で呼び出します。 |
| `toggleCollapsed()` | オブジェクト | この要素で Cmd/Ctrl+B と同じ操作を行います。`expanded` と `rail` を切り替えたり、展開した `overlay` をフロー内に固定または解除したりします。状態は `remember` で保存します。`applied` を返します。操作を拒否した場合はスマートフォンのドロワーなら `drawer`、横型メニューなら `row`、ドキュメントツリーなら `fixed` を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | 同じタブでリンクを開く直前です。別ウィンドウや別タブを開く操作では発生しません。キャンセルしてアプリ内の遷移に切り替えられます。 |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | 枝が開閉しました。枝の `id` と `item`（折りたたみメニューのボタンで開くパネルでは `null`）、`open`、`source` を通知します。`user` はボタン操作、キー操作、ポインターの滞留や離脱、フォーカスの離脱です。`method` は `open`、`close`、`toggle`、`closeAll` に対応します。状態が変わった枝ごとに 1 回発生します。`layer` は表示されたものを示します。`overlay` と `drawer` では `id` と `item` が `null`、`flyout` ではルートの ID が設定されます。`panel` は横型メニューまたはボタンから開いたパネル、`inline` は縦型の枝または `drill` で進んだ枝です。 |
| `sf-menu-retry` | 空のオブジェクト | エラー表示の「再試行」（`load-failed error`、辞書 §5、`retry`）。コンポーネントは読み込み表示を出し、ホストが同じリクエストを繰り返します（sf.data のデータソースは自動で行います）。イベントをキャンセルするとエラーのままになります。 |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | 行に収まる項目が変わったとき。hidden は「その他」に入った ID を順に格納し、すべて収まれば空です。fits が false なら 1 項目も「その他」と並べられず、sf-header-site の collapse="auto" などがヘッダーを折りたためます。 |
| `sf-menu-search` | `{ query: string, count: number }` | 検索語を変更したとき。query は前後の空白を除いた文字列、count は一致した項目名・グループ名の数です。 |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | メニューの実際の表示が変わりました。`firstLevel`、`branches`、`panels`、`side`、`collapsed`、設定値を変更したルール ID の配列 `resolved` を通知します。`source` は Cmd/Ctrl+B または固定ボタンなら `user`、幅の段階や入力方法の変化なら `adapt`、`toggleCollapsed()` なら `method` です。初回表示では発生しません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-menu>`、契約 `smart.menu`、バージョン `1.18.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | 読み込み中はサーバーが data-sf-skeleton="block" を出力して領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ナビゲーションとして読み上げられます。label または aria-label を指定します。Tab、Enter、スペース、Esc で操作できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## 関連項目

- [メニューの CSS クラス](/ja/components/navigation/menu/) — 静的なマークアップ。
- [コンテキストメニュー](/ja/smart/navigation/context-menu/) — 選択した対象の操作。
- レシピ：[管理画面の骨組み](/ja/recipes/navigate/admin-frame/)、[ページの初期描画](/ja/recipes/progress/first-paint/)、[サイトヘッダー](/ja/recipes/navigate/site-header/)
