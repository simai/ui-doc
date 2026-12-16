---
title: "アコーディオン"
description: "見出しを押すと、対応するセクションが開閉します。"
profile: reference
---

# アコーディオン

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

アコーディオンは、それぞれのヘッダーのもとにあるコンテンツのセクションを展開・収縮させます。長いページに独立したセクション（質問と回答、詳細、設定など）がある場合に、構造を失わずページを簡素にできます。重要な通知および次のステップは、アコーディオン内で隠してはなりません。

## サンプル

:::example {id="components/accordion/overview" label="2つのセクションからなるアクコードン"}
:::

## マークアップ

最小の構成は上記の例で示されています。各要素の包含関係は、 `article.sf-accordion` → タイトル `sf-accordion-heading` → ボタン `sf-accordion-trigger` → メッセージ `sf-accordion-title` およびアイコン `sf-icon`、その後パネル `sf-accordion-content` です。

- タイトル — 実際の `<h2>`…`<h6>` そのレベルは、ページ構造に必要なものです。CSS はその余白とフォントを削除します。
- ボタン — ナイティブな `<button type="button">` と `aria-expanded`。スクリプトはそれをパネルと関連付け、 `id`、 `aria-controls` を設定し、パネルと `role="region"` との間で `aria-labelledby` を実行する。
- 閉じたパネルは `hidden` アトリビュートと `hidden` クラスを持つ。開いたパネルはそれらを持たない。初期状態はマークアップで定義され、以降はスクリプトがその状態を管理する。
- スクリプトは自ら `sf-icon` を埋めます： `chevron_right` または、プラス付きのバージョンでは `add` および `remove`。
- スクリプトは、ページのロード時にアコーディオンをインストールします。以降に挿入された要素にも適用されます。

## バリエーション

### サーフェス

