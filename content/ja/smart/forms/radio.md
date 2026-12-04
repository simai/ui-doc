---
title: "ラジオボタン"
description: "表示中の候補から一つを選択し、選んだ値をフォームで送信します。"
---

# ラジオボタン

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

互いに排他的な候補をすべて表示し、その中から一つを選びます。それぞれを独立して選べる場合は[チェックボックス](/ja/smart/forms/checkbox/)、候補が多い場合は[ドロップダウン](/ja/smart/navigation/dropdown/)を使います。

`<sf-radio>` は属性から[クラスベースのラジオボタン](/ja/components/forms/radio/)と同じマークアップを生成します。

## サンプル

:::example {id="smart-components/radio/overview" label="選択結果" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

グループで共通の名前と、選択肢ごとの値とラベルを指定します。

```html
<sf-radio name="publish" value="now" label="今すぐ"></sf-radio>
```

`label` は画面に表示する選択肢の名前です。ラベルをクリックしても選択できます。`label` と `description` には、文字列の代わりに同名のスロットでマークアップを渡せます。

## バリエーション

### サイズ

`size` • 既定値 `1` • [属性](#属性)

`1/2`、`1`、`2` から選択します。

:::example {id="smart-components/radio/sizes" label="ラジオボタンのサイズ"}
:::

### ラベルと補足説明

`description`、`help` • [属性](#属性)

`description` はラベルの下に表示する説明文です。必要な人だけが読む補足は `help` を指定してラベルの後ろに「?」ボタンを追加します。押すと説明が開き、ボタンの名前には対象のラベルが含まれます。

:::example {id="smart-components/radio/composition" label="ラベル、補足説明、ヘルプマーク"}
:::

## 状態

### 選択済み

`checked`、`name` • [属性](#属性)

`checked` は選択済みを表します。同じ `name` のラジオボタンの一つを選ぶと他は解除され、グループ内の各 `checked` 属性に現在の選択が反映されます。

:::example {id="smart-components/radio/state-checked" label="未選択と選択済み"}
:::

### 無効

`disabled` • [属性](#属性)

`disabled` を指定するとその候補は選択できません。

:::example {id="smart-components/radio/state-disabled" label="無効なラジオボタン"}
:::

### エラー

`invalid` • [属性](#属性)

`invalid` はエラーを色で示し、内部の入力要素に `aria-invalid` を設定します。グループの近くにエラー内容をテキストでも表示してください。

:::example {id="smart-components/radio/state-error" label="エラーのあるグループ"}
:::

## 動作

### グループと値

同じフォーム内で同じ `name` を持つラジオボタンが一つのグループになります。一つを選ぶと他の選択は解除されます。`value` はフォームで送信する値で、省略するとネイティブのラジオボタンと同じ `on` を送信します。質問ごとに別の `name` を割り当て、その質問の候補には同じ名前を使ってください。

グループを `<fieldset>` に入れ、質問は `<legend>` に一度だけ記述します。各ラベルに質問を繰り返す必要はありません。適切な既定の回答がある場合は、その候補に `checked` を指定します。

### フォームでの送信

`<sf-radio>` は内部に通常の `<input type="radio">` を持つため、選択した値は `FormData` やフォーム送信に含まれます。フォームをリセットすると、マークアップで指定した選択状態に戻ります。

### コードからの選択とイベント

ユーザーが選択すると、内部のラジオボタンからネイティブの `change` イベントが発生し、`<sf-radio>` を経由してバブリングします。`detail` はありません。`<fieldset>` またはフォームで受け取り、`event.target.value` を読み取ります。

`setChecked(true)` はコードから選択し、`setDisabled()` は選択肢を無効にします。この操作では `change` は発生しません。

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

サンプルでは予約公開を選ぶと日付欄が表示されます。グループ下のボタンはコードから下書きを選択します。この場合は `change` が発生しないため、ページ側で日付欄を隠します。

:::example {id="smart-components/radio/schedule" label="選択に応じて表示するフィールド" preview=sandbox log="change" log_open=false}
:::

## アクセシビリティ

- 各ラジオボタンに `label` で可視ラベルを付けてください。個別の `aria-label` 属性は提供していません。
- `<fieldset>` 内の `<legend>` でグループ全体の名前を示します。
- Tab の停止位置はグループ全体で一つです。選択済みの候補、または未選択なら最初の候補に移動します。矢印キーは別の候補へ移動して選択し、スペースキーはフォーカス中の候補を選択します。
- エラーを示す色だけで判断する必要がないように、説明文を `aria-describedby` でグループに関連付けます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/2`、`1`、`2` | 数値が大きいほどラジオボタンも大きくなります。 |
| `label` | 文字列 | 空 | — | 選択肢の名前。 |
| `description` | 文字列 | 空 | — | ラベル下の補足説明。 |
| `help` | 文字列 | 空 | — | ラベルの最後の語から `--sf-space-1/4` 離して `sf-help-mark` を表示します。ラベルが折り返されたときも最後の行に付きます。押しても選択は変わりません。help スロットで独自のマークも指定できます。 |
| `position` | 文字列 | `start` | `start`、`end` | テキスト列に対するインジケーターの論理位置。end は行の末尾に配置し、右から左に読むページでは文書の方向に従います。 |
| `disabled` | 真偽値 | 無効 | — | 選択できない状態にします。 |
| `name` | 文字列 | 空 | — | グループの共通名。 |
| `value` | 文字列 | `on` | — | 選択時にフォームで送信する値。 |
| `invalid` | 真偽値 | 無効 | — | エラーの外観と内部の入力要素の `aria-invalid` を設定します。 |
| `checked` | 真偽値 | 無効 | — | 選択済みの状態。 |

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
| `getInputElement()` | オブジェクトまたは null | 内部の入力要素を返します。描画前は null。 |
| `setChecked(nextValue?: boolean)` | オブジェクト | 内部要素の checked プロパティと状態を設定します。change は発生しません。 |
| `setDisabled(nextValue?: boolean)` | オブジェクト | ホストと内部の入力要素の disabled を設定または解除します。 |
| `setState(nextState: object)` | オブジェクト | checked と disabled を設定します。選択済みにすると同じグループの他の選択が解除されます。 |
| `onChange(handler: function, options?: object\|boolean)` | オブジェクト | change にリスナーを登録します。 |
| `onFocus(handler: function, options?: object\|boolean)` | オブジェクト | ホストの focusin にリスナーを登録します。 |
| `onBlur(handler: function, options?: object\|boolean)` | オブジェクト | ホストの focusout にリスナーを登録します。 |

### イベント

イベントは要素自身から発生し、バブリングします。[共通の用語集](/ja/guide/smart-components/names/)と[コンポーネントモデルの基本インターフェース](/ja/guide/smart-components/model/#基本インターフェース)も参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `change` | `null` | ユーザーが選択を変更したとき。このイベントを購読します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-radio>`、契約 `smart.radio`、バージョン `1.4.6` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラジオボタンとして読み上げられます。名前を指定し、Tab、矢印、スペースキーで操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/radio` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-radio` |

## 関連項目

- [チェックボックス](/ja/smart/forms/checkbox/) — 独立した項目の選択。
- [ドロップダウン](/ja/smart/navigation/dropdown/) — 長い一覧から選ぶフィールド。
- [クラスベースのラジオボタン](/ja/components/forms/radio/) — 静的なマークアップ。
- レシピ：[ドロワー内のフィルター](/ja/recipes/find/filter-drawer/)、[設定フォーム](/ja/recipes/edit/settings-form/)
