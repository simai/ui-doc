---
title: "プログレススケール"
description: "複数の区間に分けた目盛りで、処理の進捗を示します。"
profile: reference
---

# プログレススケール

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

スケールは操作の進行を10分割し、10％ごとに1つの領域に分けます。単純なバーでは抽象的すぎる場面で、プロファイルの埋め込みや設定ステップなどに有効です。値が滑らかに変化する場合は、[進行インジケータ](/ja/components/feedback/progress-bar/)を使用してください。属性 `data-steps` を指定すると、2〜10の領域のレベルになります。たとえば「4 から 5」のように表示できます。

## サンプル

:::example {id="components/progress-scale/basic" label="60パーセントのスケール"}
:::

## マークアップ

最小の構成は、属性を持つ空のブロック `sf-progress-scale` 1つです。スクリプトは自動でコンテナー `sf-progress-scale-container`（10のセクション `sf-progress-scale-block` を持つ）とパーセント値を表示するサブスクリプト `sf-progress-scale-text` を生成します。

- `data-value` に 0〜100 の値を指定します。10% 未満の端数を切り捨てて区間を塗りつぶします。31% では 3 区間が埋まり、40% に達すると 4 区間目が埋まります。
- `data-meter="true"` は操作の進行（ `role="meter"` ）ではなく、スケールの量を示します。
- サイズは `data-size`、ステータスは `data-tone`です。スクリプトはそれらに基づきクラス `sf-progress-scale--size-*`、`sf-progress-scale--<ステータス>` および `sf-progress-scale--<デカール>` を設定し、他のクラスを削除します。そのため、これらのクラスは手で記述しません。
- `data-steps` 2 から 10 までで、スケールのレベルをその数のセグメントに分ける — [レベル](#階層)を参照。
- `data-warning-at` および `data-error-at` — 百分率の閾値：第1の閾値では警告色で描画され、第2の閾値ではエラー色で描画され、もし `data-tone` がより重いステータスを指定しない場合。
- `data-show-text="false"` 数のラベルを非表示にします。
- スケールの名前は `data-label` で、スクリーンリーダー用のテキストは数値の代わりに `data-value-text` です。

## バリエーション

### ステータス

ステータスは、埋め込まれた領域の色を指定します。属性がなければ、テーマの標準色で表示されます。 `data-tone` は `neutral`（灰色）、 `info`、 `success`、 `warning`、 `error` を取ります。

:::example {id="components/progress-scale/status" label="スケールのステータス"}
:::

### 階層

`sf-progress-scale--level` • [リファレンス](#クラス)

`data-steps` 2 から 10 まででセグメント数を指定し、スケールはレベルを示すもので、パーセントではない：`data-steps="5"` および `data-value="80"` の場合、4つのセグメントが点灯し、行末に「4から5」と表示され、画面読み上げでは「4から5」と認識される。セグメントやパーセントのいずれも、下方向への四捨五入で計算される。`data-value-text` は数値の代わりに自らの言葉を設定する。たとえば「強固」という言葉をパスワードの信頼性に割り当てる。クラス `sf-progress-scale--level` はスクリプトが自動で設定する。

:::example {id="components/progress-scale/level" label="5つのセクションのレベル"}
:::

### サイズ

五段階 `data-size` — `1/3`, `1/2`, `1`, `2` および `3` — フィールドの高さとラベルの濃さを変更しますが、フィールドの数は変わりません。デフォルト値は `1` です。

:::example {id="components/progress-scale/sizes" label="スケールのサイズ"}
:::

### テキスト行内に表示

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [リファレンス](#クラス)

クラス `sf-progress-scale--line-1/2`、`sf-progress-scale--line-1` および `sf-progress-scale--line-2` は、スケールをテキストの行に配置し、その段階に応じてブロックが行の高さを取得し、ラベルがセクションの右に配置されます。これにより、スケールはテーブルまたはリストの行に収められ、その高さは変更されません。

:::example {id="components/progress-scale/line" label="テキスト行のスケール"}
:::

## アクセシビリティ

- スクリプトは `role="progressbar"`、`aria-valuemin="0"`、`aria-valuemax="100"` および `aria-valuenow` に設定し、コンテナーは `aria-hidden="true"` を使用して領域を非表示にします。
- 表示されるラベルに名前を指定するには `data-label` または `aria-labelledby` を使用してください。そのない場合、画面読み上げ機はただ数字を発音します。
- パーセントが小さい場合（「10のうち3ステップ」）には、 `data-value-text` を設定します — それは `aria-valuetext` になります。

## JavaScript

コンポーネントのスクリプトは、ページのロード時とそれ以降に追加されたマークアップ中にブロック `.sf-progress-scale` を検出します。既に描かれたスケールを変更するには `SF.ProgressScale.setState(element, state)` を呼び出してください。フィールド `value`、`size`、`status`、`showText`、`label`、`valueText`、`meter`、`steps`、`warningAt` および `errorAt` はそれぞれ属性と同じ値を変更します。`SF.ProgressScale.getState(element)` は現在の値を返します。

:::example {id="components/progress-scale/update" label="スクリプトから値の変更"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

コンポーネントはクラス `ProgressScale` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('ProgressScale', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'プロフィールの入力状況'}});
  document.querySelector('#profile').append(scale.render());
}));
```

パラメータ: `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, `errorAt`。コンポーネントがイベントを送信しません。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-progress-scale` |
| 構成要素 | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| モディファイザー | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| サイズ | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-progress-scale`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | 埋め込まれたセグメント：ステータスがなければテーマのメインカラー、ステータスが設定されている場合はそのステータスの色を使用します。ステータス変数が定義されていない場合は、その色を適用します。 | `var(--sf-primary)`; ステータスに応じて |
| `--sf-progress-scale-track-color` | まだ埋まっていないセグメント。 | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | 10セグメント間の距離。 | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | 各セグメントの角度です。 | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | 見えるパーセント | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | セグメント間の距離とパーセント | `var(--sf-space-1/4)`; サイズに応じて変化する |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-progress-scale`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | 未設定。モディファイアによる設定例：`.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | 未設定。モディファイアによる設定例：`.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | 未設定。モディファイアによる設定例：`.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | 未設定。モディファイアによる設定例：`.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## 関連項目

- [プログレスバー](/ja/components/feedback/progress-bar/)
- [進行スケール — スマートコンポーネント](/ja/smart/feedback/progress-scale/)
