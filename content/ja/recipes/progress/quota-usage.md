---
title: "プランの残り利用枠"
description: "容量、サイト数、利用者数などの使用率をプランのカードにバーで表示し、設定、ユーザーメニュー、表にも同じ割合を一行で示します。"
---

# プランの残り利用枠

プランには「サイト 5 件」「10 GB」「利用者 20 人」などの上限があります。使用量、残量、上限への接近、取れる対応を示します。使用率は自動で進んで完了する処理ではないため、バーは進捗ではなく計測値（`meter`）として扱います。

## 使用例

「場所の占有」スライダーを動かすと、80%の帯状グラフと数値が警告を表示し、95%の場合にはエラーを表示します。詳細については、JavaScriptタブのコードを参照してください。

:::example {id="recipes/quota-usage/overview" label="プラン「ビジネス」" preview=sandbox}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| プランやストレージの上限に対する使用率 | カードに `sf-progress-bar meter text-position="top"` を置き、バーの下に単位付きの使用量を表示 |
| 設定行、利用者メニュー、リストの末尾、テーブルのセル | `sf-progress-bar meter inline` で行内に表示 |
| 個数に上限がある（例：5 サイト中 3 サイト） | バーの隣に件数も表示 |
| 上限がない | 「12 サイト・無制限」のように数値のみを表示 |
| 処理の進行に伴い割合が増える | [長時間の処理](/ja/recipes/progress/long-job/) |
| 段階や評価（例：5 段階中 4） | [目盛り付きスケール](/ja/components/feedback/progress-scale/) |

## 行内に表示する

設定、利用者メニュー、テーブルでは `inline` を使って行末に表示します。幅 64、高さ 4 のバーの前に使用率を常に表示すると、数値の桁数にかかわらずバーの位置がそろいます。閾値を超えたらバーと数値の両方の色が変わります。行頭には項目名と単位を置き、幅が足りない場合は項目名を縮めます。

:::example {id="recipes/quota-usage/rows" label="設定の列、メニュー、サイトテーブル" preview=sandbox}
:::

## 文言

| どこで | 表示方法 | いいえ |
|:---|:---|:---|
| パーセント | 日本語の表記に合わせて「72%」とし、数値と記号をまとめる | 数値と % の間で改行する |
| 単位 | 「10 GB 中 7.4 GB 使用」「5 件中 3 件」とバーの下または行内に示す | 「74%」だけ |
| 上限が近い | 「空き 1.4 GB」と残量を示す | 「注意！」「まもなく上限です」だけ |
| 上限に達した | 「空き容量がありません。新しいファイルを保存できません」と影響を伝える | 「クォータエラー」 |
| ボタン | 「容量を増やす」「プランを変更」 | 「購入」「詳細」 |

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| カードの割合 | [プログレスバー](/ja/smart/feedback/progress-bar/) | `meter`、 `text-position="top"`、 `label`、 `value-text` 単位 |
| ラインの割合 | [プログレスバー](/ja/smart/feedback/progress-bar/) | `meter`、 `inline`; 道路の幅 - `--sf-progress-bar-track-size` |
| 警告と上限のしきい値 | [プログレスバー](/ja/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| メニューの行 | [リスト要素](/ja/smart/content/list-item/) | `trailing` スロットに使用率を表示 |
| テーブル | [テーブル](/ja/utilities/tables/) | クラス `table` |
| プラン変更ボタン | [ボタン](/ja/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## アクセシビリティ

- `meter` は、処理の進行ではなく上限に対する割合を表すロールです。
- `value-text` に「74%、10 GB 中 7.4 GB 使用」と指定すると、割合と実際の量の両方が読み上げられます。`label` に対象名を、表ではサイト名と列名を含めます。
- 閾値は色だけで示さず、「空き 1.4 GB」「空き容量がありません」などのテキストでも伝えます。
- バー自体にフォーカスは移らず、値の変化を毎回読み上げることもありません。

## 実装のポイント

- 「74%」の隣に「10 GB 中 7.4 GB 使用」と示し、実際の量が分かるようにします。
- ページで `warning-at` と `error-at` を指定すると、バーが状態に応じた色を適用します。
- 無制限のプランに 0% のバーを表示すると誤解を招きます。上限がなければ使用量だけを示します。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「プランの残り利用枠」。
実装のルール：
1. 使用率は sf-progress-bar meter で表す。role は meter、value は百分率、label は対象名、value-text は「74%、10 GB 中 7.4 GB 使用」のような読み上げ用テキスト。
2. warning-at="80" error-at="95" で閾値を設定する。色を直接指定しない。
3. カードでは text-position="top" を指定し、バーの下に「10 GB 中 7.4 GB 使用、空き 2.6 GB」のように単位と残量を記す。
4. 設定行、利用者メニューの sf-list-item slot="trailing"、テーブルのセルでは inline を指定する。数値の後に 64 × 4 のバーを置く。text-position は不要。
5. 上限がなければバーを使わず、使用量を数字で示す。 -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="場所" value-text="74 %, 7,4 から 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>場所</span><span class="text-1/2 color-on-surface-variant">7,4 から 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="場所" value-text="74 %, 7,4 から 10 GB"></sf-progress-bar>
</div>
```

## 関連項目

- [プログレスバー](/ja/smart/feedback/progress-bar/) すべての種類の線
- [時間のかかる処理](/ja/recipes/progress/long-job/) 自分自身で成長する割合。
