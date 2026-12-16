---
title: "ツリー"
description: "セクション、フォルダー、カテゴリの階層を表示し、枝を開閉できます。"
profile: reference
---

# ツリー

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

ツリーは階層的な構造——フォルダ、セクション、カテゴリ——を表示し、ブランチを展開・収めることができます。サイト内のページ間のナビゲーションでサブメニューを使用する場合は、[メニュー](/ja/components/navigation/menu/)を使用し、2段階の階層には通常、[リスト](/ja/smart/content/list-item/)が適しています。

## サンプル

:::example {id="components/tree/overview" label="ファイルツリー"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `sf-tree` → ノード `sf-tree-item` → ライン `sf-tree-item-container` およびその子ノードのグループ `sf-tree-group`。

- ルート `sf-tree` と `aria-label`。ルートおよびノードは縦に並ぶ：各行は4px離隔、枝はグループから4px離れている。役割 `tree` はスクリプトを設定する。
- ノード `sf-tree-item` — ルートまたはグループの直接の子。その行 `sf-tree-item-container` にユーティリティ `flex items-cross-center` が含まれており、切り替えボタン、タイプアイコン `sf-tree-node-icon`、およびラベル `sf-tree-item-name` を含む。
- 子要素は親の内側に `sf-tree-group` あり、グループは階層的な余白と `role="group"` を提供します。親の直下に記述された要素はスクリプトが自動的にグループにまとめて扱います。
- ブランチスイッチ — ラインの最初の要素：ボタン `sf-icon-button` または矢印 `sf-tree-chevron` で、矢印 `chevron_right` または `keyboard_arrow_down` に加えられる。リストの場合は `sf-tree-toggle-spacer` がその場所に配置されます。
- ラベルはリンクになることもできます `<a href>`：その場合、Enterキーを押すと該当のノードがそのリンクに移動します。

### ツリーのノード

ノード `sf-tree-item` — ティーの1行：ブランチのスイッチ、アイコン、およびラベル。ブランチの子ノードグループは、その行の後に直ちに表示されます `sf-tree-group`。ツリーとは別にノードは使用されません：展開、役割、およびキーボード操作はルートに適用されます `sf-tree`。

ノードの属性： `open` — ブランチが展開されている、 `data-value` — ツリーイベントの値、 `data-open-icon` および `data-closed-icon` — 開いているブランチと閉じたブランチのアイコン（デフォルトで `folder_open` および `folder`）、 `aria-disabled="true"` — ノードがアクセス不可です。

:::example {id="components/tree-item/overview" label="ブランチとリーフ"}
:::

#### ノードアイコン

種類を示す `sf-icon sf-tree-node-icon` は、開閉ボタンとラベルの間に配置します。枝にはフォルダー、葉にはページ、ファイル、画像などの種類に合ったアイコンを使います。通常は淡色で、ホバー中や選択中はラベルの色になります。別の色は `--sf-tree-item-icon-color` で指定します（[変数](#変数)を参照）。種類アイコンを省略したツリーでは、行頭に矢印だけが表示されます。

:::example {id="components/tree-item/icon" label="アイコン付きノード"}
:::

#### リンクとして機能するラベル

ノードに移動先がある場合は、ラベルをリンク `<a class="sf-tree-item-name">` にします。ノード上で Enter キーを押すと移動します。フォーカスはノード自体が受けるため、リンクには `tabindex="-1"` を付けて `Tab` キーの移動順から外します。

:::example {id="components/tree-item/link" label="リンク付きラベル"}
:::

## バリエーション

### ブランチスイッチ

スイッチ — ショートカット：スクリプトは、開いたブランチに対してボタン `sf-icon-button` または矢印 `sf-tree-chevron` にアイコン `keyboard_arrow_down` を表示し、閉じたブランチに対して `chevron_right` を表示する。いずれかの要素をクリックすると、ブランチが展開または収縮される。他の行をクリックすると、その行にフォーカスが移る。ツリーに選択がなければ、ブランチを展開または葉を展開する。ブランチのタイプアイコンは、そのブランチと共に変更される：開いているとき `folder_open`、閉じているとき `folder`。チェックボックスで選択すると、[スマートツリー](/ja/smart/navigation/tree/)が描かれる。

:::example {id="components/tree/toggle" label="ボタンと矢印"}
:::

### サイズ

`sf-tree--size-1/2`, `sf-tree--size-2` • [リファレンス](#クラス)

ツリーの行 — コントロール要素の段階：行の高さ、スケルトンのカラムとサインのサイズ、およびテキストのラベルは1つの段階から取得されます。サイズ1はデフォルト（40px、スマートフォンでは36px）、`sf-tree--size-1/2`は狭いパネル用、`sf-tree--size-2`はより大きいサイズです。各次のレベルはスケルトンのカラムと間隔分ずれ、子要素のサインは親要素のラベルの下に配置されます。

:::example {id="components/tree/sizes" label="サイズ 1/2、1、2"}
:::

### 静的ツリー

`sf-tree--static` • [リファレンス](#クラス)

`sf-tree--static` はテキスト内の構造を示します — プロジェクトファイル、ドキュメントのセクション。これは `ul`/`li` のグループ `sf-tree-group` のリストです：シェルロンのない、クリックのない、Tabの停止のない、ハイライトのない状態。各行はテキスト行で、ラベルはモノスペースフォントで表示され、説明 `sf-tree-item-note` はラベルの下に短い行で配置されます。スクリプトはこのようなツリーを変更しません。

:::example {id="components/tree/static" label="プロジェクト構成"}
:::

### 葉の揃え方

`sf-tree-toggle-spacer` は リストのスイッチに位置を占め、リストと枝のラベルが1行に並びます。ツリーのどのノードも展開されない場合、ルートノードの属性 `data-sf-tree-flat="true"` でこれらの余白を削除します。

:::example {id="components/tree/alignment" label="葉の揃え方"}
:::

## 状態

マウスオーバーでハイライトされるのは、カーソルの位置にある行のみで、親要素はハイライトされません。この状態はコンポーネントが自ら表示します。`--sf-surface-container-hover`

### 公開されました

ノードにクラスまたは属性 `open` を設定することで、そのグループを示します。スクリプトはそれらを一致させ、ブランチ `aria-expanded` を設定し、スイッチアイコンを更新します。葉ノード `open` ではその状態が解除されます。

:::example {id="components/tree/states" label="閉じた枝と開いた枝"}
:::

### 選択状態

ルートの `data-selection` で選択を有効にします。`single` は単一選択、`multiple` は複数選択です。複数選択ではルートに `aria-multiselectable` が付きます。Space キーまたは行のクリックで選んだノードに `aria-selected="true"` と `active` が付き、柔らかな主色 `--sf-primary-container` で表示されます。選択行にポインターを重ねると同系色で 1 段階暗くなります。`data-selection` を省略すると、Space キーは葉で Enter キーを押すのと同様にノードを実行するだけです。

:::example {id="components/tree/state-selected" label="選択されたノード"}
:::

### 現在のページ

ページ間のナビゲーションとして木構造を使用する場合、現在のページには `aria-current="page"`: ベースカラーで背景を塗り、テキストを太字に、シャイロとアイコンはテキストの色に合わせる。現在のページが含まれる収められたブランチは、背景を塗らないで太字のテキストで表示し、ブランチが閉じられている場合でも、その位置が確認できるようにする。

:::example {id="components/tree/current" label="現在のページおよびそのノードを収めている枝"}
:::

### 無効状態

`aria-disabled="true"` ノードを静かにし、マウスオーバー時にハイライトを消します。Enterキーはこのリストをアクティブにしません。

:::example {id="components/tree/state-disabled" label="アクセスできないノード"}
:::

### フォーカス

フォーカスされているノードは、 `:focus-visible` で行内にリングを取得します。例では、フォーカスは `focus-visible` というクラスで示され、そのCSSコンポーネントはこのクラスとパーセプトクラスを同等に読み取ります。

:::example {id="components/tree/state-focus" label="フォーカス中のノード"}
:::

## アクセシビリティ

スクリプトはルートに `role="tree"`、ノードに `role="treeitem"`、グループに `role="group"`、ブランチに `aria-expanded`を設定し、Tabの順序で1つのノードを残します。作者はルートに `aria-label`または`aria-labelledby`を指定します。

キー：上・下の矢印キー — 隠れず表示される隣接ノード、Home および End — 最初および最後のノード。右矢印キー — 分岐を展開し、すでに展開されている場合は最初の子ノードに移動。左矢印キー — 分岐を収めたり、親ノードに移動したり。Enter — 分岐を展開または葉ノードをアクティブ化。スペースキー — ノードを選択。文字入力で入力された文字で開始するノードのラベルにフォーカスを移動。

展開ボタンはマウスで矢印キーと同じ操作ができるようにするものです。枝が開いているかどうかはノードの `aria-expanded` が伝えます。ボタンには `tabindex="-1"` と `aria-hidden="true"` を指定します。これで Tab キーが枝ごとに止まらず、ノード名を読み上げる際にラベルが重複しません。

## JavaScript

スクリプトは自動的に接続され、各 `.sf-tree` を処理します。その中で、スマートコンポーネント `<sf-tree>` 内のルートは通過します。

| 関数 | 効果 |
|:---|:---|
| `SF.Tree.init(target)` | `target` にツリーを埋め込みます |
| `SF.Tree.sync(root)` | マーキングの変更後に、ロール、グループ、およびアイコンを再計算します。 |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | 枝を展開します、収めます、または切り替えます。リストの場合は `false` を返します |

イベントが発生します。その名前はスマートコンポーネントと同じです: `<sf-tree>`

| イベント | どこで、いつ | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | ノードで：ブランチが展開されているか、または折りたたまれているか | `id`, `open`, `value` |
| `sf-tree-open` | ノードで: リストのラベルがリンクでない場合、Enterを押す | `id`, `value` |
| `sf-tree-select` | 根元：選択が変更されました | `ids`, `id`, `selected` |

`id` および `value` — ノードの `data-value` 属性。 `detail` にはデータのみが含まれる。ノード自体は `event.target`（ `sf-tree-select` ではルート、 `id` で検索）です。選択は、これまで通り `data-selection`（値 `single` および `multiple`）を含みます。

コンポーネントはクラス `Tree`: `SF.Loader` が `sf-loader-init` イベントに応じて `window` に表示され、スクリプトの読み込み時に `SF.Loader.ready('Tree', callback)` が `callback` を呼び出す。

ボタンの例では、コードのブランチを展開および収縮し、ファイル上でのEnterキー押下で `sf-tree-open` を送信し、ページは開かれたファイルを指定します。

:::example {id="components/tree/open" label="コードからなる木" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## クラス

**`sf-tree`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-tree` |
| 構成要素 | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| モディファイザー | `sf-tree--static` |
| サイズ | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-tree-item` |
| 構成要素 | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| モディファイザー | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらの変数はコンポーネントの設定表面です。その名前は安定しています。変数をリネームまたは削除することは、変更ログに記録され、警告として属性として扱われます。フレームワークはこれらの変数の値を設定しません。そのため、値はコンポーネント自身（`sf-tree-item, .sf-tree-item`）またはその親要素に設定できます。変数は静的ビューに作用します。マウスオーバー、フォーカス、クリック、非表示、エラーなどの状態は上層に描画されるため、状態は常に視認できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-tree-item-gap` | シェル、フラッグ、サイン、および名前の間の間隔。sf-treeのレベルのステップはそれの後に続きます。 | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | ツリー外では名前の色。ツリー内では名前は自身の行の色を取得します。 | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | シェイバーとマークの色 | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | ドラッグされているノードに落ちるノードの塗りつぶし。 | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | ドラッグされるノードに落ちるときの点線円 | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

これらの変数はコンポーネントの設定表面です。その名前は安定しています。変数をリネームまたは削除することは、変更ログを通じて警告とともにのみ可能です。フレームワークはこれらの変数の値を設定しません。そのため、値はコンポーネント自身（`sf-tree, .sf-tree`）またはその親要素に設定できます。変数は静的ビューに作用します。マウスオーバー、フォーカス、クリック、非表示、エラーなどの状態は上層に描画されるため、状態は常に視認可能です。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-tree-gap` | 行間の間隔：4、メニューの列と同じです。 | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | ツリー内の各行の両側に余白を付ける。 | `var(--sf-space-1)` |
| `--sf-tree-indent` | 各レベルが前レベルからどれだけ離れているか。デフォルトでは最初のカラムと行内の間隔なので、子要素の最初のカラムは親要素の2番目のカラムの上に配置されます。 | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | ラインの角の丸め. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | テキストの行の色です。 | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | 選択されたまたは現在の行の塗りつぶし。 | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### 内部構造

その他の変数はコンポーネントの内部接続回路です。モディファイアが値を設定し、その部分が値を読み取ります。その名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-tree`, `.sf-tree-item`）。その変数にはモディファイアが独自に値を設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | 未設定。モディファイアによる設定例：`.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## 関連項目

- [メニュー](/ja/components/navigation/menu/)
- [ツリー — スマートコンポーネント](/ja/smart/navigation/tree/)
