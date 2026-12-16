---
title: "参照リンク"
description: "パス、出典、短い説明とともにリンクを表示します。"
profile: reference
---

# 参照リンク

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

参照リンクは、経路、ソース、記録IDとともに遷移を示します。全体のカードはクリック領域です。説明のないテキスト内の通常のリンクについては、[リンク](/ja/components/navigation/link/) とします。

## サンプル

:::example {id="components/reference-link/overview" label="パス付き参照リンク"}
:::

## マークアップ

最小の構成は上記の例で示されている。構成は次の通りです： `sf-reference-link` → `sf-reference-link__main` にアイコン `sf-reference-link__icon` とリンク `sf-reference-link__link` を含み、その後、パスまたはレコード番号 `sf-reference-link__meta`。以前の部分の名前 `sf-reference-link-left` と `sf-reference-link-text` も読み取られます。

- リンク — 実際の `<a href>`。そのクリック領域はカード全体に拡大されます。
- アイコンと説明は必須ではありません。アイコンは装飾的です： `aria-hidden="true"`。
- このコンポーネントには独自の JavaScript は存在しません。

## バリエーション

### サイズ

`sf-reference-link--size-1/2` • [リファレンス](#クラス)

サイズクラスがない場合、カラム用のカードは、パスまたはレコード番号が1行でステップ1/2の色を薄くして表示され、その場所から名前が開始されます。長い名前は2行で表示され、省略記号で切り捨てられます。`sf-reference-link--size-1/2`、`--size-1`、`--size-2`はリンクと説明を1行で表示し、同ステップのフィールドと揃った余白およびテキストを適用します。

:::example {id="components/reference-link/sizes" label="参照リンクのサイズ"}
:::

### テキストの行ごと

`sf-reference-link--line-1/2` • [リファレンス](#クラス)

`sf-reference-link--line-1/2`、`--line-1`および`--line-2`は、内部のマージンを削除し、リンクをその段階のテキストの高さと同一の行に配置します。テキスト中にリンクがある場合やリスト内のリンクの場合に適用されます。

:::example {id="components/reference-link/line" label="テキストの行ごと"}
:::

### 枠線なし

`sf-reference-link--plain` • [リファレンス](#クラス)

`sf-reference-link--plain` フォント、背景、マージンを削除し、テキスト内でのリンクを狭くします。リンクがすでに枠内にある場所（記録フィールドやテーブルのセルなど）で使用してください。その場合、2つ目の枠は別々のコントロールと解釈されてしまいます。その場所に矢印アイコンを表示しないでください。

:::example {id="components/reference-link/plain" label="フレーム内とフレームなしでのリンク"}
:::

### テキスト内

`sf-reference-link--inline` • [リファレンス](#クラス)

ルートの `<span>` に `sf-reference-link--inline` を付けると、リンクが本文と同じ文字サイズで折り返され、枠線や余白は付きません。アイコンとリンク名の先頭の語を、間に空白を入れずに `sf-reference-link__start` 内へ置きます。幅の狭い行でもアイコンだけが行末に残りません。本文中の `sf-reference-link__label` には常に下線が付き、`sf-reference-link__number` の番号は淡色で折り返されません。カード型や行型では、ホバー時とキーボードフォーカス時だけ下線が付きます。本文内のリンクが訪問済みの色を使うのは `data-sf-visited="on"` の内側だけです。

:::example {id="components/reference-link/inline" label="テキスト内の参照リンク"}
:::

## 状態

マウスオーバーとクリック時にカードが表示されます：背景とフレームの色が変更されます。

### 削除されたり、アクセスが可能ですか？

`sf-reference-link--gone` • [リファレンス](#クラス)

記録が削除されたりアクセスが許可されていない場合、リンクは存在しません。ルートは `sf-reference-link--gone` を取得し、アイコンは `link_off` になります。名前の後に `sf-reference-link__reason` に削除またはアクセス不可の理由（「削除されました」「アクセスが許可されていません」）が表示されます。文字とアイコンは薄い色で表示されます。

:::example {id="components/reference-link/gone" label="リモート記録とアクセスなし記録"}
:::

### 無効状態

クラス `disabled` または `aria-disabled="true"` はカードを非表示にします。 `<a>` の代わりに、インタラクティブでない要素を設定し、 `href` を削除します。このクラスはリンクの遷移を妨げません。

:::example {id="components/reference-link/state-disabled" label="無効状態"}
:::

### フォーカス

Tabキーでフォーカスを移動する際、フォーカスはリンクのテキストだけではなく、そのカード全体をカバーします。例では、リンク上のクラス `focus-visible` でフォーカスが示され、CSSは `:focus-visible` と同様にそれを読み取ります。

:::example {id="components/reference-link/state-focus" label="フォーカス中の参照リンク"}
:::

## アクセシビリティ

- リンクのテキストは、その先にたどり着く場所を説明します。説明文では利用可能な名前を置き換えることはできません。
- 新しいタブにリンクするには `rel="noopener"`、そのあとに単語 `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` と、視覚的に見えない文字 `sf-reference-link__tab-words` 「(新しいタブで開きます)」を追加します。スマートコンポーネントが自動でこれらを生成します。
- アクセスできないリンク — リンクではない： `href` がなければフォーカスを得ない。
- ハイコンストラストモードでは、フォーカスリングはシステムのハイライトカラーを採用します。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-reference-link` |
| 構成要素 | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| モディファイザー | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| サイズ | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-reference-link`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-reference-link-background-color` | カードの非アクティブ状態で塗りつぶし。マウスオーバー、クリック、オフ状態でそれぞれ異なる。 | `transparent` |
| `--sf-reference-link-border-color` | カードのポーズ時。マウスオーバーおよびオフ状態では別。 | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | カルトゥードの角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | リンクの色。 | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | カードの開始と終了で余白。 `plain` にはその余白はありません。 | `var(--sf-space-1)`; サイズ、line、種類に応じて |
| `--sf-reference-link-padding-block` | カードのコンテンツの上と下に余白を。 `plain` にはその余白はありません。 | `var(--sf-space-1)`; サイズ、line、種類に応じて |
| `--sf-reference-link-gap` | リンクとその後のテキストの間の距離です。 | `var(--sf-space-1)`; サイズに応じて変化します、line |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-reference-link`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | 未設定。モディファイアによる設定例：`.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | 未設定。モディファイアによる設定例：`.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | 未設定。モディファイアによる設定例：`.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## 関連項目

- [リンク](/ja/components/navigation/link/)
- [参照リンク — スマートコンポーネント](/ja/smart/content/reference-link/)
