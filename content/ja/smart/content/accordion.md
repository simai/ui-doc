---
title: "アコーディオン"
description: "データやマークアップから開閉できるセクションを作ります。入力項目のグループ、設定パネル、よくある質問などに使えます。"
---

# アコーディオン

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

レコードの入力欄、設定、よくある質問など、一まとまりのコンテンツを複数のセクションに分け、見出しを押して個別に開閉できます。セクションはデータまたは `<details>` 要素で指定します。サイズ、外観、マーカー、一つだけ開くモードは CSS クラス版と共通です。同じ対象の異なるビューを切り替えるには[タブ](/ja/smart/navigation/tabs/)を使います。

静的な HTML では、JavaScript なしで[アコーディオンの CSS クラス](/ja/components/content/accordion/)も使えます。

## 使用例

:::example {id="smart-components/accordion/overview" label="3 つのうち 1 つを展開したセクション" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## マークアップ

`items` には `{id, title, content, open, disabled, icon, badge}` の配列を渡します。プロパティには配列をそのまま、HTML 属性には同じ内容を JSON で指定します。

```html
<sf-accordion items='[{"id":"main","title":"基本情報","content":"名前と説明。"}]'></sf-accordion>
```

`id` はイベントやメソッドでセクションを識別する名前です。省略時は順に `section-1`、`section-2` のような ID が付きます。

- `content` にはテキストだけを指定できます。HTML を配置するには、項目を `{"id":"help","title":"ヘルプ","slot":"help"}` とし、子要素に `slot="help"` を付けます。
- `items` がない場合、内部に記述した `<details>` と `<summary>` をデータから生成したセクションと同じ外観で表示します。リンク、リスト、入力欄などを置きたいときに便利です。

```html
<sf-accordion>
  <details open>
    <summary>マークアップで作成したセクション</summary>
    <p>本文には<a href="#">リンク</a>も置けます。</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="details 要素で記述したセクション"}
:::

## バリエーション

### 背景と枠

`appearance` • 既定値は `flush` • [属性の一覧](#属性)

`flush` は背景や角丸を付けず、セクションを線で区切ります。ページ、カード、パネルの中で使えます。`default` は背景を塗り、`outline` は背景を塗らず細い枠で囲みます。セクションの中に入れ子にしたアコーディオンは、どの外観でも区切り線を表示します。

:::example {id="smart-components/accordion/appearance" label="flush、default、outline の外観"}
:::

### サイズ

`size` • [属性の一覧](#属性)

省略時は文章のページ向けに見出しを広めに表示します。`size` を指定すると同じ段階の `sf-input` や `sf-button` と見出しの高さが揃うため、入力欄と並ぶパネルに使えます。

:::example {id="smart-components/accordion/sizes" label="サイズ 1/2、1、2"}
:::

### マーカー

`marker` • 既定値は `chevron` • [属性の一覧](#属性)

開閉状態を山形矢印（既定）またはプラスとマイナス（`plus-minus`）で示します。

:::example {id="smart-components/accordion/marker" label="山形矢印とプラス・マイナス"}
:::

### 同時に開けるセクションを一つにする

`single` • [属性の一覧](#属性)

`single` を設定すると、別のセクションを開いたときにそれまで開いていたセクションが閉じます。よくある質問を一つずつ読む場合などに適しています。

:::example {id="smart-components/accordion/single" label="一問ずつ開くよくある質問"}
:::

### セクションが一つの場合

`single-section` • 既定値は `static` • [属性の一覧](#属性)

セクションが一つだけなら、通常の節と同じように本文を表示し、見出しを押しても閉じません。後から項目が増える一覧などでは、`single-section="toggle"` で単独でも開閉可能にできます。

:::example {id="smart-components/accordion/single-section" label="セクションが一つの場合"}
:::

## 状態

### 展開

`open: true` を指定したセクションは最初から開いています。それ以外のセクションは、利用者が開くまで閉じています。

:::example {id="smart-components/accordion/state-open" label="展開したセクションと閉じたセクション"}
:::

### 無効

`disabled: true` の見出しは押しても開かず、キーボードでの移動時にも飛ばされます。

:::example {id="smart-components/accordion/state-disabled" label="通常のセクションと無効なセクション"}
:::

## 動作

### スクリプトからの操作とイベント

`open(id)`、`close(id)`、`toggle(id)` はセクションを開閉して、状態が変わったかを返します。`isOpen(id)` は現在開いているかを返します。開閉のたびに `sf-accordion-toggle` が発行され、`id`、`open`、`source` が渡されます。`source` は利用者の操作なら `user`、メソッドなら `method` です。`single` で別のセクションが閉じた場合は、そのイベントも続いて発行されます。

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

次の例のボタンは `open()` と `toggle()` を呼び出します。埋め込みフレームには固有のアドレスがなく、ブラウザーが `replaceState` を許可しないため、開いたセクションのアドレスを下に表示します。ログの `user` または `method` で操作元を確認できます。

:::example {id="smart-components/accordion/from-code" label="スクリプトからセクションを開閉" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## アクセシビリティ

- 各セクションの見出しは、`heading-level`（既定は 3）で指定したレベルの見出しの中に置かれたボタンです。`aria-expanded` と `aria-controls` を持ちます。
- `Enter` とスペースキーで開閉します。上下矢印キーで見出し間を循環し、`Home` と `End` で最初と最後に移動します。無効な見出しは飛ばします。
- セクションが 6 個以下の場合、各本文は対応する見出しを名前に持つ領域として扱われます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `single` | 真偽値 | 偽 | — | 別のセクションを開くとそれまで開いていたセクションを閉じます。 |
| `size` | 文字列 | 空 | 空、`1/3`、`1/2`、`1`、`2`、`3` | 見出しを同サイズの入力欄やボタンと同じ高さにします。省略すると文章のページ向けに広めの見出しになります。 |
| `appearance` | 文字列 | `flush` | `default`, `outline`, `flush` | 既定の `flush` は背景と角丸がなく、セクションを線で区切ります（C154 (2)）。ページ、カード、パネル内で使えます。`default` は間隔のある背景付きパネル、`outline` は背景なしの細い枠です。セクション内に入れ子にしたアコーディオンは常に区切り線を表示します（C154 (8)）。 |
| `marker` | 文字列 | `chevron` | `chevron`, `plus-minus` | 開閉状態を山形矢印またはプラスとマイナスで示します。 |
| `single-section` | 文字列 | `static` | `static`, `toggle` | セクションが一つだけの場合、既定では本文を表示したまま見出しでの開閉を無効にします。`toggle` は単独でも開閉可能にし、後で項目を追加する一覧に適しています。 |
| `heading-level` | 整数 | `3` | 2～6 | 各セクションの見出しレベル（`role="heading"`、`aria-level`）。 |
| `link` | 真偽値 | 偽 | — | セクションの ID を要素の ID として使います（C154 (5)）。ページ読み込み時や `hashchange` で URL が `#id` なら対象を開いてスクロールします。利用者が開いた場合は `history.replaceState` でハッシュを書き換え、履歴を増やしません。 |
| `expand-all` | 真偽値 | 偽 | — | セクションが 5 件以上のとき、上の行末に「すべて展開／すべて折りたたむ」の `ghost` ボタンを表示します（C154 (7)）。`single` とは併用できません。開閉可能なセクションすべてを切り替え、変更された各セクションは `source: "user"` の `sf-accordion-toggle` を発行します。 |
| `items` | オブジェクトのリスト | `[]` | 例えば `[{"id":"main","title":"基本情報","content":"名前と説明","open":true},{"id":"seo","title":"SEO","content":"ページタイトル","badge":"3"}]` | `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`。プロパティへは配列、属性へは同じ内容の JSON を渡します。省略時は内部の `<details>` とその `data-id`、`data-icon`、`data-badge`、`data-summary`、`data-disabled` を使います。 |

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
| `open(args: object\|string)` | 真偽値 | 指定した ID のセクションを開きます。`single` ではそれまで開いていたセクションを閉じます。状態が変わったセクションごとに `source: "method"` の `sf-accordion-toggle` を発行し、変更があったかを返します。 |
| `close(args: object\|string)` | 真偽値 | 指定した ID のセクションを閉じ、変更があったかを返します。 |
| `toggle(args: object\|string)` | 真偽値 | 指定したセクションの開閉を切り替え、変更があったかを返します。 |
| `isOpen(id: string)` | 真偽値 | 指定した ID のセクションが開いているかを返します。既定ではセクションが一つだけなら常に開いています。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | セクションの開閉状態が変わったとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-accordion>`、契約 `smart.accordion`、バージョン `1.2.6` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。Studio で動作します。製品での検証はこれからで、今後変更される場合があります。 |
| コードの読み込み前 | コードの読み込み中は、サーバーが `data-sf-skeleton="block"` を出力してブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | アクセシブルな名前は自動で付きます。`Tab`、`Enter`、スペースキー、上下矢印キー、`Home`、`End` で操作できます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/accordion` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-accordion` |

## 関連項目

- [アコーディオンの CSS クラス](/ja/components/content/accordion/) — 静的なマークアップで同じ外観を表示。
- [タブ](/ja/smart/navigation/tabs/) — 同じ対象の異なるビューを切り替え。
