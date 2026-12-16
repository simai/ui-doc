---
title: "アバター"
description: "写真、イニシャル、記号で人物、組織、対象物を表します。"
profile: reference
---

# アバター

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

アバターは、写真、略称、またはマークから人間、組織、またはシステムオブジェクトを迅速に識別できます。アバターはアイデンティティを表すもので、行動を示すものではありません。クリックできるのは、アバターのラップされたリンクまたはボタンだけです。

## サンプル

:::example {id="components/avatars/overview" label="名前の横にアバター"}
:::

## マークアップ

最小の構成は上記の例のように：クラスがブロック `sf-avatar`、コンテンツの種類およびサイズ `sf-avatar--size-1` の要素。

- 内容は 3 種類です。写真は `<img class="sf-avatar-image">`、イニシャルは `sf-avatar--text`、アイコンは `sf-icon` と `sf-avatar--placeholder` の組み合わせで表示します。
- コンポーネントはサイズ、形状、色を定義しますが、レイアウトは定義しません。コンテンツの中央寄せはユーティリティで設定されます `flex items-cross-center content-main-center`。
- 表示される名前の横に表示されるアバターは、補助技術に対して非表示にします（`aria-hidden="true"` アバターにおいて、`alt=""` 写真において）。
- 実際の遷移や操作用のリンクまたはボタンは、アバターを使用します。たとえば、プロフィールの開閉など： `<a class="sf-avatar">` または `<button class="sf-avatar">`。

## バリエーション

### コンテンツ

