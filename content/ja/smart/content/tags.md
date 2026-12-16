---
title: "タグ"
description: "カテゴリ、フィルター、選択値、状態などの短いラベルを表示します。選択の切り替えや削除もできます。"
---

# タグ

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

タグはカテゴリ、選択中の値、フィルター、状態など、一つの短いラベルを表示します。表示専用、押して切り替える形式、独立した削除ボタン付きの形式があります。操作のない短い表示を対象に添えるだけなら[バッジ](/ja/smart/feedback/badges/)が適しています。

この要素は[タグの CSS クラス](/ja/components/content/tags/)を使って描画します。静的なマークアップなら JavaScript なしで同じ外観を使えます。

## 使用例

:::example {id="smart-components/tags/overview" label="フィルター" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## マークアップ

タグのラベルを指定します。

```html
<sf-tag text="デザイン"></sf-tag>
```

`text` は表示ラベルです。`leading`、`text`、`count`、`avatar`、`close` スロットで該当部分に独自のマークアップを置けます。装飾要素は `Tab` の順序に含めず、`close` スロットにはアクセシブルな名前を持つネイティブボタンを一つだけ置きます。

## バリエーション

### 内容

`kind`、`count`、`icon` • [属性の一覧](#属性)

`kind` で表示内容と動作を選びます。

- `default` — ラベルと任意の `count`。属性がない `<sf-tag>` は CSS クラス版と同じ標準のタグです。
- `checkbox` — チェック付きのトグル。明示的に指定します。
- `icon` — `icon` のアイコンをラベルの前に置きます。
- `color` — 色付きマーカー。`color-class` に背景ユーティリティを指定できます。
- `avatar` — `avatar-image-url` の画像または `avatar-text` のイニシャルを表示します。

:::example {id="smart-components/tags/kinds" label="5 種類のタグ"}
:::

### ステータス

`status` • [属性の一覧](#属性)

共通の状態 `info`、`success`、`warning`、`error` を指定できます。省略すると中立色です。

:::example {id="smart-components/tags/status" label="タグのステータス"}
:::

### 外観

`appearance` • 既定値は `default` • [属性の一覧](#属性)

背景に合わせて中立色のタグの外観を選べます。`default` は標準、`outline`（旧名 `surface`）は淡い背景と枠、`ghost` はポインターを重ねたときだけ背景が現れます。状態を持つタグは状態色で意味を示します。

:::example {id="smart-components/tags/appearance" label="default、surface、ghost の外観"}
:::

### サイズ

`size` • 既定値は `1/2` • [属性の一覧](#属性)

`1/3`、`1/2`、`1`、`2`、`3` の 5 段階です。削除ボタンはラベルの行に収まり、タグを高くしません。押せる領域は常に 24 × 24 px、× 印はタグに合わせて大きくなります。

:::example {id="smart-components/tags/sizes" label="1/3～3 のサイズ"}
:::

### 密度

`spacing` • 既定値は `normal` • [属性の一覧](#属性)

`spacing` はボタンと同様に上下の余白を変えます。`compact`、`normal`、`comfortable`、`spacious` の各例を比較できます。

:::example {id="smart-components/tags/spacing" label="4 段階の余白"}
:::

### 件数と削除

`count`、`closable`、`icon` • [属性の一覧](#属性)

`count` は `default` タグのラベルの後に件数を表示します。`closable` は独立した削除ボタンです。`icon`、`color`、`avatar` では既定で表示し、`closable="false"` で隠します。`checkbox` と `default` では `closable` を指定した場合にだけ表示します。

:::example {id="smart-components/tags/count-close" label="件数表示と削除ボタン"}
:::

### テキスト行内に表示

`inline`、`line` • [属性の一覧](#属性)

`inline` は上下の余白を取り除き、ほかの操作部品の行に揃えます。表のセルに置く場合は `line`（`1/2`、`1`、`2`）を指定します。タグを 1 段階小さくし、そのサイズの文字の行高に収めるため、表の行の高さが変わりません。

:::example {id="smart-components/tags/inline" label="行内に置いたタグ"}
:::

## 状態

### 選択済み

`active`、`kind` • [属性の一覧](#属性)

`kind="checkbox"` のタグに `active` を指定すると選択済みになります。

:::example {id="smart-components/tags/state-active" label="未選択と選択済みのチェック式タグ"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

押下、選択の切り替え、削除を無効にし、それらのイベントも発行しません。

:::example {id="smart-components/tags/state-disabled" label="無効なタグ"}
:::

## 動作

### 選択

`kind="checkbox"` はトグルボタンです。押すと `active` が切り替わり、`change` がバブリングします。`event.detail.active` が新しい状態、`event.target` がタグ自身です。

:::example {id="smart-components/tags/filter" label="記事の絞り込み" preview=sandbox log="change" log_open=false}
:::

### 削除

削除ボタンを押すと `sf-tag-close` がバブリングします。`event.detail` は空で、`event.target` はタグ自身です。タグは自動で消えません。削除を確定したアプリケーションが取り除きます。

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

[使用例](#使用例)の 2 行目では、× 印を押すとタグを削除し、最も近いボタン付きタグへフォーカスを移します。

スクリプトからは `onToggle()` で選択を切り替え、`onClose()` で削除要求を発行できます。

### クリックで別の操作を開く

`checkbox` 以外では `interactive` を付けると、ラベルと削除ボタンを別々に操作できます。たとえばフィルターチップのラベルで条件メニューを開き、× 印でフィルターを削除します。ラベルを押すとタグの `click` ハンドラーに届き、× 印は `sf-tag-close` として届きます。

## アクセシビリティ

- 静的なタグはテキストで、フォーカスを受けません。`Tab` で移動できるのはネイティブボタン（トグル、対話型のラベル、削除）です。
- トグルの選択状態は `aria-pressed` で伝えます。名前は表示ラベルから取り、略称などは `aria-label` で補います。
- 削除ボタンには「東京を削除」のように対象を含む名前を `close-label` で指定できます。対象の特定できない「削除」だけの名前は避けます。
- フォーカス中のボタンは `Enter` またはスペースキーで実行できます。キーボードのフォーカス表示でタグの寸法は変わりません。
- 削除後は隣のタグか、値を選ぶ入力欄へフォーカスを移してください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `kind` | 文字列 | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | テキスト、チェック、アイコン、色、アバターなどタグの内容を選びます。通常は `default`、選択式は明示的に `checkbox` を使います。2027-01-01 までは `kind` がなくてもページが `change` を監視するか選択可能な `sf-tag-group` 内にある場合、従来どおり選択でき、`SF.deprecations` に記録します。 |
| `status` | 文字列 | 空 | 空、`info`, `success`, `warning`, `error` | 操作または削除可能なタグには、同じ状態のバッジと同じ色を使います。操作も削除もできない場合は、その状態色の淡いバッジとして表示します。状態を示さないときは空にします。 |
| `appearance` | 文字列 | `default` | `default`, `outline`, `ghost`, `surface` | `kind` と独立した中立色の外観。`outline` は淡い背景と細い枠、`ghost` はポインターを重ねるまで背景なし。旧名 `surface` は 2027-01-01 まで `outline` として描画します。状態色を持つタグでは状態の意味を優先します。 |
| `size` | 文字列 | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | 文字サイズと余白を決めるサイズ段階。 |
| `line` | 文字列 | 空 | 空、`1/2`, `1`, `2` | 指定したフォームの行高に合わせ、タグ自体を 1 段階小さくします。表のセルで行が高くなるのを防ぎます。`size` や `inline` より優先します。 |
| `height` | 文字列 | `default` | `low`, `default`, `high`, `highest` | `sf-button` と共通の高さ段階。通常の高さとその前後を `low`、`default`、`high`、`highest` で選び、既定以外は `sf-tag--height-<height>` クラスになります。不明な値は `default` として扱います。 |
| `inline` | 真偽値 | 偽 | — | 上下の余白を取り除き、他の入力要素の文字列と同じ行に収めます。削除ボタンも行高に揃います。`--sf-tag--line` で行高を指定できます。 |
| `text` | 文字列 | 空 | — | 表示ラベル。 |
| `href` | 文字列 | 空 | — | 指定すると全体が通常のリンクになります。チェックや削除ボタンは付かず、ポインターを重ねるとラベルに下線が付きます（C145 (6)）。相対 URL はそのまま、スキーム付きは `http`、`https`、`mailto`、`tel` を許可します。 |
| `key` | 文字列 | 空 | — | `sf-tag-group` の `selected`、`selected-ids` に使う識別子。空の場合はタグのテキストです。 |
| `count` | 文字列 | 空 | — | ラベルに続けて表示する件数。数値または「99+」などの文字列。 |
| `icon` | 文字列 | 空 | — | Framework の装飾アイコン名。 |
| `color-class` | 文字列 | 空 | — | マーカーの背景色クラス。例：`bg-primary`。 |
| `color` | 文字列 | 空 | — | `kind="color"` でデータの色を表示します。静的パレット名（`red`、`teal`、`violet` など）または hex 値を受け取り、hex 値は最も近いパレット色に対応付けます。ラベルの前にドットを置き、タグ本体は中立色のままです。既定のサイズ `1/2` ではドットは 8 px です（C145 (7)）。 |
| `avatar-image-url` | 文字列 | 空 | — | アバターの画像 URL。アクセシブルな名前はタグの表示ラベルです。 |
| `avatar-text` | 文字列 | 空 | — | 画像がないときに表示するイニシャル。 |
| `avatar-status` | 文字列 | 空 | — | 独自テンプレート向けのアバターの状態。組み込みテンプレートでは描画しません。 |
| `disabled` | 真偽値 | 偽 | — | 選択の切り替えと削除を無効にします。 |
| `closable` | 真偽値 | 偽 | — | 省略時は `icon`、`color`、`avatar` が削除可能です。`checkbox` と `default` は明示したときだけ削除可能になります。 |
| `interactive` | 真偽値 | 偽 | — | ラベルを削除操作とは別のボタンにします。条件メニューを開くフィルターなどに使います。`checkbox` では無効です。`kind` を省略した対話型タグは、選択可能な `sf-tag-group` 内や `change` ハンドラー付きでもトグルにはなりません。 |
| `close-label` | 文字列 | — | — | 削除ボタンのアクセシブルな名前。既定では `sf-input-lookup` のチップと同じ `remove-named` 文言とタグ名を使います（英語例：“Remove Tokyo”）。テキストも `aria-label` もない場合は一般的な削除の名前を使います。 |
| `active` | 真偽値 | 偽 | — | チェック式タグの選択状態。タグが切り替え、`change` で通知します。 |
| `aria-label` | 文字列 | 空 | — | 選択できるタグのアクセシブルな名前を上書きします。 |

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
| `onToggle()` | — | 操作可能なチェック式タグの選択状態を切り替え、新しい状態を通知します。 |
| `onClose()` | — | 削除可能で無効になっていないタグについて、削除の要求を発行します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `{ active: boolean }` | チェック式タグの選択状態が変わったとき。 |
| `sf-tag-close` | 空のオブジェクト | 削除操作が要求されたとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tag>`、契約 `smart.tag`、バージョン `1.13.2` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。製品で使用されていますが、今後のリリースで変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは `aria-label` を指定します。`Tab`、`Enter`、スペースキーで操作できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tag` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tag` |

## 関連項目

- [タグの CSS クラス](/ja/components/content/tags/) — CSS クラスによるタグ。
- [バッジ](/ja/smart/feedback/badges/) — 状態や件数を表示する操作のないラベル。
- 実装例：[ドロワー内のフィルター](/ja/recipes/find/filter-drawer/)
