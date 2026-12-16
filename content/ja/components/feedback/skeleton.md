---
title: "スケルトン"
description: "データの読み込み中に、これから表示する内容の輪郭を示します。"
profile: reference
---

# スケルトン

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

スケレトンはロードされるコンテンツを事前に占有し、その形状を再現します。テキスト行、アバター、画像などを含み、インターフェイスが移動することなく置き換えられます。不明な幾何学を持つ短い操作では[スパインナー](/ja/components/feedback/spinner/)、データの欠如時には[フィルラー](/ja/components/feedback/placeholder/)を使用します。

## サンプル

:::example {id="components/skeleton/basic" label="プロフィールのロード"}
:::

## マークアップ

最小の構成は上記の例のように：コンテナー `sf-skeleton` と、その中に図形 `sf-skeleton-text`。

- `sf-skeleton` フィギュアを列に並べ、間隔を空けず、動きのクラスを付与します。動きのクラスがなければ、フィギュアは静的です。
- `sf-skeleton-text` — 1つのフィギュア。その高さは `sf-skeleton-text--size-*` で指定され、幅は幅用ユーティリティ（`w-full`、`w-1/2`）またはフレームワークのサイズで指定されます。
- フォームはその図形のクラスに変更されます: `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded`, `sf-skeleton-icon`.
- スクリーンリーダーから非表示（`aria-hidden="true"`）。将来のコンテンツを含む領域に `aria-busy="true"` が割り当てられます。

## バリエーション

### 形状

フォームクラスのない場合、形状はテキストの行でボタンおよびフィールドを丸めることで構成されます（`--sf-radius--ui`）。 `sf-skeleton-circle` はアバターまたはアイコン用の円を提供し、 `sf-skeleton-square` はボタンまたはサムネイルの場所に正方形を配置し、ボタンおよびフィールドを丸めます。 `sf-skeleton-rounded` はカードまたは画像の場所にブロックを配置し、カードを丸めます（`--sf-radius--surface`）。 幅と高さが指定されていない場合、形状はステップのサイズに従った正方形になります。 `1` ではそのサイズはボタンと同じ高さになります。 `sf-skeleton-icon` は幅を高さに等しくするもので、正方形のアイコンまたは円形のアバターに併用して `sf-skeleton-circle` で使用されます。

:::example {id="components/skeleton/overview" label="スケルトンフォーム"}
:::

### サイズ

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [リファレンス](#クラス)

クラス `sf-skeleton-text--size-1/7` … `sf-skeleton-text--size-7` は Framework のケグルスケールでフィギュアの高さを定義します。行の高さは、その行に表示されるテキストのサイズに基づきます。テキストの大きさに応じて、大文字の文字の高さが 0.727 ケグル（四捨五入して偶数ピクセルに）となるため、12px、14px、16px、20px、24px のテキストに対してそれぞれ 8px、10px、12px、14px、18px になります。この行の高さは、同じサイズのテキストの行の高さの中央に位置し、各行はテキストの行のように連続して配置されます。したがって、読み込まれるブロックはテキストが占める領域と同じ大きさになり、データの読み込み時にページがジャンプしません。円、正方形、アイコン、または指定された高さを持つフィギュアは、正確にその高さを占めます。変数 `--sf-skeleton-text--height` は、ポール、アイコン、またはフィギュアの高さを決定するケグルを定義し、 `--sf-skeleton-text--line` は行の高さを定義します。これらは別々に設定されます。ステップ `1/7`、 `1/6`、 `1/5` はテキストよりも細く、ヘッダーの下の分離線や縦線として描かれます。

:::example {id="components/skeleton/sizes" label="形状のサイズ"}
:::

### モーション

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [リファレンス](#クラス)

コンテナーのクラスで、すべての図形のアニメーションを指定します。`sf-skeleton--animation-pulse` は透明度をゆっくり変化させ、`sf-skeleton--animation-wave` は図形の上を光が横切るように表示します。`sf-skeleton--animation-none` では動きません。システムで動きを減らす設定を有効にすると pulse と wave は停止します。

:::example {id="components/skeleton/motion" label="スケルトンの移動"}
:::

## アクセシビリティ

- スクリーンリーダーに表示されず、フォーカスも取得できません。`aria-hidden="true"`
- ロード中の未来のコンテンツ領域は `aria-busy="true"` を取得し、置き換え後には `aria-busy="false"` になります。ロードが著しく遅い場合、 `sr-only` または `role="status"` を使用してその事実をテキストで通知してください。
- エラーの読み込みでは、復元行動を含んだわかりやすいメッセージでスケレトンを置き換えます。
- 強制カラーモードでは図形がシステムのテキスト色で表示され、光沢は無効になります。

## JavaScript

コンポーネントは `Skeleton` クラスを登録し、パラメータから図形を含むコンテナーを収集します。 `SF.Loader` は `sf-loader-init` イベントに `window` で出現します。 `SF.Loader.ready('Skeleton', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

パラメータ: `count`（1〜20の図形）、 `size`（高さの段階）、 `width` および `height`（コンマで区切られたリスト、各図形ごとに値を指定：パーセントまたはフレームワークのサイズ、たとえば `d2`）、 `animation`（`pulse` がデフォルト、 `wave`、 `none`）、 `variant`（`text`、 `circle`、 `square`、 `rounded`）、 `type: 'icon'`（四角形用）。コンテナーは `aria-hidden="true"` を自動で取得します。コンポーネントはイベントを送信しません。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-skeleton` |
| 構成要素 | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| モディファイザー | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-skeleton`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-skeleton-background-color` | グリッドと埋め込みパターン | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | 波のアニメーションで縦に進む光。 | `var(--sf-surface-container-active)`; アニメーションに依存する |
| `--sf-skeleton-radius` | ストライプの角度。円は円のまま。 | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | 繰り返しのライン（行が一つずつ続いている）の間の距離。 | `0` |
| `--sf-skeleton-animation-duration` | 1つのインパルスまたは1つの波。 | `calc(var(--sf-duration-slow) * 3)`; アニメーションに依存する |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-skeleton`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | 未設定。モディファイアによる設定例：`.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | 未設定。モディファイアによる設定例：`.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | 未設定。モディファイアによる設定例：`.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | 未設定。モディファイアによる設定例：`.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | 未設定。モディファイアによる設定例：`.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## 関連項目

- [スピナー](/ja/components/feedback/spinner/)
- [プレースホルダー](/ja/components/feedback/placeholder/)
- [スケレトーン — スマートコンポーネント](/ja/smart/feedback/skeleton/)
