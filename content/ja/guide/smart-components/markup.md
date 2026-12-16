---
title: "マークアップとテンプレート"
description: "既定テンプレートによるマークアップ、HTML テンプレートの構文と Lit へのコンパイル、テンプレートが参照できる状態、サーバーの静的マークアップとブラウザーでの引き継ぎを説明します。"
---

# マークアップとテンプレート

SIMAI フレームワークのクラスベースのスマートコンポーネントのマークアップは、ビルド時にコンパイルされるHTMLテンプレートです。この標準の目的は、現在のコンポーネントはJavaScriptでマークアップを描画（`js/templates/`）しており、初期の外観はスナップショットとして記録されていること（参照：[最初のフレームと遅延ロード](/ja/guide/smart-components/first-paint/)）です。ページではテンプレートの文法、「状態はマークアップから読み取れる」というルール、およびサーバーが出力する静的マークアップについて説明しています。

## マークアップとしての既定テンプレート

テンプレート `default` は SIMAI Framework の CSS クラスで構成されたコンポーネントのマークアップです。クラスは共通の視覚的言語を保つため、新しいスマートコンポーネントには最初にクラスベースのコンポーネントを用意する必要がありません。

## テンプレート構文

| 記録 | 効果 |
|:---|:---|
| `{{name}}` | テキストまたは属性値の一部 |
| `:attr="name"` | 値から属性を取得します。 `false`、 `null` および空文字列は属性を削除します。 `checked`、 `value` および `disabled` にはプロパティが設定されます。 |
| `@event="action"` | `behaviour.js` のアクションを実行します |
| `if="name"` | 要素は存在するが、現在の値が真の場合に限りです |
| `each="item in name" key="item.id"` | 要素は各レコードごとに繰り返されます。`key` は必須です |
| `<x-include name="…">` | 共通特性がもたらすテンプレートの一部を挿入します |

- テンプレート内の名前は、設定値または計算値からなります。 `behaviour.js` です。 `!name` および `a || b` が可能です。計算値はより複雑です。
- 別のリストにネストされた `each` は許容されます: `each="column in columns"`.
- 繰り返し内の `{{row.x}}`、`:attr="row.x"` および `@event="action(row)"` は、記録を認識し、記録の状態は `{{row.@current}}` として読み取られます。
- 人が入力するテキストフィールドは、フォーカスがなければ `:value` を受け取る — カーソルはジャンプしない。
- JavaScript 内の Lit テンプレートは、既存のコンポーネントへの移行形です。

**テンプレートは Lit にコンパイルされます。** 標準が定めるのはテンプレートの構文です。現在のビルドは各テンプレートを Lit テンプレートに変換し、更新、キーに基づく繰り返し、イベント、属性とプロパティの書き込みを Lit に任せます。将来ほかのエンジンに切り替えても、マニフェストやテンプレートを変更する必要はありません。標準独自の描画エンジンはありません。

以下は、テンプレートの構文を示しています。提供される `sf-switch` のマークアップは含まれていません。

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## マークアップから参照できる状態

状態の種類は、そのマークアップ自体から決まる: `:checked`, `[disabled]`, `[aria-*]`, テンプレートが記述する属性またはクラス。その状態は、以降スクリプトが追加するクラスとは関係ない。

- **見える状態**で、値とは言わないもの — ディーアップの境界において、継承され、要素に何かをドラッグしている — はホスト属性として宣言されます。

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  これらは公開値ではなく、`change` イベントも発行しません。
- ビューがその状態に応じて変化するコンポーネントは、ホスト上でその状態を反映し、`host-states`で宣言しなければなりません。チェックは、スクリプトを書く状態クラスを通過させません。
- フォーカスリングは `:focus-visible` を描きます。スクリプトのクラスではありません。

## 静的マークアップ

**構築の動作**。各コンポーネントの各例は、ブラウザで開き、描かれた内容を静的HTMLとして保存し、スナップショットとしてソースコードとともにコミットされ、コンポーネントと共に配布されます（詳細は[構築時のスナップショット](/ja/guide/smart-components/first-paint/#ビルド時のスナップショット)を参照）。

| ファイルの形式 | その中には何があるのか |
|:---|:---|
| `static/<テンプレート>/<例>.html` | 準備された例のマーキング |
| `static/<テンプレート>/<例>.skeleton.html` | スケルトン例 — データが後に到着するコンポーネントに対して |
| `static/sheets.json` | レイアウト（コア）、コンポーネント、アイコン、ユーティリティファミリー向けのスタイルシートが必要です。テーマ用のクラスは `<html>` に必要ですか？ |

スイッチの表示には `core.css` に加えて十個のスタイルシートと、`<html>` 上の `theme-light` または `theme-dark` クラスが必要です。

**誰が描くか。** ステートックレンダリングは、コンポーネントの最初の描画です。サーバー（Larena、Bitrix）が実行します。Docaraの静的ページやクラスコンポーネントのドキュメントも同様です。あるいは、サーバーに安全とされる設定でマークされたテンプレートが自ら描画します。

**静的に描画できるもの**。テンプレートで、各名前は以下のいずれかです：

- 設定;
- デフォルト値と値。
- 設定に依存しない計算値を宣言し、テンプレートの文法で1回、JavaScriptおよびサーバーで2回記録する。`"computed": {"state-classes": {"from": ["checked", "disabled"]}}`

リストとオブジェクトはホスト内の `<script type="application/json" data-sf-settings>` で JSON として渡され、要素が初回描画前に読み取ります。寸法、フォーカス、ポートから取得するデータなど、ブラウザーでしか分からない情報には、読み込み後と同じ外枠を持つ静的な `skeleton.html` テンプレートを用意します。[初期表示と遅延読み込み](/ja/guide/smart-components/first-paint/)を参照してください。

## ブラウザーでの引き継ぎ

静的構成の上に動的要素：

1. 最初の描画で、 `data-sf-static` のマーク付きの静的子要素を取得または置き換え、その場所に絶対に描画されません。
2. 同じ設定で同じ DOM を提供します。
3. ホストの属性から最初の値を取得します。静的の子要素とは異なり、その差異による状態の復元は不可能です。
4. フォームに静的マーキングと同じ値を送信します。

1回だけ生成され、スマートエレメントの基本構造において、内部に印刷された親要素が持つ部品は、その場所のレイアウトを取得し、2回の描画は行われません。核心は、静的レイアウトまたはスケルトンを持つページを隠しません。隠すことができるのは、定義されていない要素のみです。

提供される `sf-switch`（例 `reference`、ファイル `static/default/reference.html`）のスナップショットです。サーバーは上記のサンプルに基づいて生成されたマーキングではなく、このファイルを印刷します。

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

まず「状態はマーキングから見える」というルールを、その後、スタティックの観点から：状態をスクリプトに残すテンプレートは、スタティックに描画できない——オンのスイッチがオフの状態で描かれたことになる。

## メールは対象外

SIMAI Framework のスタイルテーブルは `@layer`、`var()`、`:has()`、および `light-dark()` を使用します。メールクライアントはそれらをフォームと共に無視します。メールビューのコンポーネントは、埋め込まれたスタイルを備えた別々のテンプレートであり、構築プロセスにおける別々のステップを必要とします。

## 関連項目

- [外観](/ja/guide/smart-components/look/)：別のテンプレートが必要な場合と設定で対応できる場合。
- [レコード：行とノード](/ja/guide/smart-components/entries/)：レコードの状態 `row.@current`。
- [検証](/ja/guide/smart-components/quality/)：静的マークアップと引き継ぎの検証。
