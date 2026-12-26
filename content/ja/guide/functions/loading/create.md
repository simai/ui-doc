---
title: "要素を作成する"
description: "SF.create と SF.createAsync で、名前を指定してコンポーネント要素を作成し、属性、イベントハンドラー、内容を設定します。"
---

# 要素を作成する

コンポーネントの要素がマークアップには必要でないがスクリプトで必要である場合、テーブルの行にボタン、またはウィンドウ内のフィールドに表示されるように、 `SF.create` は1つの呼び出しでその要素を取得：短い名前によるタグ、属性、イベントハンドラ、ネストされたコンテンツ。 `SF.createAsync` はこれに加えて、コンポーネントのコードをロードし、タグが定義されるのを待ちます。

## 呼び出し

```js
const button = SF.create('button', {
  text: '保存',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: '新着'});
list.append(tag);
```

| パラメーター | 動作 |
|:---|:---|
| `name` | フレームワークの短い名前（`button` — `sf-button`）またはパッケージ要素の完全な名前。以前の名前が再命名されたタグの新しい名前は、現在の名前で要素を作成します。名前が空ならエラー `SF.create(name, params): name is required`。 |
| `params` のキー | 各キーは属性です： `appearanceKind` は `appearance-kind` に、 `className` は `class` に書きます。 `true` は空の属性を設定し、 `false`、 `null`、 `undefined` は設定しません。配列はスペースで結合され、 `style` のオブジェクトはスタイル文字列になります。 |
| 関数を指定した `on名前` | イベントハンドラーです。`onClick` は `click`、`onSfTabsChange` は `sf-tabs-change` を監視します。 |
| `attrs`, `attributes` | 同じ属性を個別のオブジェクトで定義します。 |
| `dataset` | 属性 `data-*`: `{rowId: 7}` — `data-row-id="7"`. |
| `children` | 要素内のノードとストリング。ネストされた配列は展開されます。 |
| `html`, `textContent` | 行の内容： `html` — マークアップ、 `textContent` — テキスト。 |

`SF.create` は要素をすぐに返します。`SF.createAsync` はタグが確定した後にその要素を返す約束（Promise）を返します。両方ともページに要素を挿入しません。

## 利用可能になるタイミング

ローダー: `SF.create` および `SF.createAsync` はイベント `sf-loader-init` が発生した後に表示されます。[`await SF.ready`](/ja/guide/functions/loading/ready/) を通じてそのイベントを待ちましょう。

## 使用例

ボタンは `SF.createAsync` を使って数量フィールドを作成し、そのフィールドを行に追加します。ログでは、作成された要素のタグと、挿入時点でその要素が定義されているかどうかが記録されます。

:::example {id="guide/functions/create" label="要素を作成する" preview=sandbox log_console=true}
:::

## 個別のケース

- `SF.create` コードをロードしない: ページにまだ存在しないコンポーネントの要素は、ローダーがその要素を見つけられるまで未定義のタグのままです。必要であれば、 `SF.createAsync` を使用してください。
- 属性の値は文字列です。オブジェクトまたは配列のデータは、作成後に要素のプロパティに設定されます。キーではなく、そのプロパティを通じて設定されます。`params`
- `html` は、マークアップをそのまま挿入します。外部のソースからのテキストは、最初に [`SF.sanitizeHtml`](/ja/guide/functions/text/sanitize-html/) を通してクリーンアップしてください。

## 関連項目

- [要素の定義を待つ](/ja/guide/functions/loading/when-defined/)：マークアップ内の要素が利用可能になるのを待つ方法。
- [必要に応じた読み込み](/ja/guide/functions/loading/loader/)：要素を作成せずにコードを読み込む方法。
