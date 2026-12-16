---
title: "コンテンツスライダー"
description: "同じ領域にスライドを 1 枚ずつ表示し、矢印、インジケーター、サムネイルで切り替えます。"
profile: reference
---

# コンテンツスライダー

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

コンテンツスライダーは、画像やカード、またはその他の同等のスライドを1つずつ表示し、矢印やドットでスライドを切り替えます。すべてのスライドを同時に表示する必要がない場合に適しています。通常のリストまたはグリッドとは異なり、スライダーは代替しません。

静的マークアップやサーバーテンプレートにはクラスベースのスライダーを使います。[スマートスライダー](/ja/smart/content/slider/) `<sf-slider>` は同じマークアップを生成し、サムネイル付きのギャラリーを追加できます。カルーセル `sf-carousel` はこのスライダーの[旧名称](/ja/components/overlays-media/carousel/)です。[スライド操作エンジン](/ja/components/tools/swiper/)を直接使うのは、標準の矢印やインジケーターが適さない独自のスライド列を作る場合です。

## サンプル

:::example {id="components/slider/overview" label="矢印付きスライダー"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`。隣に `sf-slider-controls` があり、矢印 `sf-slider-arrows` と点 `sf-slider-dots` が付属しています。

- コンポーネントのスクリプトは `.sf-slider` を探して、コンポーネント `swiper` の[ページ切り替えエンジン](/ja/components/tools/swiper/)にそのスライダーを構築します。エンジンにはクラス `swiper`、`swiper-wrapper`、`swiper-slide` が必要です。
- 矢印 — アイコン（`sf-icon-button`）をもつボタン。クラス `sf-slider-button-prev` および `sf-slider-button-next` と、自身の `aria-label`。
- ポイント — 空の `sf-slider-dots ... sf-slider-pagination`: スライド数に応じてポイントボタン `sf-slider-dots-dot` を生成します。
- マウス、指、ペンでスライドをスライド操作：15％以上離すか、または速くスワイプした場合、隣接するスライドが表示されます。その他の場合、リーダーバーは元の位置に戻ります。垂直な移動はページをスクロールします。リンクのクリックでプロテージを終了せず、スライド内のフィールドはそのキーを保持します。`data-swiper-allow-touch-move="false"`はプロテージを無効にし、`data-swiper-simulate-touch="false"`はマウスのみで操作します。
- 表示されないスライドについては、スクリプトが非表示にします（`inert`）：その中のリンクやボタンはフォーカスを取得しません。
- `sf-slider-thumbnails` 内の各 `sf-slider-thumbnail` はボタンです。名前は画像の `alt` から取り、表示中のスライドには `aria-current` を付けます。Tab キーはサムネイル列に 1 回だけ止まります。矢印キー、Home、End でスライドを切り替えられます。サムネイル付きのギャラリーには[スマートスライダー](/ja/smart/content/slider/)を使えます。
- `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`) は、この比率でスライド画像を保持しています。
- `data-autoplay` は一時停止ボタン `sf-slider-rotation` が表示されている場合にだけスライドを自動で切り替えます。フォーカスがスライダー内にある間は停止し、動きを減らす設定が有効な場合は開始しません。ボタンのラベルは `data-pause-label` と `data-play-label` で指定します。

## バリエーション

### ナビゲーションの位置

`sf-slider--content` • [リファレンス](#クラス)

モディファイアなしでは、矢印とインジケーターは画像などのスライドに重なります。`sf-slider--content` を付けると両者はスライドの下の同じ行に並び、スライドは自然な高さを保ちます。テキストと操作を含むカードに向いています。次のカードの先端が見えるよう、既定では 1.15 枚分、幅が `sm` 以上では 2.2 枚分を表示します。枚数は `data-slides-per-view` で変更できます。

:::example {id="components/slider/content" label="ナビゲーションの位置"}
:::

### 矢印

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [リファレンス](#クラス)

`sf-slider-arrows` はモディファイアなしでは背景のない控えめな矢印になり、ページ上のカードに向いています。`sf-slider-arrows--plate` は影付きの面に矢印を置き、どの画像に重ねても見やすくします。`sf-slider-arrows--light` は両テーマとも明るい円に暗色の矢印を表示し、その円の上にホバーや押下の状態が重なります。`sf-slider-arrows--dark` は暗色の円になります。

:::example {id="components/slider/arrows" label="矢印"}
:::

### ポイントとカウンター

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [リファレンス](#クラス)

ポイントは常に8pxで、現在の状態では24×8のメインカラーのバーとして表示されます。`sf-slider-dots--plate` は画像の上にプレートに配置し、`sf-slider-dots--bare` はカードの行の先頭に配置します。ポイントはTabキーの1回押下で1つずつ移動し、次へ進むのは矢印、Home、Endです。8スライドの代わりに「2 / 12」というカウンターが表示されます。（`sf-slider-dots--count`）

:::example {id="components/slider/dots" label="パネルとカードの上に点を表示"}
:::

### 画像内の位置

`data-indicator="inside"` • [コンテンツスライダー](/ja/smart/content/slider/)

画像スライダーやファーストビューでルートに `data-indicator="inside"` を指定すると、インジケーター（`sf-slider-dots--bare`）と一時停止ボタンが画像下部に重なります。下端からの距離は `--sf-slider-dots-offset-block`（既定値 `--sf-space-2`）です。背景板や暗幕はありません。インジケーターとボタンは同じ行、「2 / 12」のようなカウンターは行末側の角に表示されます。属性を省略すると画像の下に配置されます。カードスライダー（`sf-slider--content`）とサムネイル付きスライダーでは常に画像の下に配置されます。

インジケーターの色は自動で決まります。スライド切り替え、画像読み込み、リサイズのたびに、インジケーターの下にある帯状の部分を測定し、明色 `--sf-on-surface-media` と暗色 `--sf-surface-media-active` から見やすい方を選びます。CORS を許可していない別サイトの画像、動画、背景画像など測定できない場合や、色の変化が激しい場合は、暗色の 1 px の輪郭が付いた明色の点を表示します。`data-indicator-ink="light"`、`"dark"`、`"outline"` を指定すると、測定せずに色を決められます。変数 `--sf-slider-indicator-ink` はどの設定よりも優先されます。

[コンテンツスライダー](/ja/smart/content/slider/)では `indicator="inside"` と `indicator-ink` で同じ表示にできます。この例もその設定を使用しています。

:::example {id="components/slider/inside" label="画像上のポイント"}
:::

### 繰り返し

デフォルトではスライダーは最初と最後のスライドで停止します。 `data-loop="true"` レンダリングを閉じます — 開始と終了が明確でない場所でのみ。

:::example {id="components/slider/loop" label="端と円周のスライダー"}
:::

### 自動スクロール、比率およびカウンター

スライダーは、停止ボタン `data-autoplay` で自動でスライドします。停止ボタン `sf-slider-rotation` は `sf-slider-rotation-place` の上部右隅、画像の上に配置されています。 `data-ratio="16/9"` は、スライドがフレーム全体を埋めるように、帯をこの比率で保持します。8つのスライドの代わりに、「2 / 12」というカウントが表示されます。

:::example {id="components/slider/autoplay" label="8スライド。ピッチと16:9の比率で。"}
:::

## 状態

矢印とポイントの状態は、レインの位置に基づいてスクリプトが設定します。コンポーネントのマウスオーバーでその状態が表示されます。

### 端に

最初のスライドでは「戻る」の矢印、最後のスライドでは「進む」の矢印がクラス `swiper-button-disabled` を取得し、ブレンド処理されます。クラス `data-loop="true"` では端が存在しません。現在のスライドはクラス `active` を取得します。

:::example {id="components/slider/state-boundary" label="1つ目のスライドのスライダー"}
:::

### フォーカス

Tabキーで移動する際に、矢印と点は `:focus-visible` にフォーカスリングを付与します。例では、フォーカスは `focus-visible` クラスで表示されています。

:::example {id="components/slider/state-focus" label="フォーカス中の矢印と点"}
:::

## アクセシビリティ

- ストレラにわかりやすい `aria-label`が必要です。「前ページ」「次ページ」です。ドットにはページ1に移動するなど、ページ言語に合わせた名前が与えられ、現在のドットは `aria-current="true"` です。
- スライダーは「カルーセル」という説明を持つ領域（`role="region"`）です。名前にはページが指定した `aria-label` または `aria-labelledby`、次に `data-label` を使い、いずれもなければ「スライド」になります。
- 各スライドは「スライド」という説明とその位置に基づいた名前（例：「5つのうち2」）を持つグループです。他の語は `data-slide-label`（`{n}`、`{count}`）および `data-slide-roledescription` を定義します。
- スライドの並び順は、読み取り順です。重要な情報をスライダー内部に隠さないでください。
- 表示されているスライドはTabの順番を保ち、非表示のスライドはその順番から外れます。
- `prefers-reduced-motion`でスライドはアニメーションなしで切り替わり、自動スクロールが停止します。
- 自動スクロール（`data-autoplay="true"`）は、一時停止ボタンが表示されている状態でのみ有効にしてください。スライダー内のフォーカスまたは非表示のタブにフォーカスされた際、スクリプトはそのボタンを停止します。ボタンのアイコンとテキストは変更されます。「スクロールを停止」および「スクロールを開始」。

## JavaScript

設定は `data-*` から `sf-slider` または `sf-slider-main` に属性から読み込まれます。

| 属性 | 用途 |
|:---|:---|
| `data-loop` | ループで繰り返す |
| `data-slides-per-view` | 一度に表示されるスライドの数（デフォルト: 1） |
| `data-speed` | 切り替えの持続時間（ミリ秒単位）。デフォルト値は `--sf-slider--duration` |
| `data-autoplay`, `data-autoplay-delay` | スライド間の自動スクロールとピアス（デフォルトは3000） |
| `data-swiper-keyboard="true"` | キーボードの矢印キーで、フォーカスがトラック内にあるとき、スライドがスクロールされます。 |
| `data-swiper-initial-slide` | スライドの開閉時に表示される番号、0から |
| `data-swiper-options` | エンジンのパラメータをJSONオブジェクトで指定します。たとえば `breakpoints` |

`SF.Slider` はコードからスライダーを操作します。 `root` は要素 `sf-slider` です。

| 関数 | 効果 |
|:---|:---|
| `SF.Slider.bind(root)` | スライダーを接続し、Swiperのインスタンスを返します |
| `SF.Slider.refresh(root)` | スライドの変更後にスライダーを再計算します |
| `SF.Slider.unbind(root)` | スライダーを無効にします |

`bind` は、Swiperエンジンが読み込まれるまで `null` を返します。スクリプトは、エンジンが読み込まれた時点でスライダーを自動で接続します。インスタンスは `slideChange`、`transitionEnd`、`autoplayStart`、`autoplayStop` のイベントを生成し、`slideTo(index)`、`slideNext()`、`slidePrev()` のメソッドを提供します。この例では、ページはインスタンスを待機し、イベント `slideChange` が発生した際に現在のスライドを登録します。

:::example {id="components/slider/slide-change" label="スライド番号" preview=sandbox}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-slider` |
| 構成要素 | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| モディファイザー | `sf-slider--content` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-slider`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-slider-gap` | スライド間、ナビゲーションボタンおよびサムネイル間の距離。 | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | 画像の上部の矢印が、その端から離れている距離は？(--sf-space-2 から component.slider 2.0.0 で開始) | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | ポジションインジケータとポーズボタンが、画像内に配置されているとき（data-indicator="inside"、component.slider 2.2.0）に、画像の下端から離れた高さはどれくらいですか。画像の下部では、この距離はブロックの間隔 --sf-slider-gap です。 | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | サムネイルの一辺の長さ。 | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | サムネイルの角丸。 | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | 画像内のポジションインジケータの色（data-indicator="inside"で指定）を手動で設定します。指定がなければ、スライダーは画像を測定し、--sf-on-surface-mediaまたは--sf-surface-media-activeを使用します（component.slider 2.1.0）。 | `var(--sf-on-surface-media)`; indicator-ink に依存します。測定された画像です |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-slider`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | 未設定。モディファイアによる設定例：`.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | 未設定。モディファイアによる設定例：`.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | 未設定。モディファイアによる設定例：`.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | 未設定。モディファイアによる設定例：`.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | 未設定。モディファイアによる設定例：`.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | 未設定。モディファイアによる設定例：`.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | 未設定。モディファイアによる設定例：`.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | 未設定。モディファイアによる設定例：`.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | 未設定。モディファイアによる設定例：`.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | 未設定。モディファイアによる設定例：`.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | 未設定。モディファイアによる設定例：`.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | 未設定。モディファイアによる設定例：`.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | 未設定。モディファイアによる設定例：`.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | 未設定。モディファイアによる設定例：`.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | 未設定。モディファイアによる設定例：`.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | 未設定。モディファイアによる設定例：`.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | 未設定。モディファイアによる設定例：`.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | 未設定。モディファイアによる設定例：`.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## 関連項目

- [ページ遷移エンジン](/ja/components/tools/swiper/)
- [スマートスライダー](/ja/smart/content/slider/)
