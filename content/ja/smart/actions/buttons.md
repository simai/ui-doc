---
title: "ボタン"
description: "名前付きのボタンで操作を実行します。アイコン、読み込み表示、メニューやショートカットを組み合わせられます。"
---

# ボタン

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

保存、送信、ダイアログを開くなどの操作を実行します。表示形式、色、サイズ、アイコン、読み込み中の表示を属性で指定できます。

JavaScript のない静的なマークアップには[ボタンの CSS クラス](/ja/components/actions/buttons/)を使います。

## 使用例

:::example {id="smart-components/buttons/overview" label="ボタンを並べる"}
:::

ラベルを指定するだけでボタンを使えます。

```html
<sf-button text="保存"></sf-button>
```

タグ内のテキスト、または slot="text" の子要素でも名前を指定できます。

## 適している用途

- **操作と移動。** 保存や送信、ダイアログの表示はボタン、別ページへの移動は[リンクをボタンとして表示](#リンクをボタンとして表示)します。
- **主要操作を一つに絞る。** 画面の目的に合う操作に default、それ以外は tonal・outline・ghost などを使います。
- **動作がわかる名前。** 「保存」「レポートを送信」など結果を示す名前にします。
- **破壊的な操作。** 削除には status="danger" を指定し、「プロジェクトを削除」のように失われる対象も示します。

## よくある使い方

### 保存中の表示

リクエストの実行中はスピナーを表示し、重ねて実行できないようにします。

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### 削除

取り消せない操作には danger の赤色を使い、削除する対象をラベルに含めます。

```html
<sf-button status="danger" icon-start="delete" text="プロジェクトを削除"></sf-button>
```

確認を開くボタンは outline、ダイアログ内で最後に削除を確定するボタンは塗りつぶしの default、一覧や表の行内ならアイコン付き ghost を使えます。

### メニューボタン

`menu` • [属性の一覧](#属性)

複数の操作のどれも主要でない場合は menu を指定します。末尾に矢印を表示し、ボタンの下に[コンテキストメニュー](/ja/smart/navigation/context-menu/)を開きます。選択時は sf-button-select が {id, entry} を通知し、sf-button-press は発生しません。プロパティにコンテキストメニューと同じ形式の項目を渡します。

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Excel スプレッドシート', icon: 'table_view'},
  {id: 'csv', text: '区切り付きテキスト', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="ファイル形式を選ぶ" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### 分割ボタン

`split`, `menu` • [属性の一覧](#属性)

頻度の高い操作をラベル部分で実行し sf-button-press を通知します。補助操作は矢印から開くメニューに入れ、選択時は sf-button-select で通知します。主要操作をメニューに重複させません。二つの部分は同じ高さで隣接し、1 px の境界と個別のフォーカス位置を持ちます。

分割できるのは default+primary または outline+on-surface です。よく使う操作が二つならボタンを二つ置き、頻度に差がなければ通常のメニューボタンを使います。

:::example {id="smart-components/buttons/split" label="商品追加と保存の補助操作" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### リンクをボタンとして表示

見た目をボタンにしても遷移はネイティブリンクのままです。Enter、別タブで開く、ポインターを置いてリンク先を見るなどのブラウザー操作が使えます。

:::example {id="smart-components/buttons/link" label="リンク" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/ja/guide/" appearance="outline" text="ガイド"></sf-button>
```

相対パス、ページ内アンカー、HTTP・HTTPS、メール、電話番号に対応します。FTP など未対応のスキームならボタンのままです。disabled と loading のリンクには URL がなく移動できません。

### フォームを送信

通常の送信ボタンと同様に、押されたボタンの名前と値がフォームデータに加わります。

:::example {id="smart-components/buttons/form" label="フォーム" preview=sandbox log_console=true log_open=false}
:::

送信には native-type="submit" を指定します。既定の button は送信しません。

## 外観

表示形式、配色、サイズ、形状には独立した属性があり、それぞれ一つの値を指定します。

### 表示形式

`appearance` • 既定値 `default` • [属性の一覧](#属性)

表示形式は並んでいる操作の重要度を伝えます。

:::example {id="smart-components/buttons/appearance" label="表示形式" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `default` | 画面の主要操作。通常は一つ。 |
| `tonal` | 重要な補助操作を淡く強調。 |
| `outline` | 戻る・編集などの通常の補助操作。 |
| `ghost` | ホバーまで背景・枠なし。キャンセル、表の行、テキスト脇の操作。 |
| `plain` | 常に透明で枠がなく、ホバーで名前に下線が付きます。本文中や入力欄の横の補助操作に使います。 |

ツールバーや画像・色付き背景では tonal に scheme="on-surface" を組み合わせます。

表見出しの設定アイコンなど、常に背景を付けないアイコンだけの操作には[アイコンボタン](/ja/smart/actions/icon-buttons/#表示形式)の appearance="plain" を使います。

### 配色とステータス

`scheme`, `status` • 既定値 `scheme="primary"` • [属性の一覧](#属性)

アクセント色は中立的な操作と区別し、ステータスは危険な操作を識別します。

:::example {id="smart-components/buttons/scheme" label="配色" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `primary` | 強調する操作。 |
| `on-surface` | 主要ボタンの横のキャンセルやツールバーなど、中立的な操作。 |
| `on-surface-variant` | 入力欄の横の検索など、欄に馴染ませる outline・tonal の操作。default は on-surface と同じ。 |

status="danger" は配色に優先し、削除・破棄などをエラー色で示します。動作は通常のボタンと同じです。

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

配置する行や隣の入力欄にサイズを合わせます。

:::example {id="smart-components/buttons/sizes" label="サイズ" preview=inline}
:::

| 値 | 用途 |
|:---|:---|
| `1/3` | 表の行やセルなど最も密な場所。 |
| `1/2` | ツールバー・コンパクトなフォーム。 |
| `1` | 一般のフォーム・ダイアログ・パネル。 |
| `2` | ページ内で目立たせる操作。 |
| `3` | 空状態や大きな領域の主要操作。 |

同じ size の入力欄とボタンは同じ高さです。同じ行ではサイズを合わせます。

### 高さ

`height` • 既定値 `default` • [属性の一覧](#属性)

height は size が決める文字・アイコンの大きさを変えずに、隣の要素に合わせて高さを調整します。

:::example {id="smart-components/buttons/height" label="高さ" preview=inline}
:::

| 値 | size="1" の高さ（px） | 用途 |
|:---|:---|:---|
| `low` | 32 | 密な表やツールバー。 |
| `default` | 40 | 通常の配置。 |
| `high` | 48 | 目立たせる独立した操作。 |
| `highest` | 56 | 最も大きく表示する独立した操作。 |

高さを上げると横余白も広がり、端からアイコンまでの見え方を保ちます。data-sf-density="compact" では一段小さくなります。height は sf-button--height-{value} クラスを付けます。[CSS クラスの高さ](/ja/components/actions/buttons/#高さ)を参照してください。

### 角丸

`radius` • [属性の一覧](#属性)

隣のコントロールと角丸を合わせます。

:::example {id="smart-components/buttons/radius" label="角丸" preview=inline}
:::

square は直角、rounded は両端を丸くします。省略時は通常のコントロールの角丸です。

### 全幅

`full-width`・既定は無効・[属性一覧](#属性)

コンテナ幅いっぱいにし、名前とアイコンを中央に揃えます。ログインフォームやシート、スマートフォンのカード内でボタンを縦に置くときに適しています。

:::example {id="smart-components/buttons/full-width" label="列の全幅" preview=inline}
:::

高さは変わりません。属性を付けなければ内容に合わせた幅です。

### アイコン

`icon-start`, `icon-end` • [属性の一覧](#属性)

ラベルの前後にアイコンを置いて、操作を見分けやすくします。

:::example {id="smart-components/buttons/icons" label="アイコン" preview=inline}
:::

| 属性 | 位置 | 用途 |
|:---|:---|:---|
| icon-start | ラベルの前 | ダウンロードや追加など。 |
| icon-end | ラベルの後 | 次へ、その他など移動や展開。 |

```html
<sf-button text="レポートをダウンロード" icon-start="download"></sf-button>
```

単独のアイコンは icon と icon-position でも指定できます。独自の画像は slot="icon-start" または slot="icon-end" の子に渡します。名前を表示しない操作には[アイコンボタン](/ja/smart/actions/icon-buttons/)を使います。

### ボタングループ

`segment` • [属性の一覧](#属性)

関連する操作の端をつなぎ、複数に分かれた一つのまとまりとして表示します。

:::example {id="smart-components/buttons/segments" label="連結ボタン"}
:::

| 値 | 位置 |
|:---|:---|
| `start` | グループの先頭。 |
| `middle` | 先頭と末尾の間。 |
| `end` | グループの末尾。 |

全体に role="group" と共通の aria-label を付けます。segment の各ボタンは独立した操作です。複数候補から一つ選ぶ場合は、選択・キー操作・change を備えた[セグメントコントロール](/ja/smart/actions/segmented/)を使います。

## 状態

ホバー・押下・フォーカスは自動で表示します。その他の状態は属性で設定します。

### 無効

`disabled` • [属性の一覧](#属性)

現在実行できない操作は disabled にします。

:::example {id="smart-components/buttons/state-disabled" label="無効なボタン" preview=inline}
:::

無効なボタンは押せず Tab 順から外れます。理由は近くのテキストに示してください。

### 読み込み中

`loading` • [属性の一覧](#属性)

実行中はスピナーを表示し、再操作を防ぎます。

:::example {id="smart-components/buttons/loading" label="読み込み中" preview=inline}
:::

| ボタン | スピナーの位置 |
|:---|:---|
| アイコンあり | 先頭のアイコン、なければ末尾のアイコンを置き換えます。 |
| アイコンなし | ラベルの上に重ねて幅を保ちます。 |
| [アイコンだけのボタン](/ja/smart/actions/icon-buttons/) | アイコンを置き換えます。 |

スピナーはボタンのサイズに合わせます。

:::example {id="smart-components/buttons/loading-sizes" label="各サイズの読み込み表示" preview=inline}
:::

[スピナー](/ja/smart/feedback/spinner/)は円弧を表示します。

### オンとオフ

`pressed`, `text-pressed` • [属性の一覧](#属性)

太字、お気に入りなどのオン・オフに使います。

:::example {id="smart-components/buttons/toggle" label="トグルボタン" preview=sandbox log_console=true log_open=false}
:::

pressed はオン、pressed="false" はオフ、未指定は通常のボタンです。状態はページ側のコードで切り替えます。

オンでラベルも変える場合は text-pressed を指定します。「お気に入りに追加」から「お気に入り登録済み」などに変更でき、選択中の外観を保ちながら新しい名前を読み上げます。

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="太字"></sf-button>
<sf-button pressed="false" icon-start="star" text="お気に入りに追加" text-pressed="お気に入り登録済み"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### 複数の値を順に切り替える

`cycle`, `theme-cycle`, `value` • [属性の一覧](#属性)

ボタンを押すたびに次の値へ移り、末尾の次は先頭に戻ります。再生速度、並べ替え、テーマの切り替えなどに使えます。例を押して change イベントを確認してください。

:::example {id="smart-components/buttons/cycle" label="再生速度と並べ替えの切り替え" preview=sandbox log_console=true log_open=false}
:::

例のテーマボタンは対象領域にのみテーマを適用し、周囲のドキュメントの配色はそのままです。

:::example {id="smart-components/buttons/cycle-theme" label="テーマボタン" theme_switch=true log_console=true log_open=false}
:::

cycle に {value, label, icon, pressed?} の配列を渡します。value は現在の項目です。ラベルとアイコンは現在値、ヒントは現在と次の値を示します。項目別に icon があればアイコンのみ表示し、読み上げ名にはラベルが残ります。共通アイコンは icon-start、読み上げ名の接頭辞には aria-label（例：「再生速度：1.5 倍」）を使えます。項目の pressed:true は該当値での押下表示です。操作後に change が {previous, value, item} を渡します。

```html
<sf-button icon-start="speed" aria-label="再生速度" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1.5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

theme-cycle はページのテーマを順に切り替えます。空なら表示中のテーマの逆から始め、もう一方とシステム設定を含む 3 種類です。"light dark" は明暗だけを交互に選びます。cycle との併用時に pressed と text-pressed は使いません。

## キーボードショートカット

`shortcut`, `shortcut-listen` • [属性の一覧](#属性)

shortcut をボタンに表示し、shortcut-listen を付けるとそのキーで実行できます。例では Alt+K（Mac は ⌥ K）で検索を実行し、ログに通知します。

:::example {id="smart-components/buttons/shortcut" label="キーボードショートカット" preview=sandbox log_console=true log_open=false}
:::

| 指定 | Mac | その他の環境 |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

修飾キーとキーは + で区切り、最後にキーを指定します。mod は Mac の Cmd、それ以外は Ctrl です。[キー表示](/ja/components/content/kbd/)でキーの形を描画します。

| 指定 | キー |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | 修飾キー。 |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Enter、Esc、Tab、スペース、Backspace、Delete。 |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | 矢印とページ移動。 |
| `plus` | プラス記号。 |

フォーカスが入力欄にあるときは / のような修飾キーなしのショートカットは実行しません。

## スクリプトからの利用

通常の要素と同じように JavaScript で作成・設定し、イベントを購読できます。

### 操作

ユーザーが実行したことを知るには sf-button-press を購読します。

| 操作 | sf-button-press | click |
|:---|:---|:---|
| ボタンまたはリンクのクリック、Enter、スペース | あり | あり |
| shortcut-listen のショートカット | あり | あり |
| ホストの click() をコードから呼ぶ | なし | あり |
| 無効なリンクをクリック | なし | あり |
| 無効・読み込み中のボタン、または読み込み中のリンク | なし | なし |

sf-button-press の detail は空オブジェクトです。click は onClick(handler) でも購読できます。

### プロパティとメソッド

よく使うプロパティを示します。各属性に対応する camelCase プロパティは[属性一覧](#属性)を参照してください。

| プロパティ | 用途 |
|:---|:---|
| `loading`, `disabled` | 読み込み中・無効の真偽値。 |
| `pressed` | true、false、通常ボタンは undefined。 |
| `text` | ラベル。 |
| `dataAttributes` | ホストの data-* 属性。例：data-add は .add。 |

[メソッド一覧](#メソッド)も参照してください。

```js
const button = await SF.createAsync('button', {
  text: 'エクスポート',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## アクセシビリティ

ラベルが読み上げ名になります。アイコンだけのボタンには aria-label を指定するか、[アイコンボタン](/ja/smart/actions/icon-buttons/)を使います。

```html
<sf-button-icon icon="close" aria-label="閉じる"></sf-button-icon>
```

Tab で内部ボタンにフォーカスし、Enter・スペースで実行します。コードからはホストのメソッドでフォーカスできます。

```js
document.querySelector('sf-button').focus();
```

無効な操作の理由はテキストで示し、ボタンと関連付けてください。

```html
<sf-button text="送信" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">送信先を入力してください。</p>
```

ボタンがメニューやパネルを開く場合は開閉状態も読み上げます。

```js
menuButton.expanded = true; // aria-expanded="true" 内部ボタンに設定
```

見た目のキー表示は読み上げ対象から外し、aria-keyshortcuts で操作を伝えます。赤色だけに頼らず[削除](#削除)する対象を名前に含めます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 1/3（最小）から 3（最大）までのボタンサイズ。 |
| `height` | 文字列 | `default` | `low`, `default`, `high`, `highest` | size が文字・アイコン・内側のスケールを決め、height が low、default、high、highest の高さを選びます。サイズ順の高さ（px）はデスクトップで 24/28/32/40、28/32/40/48、32/40/48/56、40/48/56/68、48/56/68/80。モバイルで 20/24/28/36、24/28/36/44、28/36/44/52、36/44/52/64、44/52/64/76 です。高さの増加の半分だけ横余白も増えます。コンパクト領域では一段下から選び、未知の値は警告後 default を使います。 |
| `appearance` | 文字列 | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | default は塗りつぶし、tonal は淡い背景、outline は枠、ghost はホバーまで透明、plain は常に透明で枠がなく、ホバー・押下・キーボードフォーカス・メニュー展開時に名前に下線が付きます。旧 link は ghost、リンク先は href で指定します。2027-01-01 までは旧 surface を tonal と on-surface として扱い、ページごとに警告します。削除は default・outline・ghost、danger と tonal・surface の組合せは同日まで outline です。 |
| `scheme` | 文字列 | `primary` | `primary`, `on-surface`, `on-surface-variant` | primary は強調、on-surface は通常の中立色、on-surface-variant は中立の枠・背景に控えめな文字色 --sf-on-surface-variant を使います。2027-01-01 まで旧 secondary は on-surface として扱い、警告を 1 回出します。バッジやタブ、セグメントでは secondary を使えます。status が指定されると優先します。 |
| `status` | 文字列 | 空 | 空、`danger` | 削除・破棄などは danger を指定し、エラー色で示します。旧称は error。success、warning、info などは対応しておらず、状態色を適用せず 1 回警告します。 |
| `text-position` | 文字列 | `center` | `start`, `center`, `end`, `justify` | 内容より幅が広い場合のラベル配置。 |
| `text` | 文字列 | 空 | — | 操作名。例：「保存」。 |
| `segment` | 文字列 | 空 | 空、`start`, `middle`, `end` | グループに連結する位置。start・middle・end は隣り合う角を直角にします。単独なら省略します。 |
| `icon` | 文字列 | 空 | 例： `home`, `settings`, `search`, `edit`, `check`, `close` | edit などのアイコン名。 |
| `icon-start` | 文字列 | 空 | 例： `home`, `settings`, `search`, `edit`, `check`, `close` | 名前の前のアイコン。例：add。 |
| `icon-end` | 文字列 | 空 | 例： `home`, `settings`, `search`, `edit`, `check`, `close` | 名前の後のアイコン。例：arrow_forward。 |
| `icon-position` | 文字列 | `start` | `start`, `end` | icon の位置。start は名前の前、end は後です。 |
| `radius` | 文字列 | 空 | 空、`default`, `square`, `rounded` | square は直角、rounded は両端が丸くなります。 |
| `full-width` | 真偽値 | 偽 | — | コンテナ全幅にし、高さを変えず内容を中央に揃えます。未指定なら名前に合わせます。 |
| `overflow` | 文字列 | `wrap` | `wrap`, `truncate` | wrap はラベルを折り返して全文を表示。truncate は max-width とコンテナ幅の小さい方に合わせて 1 行に省略します。アイコンや矢印、キー表示は縮めません。省略時だけ、ホバー・キーボードフォーカスでラベル全文またはホストの title を Framework のヒントに表示します。読み上げ名は常に全文です。 |
| `max-width` | 文字列 | 空 | — | truncate の最大幅。rem・vw などの長さ、min()、var(--sf-...) などが指定でき、--sf-button-max-width より優先します。両方なければコンテナ幅です。セミコロン、波かっこ、山かっこ、二重引用符、バックスラッシュを含む値は拒否します。 |
| `loading` | 真偽値 | 偽 | — | アイコンと同じ大きさのスピナーを先頭アイコン、なければ末尾アイコンと交換します。アイコンがなければ名前に重ねて幅を維持します。data-sf-spinner と配色を継承し、再操作を防ぎます。disabled と併用すると無効の外観です。 |
| `disabled` | 真偽値 | 偽 | — | ボタンを無効にします。 |
| `native-type` | 文字列 | `button` | `button`, `submit`, `reset` | ネイティブボタンの種別。button、submit、reset。 |
| `form` | 文字列 | 空 | — | 送信またはリセットの対象フォーム ID。ウィザードのフッターなどフォーム外からも動作します。リンクでは無効です。 |
| `name` | 文字列 | 空 | — | 送信ボタンの value に対応するフォームのキー。 |
| `value` | 文字列 | 空 | — | 押した送信ボタンから name の下で送る値。例：next、skip。循環ボタンでは現在の値です。 |
| `href` | 文字列 | 空 | — | 相対パス、フラグメント、HTTP(S)、mailto、tel は通常のリンクとして描画し、新しいタブでも開けます。その他のスキームはボタンのままです。リンクは native-type、expanded、pressed を無視し、disabled・loading 中は移動できません。 |
| `target` | 文字列 | 空 | — | リンク先のターゲット。_blank は新しいタブ。ボタンには作用しません。 |
| `rel` | 文字列 | 空 | — | リンクの関係。_blank で省略すると noopener noreferrer が付きます。ボタンでは無効です。 |
| `shortcut` | 文字列 | 空 | — | ボタンの末尾に表示するキーボードショートカット。ラベルの色で、kbd コンポーネントの控えめなキーとして描画します。語を + でつなぎます。例：`mod+k`（Mac では ⌘K、その他のシステムでは Ctrl K）、`shift+mod+p`（⇧⌘P、Ctrl Shift P）、`shift+/`、`/`、`escape`。`mod` は Apple のプラットフォームでは Cmd、その他では Ctrl です。指定方法はこれだけで、ページ側でキーを装飾する必要はありません。内部のボタンの `aria-keyshortcuts` にも書き込まれます。`SF.shortcuts` に登録したアクションの id（`block.duplicate`）を指定すると、そのアクションのキーを描画します。空ならキーは表示しません。 |
| `shortcut-listen` | 真偽値 | 偽 | — | ボタンがページ上で自分のショートカットを待ち受け、押されるとクリックと同じように動作します。ページ共通のレジストリ（`SF.shortcuts`）を通すため、同じショートカットを持つ二つのボタンのうち、押せるもののなかで後から追加されたほうだけが押されます。文字を入力するショートカットは、編集可能なフィールドにフォーカスがある間は反応しません。アクションの id は描画されますが、待ち受けはしません。 |
| `shrink` | 文字列 | `none` | `none`, `icon` | 親のツールバーから要求された場合、icon は高さを維持した正方形の ghost アイコンにします。操作名、aria-keyshortcuts、ラベルとキーのヒントを保ちます。none は縮小しません。sf-header-site の collapse="auto" はナビゲーションを折りたたむ前に data-shrunk を設定します。アイコンが必要です。 |
| `expanded` | 真偽値 | 偽 | — | 対応するメニューやパネルの開閉状態を伝えます。true は展開、false は折りたたみ、省略時は開閉状態を伝えません。 |
| `pressed` | 真偽値 | 偽 | — | トグルの aria-pressed。オンの中立色 outline・ghost は primary-container と塗りつぶしアイコン、outline は枠も維持します。default は各配色の押下色と塗りつぶしアイコンです。他の形式は外観を維持して警告を 1 回出します。択一選択は sf-segmented を使います。false はオフ、省略は通常のボタンです。 |
| `text-pressed` | 文字列 | 空 | — | オン時のラベル。例：「お気に入りに追加」を「お気に入り登録済み」に切り替え、名前で状態を伝えます。 |
| `theme-cycle` | 文字列 | 空 | — | 内蔵のテーマ切り替え。空属性なら表示中のテーマの逆、もう一方、システム設定の順に進みます。"light dark" ならライトとダークのみ。contrast・light_mode・dark_mode のアイコンと言語別の説明を使い、cycle より優先します。 |
| `split` | 真偽値 | 偽 | — | menu と使うと、主要操作と同じ高さの矢印ボタンを 1 px の境界で連結し、Tab 停止点を二つ持ちます。矢印の Enter・スペース・下で先頭、上で末尾を選択してメニューを開き、Esc は矢印に戻ります。default+primary または outline+on-surface に対応し、他の形式や危険な操作は警告後、通常のメニューボタンにします。主要操作は候補に重複させず、候補がなければ普通のボタンになります。 |
| `aria-label` | 文字列 | 空 | — | 操作の読み上げ名。ラベルがなければ必須です。 |
| `cycle` | リスト | `[]` | 例： `[{"value":"off","label":"オフ","icon":"repeat"},{"value":"all","label":"すべて","icon":"repeat","pressed":true},{"value":"one","label":"1 曲","icon":"repeat_one","pressed":true}]` | {value, label, icon, pressed?} の配列。現在値を操作名とアイコンに反映し、ヒントには現在と次の値を表示します。操作後に新しい値を控えめに読み上げ、change の {previous, value, item} で通知します。pressed・text-pressed を併用すると無視して 1 回警告します。 |
| `menu` | リスト | `[]` | — | sf-menu-context 形式の項目 {id, text, icon?, caption?, shortcut?, disabled?, status?}、区切り、見出し。menu のみなら押すと press の代わりにメニューを開き、aria-haspopup と aria-expanded を設定します。icon-end の指定がなければ expand_more を表示します。選択は select の {id, entry} で通知します。href または cycle と併用すると無視して警告します。 |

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
| `onClick(handler: function, options?: object\|boolean)` | オブジェクト | click をホストで購読し、要素を返します。 |
| `onFocus(handler: function, options?: object\|boolean)` | オブジェクト | focusin をホストで購読し、要素を返します。 |
| `onBlur(handler: function, options?: object\|boolean)` | オブジェクト | focusout をホストで購読し、要素を返します。 |
| `onMouseEnter(handler: function, options?: object\|boolean)` | オブジェクト | mouseenter をホストで購読し、要素を返します。 |
| `onMouseLeave(handler: function, options?: object\|boolean)` | オブジェクト | mouseleave をホストで購読し、要素を返します。 |
| `setDisabled(nextValue?: boolean)` | オブジェクト | true で無効、false で有効にし、要素を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-button-press` | 空オブジェクト | ボタン・リンクをクリック、Enter、スペース、またはショートカットで操作したとき。無効・読み込み中は発行しません。 |
| `change` | `{ previous: string, value: string, item: object\|null }` | cycle または theme-cycle が次の値に移った後、press に続いてホストからバブリングします。テーマでは適用後に発行し、通常のボタンでは発行しません。 |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | メニューまたは分割ボタンで項目を選択したとき。閉じてフォーカスをトリガーに戻し、ホストから Shadow DOM 境界を越えてバブリングします。内部メニューの選択イベントは外へ出ません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-button>`、契約 `smart.button`、バージョン `1.20.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ボタンとして読み上げます。ラベルまたは aria-label を指定し、Tab、Enter、スペース、上下矢印、Esc で操作できます。 |
| [レイアウトの定義](/ja/guide/layouts/building/smart-component/#宣言的契約) | smart.button ノード。root-class、root-style、cycle、menu 以外の上記属性を指定できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### 開発時の注意点

**データ属性。** ホストの data-* はサイズ、フォーカス、操作を持つ内部ボタンに渡します。内部だけで属性を取り除いても次の描画で戻るため removeHostDataAttribute を使います。

```js
const inner = panel.querySelector('[data-action="save"]'); // 内部ボタン
const tag = inner.closest('sf-button');                    // カスタム要素
tag.dataAttributes.action;                                 // 'save'
```

**ボタンの値。** ホストの value プロパティは設定オブジェクトです。フォーム送信には value 属性を使います。

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — フォーム送信時の値
```

**その他の属性。** title や aria-describedby など、独自 API に含まれない属性は内部ボタンにコピーします。定義済みの属性と class、style、id、slot はホストに残ります。

## 関連項目

- [アイコンボタン](/ja/smart/actions/icon-buttons/) — アイコンだけの操作。
- [セグメントコントロール](/ja/smart/actions/segmented/) — ボタンの中から一つを選択。
- [ボタンの CSS クラス](/ja/components/actions/buttons/) — 静的な表示。
- [スピナー](/ja/smart/feedback/spinner/) — 読み込み中の形状。
- [キー表示](/ja/components/content/kbd/) — ショートカットの表記。
- レシピ：[選択カード](/ja/recipes/find/choice-cards/)、[行の選択と一括操作](/ja/recipes/remove/bulk-actions/)、[レコードカード](/ja/recipes/edit/record-card/)、[コピー](/ja/recipes/notify/copy/)、[一覧の末尾](/ja/recipes/find/list-bottom/)、[フォーム付きダイアログ](/ja/recipes/edit/dialog-form/)、[購入手続き](/ja/recipes/edit/checkout/)、[ブランド配色とテーマ](/ja/recipes/edit/brand-theme/)、[一覧ツールバー](/ja/recipes/find/list-toolbar/)、[利用開始の手順](/ja/recipes/progress/onboarding-checklist/)、[初期描画](/ja/recipes/progress/first-paint/)、[ヒーローとプロモーション](/ja/recipes/decorate/hero-and-promo/)、[空状態と最初の操作](/ja/recipes/progress/empty-state/)、[保存とフォームエラー](/ja/recipes/edit/save-and-errors/)、[レコード一覧](/ja/recipes/find/resource-list/)、[通知一覧](/ja/recipes/notify/notifications/)、[削除](/ja/recipes/remove/delete/)、[フィルタードロワー](/ja/recipes/find/filter-drawer/)、[設定フォーム](/ja/recipes/edit/settings-form/)。
