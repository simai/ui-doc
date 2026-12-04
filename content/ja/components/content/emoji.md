---
title: "絵文字"
description: "このコンポーネントは 2027-01-01 に廃止予定です。本文中の絵文字はクラスを付けずに記述できます。"
profile: reference
---

# 絵文字

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` は SIMAI Framework（C187（8））から離れます。2027-01-01 までそのように描画し、ページ上での最初の使用は `SF.deprecations` に記録されます。新しい構成ではこれを取り除きます。テキスト内のエモジはクラスなしで直接シンボルで表示され、ステータスおよび操作は [アイコン](/ja/components/content/icons/) および言葉で伝えられます。

以下は以前の構成です — まだその構成を使用しているページ向けです。

## サンプル

:::example {id="components/emoji/overview" label="テキストの行にエモジを表示する"}
:::

## マークアップ

最小の構成は上記の例のように見えます： `<span class="sf-emoji">` で内部に記号があります。

- サイズクラスのない emoji は、通常のテキストのように `1` を取得します。
- 意味のある emoji に `role="img"` および `aria-label` を、装飾的な emoji に `aria-hidden="true"` を指定します（「アクセシビリティ」を参照）。

## バリエーション

### サイズ

サイズ `1/3`、`1/2`、`1`、`2`、`3` はテキストの段階と一致します：文字が置かれた行の段階と同じ段階を選択してください。文字が行よりも大きい場合、その行のサイズが変更されます。サイズ 2 の文字は段階 1 の行を 28px に、サイズ 3 の文字は 36px に変更します。大きな文字は段落の外で別々に配置してください。

:::example {id="components/emoji/sizes" label="emoji のサイズ"}
:::

## アクセシビリティ

- 意味のあるシンボルは、その値から `role="img"` および `aria-label` を取得します。その他の場合、画面読み上げ装置はシンボルのシステム名を読み上げますまたはそのシンボルをスキップします。
- 装飾用シンボルを非表示にします: `aria-hidden="true"`.
- ステータス、エラー、またはアクションの通知は、だけ絵文字でなく、その横にテキストが必要です。

:::example {id="components/emoji/semantics" label="意味と装飾用の emoji"}
:::

## JavaScript

マーキング `sf-emoji` はスクリプトなしで動作します。コンポーネントはクラス `Emoji` を登録し、パラメータから要素を収集します: `emoji` はそのシンボル、 `name` はシンボルの代わりに短いコード、 `label` または `title` は利用可能な名前、 `decorative` は補助技術からシンボルを非表示にします、 `size`。 `decorative` が存在しない場合、要素は `role="img"` および `aria-label` を取得します。コンポーネントはイベントを送信しません。

`skin` は肌のトーンを指定します：`1`–`5` または `light`、`medium-light`、`medium`、`medium-dark`、`dark`。トーンはシンボルの一部であり、スタイルではありません。クラスはエモジーの後にモディファイアを追加して（手、人など）適用し、他のシンボルはそのまま保持します。

`SF.Loader` が `sf-loader-init` に発生した際に `window` で出現する。 `SF.Loader.ready('Emoji', callback)` が登録された際にクラスを渡す。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'お祝い', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'こんにちは', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## クラス

| 対象 | クラス |
|:---|:---|
| サイズ | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-emoji`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## 関連項目

- [アイコン](/ja/components/content/icons/)
