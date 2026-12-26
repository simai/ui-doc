---
title: "独自のスマートコンポーネント"
description: "SF.smart、SF.SfBaseElement、SF.html、SF.render、SF.nothing を使って、プロジェクト独自のスマートコンポーネントを実装します。"
---

# 独自のスマートコンポーネント

プロジェクトは、フレームワークのコンポーネントと同じ基盤を使ってスマートコンポーネントを作成できます。そのコンポーネントは、属性から設定を取得し、ページの言語やテンプレートによる描画を受けます。`SF.smart` は基本クラスおよびヘルパー関数を提供します。同じクラスとテンプレート関数は `SF` にも直接存在します。

## 呼び出し

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'ゲスト'}}; }
  template() { return html`<p>${this.getProp('name')}さん、こんにちは！</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| 名前 | 意味 |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | スマートエレメントの基本クラス。派生クラスは `static get props()` で設定を宣言し、 `template()` で描画を行い、 `define(tag)` でタグを登録します。 |
| `SF.smart.html`, `SF.html` | スマート要素（Lit）を描くテンプレートタグです。 |
| `SF.smart.render`, `SF.render` | `render(テンプレート, ノード)` で、指定したノードにテンプレートを描画します。 |
| `SF.smart.nothing`, `SF.nothing` | テンプレート内の空の場所：何も描画されません。 |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | 属性値の読み取り：はいまたはいいえ、数値、許容される値のいずれか、JSON、属性名（プロパティ名から）。 |

## 利用可能になるタイミング

スマートコンポーネントの基礎：ページ上に最初のスマート要素がある後または [`await SF.loadSmartBase()`](/ja/guide/functions/loading/smart-base/) の後。スマート要素が存在せず、この呼び出しも存在しないページでは `SF.smart` は存在しない。

## 使用例

プロジェクトコンポーネント `project-greeting` は属性から名前を取得して挨拶を描画します。ボタンが属性を変更すると、コンポーネントが再描画され、ログは新しい名前を表示します。

:::example {id="guide/functions/smart" label="独自のスマートコンポーネント" preview=sandbox log_console=true}
:::

## 個別のケース

- プロジェクトのタグは `sf-` ではなく、そのフレームワークのコンポーネントが持つプレフィックスから始まります。
- ローダーはプロジェクトファイルをロードしません。コンポーネントのスクリプトが自身で接続されているためです。ローダーがタグによってコンポーネントをロードするには、プロジェクトをコンポーネントパッケージとして形式化する必要があります（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)を参照）。

## 関連項目

- [コンポーネントのモデル](/ja/guide/smart-components/model/)：コンポーネントの仕組み。
- [プロジェクトへの組み込み](/ja/guide/connection/project-setup/)では、Framework とプロジェクト独自のコンポーネントが担う範囲を説明します。
