---
title: "国旗"
description: "OS にかかわらず、国旗を統一した画像で表示します。"
profile: reference
---

# 国旗

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

フラグは画像で国を表示します：テキストフィールド、国リスト、価格または住所の横に。エモジを代わりに使用してください：エモジはシステムフォントで描かれ、各システムで見た目が異なり、Windowsでは2文字が表示されます。画像セットはどこでも同じように見えます。

## サンプル

:::example {id="components/flag/overview" label="国旗フラグ"}
:::

## マークアップ

上記の例は、最小限の構成を示しています：空の `<span class="sf-flag sf-flag--rect" data-country="ru">`。

- `data-country` — ISO 3166-1 alpha-2 で国を表す2文字のコード。大文字・小文字の区別はありません。スクリプトは `<img>` に画像を挿入します。
- フォームクラス `sf-flag--rect` または `sf-flag--circle` は、フォルダと比率を選択します。これがない場合、スクリプトは矩形を使用します。
- `data-alt` 画像にテキストの代替を指定します。これがない場合、デコレーションフラグ（「アクセシビリティ」を参照）。
- `data-lazy="false"` ファイルを即座にロードします。デフォルトでは、フラグがスクリーンに表示される際にファイルがロードされます。長い国リストは、見える部分だけをロードするため、すべてのファイルを読み込む必要はありません。
- `data-flag-base` 要素またはその任意の親要素に設定されるプロパティセット。Frameworkのレイアウトを再現：`<ベース>/rect/<コード>.svg`、`<ベース>/circle/<コード>.svg` および `<ベース>/index.json`（各形状のコードリストを含む）。属性が存在しない場合、Frameworkのランタイムからパスを取得する。

## バリエーション

### 形状

`sf-flag--rect`, `sf-flag--circle` • [リファレンス](#クラス)

`sf-flag--rect` は 28×20 の長方形で、入力欄、リスト、表の既定の形状です。`sf-flag--circle` は 24×24 の円形で、アバターの隣など、形を揃えたい場所で使います。円形の旗は個別に描かれた画像です。ネパールの旗の輪郭や、シンガポールの三日月と星が保たれます。このため形状は `border-radius` ではなくクラスで選びます。指定した形状のファイルがない場合、スクリプトはもう一方の形状を表示し、クラスも変更します。

各フォームセットには247のコードが含まれます。そのうち37は[flag-icons](https://github.com/lipis/flag-icons)（MITライセンス）から構成されており、セットのパレットに統一されています。その円形バージョンは矩形バージョンから切り抜かれています。著作権に関する通知は `flags/index.json` コンポーネントに記載されています。

:::example {id="components/flag/shapes" label="長方形と円形のフラッグ"}
:::

### サイズ

高さは公開変数 `--sf-flag-size` で指定し、幅は形状の比率から求めます。既定では長方形の旗はテキスト段階 1/2 の行高（20 px、スマートフォンおよびコンパクト表示では 16 px）、円形は段階 1 の行高（24 px、同 20 px）です。変更するには `var(--sf-text-height-1)` など尺度上の値を選び、要素またはプロジェクトのレイヤーで変数を設定します。旧名の `--sf-flag--size` にも対応しています。

:::example {id="components/flag/sizes" label="旗の大きさ"}
:::

## 状態

### 画像なし

ファイルがアップロードされていないか、コードが指定されていない場合、要素はサイズを維持し、中立的な背景を表示します。画像が読み込まれても、行はジャンプしません。

:::example {id="components/flag/state-empty" label="画像なしのフラグ"}
:::

## アクセシビリティ

- `data-alt` がない場合、画像は `aria-hidden="true"` と空の `alt` を取得します。スクリーンリーダーはこれをスキップします。国名またはコードが隣接して記載されている場合に正しいです。
- `data-alt` 国の名前を指定するのは、画像がその意味を自ら伝えている場合に限る。たとえば、電話コードの横に併記する場合。
- フラグは国を示します。言語ではないです。一つの言語には複数の国が、一つの国には複数の言語が存在します。フラグの横に国名を記載し、言語の切り替えボタンにはその言語の言語名（`lang`）を表示します。
- カーブと細いフレームはテーマに従います。色 `--sf-outline-variant` のフレームは、白いフラグがページと混ざらないようにします。

:::example {id="components/flag/accessibility" label="ラベル付きフラグ"}
:::

## JavaScript

スクリプトはページの読み込み時にフラグを設定し、以降に追加されたフラグも設定します。オブジェクト `SF.Flag` はコンポーネントスクリプトと共に出現し、ページに `.sf-flag` が存在する場合、Loader がそれを読み込みます。コンポーネントはイベントを送信しません。

- `SF.Flag.render(element)` — フラグを再描画します。 `data-country` の変更またはスクリプトの形式の変更は、自動で検知されません。その後、 `render` を呼び出してください。
- `SF.Flag.mount(element)` および `SF.Flag.mountAll(root)` — `root` 内のフラグまたはすべてのフラグを、ラグレントロードを考慮して設定します。

名前 `SF.flag` は同じオブジェクトを指します。

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-flag` |
| モディファイザー | `sf-flag--circle`, `sf-flag--rect` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-flag`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-flag-size` | フラッグの高さ、梯子の長さ（var(--sf-icon-size-3)）。幅は形状の比率に従います。デフォルトでは、アイコンのオリジナルサイズ：長方形（28×20）、円（24）です。 | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | 矩形の角の半径。変数が指定されていない場合、円は円のままになります。 | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | 白い旗と白いページを区別する、細い線です。 | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | この線の太さは、画像の縁の内側で描かれます。 | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | フラグのファイルが読み込まれている間、その場所を埋める。 | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-flag`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-flag--default-size` | 未設定。モディファイアによる設定例：`.sf-flag--circle`: `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## 関連項目

- [国番号](/ja/components/forms/country-code/)
