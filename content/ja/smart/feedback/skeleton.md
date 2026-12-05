---
title: "スケルトン"
description: "データの読み込み中、表示予定のコンテンツと同じ形で場所を確保します。"
---

# スケルトン

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

テキストの行、アバター、画像、カードなどを灰色の図形で表します。ユーザーは読み込み前から配置を把握でき、データが届いてもページの位置がずれません。配置が分からない待機状態には[スピナー](/ja/smart/feedback/spinner/)、完了割合が分かる場合は[プログレスバー](/ja/smart/feedback/progress-bar/)を使います。

この要素は[クラスベースのスケルトン](/ja/components/feedback/skeleton/)を使って構成されています。JavaScript を使わない静的なマークアップでは、クラスを直接指定できます。

## サンプル

:::example {id="smart-components/skeleton/overview" label="著者カードの読み込み中"}
:::

## マークアップ

属性を付けない場合は、テキスト1行分の図形になります。

```html
<sf-skeleton></sf-skeleton>
```

読み込み中の領域で、コンテンツが表示される位置にスケルトンを置きます。領域には `aria-busy="true"` を設定します。

## バリエーション

### 形状

`kind` • 既定値 `text` • [属性](#属性)

`text` はテキストの行、`circle` は円、`square` はボタンやサムネイル用の正方形、`rounded` はカードや画像用の角丸ブロックです。テキスト行と正方形はボタン・入力欄と同じ角丸（`--sf-radius--ui`）、ブロックはカードと同じ角丸（`--sf-radius--surface`）になります。

円、正方形、ブロックは `width` と `height` を省略すると、そのサイズ段階に対応する正方形の領域を占めます。`size="1"` ではボタンやアバターと同じ高さです。上のサンプルのように、`type` を省略した円でアバターの場所を確保できます。`type="icon"` は該当サイズのアイコンに合わせます。

:::example {id="smart-components/skeleton/kind" label="図形の種類"}
:::

### サイズ

`size` • 既定値 `1` • [属性](#属性)

`size` はテキストのサイズスケールに対応した各図形の高さです。`1/7`～`7` から、後で表示するテキストに合う段階を選びます。

:::example {id="smart-components/skeleton/sizes" label="テキストのサイズに応じた図形の高さ"}
:::

### 複数行

`count`、`width`、`height` • [属性](#属性)

`count` は一つの要素が生成する図形の数（1～20）です。`width` と `height` はカンマ区切りで複数指定でき、先頭から順に循環して適用されます。たとえば `width="100%,80%,60%"` で長さの異なる3行を表現できます。パーセント、サイズトークン（`a8`、`b4` など）、`var(--sf-…)` を使用できます。他の値は無視されます。

:::example {id="smart-components/skeleton/lines" label="長さの異なる行"}
:::

### アニメーション

`animation` • 既定値 `pulse` • [属性](#属性)

`pulse` は不透明度をゆっくり変化させ、`wave` は図形の上を光が流れるように表示します。`none` は静止表示です。システムで動きを減らす設定が有効な場合、図形は動きません。

:::example {id="smart-components/skeleton/animation" label="図形の動き"}
:::

## 動作

### コンテンツに置き換える

スケルトン自身にはデータの到着を検知する機能がありません。アプリケーションがコンテンツの位置に置き、レスポンスを受け取ったら置き換えます。

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

例では 1.5 秒後にカードを表示します。ボタンを押すとスケルトンに戻り、カードを再度読み込みます。

:::example {id="smart-components/skeleton/replace" label="取得後のカード" preview=sandbox}
:::

## アクセシビリティ

- 図形は情報を伝えるものではないため、スクリーンリーダーから隠され、フォーカスを受けません。
- 読み込み中であることは領域の `aria-busy="true"` で示し、内容を表示したらこの属性を削除します。
- 時間がかかる場合は `role="status"` のテキストで一度だけ通知します。図形ごとに読み上げる必要はありません。
- エラーや結果が空の場合は、スケルトンを表示し続けず、状況を説明するテキストを表示します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/7`、`1/6`、`1/5`、`1/4`、`1/3`、`1/2`、`1`、`2`、`3`、`4`、`5`、`6`、`7` | 図形のサイズ段階。 |
| `width` | 文字列 | `100%` | — | 図形ごとの幅。パーセント、`a0`～`a9`、`b0`～`b9`、`var(--sf-...)` をカンマ区切りで指定でき、順に繰り返します。無効な値は無視されます。 |
| `height` | 文字列 | 空 | — | 高さも幅と同じ書式で指定します。省略時はサイズ段階に応じた高さです。`type="icon"` の場合、幅と高さの指定は使いません。 |
| `count` | 整数 | `1` | 1～20 | 図形の数。 |
| `animation` | 文字列 | `pulse` | `pulse`、`wave`、`none` | 待機中の動き。 |
| `kind` | 文字列 | `text` | `text`、`circle`、`square`、`rounded` | テキスト行、円、正方形、角丸ブロックから選択。 |
| `type` | 文字列 | 空 | 空、`icon` | `icon` はアイコンの位置を確保します。どの `kind` とも組み合わせられます。 |
| `items` | 文字列 | 空 | — | — |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `setState(nextState: object)` | オブジェクト | キーを kebab-case に変換して属性に書き込みます。false、null、undefined、空文字列の場合は属性を削除し、true の場合は空の属性を設定します。それ以外の値は文字列に変換します。 |

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-skeleton>`、契約 `smart.skeleton`、バージョン `1.3.3` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。以降のリリースで変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 固有の読み上げロールはありません。必要に応じてラベルまたは `aria-label` を指定します。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/skeleton` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-skeleton` |

## 関連項目

- [クラスベースのスケルトン](/ja/components/feedback/skeleton/) — 読み込み領域の静的なマークアップ。
- [スピナー](/ja/smart/feedback/spinner/) — 配置が決まっていない場合の待機表示。
- レシピ：[カード選択](/ja/recipes/find/choice-cards/)、[ページの初期表示](/ja/recipes/progress/first-paint/)
