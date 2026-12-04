---
title: "グラデーション"
description: "光彩、色味、鮮やかなラベル、カバー画像、キャプションの背後の暗転、端のフェードという六つの用途に対応します。"
---

# グラデーション

ページの読みやすさを保ちながら、ファーストビューの背面の光、見出しの背後の淡い色、プラン名のラベル、写真の代わりの表紙、画像上のキャプションを引き立てる暗い背景、長文の端のフェードを描けます。用途ごとに `gradient-<種類>` を一つ指定します。パレットの色調と不透明度の段階だけで構成されるため、ライトテーマとダークテーマの両方に対応します。グラデーションは常にその領域の単色の背景に重なります。

自らのポイントからの任意の遷移は、[グレードのビュー](/ja/utilities/background/background-gradient-type/) および [グレードのポイント](/ja/utilities/background/background-gradient-stops/) ページに残ります。

## 使用例

### 六つの種類

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### 色と方向

色は `gradient-color-<トーン>` で、2つ目の色は `gradient-to-<トーン>`、方向は `gradient-dir-<側面>` です。これらが指定されていない場合は、primary および tertiary テーマが使用されます。

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### 強さ

透過型の種類の力（`gradient-glow`, `gradient-tint`）— 4つの透過性レベル：8、12、16（デフォルト値）および24。テキストの下に8または12を使用します。

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### 画像の上のキャプション

`gradient-scrim` 画像の下部を徐々に暗くして、どんな写真にも白いテキストが読みやすいようにします。 `gradient-scrim-plate` — 短いサブテキストの下に、一色の濃い背景を表示します。

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim および gradient-scrim-plate"}
:::

## クラス一覧

| クラス | 効果 |
|:---|:---|
| `gradient-glow` | 上隅に2つの薄い色の透明な斑点。最初のスクリーンおよび空の状態に対して |
| `gradient-glow-spot` | `gradient-glow`とともに：1つの円状の斑点（`--sf-gradient--spot-x`、`--sf-gradient--spot-y`、`--sf-gradient--spot-size`） |
| `gradient-tint` | 端から透明度が少しずつ薄れ、 `--sf-gradient--tint-size` で消える |
| `gradient-duo` | 2トーンのスムーズな遷移。テキスト、アイコン、ボタン内の要素は白色を採用します |
| `gradient-cover` | 明るい（暗いテーマでは暗い）色のトーンの移行と、そのトーンのテキスト。ブックカバー用のブランディング用 |
| `gradient-scrim` | 画像のキャプションの背後を暗くし、文字を白くする |
| `gradient-scrim-plate` | `gradient-scrim`: リンクの代わりに連続した暗い背景が表示されます |
| `gradient-fade` | マスク：要素の端が徐々に消えます `--sf-gradient--fade-size` |
| `gradient-text` | テキストの文字でグラデーション |
| `gradient-color-<色調>` | メインカラー： `primary`、`secondary`、`tertiary`、またはパレットのトーン（`red` … `gray`）。同様に — `sf-hue-<トーン>` |
| `gradient-to-<色調>` | 遷移の2つ目の色 |
| `gradient-strength-8`, `-12`, `-16`, `-24` | 透過型の種の力 |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | 遷移方向 |

## 変数

| 変数 | 用途 |
|:---|:---|
| `--sf-gradient--angle` | 遷移角。クラス `gradient-dir-*` はそれを変更します |
| `--sf-gradient--strength` | 透過的な種の力。デフォルト値は16です |
| `--sf-gradient--tint-size` | `gradient-tint` までどのくらいの距離で消えるか |
| `--sf-gradient--fade-size` | 吸収幅 `gradient-fade` |
| `--sf-gradient--scrim-ramp` | スムーズな部分の高さ `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | 斑の位置および大きさ `gradient-glow-spot` |

## 使い方

| 役割 | クラス |
|:---|:---|
| 最初のスクリーン、空の状態 | `gradient-glow` |
| セクションのヘッダー、設定カード | `gradient-tint` |
| 目立つパネル：ターミナル、呼びかけ | `gradient-duo` |
| 写真なしのカバー、64pxのふさき | `gradient-cover` |
| 写真に重ねたキャプション | `gradient-scrim` |
| 「まだほかに」がある切断テキスト | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## 制限

- グレインは `background-image` を設定し、その要素の背景画像を置き換えます。写真は `gradient-scrim` の下に別要素に配置してください。
- 透過的なビジュアルは、場所の背景の上に描かれます：要素に固有の背景（`bg-surface-page`、`bg-surface-container`）を設定してください。
- アバターは平面で保持されます。 `gradient-cover` — 64pxのためのブロッキング用。

## 関連項目

- [グラデーションの種類](/ja/utilities/background/background-gradient-type/)
- [グラデーションのカラーストップ](/ja/utilities/background/background-gradient-stops/)
- [背景色](/ja/utilities/background/background-color/)