`sf-accordion--outline`, `sf-accordion--flush` • [リファレンス](#クラス)

モディファイザーなしのアクコードン — 自立したカードで塗りつぶし。 `sf-accordion--outline` フォンを透過に保ち、セクションを境界線で囲む — 既に定義された表面にアクコードンを適用する場合。 `sf-accordion--flush` フォンとカーブを削除し、下部の分離線だけを残す — 全体コンテナー内の密集したリスト内で使用する場合。

:::example {id="components/accordion/appearance" label="アコーディオンの表面"}
:::

### サイズ

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [リファレンス](#クラス)

サイズクラスが指定されていない場合、テキストを含むページでは幅広い余白を適用します。密接なインターフェイス（プロパティパネルまたはサイドバー）では、サイズクラス `sf-accordion--size-1/3`、`sf-accordion--size-1/2`、`sf-accordion--size-1`、`sf-accordion--size-2`、または`sf-accordion--size-3`をそれぞれの `.sf-accordion`に配置したアコーディオンを設置します。

- このサイズのコントロールの高さにぴったりのヘッダーを表示し、その横にフィールドまたはボタンを配置します。長いヘッダーが改行される場合にのみ高さが増加します。
- ヘッダーは自身のサイズのキーブと行高を取得し、ショーレンは行高分の高さを持つ。
- ヘッダーの水平内側マージンは、サイズのマージンと等しく、コンテンツはヘッダーの下に開始されます。

サイズは継承されません：サイズクラスが指定されていないネストされたアクコードは通常のサイズになります。サイズクラスはマージンを設定するため、その値はクラスの後に設定してください。

:::example {id="components/accordion/sizes" label="アコーディオンのサイズ"}
:::

### アイコン

`sf-accordion--plus-minus` • [リファレンス](#クラス)

シェイロン — ヘッダーの最後のアイコン。閉じたセクションでは下を向き、開いたセクションでは上を向く。開いたセクションでは「右」はツリーに残る。ヘッダーの前にアイコンを付ける際には `sf-accordion-lead` クラスを適用する。このアイコンは回転しない。ヘッダーの末尾、シェイロンの前に表示される短い要約は `sf-accordion-summary`（「2つ選択」「配達担当」）で、ヒントの色で表示される。シェイロンはメニュー、階層、順次ステップに適用される。 `sf-accordion--plus-minus` は閉じたセクションではプラス、開いたセクションではマイナスを表示する — 質問や詳細の場面で、テキストを表示または非表示する際の意味を持つ。

:::example {id="components/accordion/icon" label="シェイロン およびプラス・マイナス"}
:::

### 開かれたセクションが1つ

デフォルトでは、セクションは独立して開きます。コンテナー `.sf-accordion-group` と `data-mode="single"` は1つのセクションを常に開き、次のセクションの開閉は前のセクションの開閉を閉じます。アコーディオンはコンテナーの直接の子要素です。

:::example {id="components/accordion/single" label="開かれたセクションが1つ"}
:::

### タブレット内でのアクコードン

セクション内のアクコード（折りたたみ）は、常に線で描かれるため、塗りつぶしや枠線、または側面の余白は一切ありません。そのアクコードのヘッダーと本文は、外部セクションのテキストの下に直接始まります。1段階のネストを許容します。2段階以上は[ツリー](/ja/components/navigation/tree/)で表現します。例では、外部セクションのヘッダー前にアイコンを表示し、ヘッダーの末尾に総合的な情報（サマリー）を表示します。

:::example {id="components/accordion/nested" label="内蔵されたアクコード付きセクション、サインと総合評価"}
:::

### 1つのセクション

`sf-accordion--static` • [リファレンス](#クラス)

1つのセクションだけを展開する必要はありません。 `.sf-accordion` が `.sf-accordion-group` またはクラス `sf-accordion--single` を持つセクションは、通常のセクションとして表示されます。コンテンツは常に表示され、ヘッダーは単なるヘッダーです。ボタンの代わりに、要素 `span.sf-accordion-trigger` が表示され、属性 `data-sf-accordion-static` を持つ、ルート要素は `sf-accordion--static` を取得します。矢印、マウスオーバー、停止 `Tab` は存在しません。ヘッダーの下のラインとヘッダーの高さはサイズに合わせて維持されます。グループに2つ目のセクションが追加されると、ボタンが再び表示され、そのセクションは開いたままになります。セクションが再び1つになるとき、それは通常のセクションに戻ります。1つのセクションだけを展開するべきグループ、たとえば、後にデータが追加されるリストは、 `data-single-section="toggle"` を取得します。

:::example {id="components/accordion/single-section" label="1つのセクション"}
:::

## 状態

マウスオーバーとクリックでヘッダーが表示されます。

### 公開されています

公開セクション：ボタンの `aria-expanded="true"`、パネルには `hidden` なし。スクリプトはアクコードを自身にクラス `active` を設定し、シャイロを回転させ、ヘッダーとパネルの間の分離線を描画する。

:::example {id="components/accordion/state-open" label="開閉可能なセクション"}
:::

### フォーカス

Tabキーでフォーカスを移動する際、フォーカスリングはヘッダーの内部から開始し、パネルとの境界で切り上げられません。パネルとヘッダーは同時にハイライトされません。例ではフォーカスは `focus-visible` クラスで示され、CSSは `:focus-visible` クラスと同様に読み取ります。

:::example {id="components/accordion/state-focus" label="フォーカス時のアクコードのタイトル"}
:::

## アクセシビリティ

- ヘッダー内のボタンにより、セクションに役割、名前、状態が付与されます `aria-expanded`。Enterまたはスペースキーでセクションを切り替えます。
- ヘッダーのラベルはセクションの内容を簡潔に表します。
- `role="region"` パネルに分ける数が少ない場合、パネルを設定します。各パネルはページの基準になります。
- 各見出しは、別々のタブです。矢印でセクションを切り替えません。
- 右から左へ文字を書くとき、シャイロが鏡のように反転する。システム設定で移動の縮小が有効な場合、アイコンの回転アニメーションは表示されない。高コントラストモードでは、フォーカスリングはテキストの色で描かれる。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-accordion` |
| 構成要素 | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| モディファイザー | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| サイズ | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-accordion`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-accordion-background-color` | 通常の状態でセクションを塗りつぶす。outline および flush には存在しないが、マウスオーバーおよびクリックではその性質を保持する。 | `var(--sf-surface-container)`; タイプに応じて |
| `--sf-accordion-border-color` | アウトラインとしての枠の色と、セクションの下に表示されるフロッシュライン。 | `var(--sf-outline-variant)`; タイプに応じて |
| `--sf-accordion-border-width` | このフレームおよび線、および開いたセクションのヘッダーの下の分離線の厚さです。 | `var(--sf-px)`; タイプに応じて |
| `--sf-accordion-radius` | セクションの角を丸める。flush形式のセクションは矩形のままです。 | `var(--sf-radius--surface)`; タイプに応じて |
| `--sf-accordion-title-color` | セクションのヘッダーの色。 | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | セクション内のテキストの色です。 | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | ラベル（シェイロンまたはプラス・マイナス）およびヘッダー前にサインの色。非対話セクションではその性質。 | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | 開いたセクションのヘッダーおよび単一セクションのヘッダーのラインの色。 | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-accordion`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | 未設定。モディファイアによる設定例：`.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## 関連項目

- [コンテンツの区切り](/ja/components/content/content-divider/)
