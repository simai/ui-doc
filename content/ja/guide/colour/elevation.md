---
title: "サーフェスと影"
description: "ページ上の要素、少し浮いた要素、ポップアップ、背後のページを暗くするダイアログに対応する4種類の影を紹介します。"
---

# サーフェスと影

影は、要素がページ上のどの高さにあるかを表します。ページの面に沿う要素、少し浮いた要素、その上に開くポップアップ、閉じるまで背後のページを覆うダイアログがあります。Frameworkでは、この4種類の配置にそれぞれ影とサーフェスを割り当てます。各コンポーネントが共通の影を使うため、製品やテーマが変わっても同じ配置には同じ奥行きが付きます。各配置の背景と、その上に重ねる要素については[背景](/ja/guide/colour/surfaces/)を参照してください。

## サーフェスの4つの配置

| 配置 | 影 | サーフェス | 使用箇所 |
|:---|:---|:---|:---|
| ページの面 | `--sf-shadow-flat`。影は付けず、`--sf-outline-variant` の境界線で端を示します。 | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | ページ、領域、通常時のカード |
| 浮き上がった領域 | `--sf-shadow-raised` | `--sf-surface-raised` | ポインターを重ねたリンクカード、内容が背後をスクロールするサイトヘッダー、スライダーのつまみ、選択中のセグメントの背景 |
| ポップアップ | `--sf-shadow-overlay` | `--sf-surface-popup` | ドロップダウン、メニュー、コンテキストメニュー、ポップオーバー、ツールチップ、カレンダー、通知 |
| ダイアログ | `--sf-shadow-modal` | `--sf-surface-popup` | ダイアログやシート。常に暗転した背景の前面に表示 |

影のオフセットとぼかしの値は、サイズスケールの段階に対応します。

| 影 | 短い影（キーシャドウ） | 広い影（拡散影） |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

高い位置にあるほど、影は要素から離れ、輪郭が柔らかくなります。ページの面、少し浮いた要素、ポップアップ、ダイアログの4段階なら見分けやすく、それ以上細かく分けても違いを識別しにくくなります。

## 影に使う2つの色

影は2つのレイヤーからなり、それぞれ[不透明度のスケール](/ja/guide/colour/transparency/)で定義された黒を使います。

| 色 | 明るいテーマ | ダークテーマ | 効果 |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | 黒 16 | 黒 28 | 要素のすぐ下に、短く濃い輪郭を付ける |
| `--sf-shadow-ambient-color` | 黒 8 | なし | 周囲に柔らかく広がる影 |

ダークテーマでは、黒に近いページの上に黒の拡散影を重ねても見えにくいため、拡散影を使いません。カード、浮き上がった要素、ポップアップの順にサーフェスを1段ずつ明るくして奥行きを表します。ページより高い位置にある要素には、**配置に合った影とサーフェスの両方**を指定してください。

影は色で意味を伝えません。色付きの光はフォーカスや状態の表示と紛らわしいため、システムには色付きの影はありません。フォーカスは[リング](/ja/utilities/outline/ring/)で、状態は要素自体の色で表します。

## 背景の暗転

ダイアログやドロワーを開いている間、背後のページは操作できません。これを示すのが暗転用の `--sf-scrim-color` です。両テーマとも不透明度スケールの黒64を使います。ダイアログ本体には共通の影 `--sf-shadow-modal` を指定します。

## コンポーネントの配置

| 配置 | コンポーネント |
|:---|:---|
| ページの面 | 休止時のカード、ページの最初のサイトヘッダー、アドミンメニューの下部パネル（線で区切られている） |
| 浮き上がった領域 | ポインターベースのリンクカードとボタンカード、スクロール時のサイトヘッダー、セグメントスイッチのパッチ、ページネーションバー、ソート可能なリストへの挿入ボタン、スライダーの矢印と点、範囲スライダーのスライドバー、アクセントアイコン |
| ポップアップ | ヒント、ポップアップ、ドロップダウンリスト、サブメニュー、コンテキストメニュー、国コード選択、カレンダー、通知、目次、ヘルプアイコン、プロフィール選択、検索、検索フィールド、タブレット遷移、ページ上でのエディタ、スライダー範囲値 |
| ダイアログ | ダイアログ（`sf-modal`）、ドロワー（`sf-drawer`）、スマートフォンでのサイトヘッダーのパネル、構成エディターのドロワー |

## 適用方法

ユーティリティは、陰影を1つのクラスで設定します: [`shadow-flat`, `shadow-raised`, `shadow-overlay`, `shadow-modal`](/ja/utilities/shadows/element-shadow/) および、[落ちる陰影](/ja/utilities/shadows/drop-shadow/) にも同じ名前を使用します。場所の背景には、[`bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested`](/ja/utilities/background/background-color/) のクラスを適用します — その上に、ぼやけたテキストも表示します。そのクラスは、陰影の横に並べて `bg-surface-popup shadow-overlay` と記述します。以前のクラス [`elevation-N`](/ja/utilities/shadows/elevation/) は2027-01-01まで有効です。

スタイルでは、その場所の陰と表面を一緒に取ります:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

ルール

- コンポーネントは4つのシェードのいずれかを取得し、それ以外の `rgb()`、 `color-mix`、 やそのオフセットは一切持ちません。
- ページ内に配置するカードは `--sf-outline-variant` の境界線で区切ります。影が付くのは、リンクとして機能するカードにポインターを重ねたときだけです。
- ウィンドウとシャドーは常に暗転レイヤーの上に表示されます。

## テーマによる調整

テーマは、テーマクラスの2つの色を使ってシェードシステムを変更します。コンポーネントを変更せずに、明るいテーマでシェードをより柔らかくする例：

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

1つの場所の陰影を完全に再定義できます — その場所のすべてのコンポーネントで変更されます。

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## 関連項目

- [背景](/ja/guide/colour/surfaces/) — 5つの配置、重ねるレイヤー、選択状態、ステータス
- [サーフェスとその上のコンテンツ](/ja/guide/colour/colour-roles/#サーフェスとその上のコンテンツ) — サーフェスの役割
- [ニュートラルカラーのコントラスト](/ja/guide/colour/contrast/#ニュートラルカラーのコントラスト) — 浮き上がったサーフェス上の補助テキスト
- [ページを基準とする高さ](/ja/guide/size-and-type/borders-and-radii/#ページ面からの高さ) — 要素の種類に応じた高さ
- [要素の影](/ja/utilities/shadows/element-shadow/)と[背景色](/ja/utilities/background/background-color/) — カタログに掲載しているユーティリティ。従来のクラスは[高さ](/ja/utilities/shadows/elevation/)を参照してください。
- [プロジェクト独自のテーマ](/ja/guide/colour/themes/#プロジェクト独自のテーマ) — テーマで影を調整する
