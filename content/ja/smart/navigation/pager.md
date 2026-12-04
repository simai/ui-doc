---
title: "前後のページへのナビゲーション"
description: "前後のページ、記事、工程、レッスン、レコードを、カード、リンク、件数表示で行き来できます。"
---

# 前後のページへのナビゲーション

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

ドキュメントの隣のページ、前後の記事や商品、管理画面のレコードなど、順序に意味のある項目を行き来します。一覧をページ番号で移動するには[ページネーション](/ja/smart/navigation/pagination/)、工程の表示には[ステップ](/ja/smart/navigation/steps/)、同じページ内の見出しへ移るには[目次](/ja/smart/navigation/contents/)を使います。

## 使用例

:::example {id="smart-components/pager/overview" label="ページ下部の前後のカード" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

例のカードはドキュメントのページを指します。このページでは移動をキャンセルし、sf-pager-navigate をログに表示します。

## マークアップ

ナビゲーションには次の二つの入力形式があります。

- **前後のリンク**：prev-href、prev-title、next-href、next-title を cards または row で使います。サーバーが通常のリンクを出力でき、スクリプトの読み込み前から利用できます。
- **一覧と現在位置**：items に {id, title, href?} の配列、current に 0 始まりの番号を渡します。counter に使い、cards と row でも明示的な前後リンクがなければ一覧から取得します。

```html
<sf-pager prev-href="/docs/install/" prev-title="セットアップ"
  next-href="/docs/fields/" next-title="入力欄"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "申請 1040"}, {"id": "1041", "title": "申請 1041"},
               {"id": "1042", "title": "申請 1042"}, {"id": "1043", "title": "申請 1043"}]}
  </script>
</sf-pager>
```

items は属性では保持しません。二つ目の例のように、要素のプロパティまたは内部の JSON ブロックで渡します。

リンク、ボタン、現在位置、キーボード操作、移動前の確認はコンポーネントが担当します。レコードを開いたり、次の一覧ページを取得したりする処理はページ側が実装します。

## バリエーション

appearance で外観を選択します。「前へ」「次へ」と現在位置の表記はページの言語に従います。

### カード

`appearance` • 既定値 `cards` • [属性の一覧](#属性)

既定の cards はページ下に前後の名前を持つ二つのカードを置きます。先頭ページなどで片側にリンクがなくても位置を保つので、「次へ」は常に 2 列目に表示されます。

:::example {id="smart-components/pager/first-page" label="前後のカード"}
:::

### 行

`appearance` • 既定値 `cards` • [属性の一覧](#属性)

row は記事、ニュース、商品の下に前後のタイトルを両端に配置し、それぞれ最大 2 行で表示します。モバイルでは縦に並びます。スクリーンリーダーには移動方向と名前が伝わります。

:::example {id="smart-components/pager/row" label="記事下の前後リンク"}
:::

### 件数表示

`appearance`, `total`, `has-next`, `list-href`, `keys` • [属性の一覧](#属性)

counter は「‹ 240 件中 3 件目 ›」のようにレコード内で位置を表示します。一覧に戻らず、前後の申請などを順番に開けます。

- **一覧全体での位置**。total は総件数、current は現在位置です。items には取得済みのレコードだけを持ちます。取得済み範囲の端を越えると、sf-pager-navigate に次の index と空の id が渡るので、ページ側で追加取得して items に足します。
- **総数が不明な場合**。total を省略すると総数未確定の表記になり、has-next が有効な間は次へ進めます。
- **キーボード操作**。keys を指定すると、入力欄の外で左右矢印または [ と ] により移動できます。
- **一覧に戻る**。元の一覧の絞り込みやページを含む URL を list-href に渡すと、矢印の前に一覧へ戻るアイコンリンクが付きます。

例では 240 件の申請のうち最初の 20 件を読み込んでいます。申請 1060 に進むと次のページを取得します。

:::example {id="smart-components/pager/counter" label="一覧の前後のレコード" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

サイズ段階は既定の 1 または小さい 1/2 です。ボタンのほか、テキスト、画像、カードの余白も同じ段階に従います。

:::example {id="smart-components/pager/sizes" label="二つのサイズ段階"}
:::

## 動作

### 前後の移動とページ番号の選び分け

前後に関連するページやレコードを移動するにはこのコンポーネントを使います。一覧のページ番号や表示件数を選ぶ場合は[ページネーション](/ja/smart/navigation/pagination/)、工程の表示には[ステップ](/ja/smart/navigation/steps/)を使います。画像のカウンターやドットは[ギャラリー](/ja/smart/content/gallery/)や[スライダー](/ja/smart/content/slider/)に備わっています。

### 移動前の確認

利用者による移動やリンクの選択に先立ち、キャンセル可能な sf-pager-navigate を {direction, index, id, href} とともに発行します。direction は prev、next、go-to などで、index は移動先の位置です。prev-href や next-href の場合は null です。未保存の変更がある場合など、preventDefault() で現在位置を保つか、独自の画面遷移を処理できます。

:::example {id="smart-components/pager/validation" label="未保存の変更がある場合の確認"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

counter の項目に href がある場合、移動要求が許可されてからその URL を開きます。

### 移動後のイベント

利用者が items 内を移動したときは sf-pager-change が {previous, current, complete, item} を通知します。通常のリンクの遷移はブラウザーが行うため発行しません。プログラムからの操作や値の変更でも発行しません。

### メソッドによる操作

prev()、next()、goTo({index}) でも同じキャンセル可能な要求を経て移動しますが、sf-pager-change は送信しません。成功時は applied、端を越える場合や移動が拒否された場合は refused を返します。

### ラベル

label はナビゲーション領域の名前で、既定では前後のページを表します。prev-label と next-label は「前へ」「次へ」を置き換えます。

### 外観

テーマの役割色を使います。リンクは --sf-primary、補足は --sf-on-surface-variant、カードは --sf-surface-card、枠は --sf-outline-variant（ホバー時 --sf-primary-outline）です。

| 変数 | 既定値 | 対象 |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | 要素間の間隔。 |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | カードの背景色。 |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | カードの枠線。 |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | カードの角丸。 |
| `--sf-pager-link-color` | `var(--sf-primary)` | カードと行のタイトルの色。 |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | 移動方向と現在位置の文字色。 |

### 初期表示

カードと行は文字列設定によるリンクなので、サーバーの静的表示でも同じ領域を確保し、そのまま移動できます。counter は設定から領域を確保し、現在位置を省略記号付きの 1 行で表示します。

## アクセシビリティ

- label の名前を持つ `<nav>` を出力します。
- 前後のリンクは rel="prev" と rel="next" を持ち、方向とタイトルを読み上げます。
- 件数表示は移動後の位置を読み上げるライブリージョンです。
- 前後のボタンと一覧に戻るリンクには、それぞれ役割が分かる名前があります。
- 端に着いてボタンが無効になると、もう一方のボタンへフォーカスを移します。
- keys は入力欄内の矢印や他のコンポーネントが処理したキーを奪いません。右横書きのページでは矢印の方向を反転します。
- prefers-reduced-motion ではアニメーションを抑えます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `appearance` | 文字列 | `cards` | `cards`, `row`, `steps`, `course`, `counter` | cards はドキュメントの前後のカード、row は記事下の行、steps はウィザードの工程、course は講座のレッスン、counter はレコードの現在位置と前後の操作です。 |
| `size` | 文字列 | `1` | `1/2`, `1` | ボタン、文字、画像、カードの余白に適用するサイズ段階。 |
| `prev-href` | 文字列 | 空 | — | 前のページの URL。 |
| `prev-title` | 文字列 | 空 | — | 前のページの名前。 |
| `next-href` | 文字列 | 空 | — | 次のページの URL。 |
| `next-title` | 文字列 | 空 | — | 次のページの名前。 |
| `total` | 整数 | `0` | 0 以上 | 絞り込み後の全レコード数。0 または未指定は不明として扱います。 |
| `has-next` | 真偽値 | 偽 | — | 総数が不明でも次のレコードがあることを示します。 |
| `list-href` | 文字列 | 空 | — | 元の一覧へ戻るリンク。絞り込みとページ番号を含めてください。 |
| `label` | 文字列 | — | — | ナビゲーション領域の名前。 |
| `prev-label` | 文字列 | — | — | 前へ進む操作の表示名。 |
| `next-label` | 文字列 | — | — | 次へ進む操作の表示名。 |
| `done-label` | 文字列 | — | — | 最後の工程・レッスンを完了するボタンのラベル。 |
| `keys` | 真偽値 | 偽 | — | 入力中以外に左右矢印や角括弧のキーで前後に移動できるようにします。 |
| `current` | 整数 | `0` | 0 以上 | 現在の項目の位置。インデックスは 0 始まりです。 |
| `complete` | 真偽値 | 偽 | — | steps または course の最後まで完了した状態。 |
| `items` | リスト | `[]` | — | 順序付きのページ、工程、レッスン、レコード。各項目は {id, title, href?}。プロパティまたは JSON の設定で渡します。 |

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
| `prev()` | オブジェクト | 前の項目へ移る前に sf-pager-navigate を発行します。先頭または要求がキャンセルされた場合は拒否します。change は発行しません。 |
| `next()` | オブジェクト | 次の項目に移ります。最後の工程・レッスンなら direction: finish で完了します。移動先がない場合や要求がキャンセルされた場合は拒否し、change は発行しません。 |
| `goTo(args: object)` | オブジェクト | 指定した index の項目へ、同じキャンセル可能な要求の後で移ります。現在位置の場合やキャンセル時は拒否し、change は発行しません。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | 別のページ、工程、レコードへの移動要求。キャンセルして現在位置を保つか独自に遷移できます。index は items の移動先（finish では現在の項目）、明示的な前後リンクなら null。許可されればブラウザーがリンクを開きます。 |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | クリックやキーボードで items 内の項目へ移動した後。変更前後の位置、完了状態、現在の項目を通知します。プログラムでの移動や代入では発行しません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-pager>`、契約 `smart.pager`、バージョン `1.4.7` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きのナビゲーションとして読み上げます。Tab で各リンクとボタンに移動し、リンクは Enter、ボタンは Enter またはスペースで実行します。keys があれば左右矢印で前後のレコードへ移れます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/pager` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-pager` |

## 関連項目

- [ページネーション](/ja/smart/navigation/pagination/) — ページ番号による一覧の移動。
- [ステップ](/ja/smart/navigation/steps/) — 移動ボタンを含まない工程表示。
- [目次](/ja/smart/navigation/contents/) — 同じページのセクション。
