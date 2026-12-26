---
title: "要素のぼかし"
description: "要素とその内容に、弱・中・強のぼかしを適用します。"
---

# 要素のぼかし

`blur-*` は画像、文字、背景を含む要素全体をぼかします。読み込み中の画像のプレースホルダー、ダイアログの背後を目立たなくする処理、ホバー時の効果などに使います。

## 使用例

### スケール

3つのぼうのぼうしとゼロ値。 `blur` および `blur-medium` は同じ結果をもたらします。

:::example {id="utilities/filters/filter-blur" label="ぼんやり度"}
:::

### ホバー時

画像にマウスを合わせると、画像がはっきりと表示されます。

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:blur-small`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## 使い方

### 効果の強さの選び方

| クラス | トークン | 角丸の半径 |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

値は `1rem = 16px` にて示される。同じトークンは [背景のぼかしクラス](/ja/utilities/backdrop-filter/backdrop-blur/) を読み込む：変更されたトークンは両方のファミリーを変更する。

### ホバー時の効果

クラス `transition` はフィルターの切り替えをスムーズにします。

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="写真">
```

`blur-none` 状態またはスクリーン幅のプレフィックスを持つクラスによるブレedingを解除するため。

## 制限

- 一つの要素上で有効になるフィルタークラスは一つだけです。`blur-*`、`brightness-*`、`contrast-*`、`grayscale`、`hue-rotate-*`、`invert`、`saturate-*`、`sepia` はそれぞれ `filter` 全体を設定します。例えば `blur-small grayscale` では CSS の後に書かれた規則だけが有効です。二つのフィルターを重ねるには、片方のクラスをラッパーに指定します。
- `hover:` のクラスも完全にフィルターを定義します：マウスオーバー時に要素のフィルターを置き換えます。
- 任意の値、その中には `blur-none` を含む、要素に新しいレイヤーの重ね合わせコンテキストを作成し、その子要素に `position: fixed` を含むブロックを提供します。

## 関連項目

- [背後のぼかし](/ja/utilities/backdrop-filter/backdrop-blur/)
- [不透明度](/ja/utilities/filters/opacity/)
- [色の合成](/ja/utilities/filters/mix-blend-mode/)
