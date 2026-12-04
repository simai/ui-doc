---
title: "コンテンツスライダー"
description: "スライドを順に表示し、矢印、ドット、サムネイルで切り替えられます。"
---

# コンテンツスライダー

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

コンテンツを 1 枚ずつ表示し、矢印、ドット、サムネイル、スワイプで切り替えます。順に閲覧する資料に適しています。見比べる必要がある内容は、ページに並べて表示してください。

`<sf-slider>` は渡されたスライドを[スライダーの CSS クラス](/ja/components/overlays-media/slider/)で囲み、操作を有効にします。

## 使用例

:::example {id="smart-components/slider/overview" label="スライドの切り替え" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

`slot="slide"` を付けた直接の子要素がそれぞれ 1 枚のスライドになります。

```html
<sf-slider>
  <article slot="slide">最初のスライド</article>
  <article slot="slide">2 枚目のスライド</article>
</sf-slider>
```

一つのカードの見出し、本文、アクションは同じ子要素にまとめます。要素間の空白やコメントはスライドとして扱いません。`slide-class` で各スライドのラッパーにユーティリティを追加できます。

## バリエーション

### 画像とカード

`root-class` • [属性の一覧](#属性)

コンテンツによって表示形式とナビゲーションの位置を選びます。

- **画像** — 追加クラスは不要です。画像に重ねる矢印やドットには影付きの面を使い、写真上でも見分けやすくします。スライド領域は最初から `ratio` の縦横比を確保します。
- **カード** — ニュース、レビュー、商品などは `root-class="sf-slider--content"` を使います。カードの下に現在位置とグレーの矢印を一列に置きます。次のカードの端が見えるので、横に続くことが分かります。

:::example {id="smart-components/slider/navigation-position" label="画像とカード"}
:::

### 矢印

`arrows`、`button-type`、`button-size` • [属性の一覧](#属性)

矢印は `arrows` で指定し、既定で表示されます。`button-type` 省略時はページの主要操作と競合しないグレーのアイコンボタンです。`primary`、`dark`、`light` で外観、`button-size` でサイズを変えられます。

:::example {id="smart-components/slider/arrows" label="矢印ボタンの外観"}
:::

### ドットと件数表示

`dots`、`dots-type` • [属性の一覧](#属性)

`dots` は既定で有効です。ドットは 8 px、現在のスライドは 24 × 8 px の長円で示します。7 枚まではドット、8 枚以上は「2 / 12」のような件数表示です。画像に重ねるドットには下地が付き、カードの下では下地なしです。色付き背景に合わせるには `dots-type` を指定します。

:::example {id="smart-components/slider/dots-type" label="ドットと件数による現在位置"}
:::

### サムネイル

`thumbs`、`thumbs-class`、`thumb-class` • [属性の一覧](#属性)

`thumbs` でスライドの下にサムネイルを並べます。画像や動画を含むスライドはそのメディアを、含まない場合はスライドのコピーを使います。`thumbs-class` は列全体、`thumb-class` は個々のサムネイルのクラスです。

:::example {id="components/slider/smart-thumbnails" label="サムネイル付きスライダー"}
:::

### ループ

`loop` • [属性の一覧](#属性)

`loop` を指定すると、最後まで進んだ後に最初へ戻れます。

:::example {id="smart-components/slider/loop" label="両端で止まる表示とループ表示"}
:::

### 見た目の調整

`slide-class`、`thumbs-class`、`thumb-class` • [属性の一覧](#属性)

`root-class`、`slide-class`、`thumbs-class`、`thumb-class` には SIMAI Framework のユーティリティを使えます。色の役割、余白、角丸もユーティリティで指定してください。枠の中のカードの角丸は、枠の角丸から余白を引いた値（最小 4）です。見た目だけの変更では現在のスライドとフォーカスを保ちます。

:::example {id="components/slider/smart-customization" label="クラスで外観を調整"}
:::

## 状態

### 先頭と末尾

`loop` • [属性の一覧](#属性)

`loop` がなければ先頭と末尾で止まり、その先へ進む矢印は無効になります。

:::example {id="smart-components/slider/state-edge" label="先頭のスライド"}
:::

## 動作

### 自動再生と一時停止

`data-autoplay`、`data-autoplay-delay`

`data-autoplay="true"` は自動再生を有効にし、`data-autoplay-delay` は切り替え間隔をミリ秒で指定します。自動再生には停止ボタンが表示されます。利用者に見える停止ボタンがない状態では自動再生しません。ボタン名は次の操作を表し、停止後は「自動再生を開始」になります。スライダー内にフォーカスが入ると、ボタンで再開するまで停止します。ポインターが上にある間やタブが非表示の間は一時停止します。システムが動きを減らす設定なら切り替えは瞬時で、自動再生は開始しません。

:::example {id="smart-components/slider/autoplay" label="停止できる自動再生"}
:::

### スライド間の動き

`space-between`、`speed` • [属性の一覧](#属性)

スライド間の間隔と切り替え時間は SIMAI Framework のトークンに従います。`space-between` と `speed` の数値で上書きできます。

### スクリプトからの操作

`slideNext()` と `slidePrev()` で前後に切り替えます。スライドが変わると `change` がバブリングし、`event.detail.activeIndex` に現在、`previousIndex` に移動前、`realIndex` にはループで作られたコピーを除いた番号が入ります。コンテナの寸法が変わったら `refresh()` でレイアウトを更新できます。

:::example {id="smart-components/slider/from-code" label="スクリプトでスライドを切り替える" preview=sandbox log="change" log_open=false}
:::

## アクセシビリティ

- カルーセルとして説明される領域で、スクリーンリーダーは各スライドを「5 枚中 2 枚目」のように読み上げます。`aria-label` に「会社のニュース」など内容の名前を指定します。省略時はスライドを表す既定名です。
- 自動再生には必ず目に見える停止ボタンがあり、自動切り替え中はスライドの変化を逐一読み上げません。
- ドットのグループには `Tab` で一度だけ停止し、左右矢印キーでスライドを切り替えます。
- 前後の矢印は通常の `Tab` 順序にあるボタンで、「前のスライド」「次のスライド」に相当する名前を持ちます。ドットには「N 枚目のスライドへ」のような名前が付きます。
- 表示領域外のスライドはフォーカスや読み上げの対象外になり、中のリンクやボタンも `Tab` で移動できません。
- 重要な情報を自動切り替えのスライドだけに置かないでください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `button-type` | 文字列 | `secondary` | — | 矢印の外観。`secondary` は控えめなグレーのアイコンボタンで、画像上では影付きの面、カードの下では tonal の on-surface になります。`primary` はプライマリーの塗り、`dark` は on-surface の塗り、`light` は ghost の on-surface です。 |
| `button-size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 矢印ボタンのサイズ。`sf-icon-button` の段階に対応します。 |
| `dots` | 真偽値 | 真 | — | 位置表示を有効にします。 |
| `dots-type` | 文字列 | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | 位置を示すドットの背景と前景の配色です。明示しない場合、画像上では影付きの面、カードの下では面なしです。ドットは 8 px、現在位置は 24 × 8 px。8 枚以上は「2 / 12」のような件数表示になります。`primary-container` は同名の背景と on-primary-container、`primary` は primary と on-primary、`surface-container` は浮き上がった中立色の背景と on-surface、`surface-inverse` は反転色の背景と on-surface-inverse を使います。2027-01-01 までの旧値は `primary-dark` → `primary-container`、`primary-light` → `primary`、`light` と `clear` → `surface-container`、`dark` → `surface-inverse` です。 |
| `dots-size` | 文字列 | `2` | `1`, `2` | ドットのサイズ段階。 |
| `thumbs` | 真偽値 | 偽 | — | サムネイル列を表示します。 |
| `thumbs-class` | 文字列 | 空 | — | サムネイル列に付けるクラス。 |
| `thumb-class` | 文字列 | 空 | — | 個々のサムネイルに付けるクラス。 |
| `arrows` | 真偽値 | 真 | — | 前後の矢印を表示します。 |
| `loop` | 真偽値 | 偽 | — | 末尾から先頭へ循環します。 |
| `space-between` | 数値 | `12` | — | スライド間の間隔。 |
| `speed` | 数値 | `450` | — | 切り替えの時間（ミリ秒）。 |
| `slide-class` | 文字列 | 空 | — | スライドごとのラッパーに付けるクラス。 |
| `ratio` | 文字列 | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | 画像スライダーは初期表示からこの縦横比を確保し、コード読み込み時のレイアウトのずれを防ぎます。`auto` はスライド自身の高さです。カード（`root-class="sf-slider--content"`）はカードの高さを使うため、この値は適用しません。 |
| `indicator` | 文字列 | `under` | `under`, `inside` | 画像やヒーロースライダーでの位置表示と一時停止ボタンの場所。`under` は画像の下に間隔を空けて表示、`inside` は画像の下端から `--sf-space-2` 上に重ねます。暗いオーバーレイや下地はなく、件数は行末側の隅に置きます。カードやサムネイル付きのスライダーでは画像の下に表示します。 |
| `indicator-ink` | 文字列 | `auto` | `auto`, `light`, `dark`, `outline` | `indicator="inside"` の位置表示の色です。`auto` は切り替え、画像の読み込み、リサイズ時にドットの下の画像領域を測定し、明色 `--sf-on-surface-media` と暗色 `--sf-surface-media-active` のうち見やすいほうへ `--sf-duration-normal` で移行します。CORS 許可のない外部画像、動画、背景画像、未読み込みなど測定不能な場合、明暗差が 3:1 に達する模様や細いしまの場合、どちらの色でも 3:1 未満の場合は `outline` になります。`light`、`dark` は固定色。`outline` は明色の点に 1 px の暗い輪郭を付け、画像の各部分でどちらかが 3:1 以上になります。`--sf-slider-indicator-ink` の指定が最優先です。 |
| `aria-label` | 文字列 | 空 | — | 領域のアクセシブルな名前。 |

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
| `refresh()` | オブジェクト | スライドの変更後に data 属性を反映し、イベントの登録を保って Swiper を組み直します。要素を返します。 |
| `slideNext()` | オブジェクト | 次のスライドを表示して要素を返します。 |
| `slidePrev()` | オブジェクト | 前のスライドを表示して要素を返します。 |
| `getSlider()` | オブジェクトまたは null | 内部の Swiper インスタンスを返します。初期化前は `null` です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | 表示中のスライドが変わったとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-slider>`、契約 `smart.slider`、バージョン `1.5.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ページ内の領域として読み上げられます。ラベルまたは `aria-label` を指定すると内容が明確になります。ナビゲーションには `Tab` で移動できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider` |

## 関連項目

- [スライダーの CSS クラス](/ja/components/overlays-media/slider/) — 静的なマークアップによるスライダー。
