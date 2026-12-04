---
title: "サイトヘッダー"
description: "ブランド、ナビゲーション、リンク、ツールを上部にまとめます。幅が狭い場合はメニューからサイドパネルを開けます。"
---

# サイトヘッダー

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

サイト上部にブランド、セクション、リンク、ツールをコンテナ幅に合わせて 1 行で表示します。幅が狭くなるとセクションとリンクはメニューボタンから開くパネルに移動します。エフェクトカタログ、ドキュメント、ポータルなど SIMAI の各サイトで共有するヘッダーです。

ヘッダーは配置を受け持ちます。ロゴ、セクション、検索、言語、テーマ、色の選択は、サイト側で SIMAI Framework のコンポーネントを使って各スロットに渡します。

## 使用例

:::example {id="smart-components/site-header/overview" label="サイトヘッダー" preview=sandbox}
:::

## マークアップ

brand にブランド、名前のないスロットにナビゲーション、actions にリンク、tools にツールを配置します。ヘッダーが利用できる幅に応じて位置を調整します。

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="サイト内のセクション">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="テーマ"></sf-segmented>
</sf-header-site>
```

| スロット | 広い表示 | 狭い表示 |
|:---|:---|:---|
| `brand` | 行頭 | ヘッダー内に残る |
| 名前なし（`nav`） | ブランドの後の空き領域。navigation-align="center" なら中央 | パネル内で縦に並ぶ |
| `actions` | ツールの前 | パネル内のセクションの下 |
| `tools` | 行末 | 検索・プロフィールなどはバーに残り、sf-language と theme-switch はパネル内の設定へ移る |
| `sheet` | 非表示 | パネルの末尾 |

- ナビゲーションにはページの `<nav aria-label>`、または orientation="horizontal" collapse="none" の[メニュー](/ja/smart/navigation/menu/)を使います。パネルに移る際はヘッダーがメニューの orientation を縦向きにします。
- tools には検索、プロフィール、言語、テーマ（`<sf-segmented theme-switch>`）、色の選択などを置きます。狭い表示ではメニュー、ブランド、検索、プロフィールをバーに残し、言語とテーマをパネル内の設定へ移します。同じ要素を移動するため状態も保たれます。優先度の低いものは actions に置きます。
- sheet はドキュメントツリーなどパネル専用の内容です。sf-header-site-opened を受けて後から入力することもできます。

## バリエーション

### 折りたたみの幅

collapse はウィンドウではなくヘッダー自体の幅で切り替えます。sm は 32rem、md は 44rem、既定の lg は 60rem、xl は 72rem です。always は常にパネル、none は折りたたみなしです。広いウィンドウ内の狭いカラムや埋め込みでも適切に折りたたみ、メニューボタンと他のツールが重なりません。CSS のコンテナ条件で判定するため、スクリプトの読み込み前から反映されます。

auto は行の実際の寸法を測ります。まず shrink="icon" の sf-button がアイコン表示に変わり、次にセクションを一つずつ「その他」にまとめます。最後のセクションと「その他」も並ばなくなった段階でメニューボタンとパネルに切り替えます。スクリプトの読み込み前は md と同じ条件で表示します。

:::example {id="smart-components/site-header/collapse" label="折りたたみ幅の切り替え" preview=sandbox}
:::

### メニューボタンの位置

`menu-placement` • 既定値 `inline-start` • [属性の一覧](#属性)

折りたたんだときのメニューボタンとパネルは同じ側に置きます。inline-start はブランドより前、inline-end はツールの後で、その側からパネルが開きます。右から左に書くページでは左右が反転します。

:::example {id="smart-components/site-header/menu-placement" label="行頭と行末のメニューボタン" preview=sandbox}
:::

### ページ独自のメニューボタン

`data-header-site`、`aria-controls` • [メソッド](#メソッド)

ヘッダー下の「カタログ」など、ページ側のボタンからもパネルを開けます。data-header-site="toggle" と、ヘッダーの id を示す aria-controls を付けてください。ヘッダーが aria-expanded を更新します。open は開くだけ、close は閉じるだけです。

ページ独自のボタンがパネルの外で表示されている間、ヘッダーは自分のボタンを隠します。パネルを開くボタンが二重になりません。

:::example {id="smart-components/site-header/own-toggle" label="独自のボタンでパネルを開く" preview=sandbox}
:::

### サイズと上端への固定

size はバー内の操作の段階（既定 1 または 1/2）です。バーの高さはその段階の要素の高さ、上下の --sf-space-1、1 px の枠線で決まります。スロット内の各ボタンにも同じ size を指定します。sticky はスクロール中も上端に残します。

:::example {id="smart-components/site-header/compact" label="コンパクト表示と固定ヘッダー" preview=sandbox}
:::

### ナビゲーションを中央に配置

navigation-align は広い表示でのセクションの位置です。既定の start はブランドの直後、center はブランドとツールの間の中央に置きます。両側に十分な余裕があれば正確に中央に収まり、片側が広くなれば重ならない位置に移ります。actions がある場合はブランドとリンクの間で中央に揃えます。初期表示から CSS で配置されます。Docara と同じ外観には appearance="navigation" の[ヘッダーナビゲーション](/ja/smart/navigation/menu/#ヘッダーナビゲーション)を使います。

:::example {id="smart-components/site-header/center" label="セクションを中央に配置" preview=sandbox}
:::

## 動作

### パネルとイベント

パネルは暗い背景の上に、指定された端から開きます。[ドロワー](/ja/smart/overlays/drawer/)や[モーダル](/ja/smart/overlays/modal/)と共通のレイヤー管理を使い、Escape と Tab は最前面のレイヤーだけが受け取ります。パネルが開いている間はページのスクロールを止めます。

open()、close({reason})、toggle() はメニューボタンと同じ開閉を行います。sf-header-site-open をキャンセルすると開きません。sf-header-site-close の reason は close、escape、outside、cancelled、api のいずれかです。

例ではパネルを初めて開いたとき、sheet スロットにドキュメントツリーを生成します。

:::example {id="smart-components/site-header/sheet" label="開いたときにパネルの内容を生成" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

背景や閉じるボタンを押す、パネル内のリンクを選択する、または幅が折りたたみのしきい値を超えると閉じます。

### ページの余白と配置

左右の余白は .container と同じ --sf-container-gutter を使います。サイト側で一度設定すればページ全体と揃います。公開変数は --sf-site-header-background-color、--sf-site-header-color、--sf-site-header-border-color、--sf-site-header-block-size、--sf-site-header-gap、--sf-site-header-tools-gap（ツール間、色見本とリセットの間隔）、--sf-site-header-brand-size、--sf-site-header-sheet-inline-size、--sf-site-header-z-index です。

## 利用場面

### 検索、言語、テーマ、ユーザーメニュー

サイトのツールは tools に置きます。狭い表示では検索とプロフィールがバーに残り、言語とテーマはパネル内の設定に移ります。例では[検索](/ja/smart/composite/search/)、言語、[テーマ](/ja/components/tools/theme/)、メニューを開く[アバター](/ja/smart/content/avatar/#ユーザーメニュー)の順です。どれもバーと同じサイズ 1/2 です。例の幅を縮めるとパネルを確認できます。

:::example {id="smart-components/site-header/tools" label="サイトのツールを並べたヘッダー" preview=sandbox}
:::

## アクセシビリティ

- `<header>` が main、article、aside、nav、section の外にあるときは、ページのバナーランドマークになります。
- ナビゲーションはサイトが指定した aria-label を持つ `<nav>` です。ヘッダーが二重に囲むことはありません。
- メニューボタンは aria-haspopup="dialog"、aria-controls、aria-expanded を持ち、パネルは label の見出しを名前とするダイアログです。
- Tab はブランド、セクション、リンク、ツールを順に移り、パネル内ではその内部だけを移動します。メニューボタンで Enter またはスペースを押すと現在のページのリンク（なければ最初のリンク）にフォーカスが移り、Escape で閉じるとボタンに戻ります。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `collapse` | 文字列 | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | ヘッダー自体が指定した幅（sm: 32rem、md: 44rem、lg: 60rem、xl: 72rem）を下回るとパネル表示にします。always は常時、none は折りたたみなし、auto は実際の幅に合わせて順に縮めます。 |
| `fit` | 真偽値 | 偽 | — | 指定した幅以上で auto と同様にツールを縮め、余分なナビゲーションをまとめます。指定幅未満ではパネルに切り替えます。 |
| `menu-placement` | 文字列 | `inline-start` | `inline-start`, `inline-end` | ボタンとパネルの位置。inline-start はブランドの前、inline-end はツールの後。書字方向に合わせて反転します。 |
| `sticky` | 真偽値 | 偽 | — | スクロール時もウィンドウ上端に固定します。ページ先頭は平らで、コンテンツが下を通ると影を表示します。 |
| `size` | 文字列 | `1` | `1/2`, `1` | バー、メニュー・閉じるボタンのサイズ段階。スロット内の操作にはサイト側で同じ段階を指定します。 |
| `navigation-align` | 文字列 | `start` | `start`, `center` | 幅広い表示でのナビゲーションの位置。start はブランドの直後、center はブランドとツールの間の中央です。 |
| `label` | 文字列 | — | — | パネルの見出しとアクセシブルな名前。既定はページの言語で「メニュー」に相当する名前です。 |
| `menu-label` | 文字列 | — | — | メニューボタンの読み上げ名。省略時は現在の言語でメニューを開く操作を表します。 |
| `close-label` | 文字列 | — | — | パネルを閉じるボタンの読み上げ名。省略時は現在の言語の既定値です。 |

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
| `open()` | オブジェクト | パネルを開きます。ヘッダーが折りたたまれていない場合や、ページが sf-header-site-open をキャンセルした場合は拒否します。 |
| `close(args: object)` | オブジェクト | パネルを閉じます。既に閉じている場合や、sf-header-site-close がキャンセルされた場合は拒否します。 |
| `toggle()` | オブジェクト | パネルの開閉を切り替えます。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-header-site-open` | 空のオブジェクト | 開く直前。ページ側でキャンセルできます。 |
| `sf-header-site-opened` | 空のオブジェクト | 開いた直後。sheet の遅延読み込みはこの時点で実行します。 |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 閉じる直前。理由はボタン、Escape、背景、キャンセル、API など。パネル内のリンクや表示幅による閉じる操作の理由は api です。 |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | パネルを閉じた後。閉じた理由を含みます。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-header-site>`、契約 `smart.header-site`、バージョン `1.17.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | サイトヘッダーとして読み上げられます。Tab でロゴ、セクション、リンク、ツールを移り、メニューの開閉とパネル内の移動はキーボードだけで操作できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-site` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-site` |

## 関連項目

- [メニュー](/ja/smart/navigation/menu/) — サイトのセクションを横または縦に表示。
- [ドロワー](/ja/smart/overlays/drawer/) — 共通のレイヤー管理を使うパネル。
- [ページヘッダー](/ja/smart/composite/page-header/) — 個々のページの内容を示すヘッダー。
- レシピ「[サイトヘッダー](/ja/recipes/navigate/site-header/)」。
