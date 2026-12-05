---
title: "カードで選択"
description: "名前、説明、アイコン、バッジを備えたカードから、一つまたは複数の選択肢を選ぶフォーム入力です。"
---

# カードで選択

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.3]{variant=outline scheme=on-surface size=1/2}

配送方法やプランなど、説明を読みながら選ぶフォーム入力です。各カードに名前と補足、必要に応じて価格、期間、画像、バッジを表示し、一つまたは複数を選べます。

選択肢が多い場合や説明が不要な場合は、[ラジオボタン](/ja/smart/forms/radio/)、[チェックボックス](/ja/smart/forms/checkbox/)、[ドロップダウン](/ja/smart/navigation/dropdown/)を検討してください。

## 使用例

:::example {id="smart-components/input-choice/overview" label="配送方法の選択" preview=sandbox}
:::

## マークアップ

items はプロパティ、要素内の `<script type="application/json" data-sf-settings>`、または JSON 文字列の属性で渡します。

```html
<sf-input-choice layout="list" label="配送方法" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "宅配便", "caption": "ご希望の時間帯にお届けします", "price": "350 円", "term": "2～3 日"},
    {"value": "pickup", "label": "受け取り拠点", "caption": "全国 2,000 か所以上から選べます", "price": "150 円", "term": "1～2 日", "badge": "お得"}
  ]}</script>
</sf-input-choice>
```

各選択肢で使用するフィールドは次のとおりです。

| フィールド | 必須 | 内容 |
|:---|:---|:---|
| `value` | 必須 | フォームで送信する値。値のない項目や重複する値は除外されます。 |
| `label` | | カードの名前。title でも指定でき、未指定なら value を使います。 |
| `caption` | | 名前の下の説明。 |
| `price` | | 価格。行表示では名前の行末に、タイルでは下部の区切り線の下に置きます。 |
| `term` | | 価格の下の期間。「2～3 日」「月額」など。 |
| `image` | | picture で使う画像の URL。 |
| `icon` | | 名前の前のアイコン。 |
| `badge` | | 「お得」「新着」などの短いバッジ。 |
| `disabled` | | この項目を選択できなくします。 |

label はカードの上に表示するグループ名で、hint は下に表示する補足です。

## バリエーション

### レイアウト

