---
title: "アイコン"
description: "Material Symbols のアイコンを表示し、Framework の尺度に合わせてサイズ、太さ、色を指定します。"
profile: reference
---

# アイコン

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

アイコン——行動やセクションを素早く識別するための小さな記号。削除にはゴミ箱のアイコン、設定には歯車のアイコンを使用します。ラベルの近くまたはそのアイコンを認識できるボタンに配置します。カラーバージョンの背景では、[アクセントアイコン](/ja/components/content/featured-icon/)で強調されます。

## サンプル

:::example {id="components/icons/overview" label="アイコンの意味"}
:::

## マークアップ

最小の構成は上記の例のように見えます: `<i class="sf-icon" aria-hidden="true">favorite</i>` — クラス `sf-icon` を持つ要素で、内部にシンボル名があります。

- シンボル名 — Material Symbols カテゴリから、ラテン文字で `_`: `arrow_upward`, `check_circle`。
- サイズクラスのない場合、アイコンは `3` を取得します。ボタン、フィールド、その他のコンポーネント内では、コンポーネントがサイズを決定します。
- アイコンの色はテキストから継承されます（`currentColor`）。アイコンそのものまたは親要素のユーティリティカラーがその色を変更します。
- クラス `sf-icon-loaded` は、フォントが準備された際にアイコンのロードを担当します。その前にアイコンは表示されず、代わりにその名前がちらつくだけです。このクラスは、マークアップ内で手動で記述しないでください。

## バリエーション

### 種類

