---
title: "スライド操作エンジン"
description: "ボタン、キーボード、スワイプでスライドを切り替えます。スライダーやギャラリーの操作を支える仕組みです。"
profile: reference
---

# スライド操作エンジン

スライド遷移フレームワーク（Swiper）は、ボタン、キーボード、タッチ操作、スクリプトからの呼び出しでスライドをスライドさせます。これは内部のフレームワーク用の動的処理で、外部のライブラリではありません。スライダーはこの動的処理に基づいて動作します。スライドのデザインや挙動の選択はこのフレームワークが担当しません。完成済みのナビゲーションボタン、ドット、自動遷移については、[スライダー](/ja/components/overlays-media/slider/)をご利用ください。

## サンプル

:::example {id="components/swiper/overview" label="スライド"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです：ルート `swiper` → レンダ `swiper-wrapper` → スライド `swiper-slide`。

- `swiper` レーンを幅に沿って切り抜きます。 `swiper-wrapper` スライドを一列に並べ、ページ遷移時にスライドします。 各 `swiper-slide` はデフォルトでルートの全幅を占めます。
- ページ内のどこでも通常のFrameworkボタンとして使用されます。そのボタンに動的処理はパラメータで渡されます。進む先がなければ `disabled` およびクラス `swiper-button-disabled` を取得し、Tabの順序から外れ、非表示の外観で描画されます。もしフォーカスがそのボタンにあった場合、そのフォーカスは次のボタンに移されます。
- スライド間の間隔はピクセル単位の `spaceBetween` で指定され、スライド内の余白ではありません。
- マーキングは自動でページを切り替えることはありません：各ルートは `new Swiper(root, options)` を通じて明示的に生成されます。

## バリエーション

### 表示されるスライドの数

`slidesPerView` は同時に表示する枚数です。2.2 のように小数を指定すると、次のスライドの一部が見えます。`breakpoints` は幅によって設定を切り替えます。各キーは最小幅を px 単位で示します。既定はスライド列自体の幅（`breakpointsBase: 'container'`）です。ウィンドウ幅を使う場合は `breakpointsBase: 'window'` を指定します。幅が変わるとエンジンは `breakpoints` を評価し直し、`breakpoint` と `resize` を送出します。

:::example {id="components/swiper/responsive" label="幅で"}
:::

## アクセシビリティ

- コルニに `role="region"` とアクセス可能な名前を `aria-label` で与え、 `tabindex="0"` が有効になっている場合にのみ、キーハンドリングの管理を。
- スライド `role="group"` は「1 / 3」としてマークされる。語は `a11y.slideLabelMessage`（`{{index}}`, `{{slidesLength}}`）、`a11y.itemRoleDescriptionMessage` および `a11y.slideRole` を指定する。 `update()` は名前を再計算する：新たに追加されたスライドは「3 / 3」となる。ページが入力した名前はそのまま残る。
- 表示範囲外のスライドでは、エンジンが `inert` を実行します。その中にあるリンクやボタンはフォーカス順序から外れます。 `a11y: false` はすべて呼び出しコードに返します。
- ページ遷移ボタンには、アクセス可能でない名前が必要です。「前ページ」「次ページ」です。
- パラメータ `keyboard: true` で左右の矢印キーを押すと、 `keyboard.el`（デフォルトではリーダー）が聴いている場所でスライドが切り替えられます。文章の方向に応じて動作します。フィールド内のキーは常に有効です。
- マウス、指、ペンがスライドのリーフをスライドでスクロール：15％を超える場合や、速いスライドで隣接スライドへ移動、それ以外はリーフが元の位置に戻る。垂直移動はページをスクロールし、スライド後のクリックは反応しない。ポジションと `.swiper-no-swiping` スライドは開始しない。
- システム設定での移動減速時、スライダーは場所を維持して移動せず、自動スクロールが開始されません。

## JavaScript

`window.Swiper` — エンジンのコンストラクタ。コンポーネントのスクリプトが実行されたときに出現します。カーリング・フレームワークはそのコンストラクタを自ら待機します。

パラメータ:

| パラメーター | 用途 |
|:---|:---|
| `slidesPerView` | 表示されるスライドの数。デフォルトは1です。小数は次のスライドの端を示します。 |
| `spaceBetween` | スライド間の間隔（ピクセル単位） |
| `breakpoints` | 最小幅のバーリスト（または `breakpointsBase: 'window'` のウィンドウ）に関するパラメータ |
| `breakpointsBase` | `container`（デフォルト）または `window` |
| `allowTouchMove` | `false` プロットを切替える |
| `simulateTouch` | `false` — マウスはテープを引かない。指と筆は引く |
| `initialSlide` | 表示される最初のスライドの番号（0から始まる） |
| `speed` | ミリ秒単位のシフト期間。デフォルトは300です。 |
| `loop` | 最後のスライドの後に、最初のスライドに移動します。 |
| `keyboard` | `true` — ページを矢印キーで切り替えます。 `{el}` — キーボードのどこで音を聞くか |
| `a11y` | スライドの名前の言葉。 `false` — モジュールはアクセシビリティを変更しません |
| `navigation` | `prevEl`, `nextEl`（要素またはセレクタ），`disabledClass` |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass`, `bulletActiveClass` — スライド数に応じたポイント。ポイント自体はスタイルを持たず、クラスで設定されます。`type: 'fraction'` は「2 / 12」というカウンターを表示します。`keyboard: true` は、タブの1つのポイントと矢印を同一の位置に配置します。`Home` および `End` |
| `autoplay` | `{delay}` — 自分自身をそれぞれ `delay` ミリ秒ごとにリスティング |

インスタンスのメソッドは `slideNext()`、`slidePrev()`、`slideTo(index)`、項目の追加・削除後に使う `update()`、`enable()`、`disable()`、`autoplay.start()`、`autoplay.stop()`、ハンドラーとスタイルを取り除く `destroy()` です。`activeIndex` は現在のスライド番号、`slides` は一覧、`previousIndex` は直前に表示していたスライド番号を返します。`on(name, listener)` で `init`、`slideChange`、`transitionEnd`、`autoplayStart`、`autoplayStop`、`breakpoint`、`resize`、`update`、`destroy` を購読できます。ハンドラーにはインスタンスが渡されます。

スライドセットの変更後は、既に作成されたインスタンスに対して `update()` を呼び出してください。新たに2つ目のインスタンスを作成しないでください。

:::example {id="components/swiper/lifecycle" label="追加"}
:::

スライドの数と間隔、ボタンを設定して、レーンの幅に応じたドライバーを作成します。

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `swiper` |
| 構成要素 | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 関連項目

- [カルーセル](/ja/components/overlays-media/carousel/)
- [コンテンツスライダー](/ja/components/overlays-media/slider/)
