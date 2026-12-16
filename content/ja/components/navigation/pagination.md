---
title: "ページネーション"
description: "長い一覧をページに分け、前後のページや指定のページへ移動できるようにします。"
profile: reference
---

# ページネーション

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Pagination は長い結果リストをページに分割し、現在のページを表示し、隣り合うページまたは特定のページに移動できるようにします。管理するリストの直後に配置してください。

クラスはページ番号の行とページ番号のフィールドを描画します。完了したスタイルは [スマートページネーション](/ja/smart/navigation/pagination/)（属性 `appearance`）を参照してください。

| 種類 | 見た目 | 使用箇所 |
|:---|:---|:---|
| `field` | `⇥ ‹ [3] から 12 まで › ⇥` | 緻密なテーブル |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | サイト、カタログ、検索結果 |
| `arrows` | `‹ 戻る · 3ページ · 次へ ›` | ページ数は不明または概ね |
| `cursor` | `先頭へ · 次へ ›` | 番号なしのリストで、最後のページを含まない |
| `more` | `さらに 20 件表示` | タブレット、ウィンドウ内の選択 |

同様に「41–60 から 240」のカウンターと「20 ▾ ずつ」の選択です。

## サンプル

:::example {id="components/pagination/overview" label="リストの横にページと、範囲を並べる"}
:::

## マークアップ

最小の構成は上記の例のように見えます： `<nav class="sf-pagination">` → リスト `sf-pagination-list` → 項目 `sf-pagination-item`.

- ルートは `aria-label` を持つ `<nav>` です。ページネーションはページ移動だけを扱います。「96 件中 41〜60 件」や「20 件ずつ ▾」のような範囲や件数の選択は一覧に属するため、`<nav>` の外に並べます。
- リストには `<ol class="sf-pagination-list">` とユーティリティ `list-none m-0 p-0` を使い、各項目にページ番号または矢印を 1 つ配置します。項目間の間隔は 8 px、コンパクト表示では 4 px です。
- ページ番号には `sf-page-number` と `flex items-cross-center content-main-center` を指定します。段階 1 のコントロールと同じ大きさの正方形が基本で、桁数が増えると横に広がります。
- 「戻る」と「進む」のボタンは、 `sf-icon-button` のアイコンを持つ `sf-icon-button--ghost` のスタイルで `sf-icon-button--on-surface` の構成を持ち、 `sf-pagination-direction` のクラスを持つ。右から左へ書く場合、このボタンは矢印を展開します。
- コンポーネントにスクリプトは存在しません：番号、住所、遷移はアプリケーションまたはスマートコンポーネントが設定します。
- その他のテーブルクラスの部分は、行数の選択（`sf-pagination-count`）、選択された行のマーク、範囲 — スマートページネーションを構成します。

狭いカラムでは——スマートフォンまたはサイドパネルで——数字はその数値に収められ、行は1行のみになります。

行の下に配置されたラインは、ページ上に直接存在するリストを閉じます。その中に配置されているのは、灰色の背景を持つカードで、ブロック `bg-surface-*` に接続されたパネルやポップアップウィンドウ内のリストが、その場所の端またはその場所の背景に合わせて閉じられるため、その場所ではラインは透過的であり、枠の上に2つ目の線が描かれないでいます。ピクセルは残り、行の高さも変化しません。このラインおよび「もっと表示」行のラインの色は、パブリック変数 `--sf-pagination-divider-color` で定義されています。ページの独自のフレームは、場所ではないため、その設定は `transparent` に設定されます。

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## バリエーション

### サイズ