`sf-icon--rounded`, `sf-icon--sharp` • [リファレンス](#クラス)

クラスがない場合、アイコンは Outlined ファミリーで描かれます。 `sf-icon--rounded` は Rounded で、端が丸いです。 `sf-icon--sharp` は Sharp で、角が鋭いです。インターフェイス全体で、1つのファミリーを使用してください。

:::example {id="components/icons/families" label="アイコンファミリー"}
:::

### 線画

`sf-icon--weight-thin` • [リファレンス](#クラス)

線の太さは `sf-icon--weight-thin`、`-extra-light`、`-light`、`-regular`（デフォルト）、`-medium`、`-semi-bold`、`-bold` で設定します。隣接するテキストのフォントスタイルに近いものを選んでください。

:::example {id="components/icons/weights" label="アイコンの描画"}
:::

### 塗りつぶし

`sf-icon--filled` • [リファレンス](#クラス)

`sf-icon--filled` シンボルを塗りつぶす。選択された状態を非選択された境界の側に表示する。たとえば、選ばれた状態を示す。

:::example {id="components/icons/fill" label="輪郭付きおよび塗られたアイコン"}
:::

### サイズ

サイズなしアイコンは、ボタンのサイズ1: 24px、スマートフォンでは20pxです。クラス `sf-icon--size-1/4` … `sf-icon--size-7` は以前のアイコンスケールです。 `1`–`4` はサイズ1/3、1/2、1、2のボタンアイコン（コンピュータでは16px、20px、24px、28px）です。その他の段階はスマートフォンでは1ステップ小さいです。これらの番号は2027年1月1日までデフォルトで使用されます。

:::example {id="components/icons/sizes" label="アイコンのサイズは以前のスケールに基づきます。"}
:::

新しいサイズ — コントロール要素のスケールの段階。領域または `data-sf-icon-scale="ladder"` に属性 `<html>` を設定することで設定されます。 `sf-icon--size-1/3`, `1/2`, `1`, `2`, `3` はそれぞれ 16px、20px、24px、28px、36px を提供し、スマートフォンやコンパクトビューでは各段階が1つ小さくなる（12px、16px、20px、24px、28px）ため、同じサイズが2つ存在しない。マークの光学的サイズはそのサイズに従います。

:::example {id="components/icons/ladder" label="サイズのラインアップ"}
:::

テキストの行内アイコンは、行の中央に配置され、その行を延ばさない。アイコンとラベルの間には12px（`gap-1/2`。スマートフォンやコンパクトビューでは8px）、アイコンは文字から4px離れた位置に配置される。

### 色

アイコンは色のユーティリティで塗られます： `color-on-surface` — 主要、 `color-on-surface-variant` — 付加、 `color-primary` — アクセント、 `color-success`、 `color-warning` および `color-error` — ステータス。

:::example {id="components/icons/color" label="アイコンの色"}
:::

### 回転

`sf-icon--rotate-315` • [リファレンス](#クラス)

`sf-icon--rotate-45` … `sf-icon--rotate-315` 45°のステップで中心周りにシンボルを回転させます：1本の矢印は任意の方向を表します。

:::example {id="components/icons/rotation" label="アイコンの回転"}
:::

## アクセシビリティ

- テキストの側に表示されるアイコンを非表示にします： `aria-hidden="true"`。
- ラベルのない重要アイコンは `role="img"` および短い `aria-label` を取得し、ボタン内にあるアイコンは非表示とされ、その名前はボタンが取得する。
- ステータスは、アイコンの色だけでは伝えるべきではありません。隣にテキストまたはアクセス可能名を提供してください。
- メールページで右から左へ表示される場合、Frameworkは方向を自動で反転します — フレーム、シャイロ、「送信」、「キャンセル」のアイコンもその方向に合わせて表示されます。アイコン上の属性 `data-mirror="off"`、 `"on"`、または `"auto"` により、このルールを変更できます。
- ダークテーマでは、マークはやや細め（GRAD 軸 −25）に設定され、暗い背景に白い線が太く見えるのを防ぎます。

## JavaScript

アイコンはローダーによって読み込まれます。ローダーはページ上に存在するアイコンを検出し、必要なシンボルだけをサービスからフォントとして取得します。各リクエストは、その時点で見つかったすべてのアイコンを含む1つのフォントを返します。したがって、ページで後に表示されるアイコン（たとえば、ツリーのノードやサーバーから取得されたメニュー項目）は、2回目のリクエストで表示されます。ページが後に描くアイコンは事前に宣言され、最初のリクエストに含まれます。

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

記録 — イコンの名前またはオブジェクト `{icon, weight, filled, grade, opticalSize, type}`。動作中にイコンを認識するコンポーネントは、同じ記録を `SF.Loader.preloadIcons([...])` に渡します。

フォントが読み込まれる間は、ページのルート要素に `data-sf-icons="subset-pending"` が設定され、アイコンが描画されません。この属性およびクラス `sf-icon-loaded` は、ローダーの状態を表します。これらは手動で設定されません。

### アイコンサービスなし

アイコンサービスは、ロード速度を速くするだけであり、必須ではありません。4つの設定がその代わりになります。Loaderは起動時にそれらを読み込みますので、 `core.js` までに設定します。

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false` — サブセットなし：クエリも期待もなし `subset-pending`。アイコンのスタイルテーブルは、付属の完全な Material Symbols シンボルフォントを使用して読み込みます（`<sfPath>/component/icons/fonts/`）。そのため、ページは自らのファイルからアイコンを描きます。インターネットに接続できないアプリケーション向けの設定です。完全なフォントサイズは約409KBです。アイコンは `sf-icon-loaded` で取得され、フォントのロードが完了した時点で表示されます。そのため、リガトゥラ（ligature）（`error`、`upload_file`）がちらつくことはありません。追加されたアイコンも同様にマークされ、`<sf-icon>` が記録されます。
- `icons.subsetHost = 'https://icons.example.com'` — 同じメカニズムが自らのサービスの部分集合に対して作用する。
- `icons.fallbackFonts = {outlined, rounded, sharp}`（または `icons.fallbackFontUrl` に対して 1 つのフォントの場合）— フォントファイルが `<sfPath>/component/icons/fonts/` に存在しない場合、どこから完全なフォントを取得しますか。
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}`
  — サービスに送信される1つのリクエストで、コレクションに含まれるアイコンの一覧を取得します。ページ内検索ではなく、サービスに直接リクエストを送信するため、ネットワークが不要になるわけではありませんが、処理速度が向上します。

デリバリーにはローカルパスを指すフォントが含まれています: `component/icons/fonts/MaterialSymbols-Outlined.woff2` および、描字 `rounded` および `sharp` 用の2つのOTFファイル。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-icon` |
| 構成要素 | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| モディファイザー | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| サイズ | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-icon`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-icon-color` | シンボルの色は、周辺コンポーネントがその色を指定しない場所（ボタン、フィールド、メニューはそれぞれ自身のアイコンで色を指定）で設定されます。その他の場合は `currentColor`。 | `currentColor` |
| `--sf-icon-glyph-size` | 文字のサイズ、幅および高さ。 | `var(--sf-icon-size-3)`; サイズに応じて変化する |
| `--sf-icon-weight` | 文字の濃さ（wght）の軸、100から700まで。 | `var(--sf-weight--regular)`; weight に依存する |
| `--sf-icon-fill` | テキストの塗りつぶしの軸（FILL）：0 — コンター、1 — 塗りつぶし。 | `0`; filled に依存する |
| `--sf-icon-line-height` | 文字列ブロック記号。 | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-icon`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | 未設定。モディファイアによる設定例：`:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | 未設定。モディファイアによる設定例：`.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | 未設定。モディファイアによる設定例：`.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | 未設定。モディファイアによる設定例：`.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | 未設定。モディファイアによる設定例：`[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | 未設定。モディファイアによる設定例：`[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | 未設定。モディファイアによる設定例：`[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | 未設定。モディファイアによる設定例：`.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | 未設定。モディファイアによる設定例：`:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | 未設定。モディファイアによる設定例：`.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | 未設定。モディファイアによる設定例：`.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## 関連項目

- [強調アイコン](/ja/components/content/featured-icon/)
- [アイコンボタン](/ja/components/actions/icon-buttons/)
- [アイコン — スマートコンポーネント](/ja/smart/content/icons/)