`layout` • 既定値 `tile` • [属性の一覧](#属性)

比較する内容に合うレイアウトを選びます。カード全体を押して選択でき、名前の行には標準のラジオボタンまたはチェックボックスが付きます。

**行（list）** は配送や支払い方法に適します。一つの枠を線で仕切り、行頭に選択、行末に価格と期間を縦に置きます。columns はこの表示には適用しません。

:::example {id="smart-components/input-choice/layout-list" label="行で支払い方法を選ぶ" preview=sandbox}
:::

**タイル（tile）** はプランやモジュール向けです。選択マークは右上、名前、説明、価格は同じ行頭に揃え、価格は下の線の下に置きます。

:::example {id="smart-components/input-choice/layout-tile" label="タイルでプランを選ぶ" preview=sandbox}
:::

**画像付きタイル（picture）** はテンプレートや外観の選択向けです。画像はカードの端まで広げ、下に名前、名前の行末に選択マークを置きます。欄幅が 30rem 未満では画像を行頭に置く行形式に切り替えます。

:::example {id="smart-components/input-choice/layout-picture" label="画像からサイトテンプレートを選ぶ" preview=sandbox}
:::

### 単一選択と複数選択

`multiple` • 既定は無効 • [属性の一覧](#属性)

multiple がなければラジオボタンで一つを選び、有効ならカードごとにチェックボックスを表示します。選んだカードは選択マークと枠で区別できます。

:::example {id="smart-components/input-choice/multiple" label="複数のモジュールを選ぶ" preview=sandbox}
:::

### 名前に付けるアイコン

各選択肢の `icon` • [属性の一覧](#属性)

価格や画像がない場合、アイコンはサイトの種類、セクション、ログイン方法などを見分ける助けになります。同じグループではすべての項目に付けるか、すべて省略します。

:::example {id="smart-components/input-choice/icons" label="選択肢のアイコン" preview=sandbox}
:::

### 列数

`columns` • 既定値 `auto` • [属性の一覧](#属性)

auto はカードの最小幅 --sf-choice-min-inline-size（15rem）を維持しながら空き幅を埋めます。1～4 の数値は最大列数で、最小幅を確保できない場合は列数を減らします。

:::example {id="smart-components/input-choice/columns" label="自動・2 列・1 列" preview=sandbox}
:::

## 状態

### エラーと無効

`invalid`, `error-message`, `disabled` • [属性の一覧](#属性)

invalid はページ側でエラーと判断した状態です。未選択カードの枠がエラー色になり、下には hint の代わりに error-message を表示します。グループ全体の disabled は選択と送信を無効にし、各項目の disabled はそのカードだけを無効にします。

:::example {id="smart-components/input-choice/states" label="エラーと無効なグループ" preview=sandbox}
:::

## 動作

### フォームでの値

`name`, `value`, `required` • [属性の一覧](#属性)

value は選択中の値、複数なら項目順にカンマでつないだ文字列（例：local,s3）です。フォームのリセットでは value 属性に戻ります。送信時は name に対応する値が入り、複数なら同じ名前で一つずつ送られます。空なら送信項目から外れ、required で空なら送信できません。

コードからは文字列または配列を渡せます（例：field.value = ['local', 's3']）。selected プロパティは選択値の配列を返します。

例では種類を選ばずに送信し、次に選んで再送信してください。ログには送信した値が表示されます。

:::example {id="smart-components/input-choice/form" label="二つの選択欄を送信" preview=sandbox log_console=true log_open=false}
:::

### イベント

利用者が選択または解除すると input、change の順に各 1 回発行します。detail の value は新しい値、values は値の配列、item は操作した項目、checked は現在の選択状態です。コードによる代入、フォームのリセットや復元では発行しません。

:::example {id="smart-components/input-choice/events" label="選択時のイベント" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## アクセシビリティ

- ブラウザー標準のラジオボタンとチェックボックスを使うため、通常のキーボード操作が使えます。
- 単一選択では Tab で選択済みまたは最初のカードに入り、矢印で隣を選びます。端を越えると反対側へ移ります。
- 複数選択では各カードに Tab で移動し、スペースで選択を切り替えます。
- グループの名前は label または aria-label、説明は補足またはエラーです。各カードは名前と補足を読み上げます。
- キーボード操作ではカードを囲むフォーカスリングが付き、ポインターで押したときは表示されません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `searchable` | 真偽値 | 偽 | — | リストの上に検索欄を置きます。プロバイダーがなければ名前と説明を大文字・小文字や発音区別符号を区別せず検索し、あればクエリを渡します。検索欄自身のイベントは外に出ません。検索またはプロバイダー利用時は開いた時点の選択項目を先頭に置き、開いた後の選択で並びを変えません。 |
| `option-look` | 文字列 | 空 | `badge`, `dot` | 選択肢の色を名前のバッジ（badge）または色の点（dot）で示します。 |
| `control-position` | 文字列 | `start` | `start`, `end` | リスト行のラジオボタンまたはチェックボックスを行頭または行末に置きます。 |
| `panel` | 真偽値 | 偽 | — | リストを絞り込み用のドロップダウンパネルなどに収める表示です。 |
| `multiple` | 真偽値 | 偽 | — | 複数選択を有効にします。無効時はラジオボタン、有効時はチェックボックスです。 |
| `appearance` | 文字列 | `cards` | `cards`, `list` | cards は tile、list、picture のカード表示。list は通常のラジオボタン・チェックボックスのグループで、見出し、必須・ヘルプ、補足、項目、エラーを表示します。サイズ 1 の行高は通常 40 px、説明付きは 60 px です。 |
| `layout` | 文字列 | `tile` | `tile`, `list`, `picture` | カードのレイアウトをタイル、行、画像付きタイルから選びます。 |
| `flow` | 文字列 | `auto` | `auto`, `row`, `column` | `list` での選択肢の並び方です。カードには引き続き `layout` を使います。`auto` は選択肢が 3 件以下で、名前が 20 文字以内かつ説明がない場合に横に並べ、それ以外は縦に並べます。`row` は `--sf-space-1` の間隔で横に並べます。スマートフォンを含め、幅が足りない場合だけ折り返します。`column` は常に縦に並べます。 |
| `columns` | 文字列 | `auto` | `auto`, `1`, `2`, `3`, `4` | tile または picture の最大列数。auto は最小幅 --sf-choice-min-inline-size（15rem）で入る数だけ表示します。数値を指定しても幅が足りなければ列を減らします。 |
| `label` | 文字列 | 空 | — | カード上に表示するグループ名。省略時はホストの aria-label を使います。 |
| `hint` | 文字列 | 空 | — | グループを説明する補足。 |
| `help` | 文字列 | 空 | — | ラベル横の「?」から追加説明を開けます。アイコンは 1/3 段階、ラベルから --sf-space-1/4 の間隔で同じ行に配置します。 |
| `name` | 文字列 | 空 | — | フォーム上の名前。複数選択なら選択値ごとに同名のエントリーを送ります。 |
| `required` | 真偽値 | 偽 | — | 選択が空の場合は value-missing としてフォーム送信を防ぎます。 |
| `disabled` | 真偽値 | 偽 | — | グループ全体の選択・フォーカス・送信を無効にします。無効な fieldset も同じです。個々の項目だけを無効にすることもできます。 |
| `invalid` | 真偽値 | 偽 | — | ページ側のエラー状態。未選択の枠と下のメッセージにエラー色を使います。 |
| `error-message` | 文字列 | 空 | — | エラー時に補足に代えて表示する文言。 |
| `value` | 文字列 | 空 | — | 現在の選択。複数なら項目順にカンマでつなぎ、なければ空文字列です。value 属性でリセット時の値を決めます。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルを省略したグループのアクセシブルな名前。 |
| `items` | リスト | `[]` | 例：`[{"value":"courier","label":"宅配便"},{"value":"pickup","label":"受け取り拠点"}]` | 選択肢の配列。カードに名前、説明、画像またはアイコン、短いバッジ、価格と期間を表示できます。value のない項目や重複する値は除外されます。 |
| `provider` | オブジェクト | `null` | — | 非同期の選択肢プロバイダー。(query, {cursor, limit, signal}) を受けて {items, nextCursor?} を返します。設定時、検索の最後の入力から 200 ms 後、一覧末尾のスクロール時に取得します。キーボード用の追加ボタンも残ります。エラーには再試行を提示し、古いリクエストは中断または結果を破棄します。既にある items は先頭に残ります。 |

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

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | 選択・解除の際に新しい値、配列、項目、チェック状態を通知します。 |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | 利用者が変更を確定したとき、input に続いて発行します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-choice>`、契約 `smart.input-choice`、バージョン `1.12.3` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは aria-label を持つ選択グループです。単一選択は Tab と矢印、複数選択は Tab とスペースで操作します。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-choice` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-choice` |

## 関連項目

- [ラジオボタン](/ja/smart/forms/radio/) — 補足なしの短い一覧から一つを選択。
- [チェックボックス](/ja/smart/forms/checkbox/) — 一つのオン・オフ設定。
- レシピ（英語）：[カードで選択](/ja/recipes/find/choice-cards/)、[注文手続き](/ja/recipes/edit/checkout/)。