`sf-pagination--size-1/2` • [リファレンス](#クラス)

ナンバーや矢印のモディファイザーなしでは、1段目（40px）。 `sf-pagination--size-1/2` で全体の行を1/2（32px、アイコンは20px）に縮小：これにより、ページネーションは緻密なテーブルの下に配置される。矢印は `sf-icon-button--size-1` で記述する — 行のモディファイザーにより、それらも縮小される。

:::example {id="components/pagination/sizes" label="サイズ 1 および 1/2"}
:::

### ページへのリンク

各ページに固有のアドレスがある場合、番号と矢印にはリンク `<a href>` を使います。別のタブで開いたりアドレスをコピーしたりでき、JavaScript がなくても移動できます。矢印はアイコンボタンと同じ外観のリンクで、`rel="prev"` と `rel="next"` を付けます。最初のページの戻る矢印と最後のページの進む矢印にはリンク先を指定せず、`aria-disabled="true"` を付けます。アドレスを変えずにスクリプトで一覧を切り替える場合はボタンを使用します。サンプルではドキュメントを離れず、スクリプトが現在のページだけを切り替えます。

:::example {id="components/pagination/links" label="参照番号"}
:::

### 長い範囲

`sf-page-number--ellipsis` • [リファレンス](#クラス)

長い範囲では、最初と最後のページ、現在ページおよびその隣接ページを表示し、空きは省略記号（…）で表します `sf-page-number--ellipsis`。省略記号はテキストであり、操作ではありません。フォーカスを取得せず、その項目は `aria-hidden="true"` で非表示になります。

:::example {id="components/pagination/long-range" label="空欄のページ"}
:::

### ページ番号フィールド

長いリストでは、テーブル形式でページ番号を矢印の間のフィールドに入力します。ユーザーは自分の位置を確認し、任意のページに移動するために番号を入力できます。フィールドは `sf-pagination-page-field` で、入力フィールド `sf-input` とクラス `sf-pagination-page-input` を持ち、その後に静かなテキスト `sf-pagination-of` 「12ページ中」と表示されます（ページ数が正確にわかっている場合）。「最初へ」「前へ」「次へ」「最後へ」の矢印は、クラス `sf-pagination-direction` を持つアイコンとしてのボタンです。入力されたページ番号による遷移は、あなたのコードが処理します。スマートコンポーネント [`<sf-pagination>`](/ja/smart/navigation/pagination/) はこの構成を自動で構築します：ページ数を `total` と `page-size` から計算し、 `Enter` に遷移し、遷移イベント `sf-page-change` を通知します。

:::example {id="components/pagination/page-field" label="ページ番号フィールド"}
:::

## 状態

番号は透過的なボタンのようになります。休止時にはプレートがなく、マウスオーバー時やクリック時にはボタンの背景色が適用されます。この状態はコンポーネントが自ら表示します。

### 現在の

クラス `selected`（または `aria-current="page"`）は、現在のページをメインカラー `--sf-primary-container`でソフトに塗りつぶし、枠線を表示しません。それに `aria-current="page"`を追加してください。

:::example {id="components/pagination/state-current" label="通常ページと現在のページ"}
:::

### 無効状態

クラス `disabled` は番号を弱める。フォーカスを取得しないようにボタンに属性 `disabled` を設定します。最初または最後のページの非表示の矢印については、主な例のように属性 `disabled` を使用して非表示にします。

:::example {id="components/pagination/state-disabled" label="利用できない番号"}
:::

### フォーカス

フォーカスされている要素には `:focus-visible` が付与されます。例では、フォーカスを示すクラス `focus-visible` が使用されており、このクラスはCSSコンポーネントが同等に読み取ります。

:::example {id="components/pagination/state-focus" label="フォーカス中の番号"}
:::

## 使い方

### 以前の名前

`sf-page-number--circle` — 以前の名前：円は存在せず、クラスは2027-01-01までまで四角を描画し、`SF.deprecations`で記録される。クラス `sf-page-number--square`は残すか削除してもよい——四角が唯一の形である。`<nav>`（`sf-pagination-total`）内の「見つかった：…」カウンターは、その行の近くに範囲で置き換える。

## アクセシビリティ

- ルート — `<nav>` で `aria-label`、たとえば「検索結果ページ」。番号 — リスト。
- 現在のページは `selected` および `aria-current="page"` です。
- 各ページ番号に「ページ 4」のような `aria-label` を付けます。矢印には「前のページ」「次のページ」と指定し、アイコンには `aria-hidden="true"` を付けます。
- 読み上げ機には省略記号が表示されず、Tabキーで移動する順序に含まれません。
- 番号と矢印はEnterで反応し、ボタンはスペースで反応します。フォーカスリングはコンポーネントを描きます。

## クラス

**`sf-pagination`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-pagination` |
| 構成要素 | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| モディファイザー | `sf-pagination--footer`, `sf-pagination--more` |
| サイズ | `sf-pagination--size-1/2` |

**`sf-page-number`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-page-number` |
| モディファイザー | `sf-page-number--ellipsis`, `sf-page-number--square` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントは自らの変数を読み取り、モディファイザーがそれらに値を設定します。テーブルは、表示の構成要素を示しています。コンポーネントの変数は、内部の接続路であり、設定の表面とは異なり、その名前や構造は変更される可能性があります。プロジェクトの表示は、一般的なトークンで変更され、スマートコンポーネントの詳細な表示はそのテンプレート（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）によって決まります。デフォルト値はブロックの基本ルールから（`.sf-pagination`, `.sf-page-number`）。そのルールが存在しない変数は、モディファイザーのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | 未設定。モディファイアによる設定例：`.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | 未設定。モディファイアによる設定例：`.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | 未設定。モディファイアによる設定例：`.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | 未設定。モディファイアによる設定例：`.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | 未設定。モディファイアによる設定例：`.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | 未設定。モディファイアによる設定例：`:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | 未設定。モディファイアによる設定例：`.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | 未設定。モディファイアによる設定例：`.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | 未設定。モディファイアによる設定例：`.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | 未設定。モディファイアによる設定例：`.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## 関連項目

- [ページネーション — スマートコンポーネント](/ja/smart/navigation/pagination/)
- [アイコンボタン](/ja/components/actions/icon-buttons/)
