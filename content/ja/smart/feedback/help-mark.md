---
title: "ヘルプマーク"
description: "ラベルの横の「?」を押すと短い説明を表示します。タッチ操作に対応し、説明にリンクを含めることもできます。"
---

# ヘルプマーク

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

ラベルの横に「?」を置き、押すとフィールドや設定の意味を表示します。アイコンボタンにポインターを合わせたときにラベルを表示するには、[クラスベースのツールチップ](/ja/components/overlays-media/tooltip/)を使ってください。

## サンプル

:::example {id="smart-components/help-mark/overview" label="フィールドの説明"}
:::

## マークアップ

説明と、ボタンのアクセシブルな名前を指定します。

```html
<sf-help-mark label="製品コードの詳細"
  text="モジュールを識別する英字の名前です。例：simai.billing"></sf-help-mark>
```

- `text` は説明文です。リンクやリストを入れる場合は代わりに `content` スロットを使います。
- `heading` は説明の前に表示する短い見出しです。
- `label` はボタンのアクセシブルな名前です。既定の名前は「詳細」に相当します。

```html
<sf-help-mark label="アクセス権限の詳細">
  <div slot="content">権限はロールごとに設定します。詳しくは<a class="sf-link" href="/help/access">アクセス権限ガイド</a>をご覧ください。</div>
</sf-help-mark>
```

説明の最大幅は 20rem です。

## バリエーション

### 外観

「?」には背景や枠線がありません。補足説明と同じ色で、ラベルの文字より控えめに表示します。ホバーすると本文と同じ文字色になり、キーボードでフォーカスするとリングが表示されます。

:::example {id="smart-components/help-mark/look" label="フィールドのラベルと本文に添えた例"}
:::

### サイズ

`size` • 既定値 `1/2` • [属性](#属性)

`1/3`、`1/2`（既定値）、`1` から選びます。ボタンは行の中央に配置され、必要な部分が行の外に出るため、本文やフィールドのラベルの行高は変わりません。ラベルの横には `1/3` が適しています。

:::example {id="smart-components/help-mark/sizes" label="ヘルプマークのサイズ"}
:::

### 配置

`placement` • 既定値 `auto` • [属性](#属性)

`auto` は下に開き、空きが足りなければ反対側に切り替えます。`top`、`bottom`、`start`、`end` を指定して位置を決めることもできます。

:::example {id="smart-components/help-mark/placement" label="表示位置"}
:::

## 動作

### ヘルプマークとツールチップの選び方

| | [ツールチップ](/ja/smart/feedback/tooltip/) | ヘルプマーク |
|:---|:---|:---|
| 用途 | 「削除」「コピー」など、アイコンボタンの短い名前 | フィールドや設定の意味を説明 |
| 開き方 | ホバーまたはフォーカスで開き、自動的に消える | 押すと開き、閉じるまで表示する |
| タッチ画面 | 使用できない | 使用できる |
| 内部のリンク | 使用できない | 使用できる |

### 開く・閉じる

クリック、タップ、Enter、スペースキーで開きます。ホバーでは開きません。再度押すか、Escape または領域外のクリックで閉じます。スクリプトでは `open()` と `close()` を使います。開いたときは `sf-help-mark-opened`、閉じたときは `sf-help-mark-closed` が発生します。

### フィールドのラベルに添える

```html
<label for="solution-code">製品コード</label>
<sf-help-mark label="製品コードの詳細" heading="製品コード" size="1/3"
              text="モジュールを識別する英字の名前です。例：simai.billing"></sf-help-mark>
<input id="solution-code" name="code">
```

マークは `<label>` の隣に配置します。内側に入れるとラベルに対応する操作対象がマークになり、ラベルを押したときにフィールドへ移動せず説明が開いてしまいます。[補足説明付きのラベル](/ja/components/forms/inputs/#補足説明付きのラベル)にフィールド全体の例があります。

## アクセシビリティ

- `label` には「製品コードの詳細」など、何を説明するボタンなのかが分かる名前を指定してください。名前は `aria-label` にだけ設定され、`title` と重複して読み上げられることはありません。
- ボタンは `aria-expanded` で状態を示します。開いたときは説明がスクリーンリーダーに穏やかに通知され、フォーカスはボタンに残ります。
- 説明内にリンクなどの操作できる要素があれば、Tab でボタンからその要素へ進みます。フォーカスがボタンと説明の両方から外れると閉じます。操作できる要素がない場合は Tab で次へ進みますが、説明は Escape、ボタンの再操作、領域外のクリックまで表示されます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `text` | 文字列 | 空 | — | 説明文。リンクやリストには `content` スロットを使います。 |
| `heading` | 文字列 | 空 | — | 説明の上に表示し、開いたとき最初に読み上げる短い見出し。省略できます。旧名 `title` の対応期限は 2026-12-01 です。 |
| `label` | 文字列 | — | — | ボタンのアクセシブルな名前。対象を特定できる名前を指定してください。 |
| `size` | 文字列 | `1/2` | `1/3`、`1/2`、`1` | アイコンのサイズ段階。ラベルの行に合わせます。押せる範囲は最小 24 px、デスクトップの `1/3` では 28 px です。 |
| `placement` | 文字列 | `auto` | `auto`、`top`、`bottom`、`start`、`end` | マークを基準に説明が開く方向。`auto` は下の空きが足りないときに反転します。 |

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
| `open()` | オブジェクト | 説明を開きます。 |
| `close()` | オブジェクト | 説明を閉じます。 |

### イベント

イベントは要素自身から発生し、バブリングします。[共通の用語集](/ja/guide/smart-components/names/)と、共通イベントを説明する[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)も参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-help-mark-opened` | 空のオブジェクト | 説明を開いたとき。 |
| `sf-help-mark-closed` | 空のオブジェクト | 説明を閉じたとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-help-mark>`、契約 `smart.help-mark`、バージョン `1.7.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で動作し、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ボタンとして読み上げられます。ラベルまたは `aria-label` を指定してください。Enter、スペースキー、Esc、Tab で操作できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## 関連項目

- [ツールチップ](/ja/smart/feedback/tooltip/)
- [ポップオーバー](/ja/smart/overlays/popover/)
