---
title: "ポップオーバー"
description: "ボタンの隣に小さなパネルを表示：フィルター、設定、リスト — そして閉じた後にフォーカスを戻します。"
---

# ポップオーバー

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

ポップオーバーはボタンのそばに開く小さなパネルです。フィルター、フィールド設定、追加できる項目の一覧などに使います。`Escape` キーまたはパネルの外のクリックで閉じ、ボタンにフォーカスを戻します。対象に対する操作を並べるなら[コンテキストメニュー](/ja/smart/navigation/context-menu/)、フォームの値を選ぶなら[ドロップダウン](/ja/smart/navigation/dropdown/)、一つのタスクに集中してもらうなら[モーダルダイアログ](/ja/smart/overlays/modal/)を使います。

## サンプル

:::example {id="smart-components/popover/overview" label="結果"}
:::

## マークアップ

`<sf-popover>` にボタンと表面を配置します。

```html
<sf-popover label="ステータスフィルター">
  <sf-button slot="trigger" text="ステータス"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

ボタンは `slot="trigger"` から、表面は `slot="content"` から。コンポーネントはそれらを移動させない：両方とも記載された場所に残るため、どのテンプレートでも描くことができる。ボタンのどこかをクリックすると、表面が開閉され、表面内部をクリックした場合はそのコンテンツに属する。

表面は、コンテンツが利用可能な領域を上回る場合、背景、円角、陰影、および独自のスクロールを取得します。内側のマージンはコンテンツが設定します。表面自身は、端の要素のフォーカスリングが切り詰められないように、4pxのマージン（ `--sf-focus-room` ）だけを保持し、そのマージン分をスクロールします。

## バリエーション

### どのタイプを取得しますか

ヒント、説明「?」およびコンテンツを含むポップアップウィンドウは、同じポップアップ機構です。それぞれは、自分の要素の側に配置され、画面の端を越えないようにされ、`Escape`で閉じられます。違いは、どちらがウィンドウを開くか、そしてそのウィンドウに何が含まれるかです。

| 何が必要ですか | 何を取るか | どう開かれるか |
|:---|:---|:---|
| ショートテキスト（ボタンアイコンまたは数字に表示）: 名前、キーボードショートカット | [ヒント](/ja/smart/feedback/tooltip/) | ナビゲーションとフォーカス、半秒で；スマートフォンでは長押しで |
| フィールドまたは設定の署名について | [？」の説明](/ja/smart/feedback/help-mark/) | 「?」のボタンを個別にクリックする、そのテキスト内ではない場合 |
| フィルター、設定、リスト、複数フィールドのフォーム | ポップアップパネル `sf-popover` | ボタンをクリックする；フォーカスが内部に移る、閉じた後は元の場所に戻る |

ヒントにはリンクやボタンはありません。クリックした際には「?」の説明またはポップアップパネルが表示されます。

:::example {id="smart-components/popover/which" label="ツールチップ、「？」、ポップオーバーの比較"}
:::

### 位置

`placement` はボタンのどの端から表面が開けるかを指定します：`bottom-end`（デフォルト）、`bottom-start`、`top-start`、`top-end`、`inline-start`、または`inline-end`。右から左へ書く場合、論理値はその影響を受けます。

:::example {id="smart-components/popover/placement" label="六通りの表示位置"}
:::

表面はボタンの側に流れと共に配置され、ページの上層に浮かばないでください。 `overflow: hidden` の親がそれを切り抜くため、ボタンの下にスペースを確保するか、別の方向に表面を配置してください。

### 幅

`width` がない場合、表面は最も長い行の幅を取得します。行の長さが異なる場合、`width` を指定してください。たとえば `width="20rem"` を設定できます。

:::example {id="smart-components/popover/width" label="幅"}
:::

## 行動

### 開閉

`open` 属性はパネルの開閉状態を表します。読み取ることも、設定して表示することもできます。コードからは `show()`、`close()`、`toggle(force)` が使えます。`returnFocus()` はボタンにフォーカスを戻します。開く前に `sf-popover-open`、閉じる前に `{reason, unsaved}` を伴う `sf-popover-close` が送出され、どちらもキャンセルできます。開いた後には `sf-popover-opened`、閉じた後には `{reason}` を伴う `sf-popover-closed` が発生します。理由は `escape`、`outside`、`close`（ボタンをもう一度押した場合）、`api` のいずれかです。

デフォルトでは、表面は `Escape` またはその表面の外側をクリックすることで閉じられます。 `dismissible="false"` は両方の方法を無効にし、ページが自動的に表面を閉じます。たとえば、マスターのステップの後に `close()` を呼び出して閉じます。

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

検索フィールドは、表面が開かれたときにフォーカスを取得し、リストは表面が閉じられたときにフィルタリングされます。

:::example {id="smart-components/popover/focus-field" label="開いたときに入力欄にフォーカスする" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## アクセシビリティ

- 表面にはアクセス可能な名前が必要です: `label` は `<sf-popover>` から `aria-label` として渡されます。表面の役割は `surface-role` によって定義されます: `dialog`（デフォルト）、 `menu`、 `listbox`、または `group`。属性 `role` は `<sf-popover>` コンポーネント上に定義され、表面に転送され、コンソールに警告を表示します。
- ボタンにはアクセス可能な名前が必要です。`aria-expanded` および `aria-haspopup` コンポーネントは、その状態と表面の役割に基づいて名前を設定します。
- フォーカスはボタン上に留まります。ユーザーがキーボードを使用して表面を操作する場合、フォーカスをその最初のフィールドに移します。ダイアログが閉じられた後、フォーカスはボタンに戻されます。
- `Escape` を閉じます。中身がカレンダーまたはリストが開いている場合、最初のクリックではその中だけが閉じられます。 `Escape` は常に最も内側の開いているレイヤーに割り当てられます。 `dismissible="false"` の場合、表面には独自の閉じるボタンが必要です。

## ガイド

### 属性

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `placement` | 文字列 | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | パネルがボタンに対してどこに位置するか：top、bottom、start、またはend。ボタンの中央で、あるいは-startまたは-end（ボタンの端）で、startとendは文字の方向に従う。窓の端にパネルがずれたり、別の側に移動したりする。 |
| `label` | 文字列 | 空です | — | 表面の利用可能な名前。役割を持つが名前がない表面は、名前がないとされます。 |
| `width` | 文字列 | 空です | — | 自作の幅。これがないと、表面は最も長い行の幅を採用し、名前のリストは広く不規則になります。 |
| `offset` | 文字列 | 空です | — | ボタンとパネルの間隔：CSSの長さまたはトークン（var(--sf-space-1/3)）。空欄はパネルがボタンに触れることを意味し、矢印を表示している場合は矢印が外側に飛び出す。 |
| `arrow` | はい/いいえ | いいえ | — | ボタンへの矢印が、デフォルトでは非表示です。その陰影はパネルのそれと同一で、重ね合わせの陰影はフィルターでパネルおよび矢印の上に描画されます。矢印があるパネルは自らスクロールせず、インセットは矢印の外張り（space 1/2）に等しく、offsetが別値を指定しない限りはこれに従います。 |
| `dismissible` | はい/いいえ | はい | — | ESC または外部でクリックすると閉じられます。その動作を自ら処理するユーザーは、この機能を無効にし、閉じるタイミングで close() を呼び出します。 |
| `surface-role` | 文字列 | `dialog` | `dialog`, `menu`, `listbox`, `group` | 読者にとって表面は dialog、menu、listbox または group です。sf-popover で設定され、表面に role が指定され、トリガーには aria-haspopup が設定されます。 |
| `unsaved` | はい/いいえ | いいえ | — | — |
| `open` | はい/いいえ | いいえ | — | 表面が表示されているか。属性に反映されているため、利用者はその値を読むことができ、設定することもできます。 |
| `anchor` | オブジェクト | `null` | — | 表面がトリガーの近くに表示される要素：チップ、列のヘッダー、セル——いずれのコントロール要素。表面が閉じられるとき、フォーカスはその要素に戻され、表面が開いている状態でその要素をクリックすると表面が閉じます（`reason` `close`）。これがないと、表面はホストとそのトリガーの近くに表示されます。プロパティのみです。 |

#### すべてのコンポーネントで使用されるもの

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空です | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空です | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

| メソッド | 返します | 効果 |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | はい/いいえ | 開閉；論理値は強制的に1つの状態を指定します。 |
| `show()` | はい/いいえ | 開く。 |
| `close(args?: object)` | はい/いいえ | 閉じる。 |
| `returnFocus()` | 空です | トリガーにフォーカスを戻す。 |

### イベント

イベントは自身の要素に到達し、上昇します。名前内の動詞は、[共通の辞書](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | いつになるか |
|:---|:---|:---|
| `sf-popover-open` | 空のオブジェクト | 開閉要求は、表面が開く前に送信されます（`show()`、`toggle()`、トリガーボタン）；キャンセルされる場合、`preventDefault()` は閉じた状態を維持し、呼び出しは `refused` を返します。開閉後には `sf-popover-opened` が到達します。 |
| `sf-popover-opened` | 空のオブジェクト | 表面が開かれました：設定 `open` が `true` に変更された後、または `show()` または設定ページから設定を記録した後です。 |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | 閉じるリクエストは、表面が閉じられる前に送信されます（`close()`、`toggle()`、トリガーボタン、Escape、外部でのクリック）； `preventDefault()` はその状態をキャンセルし、開いているままにします。 `detail.reason` はその理由を指定します。閉じられた後に `sf-popover-closed` が来ます。 |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 表面が閉じられます：設定 `open` が `false` に変更された後； `detail.reason` は原因（`api`、ページが設定を記録した場合）を示します。 |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-popover>`、契約 `smart.popover`、バージョン `1.11.0` |
| 提供バージョン | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。専用のシナリオによる文書化と動作確認が済んでいます。製品への組み込みは未検証です。 |
| コードの読み込み前 | 読み込み前のプレースホルダーはありません。詳しくは[読み込み前の領域の確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/popover` |
| クラスの定義 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-popover` |

## 関連項目

- [コンテキストメニュー](/ja/smart/navigation/context-menu/) — 対象に対する操作をまとめたメニュー。
- [ドロワー](/ja/smart/overlays/drawer/) — 作業領域のサイドパネル。
- レシピ: [「通知一覧」](/ja/recipes/notify/notifications/)
