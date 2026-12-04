---
title: "リンク"
description: "別のページ、セクション、ファイルへのリンクに、共通の外観を適用します。"
profile: reference
---

# リンク

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

リンクは別のページ、ページのセクション、またはファイルに進みます。現在のページで動作を行う場合（保存、送信、ウィンドウを開く）には、[ボタン](/ja/components/actions/buttons/)を使用します。

## サンプル

:::example {id="components/link/overview" label="テキスト内のリンク"}
:::

## マークアップ

上記の例は、最小限の構成を示しています：ネイティブな `<a>` クラス `sf-link`、実際のアドレス `href`、およびサイン `sf-link-content`。

- ブロック `sf-link` — フレックスコンテナー（一列）：リンクは段落内に配置でき、長い説明文はその中で改行されます。
- ラベルは `sf-link-content` にあります。
- アイコン — `<i class="sf-icon sf-link-icon" aria-hidden="true">` サインの前にまたは後に。そのサイズはリンクの行高さに等しい。
- リンクにスクリプトがありません：ブラウザーが遷移を実行します。

## バリエーション

### アイコン

アイコンは移動の向きや種類を補足します。戻る矢印はラベルの前、進む矢印は後ろに置きます。ラベルとの間隔は 4 px、アイコンの高さは周囲の行高に合わせます。文字サイズ 16 px／行高 24 px なら 24 px、14 px／20 px なら 20 px です。アイコン付きでもラベルは必須です。

:::example {id="components/link/icon" label="ラベル前後アイコン"}
:::

### テキストおよびナビゲーションで

段落内のリンクは常にアンダーラインで表示されます。非アクティブ時（ポインタが当たっていない時）はリンク色の48％の明るさで、ポインタが当たっているか、またはクリックされた際にはフルカラーで表示されます。ナビゲーション、メニュー、テーブル（`<nav>`、`<menu>`、`role="navigation"`、`role="menu"`、`<table>` および類似のロール）内のリンクは、項目名そのものとして表示され、ポインタまたはキーボードが近づくまで線は表示されません。

:::example {id="components/link/places" label="テキストおよびナビゲーション内のリンク"}
:::

### 新しいタブ

`target="_blank"` Framework のリンクには、最後の単語の後に `arrow_outward` を自動で表示します。このマークはテキスト（16px）と同じ大きさで、単語から 4px 離れて表示され、改行時にも単語とつながり、切り離されません。スクリーンリーダーはページの言語で「（新しいタブで開きます）」と読み上げます。この情報をサマリーに記述したり、独自のマークを追加する必要はありません。新しいタブで開く機能が失われたリンクは、そのマークも削除されます。

フレームワークは、新たに出現または変更されたリンクについても監視します。 `SF.newTabLink.refresh(root)` は `root` のノードに直ちにマークを設定し、 `SF.newTabLink.opensNewTab(link)` は Framework がそのリンクを新しいタブに開くものと認識しているかを判断します。コンポーネント内のリンクについては変更しません。コンポーネントは自身の方法で新しいタブの通知を実施します。

:::example {id="components/link/new-tab" label="新しいタブにリンク"}
:::

### カラーポジションで

塗られた場所（`bg-primary` およびその他の塗りつぶし）において、リンクはその場所のテキストの色を取得し、下線を残します。リンクを単なる文字と区別する点は、線の有無です。

:::example {id="components/link/on-color" label="アップロードされた場所のリンク"}
:::

## 状態

リンクのポインタでは `--sf-link-hover` の色が適用され、クリック時に `--sf-link-active` に変更されます。アンダーラインは保持され、完全な色に変化します。訪問済みのリンクはデフォルトで通常の外観になります。特別な色 `--sf-link-visited` は、ページの領域または `<html>` に `data-sf-visited="on"` の属性を付与します。これらの状態はコンポーネントが自動的に表示します。

### 無効状態

遷移が一時的に不可能な場合、`href` を削除し、`aria-disabled="true"` を追加してください。リンクはアンダーラインを失い、非表示のテキストの色を取得します。`href` がなければ、要素 `<a>` はフォーカスを得ず、遷移できません。スクリーンリーダーは「非表示」と発話します。単一のクラス `disabled` だけでは不十分です。リンクは非表示に見えますが、機能は維持されています。その理由を隣に説明してください。

:::example {id="components/link/disabled" label="無効状態"}
:::

### フォーカス

Tab キーでリンクに移動すると、`:focus-visible` によりテキストから 2 px 離れた位置にフォーカス色の 2 px のリングが表示されます。角丸は 4 px です。サンプルでは `focus-visible` クラスで再現します。コンポーネントの CSS はこれを疑似クラスと同様に扱います。

:::example {id="components/link/state-focus" label="フォーカス中のリンク"}
:::

## アクセシビリティ

- ラベルは遷移の目的を「料金の説明」と指定します。 「ここ」または「詳細」ではなくです。スクリーンリーダーは、周囲のテキストのないリスト形式でリンクを読み上げることがあります。
- 装飾的なアイコンは `aria-hidden="true"` で非表示にします。
- フレームワークの新しいタブについて、そのページは自らその旨を伝えます。語の後に記号がつき、スクリーンリーダー用の隠し表現もあります。ファイルのダウンロードリンクは[ファイルのダウンロード](/ja/components/actions/download-file/)と表示してください — それはその内容で説明しています。
- Enterキーでリンクが動作します。フォーカスリングはコンポーネントを描画します。
- アンダーラインは、リンクとテキストを単に色で区別するだけではなく、段落内のリンクにも必ず付与してください。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-link` |
| 構成要素 | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| モディファイザー | `sf-link--navigation` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-link`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | 未設定。モディファイアによる設定例：`.sf-link :where(.sf-link__icon, .sf-link-icon)`: `1em` | `height`, `block-size`, `width`, `inline-size` |

## 関連項目

- [ボタン](/ja/components/actions/buttons/)
