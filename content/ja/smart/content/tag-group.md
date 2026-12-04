---
title: "タググループ"
description: "タグを一列または折り返して表示し、フィルターの選択、キーボード操作、「+N」で隠れた項目を表示する操作をまとめます。"
---

# タググループ

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

[タグ](/ja/smart/content/tags/)をまとめて、取り外せる選択値、リスト上部のフィルター、表のセルやカード内のラベル、記事のタグなどを表示します。ページ側はタグを記述し、グループが間隔、キーボード操作、「+N」付きの1行表示、読み上げ用のリスト構造を管理します。2～5個の候補から一つを選ぶなら[セグメント切り替え](/ja/smart/actions/segmented/)が適しています。

## サンプル

都市名を×印または Delete キーで取り外せます。イベントを受け取ってタグを削除するのはページ側です。コードは JavaScript タブで確認できます。

:::example {id="smart-components/tag-group/overview" label="選択中の都市" log="sf-tag-close" log_console=true log_open=false}
:::

## マークアップ

グループの中に通常の `<sf-tag>` を置きます。グループは既存のタグを描画し直したり別の場所に移したりせず、列の名前と配置を管理します。

```html
<sf-tag-group aria-label="都市">
  <sf-tag kind="default" closable text="東京" close-label="東京を取り外す"></sf-tag>
  <sf-tag kind="default" closable text="大阪" close-label="大阪を取り外す"></sf-tag>
</sf-tag-group>
```

- `aria-label` でタグ列の内容を示す読み上げ用の名前を指定します。
- ×印または Delete キーを押すとタグから `sf-tag-close` が発生します。ページでイベントを受け取り、タグを削除してください。

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## バリエーション

### 配置

`layout` • 既定値 `row` • [属性](#属性)

| 値 | 用途と動作 |
|:---|:---|
| `row` | フィルター、表のセル、カードなどに1行で表示します。タグ自体は縮小せず、収まらない項目を隠し、末尾に「+N」を表示します。最初のタグは常に見えます。 |
| `wrap` | フォームなど、すべてのタグを見せたいときに使います。行末で次の行へ折り返します。 |

縦横とも間隔は 4 px です。「+N」で隠れたタグをパネルに表示できます。パネル内でも、×印やチェックボックスは行内と同じように操作できます。

:::example {id="smart-components/tag-group/layout" label="1行表示と折り返し"}
:::

### フィルターの選択

`selection` • 既定値 `none` • [属性](#属性)

フィルター用のタグ（`kind="checkbox"`）では、グループ全体の選択方法を指定できます。

| 値 | 動作 |
|:---|:---|
| `none` | 各タグは独立し、グループは選択を管理しません。 |
| `one` | 別のタグを選ぶとそれまでの選択を解除します。選択中のタグをもう一度押すと未選択になります。 |
| `many` | 任意の組み合わせを選択できます。 |

タグの識別子には `key` を使い、省略時はテキストを使います。`selected` は選択したタグのキー（複数なら先頭）、`selectedIds` は選択中のキーを並び順で返します。ユーザー操作では `sf-tag-group-select` が発生し、`detail` の `{ids, id, selected}` に選択全体、操作したタグ、操作後の選択状態が入ります。

:::example {id="smart-components/tag-group/selection" label="フィルターの単一選択と複数選択" log="sf-tag-group-select" log_console=true log_open=false}
:::

## 動作

### キーボード操作

Tab の停止位置は列全体で一つです。最後に操作したタグにフォーカスが戻ります。

| キー | 操作 |
|:---|:---|
| ←、→ | 前後のタグと「+N」の間を移動します。右から左に読むページでは向きが反転します。 |
| Home、End | 最初または最後のタグへ移動します。 |
| Delete、Backspace | 取り外せるタグであれば削除し、隣のタグへフォーカスを移します。 |
| Enter、スペース | タグを押します。フィルター選択または「+N」のパネルを開く操作です。 |
| Escape | パネルを閉じて「+N」へフォーカスを戻します。 |

## アクセシビリティ

- グループはリスト（`role="list"`）、タグは各項目です。「選択中の都市」「注文フィルター」などの `aria-label` を指定します。
- ×印の既定の名前には個々のタグ名が含まれません。`close-label` に「東京を取り外す」のように対象を含めると、読み上げで区別できます。
- Delete と Backspace はフォーカス中のタグを取り外し、隣のタグへフォーカスを移します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `layout` | 文字列 | `row` | `row`、`wrap` | row は1行に収まらないタグを「+N」のパネルにまとめます。wrap は折り返してすべて表示します。 |
| `selection` | 文字列 | `none` | `none`、`one`、`many` | チェックボックス型タグの選択を個別、単一、複数から選びます。one と many では変更時に `sf-tag-group-select` が発生します。 |
| `selected` | 文字列 | 空 | — | 選択中のキー。many では先頭を返します。書き込むと指定したタグだけが選択されます。 |
| `aria-label` | 文字列 | 空 | — | タグ列のアクセシブルな名前。「都市」「フィルター」などを指定するか、`aria-labelledby` で見出しを参照してください。 |
| `selected-ids` | 配列 | `[]` | — | 選択中のキーを行内の順に返します。設定すると該当するタグのみを選択し、one では最初の項目だけを選択します。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

イベントは要素自身から発生し、バブリングします。[共通の用語集](/ja/guide/smart-components/names/)と[コンポーネントモデルの基本インターフェース](/ja/guide/smart-components/model/#基本インターフェース)も参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | one または many でユーザーがフィルターを選択または解除したとき。`ids` は全選択、`id` は操作した項目、`selected` は操作後の状態です。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tag-group>`、契約 `smart.tag-group`、バージョン `1.2.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きのリストとして読み上げられます。Tab で列に入り、矢印と Home/End で移動します。Delete または Backspace でタグを取り外し、Enter またはスペースキーで「+N」を展開、Escape で閉じます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## 関連項目

- [タグ](/ja/smart/content/tags/) — 単独のタグの外観、サイズ、チェック、取り外し。
- [セグメント切り替え](/ja/smart/actions/segmented/) — 2～5個の候補から一つを選ぶボタン。
- [ポップオーバー](/ja/smart/overlays/popover/) — 「+N」で隠れたタグを表示するパネル。