`sf-avatar--text`, `sf-avatar--placeholder` • [リファレンス](#クラス)

写真は人を知る最も良い方法です。写真がなければ、名前が分かっている場合に使用するのはイニシャル（`sf-avatar--text`）で、ゲストや未知のオブジェクトに対してはマーク（`sf-avatar--placeholder`）を使います。イニシャルとマークは中立的な背景に配置されます。

:::example {id="components/avatars/content" label="写真、初めの文字、マーク"}
:::

### サイズ

スケール `1/4`、`1/3`、`1/2`、`1`、`2` および `3` は、その段階のコントロールの高さに合わせてアバターの高さを調整します。サイズはインターフェイスの密度に応じて選択します。リストやテーブルでは `1/2` または `1`、プロフィールカードでは `2` または `3` を選択します。

:::example {id="components/avatars/sizes" label="アバターのサイズ"}
:::

### テキストの行単位サイズ

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [リファレンス](#クラス)

`sf-avatar--line-1/2`、`sf-avatar--line-1` および `sf-avatar--line-2` は、文内のアバター、コメント、またはセル内のアバターに対して、テキストの行高さと同じ高さに設定します。サイズクラスの代わりにこれらを使用します。

:::example {id="components/avatars/line" label="行の高さによるアバター"}
:::

### 形状

`sf-avatar--square` • [リファレンス](#クラス)

円 — 人のアバターの形状。 `sf-avatar--square` 角を半径分の円で丸める：組織やアプリケーション、その他のオブジェクトが、丸い「写真」という比喩を正しく表現できない場合に使用される。

:::example {id="components/avatars/shapes" label="丸で四角いアバター"}
:::

### ステータス

`sf-online-indicator--online`, `sf-online-indicator--offline` • [リファレンス](#クラス)

アバターの角に置く `sf-online-indicator` は利用可能な状態を示します。`sf-online-indicator--online` はオンライン、`sf-online-indicator--offline` はオフラインです。バッジ `sf-avatar-badge sf-avatar-badge--company` は関連組織を表示します。インジケーターとバッジのサイズ（`--size-1/4`〜`--size-3`）はアバターと揃えます。アバターに `relative`、インジケーターに `absolute bottom-0 inline-end-0` を付けると角に配置できます。インジケーターは色でしか区別できず、アバターは支援技術から隠されるため、隣に「青木 花（オンライン）」のようなテキストを添えてください。

:::example {id="components/avatars/status" label="ステータス"}
:::

### カウンターとポイント

未読通知のカウントまたは「新規がある」というマークを、アバターに直接表示します。 `<span class="sf-badge sf-badge--anchored" data-count="3"></span>` またはその同じ要素で `data-dot` — `sf-avatar` の直接の子要素。位置はフレームワークが担当します。位置調整のユーティリティは不要です。バッジの中心はアバターの上部端（右方向では右、右から左へ書く場合なら左）に位置します。円形のアバターでは45°の円周上、四角形のアバターでは `sf-avatar--square` の円角の同じ位置に。ステータスのインジケータは下部端に配置されるため、カウントとステータスが同時に確認できます。

:::example {id="components/avatars/badge-sizes" label="カウンターとポイント"}
:::

バッジのサイズはアバターのサイズを決定します。

| アバターのサイズ | カウンター | ポイント | リング |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | 点で描かれる | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | 点で描かれる | 8px | 2px |
| `sf-avatar--size-1` | 高さ 16px | 10px | 2px |
| `sf-avatar--size-2` | 高さ 20px | 12px | 2px |
| `sf-avatar--size-3` | 高さ 24px | 14px | 2px |

値は、ルートフォントサイズが16pxのとき。小さなアバター（`1/4`、`1/3`、`1/2`）では、数字は点で描かれる：その場所では数字を読み取れません。数字自体は失われず、アクセス可能な名前およびポップアップのヒントに残ります。1つの記号は円で描かれ、2つおよび3つはバージョンが横に広がるバージョンで表示されます。値が閾値 `data-cap`（デフォルトで `99`）を超えると、 `99+` として表示されます。

:::example {id="components/avatars/badge-kinds" label="閾値とポイント"}
:::

数字と小数点はアクセシビリティツールから隠されています。コンポーネントのバージョンスクリプトは、 `aria-label` アバターに「アナ・ベロヴァ、3件未読」というフレーズを追加します。数値の表現はロシア語で、1、21、101は「未読」となり、3、5、120は「未読の件数」となります。小数点は「新しいものがある」と読み、英語ページでは「3 unread」と「new」と表示されます。名前には正確な数値が常に表示されます。 `99+` の場合、画面に表示される名前は「アナ・ベロヴァ、120件未読」となります。 `0` の場合、バージョンは非表示になり、元の名前が再び表示されます。 `data-label` が独自の表現を定義しています — 詳細は [アンカーに付属するバージョン](/ja/components/feedback/badges/#アンカー用のバージョン) を参照してください。

バージョンは、アバターが立っている表面の色でリングを区別します。表面が上がっている場合（プルダウンメニュー、コンテキストメニュー、サブメニュー、アドミンメニューのパネル、スライド、ポップアップ、モーダルウィンドウ、トーストなど）では、その表面の色をリングが採用します。明暗のテーマにおいても、その表面の色を `--sf-badge-ring-color` で設定してください。

### ラベル

`sf-avatar-label-group` は、アバターの横に名前（`sf-avatar-label-group-title`）と2行目（`sf-avatar-label-group-text`）を配置し、その中身を `sf-avatar-label-group-container` に収める。グループの大きさ `sf-avatar-label-group--size-*` は、アバターの大きさと同等にする。テキストと間隔を揃えるため。

:::example {id="components/avatars/label" label="サイン付きアバター"}
:::

### グループ

`sf-avatar-group--size-xs` • [リファレンス](#クラス)

`sf-avatar-group` はスタックの参加者を表示します。アバターは `sf-avatar-group-avatars` に配置され、互いに重なっています。重なりの度合いは `sf-avatar-group--size-xs`、`--size-sm`、`--size-md` で設定されます。 `sf-add-button` のラップは、輪郭付きボタン（アイコン付き）を備え、「追加」操作でグループを終了します。

:::example {id="components/avatars/group" label="アバターのグループ"}
:::

### カード

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [リファレンス](#クラス)

`sf-avatar-card` は、名前（`sf-avatar-card-title`）とともに、その下に文（`sf-avatar-card-row`）を表示する。`sf-avatar-card--square` は画像に 1:1 の比率を、`sf-avatar-card--portrait` は 9:16 の比率を適用する。カードの表面とマージンはユーティリティを定義する。

:::example {id="components/avatars/cards" label="カード"}
:::

### イニシャルの色

イニシャルには `.sf-avatar--text.sf-hue-<名前>` を使えます。名前には[静的パレット](/ja/guide/colour/palettes/#固定パレット)の 16 色のいずれかを指定します。淡い背景と両テーマで読める文字色は `--sf-hue-container` と `--sf-on-hue-container` から取得します。画像とプレースホルダーは変化せず、`--sf-avatar-background-color` と `--sf-avatar-color` が優先されます。サーバー側で名前から色を選ぶ方法は[スマートアバター](/ja/smart/content/avatar/#頭文字の色)を参照してください。

:::example {id="components/avatars/tones" label="八つの文字の色"}
:::

## 状態

### フォーカス

リンク型の `a.sf-avatar` とボタン型の `button.sf-avatar` は、ホバーするとアクセント色の細い枠線が付きます。Tab キーで移動すると `:focus-visible` によるフォーカスリングが表示されます。サンプルでは、CSS が `:focus-visible` と同様に扱う `focus-visible` クラスで再現しています。

:::example {id="components/avatars/state-focus" label="フォーカス中のアバター・リンク"}
:::

## アクセシビリティ

- 意味をもつ写真は、その意味を自ら得ます `alt`。名前が隣に書かれている場合は `alt=""`。
- スイッチ、アイコン、インジケーター、バッジは、その意味が隣接するテキストで表現されている場合、補助技術に非表示です。
- ステータスはインジケータの色だけでは伝えないでください。テキストで再確認してください。たとえば「ネットに接続中」というように。またはリンクの表示名で利用可能に。
- アバター・リンクは `aria-label` または表示テキストで名前を取得します：「プロフィール：アナ・ベロva」。
- グループ — `role="group"` で、名前と数を示す：「参加者：3」。その中にある各アバターは `role="img"` で、参加者の名前を `aria-label` に表示し、Smartコンポーネントが描くようにする。
- インジケータ、ベッジ、およびグループのスタックは論理的な側面に位置し、右から左へ書く場合に鏡像表示されます。

## クラス

**`sf-avatar`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-avatar` |
| 構成要素 | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| モディファイザー | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| サイズ | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-online-indicator` |
| モディファイザー | `sf-online-indicator--away`, `sf-online-indicator--online` |
| サイズ | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-add-button` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-avatar`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-avatar-background-color` | イニシャルやブロックの背景に使用。その画像がカバーします。 | `var(--sf-surface-container)`; タイプに応じて |
| `--sf-avatar-color` | イニシャルとサムネイルの色 | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | ホバー時：独自の色。通常時：フレームの色。 | `transparent` |
| `--sf-avatar-border-width` | すべての側面のフレームの幅です。 | `var(--sf-px)` |
| `--sf-avatar-radius` | コーナーの丸め方は、丸い形でも四角い形でも同じです。 | `var(--sf-radius-circle)`; タイプに応じて |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### 内部構造

その他の変数はコンポーネントの内部接続です。モディファイカが値を設定し、その一部は値を読み取ります。これらの変数の名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-avatar`、`.sf-online-indicator`、`.sf-add-button`）。そのような変数はモディファイカのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | 未設定。モディファイアによる設定例：`.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | 未設定。モディファイアによる設定例：`.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | 未設定。モディファイアによる設定例：`.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | 未設定。モディファイアによる設定例：`:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | 未設定。モディファイアによる設定例：`.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | 未設定。モディファイアによる設定例：`.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | 未設定。モディファイアによる設定例：`:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | 未設定。モディファイアによる設定例：`.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | 未設定。モディファイアによる設定例：`.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | 未設定。モディファイアによる設定例：`.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | 未設定。モディファイアによる設定例：`.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | 未設定。モディファイアによる設定例：`.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | 未設定。モディファイアによる設定例：`.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | 未設定。モディファイアによる設定例：`.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | 未設定。モディファイアによる設定例：`.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | 未設定。モディファイアによる設定例：`.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | 未設定。モディファイアによる設定例：`.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | 未設定。モディファイアによる設定例：`.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | 未設定。モディファイアによる設定例：`.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | 未設定。モディファイアによる設定例：`.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | 未設定。モディファイアによる設定例：`.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | 未設定。モディファイアによる設定例：`.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | 未設定。モディファイアによる設定例：`.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## 関連項目

- [アバター — スマートコンポーネント](/ja/smart/content/avatar/)
- [アバター — スマートコンポーネント](/ja/smart/content/avatars/)
- [タグ](/ja/components/content/tags/)
