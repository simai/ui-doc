---
title: "スイッチ"
description: "押すとすぐに設定のオンとオフを切り替えます。追加の確定操作は要りません。"
---

# スイッチ

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

設定をその場で切り替えます。ラベルには「通知」「コンパクト表示」のように機能や状態の名前を使います。「有効にする」「無効にする」といった操作名では、つまみが示す現在の状態との関係が分かりにくくなります。フォームの確定時に値を送る場合は[チェックボックス](/ja/smart/forms/checkbox/)を使います。

`<sf-switch>` は属性から[スイッチの CSS クラス](/ja/components/forms/switch/)を使ったマークアップを組み立てます。

## 使用例

:::example {id="smart-components/switch/overview" label="設定の切り替え" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## マークアップ

設定の名前を付け、フォームで使うときはフィールド名と値も指定します。

```html
<sf-switch name="compact" value="on" label="コンパクト表示"></sf-switch>
```

- 名前は必須です。`label` で表示するか、ページ側にラベルがある場合は `aria-label` を指定します。補足説明は `description` で設定します。`label` と `description` の同名スロットにマークアップを渡すこともできます。
- レコードの設定パネルなどで隣にラベルを表示している場合は `label` を省き、`aria-label` を使います。名前は内部のネイティブ入力に渡され、ラベルの重複を防げます。表示ラベルがある場合は `aria-label` を使用しません。
- フォームに値を送るには `name` と `value` を設定します。`value` を省略するとオン時に `on` を送信します。
- 内部では、これらの `name` と `value` を持つ通常の `<input type="checkbox" role="switch">` を描画します。トラックとつまみはその外観です。

## バリエーション

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

`1/2`、`1`、`2` の 3 段階から、同じフォームの入力欄やボタンに合わせて選びます。

:::example {id="smart-components/switch/sizes" label="サイズ 1/2、1、2"}
:::

### トラックの長さ

`short` • 既定値は偽 • [属性の一覧](#属性)

設定が並ぶ狭い行では、幅を高さの 2 倍から 1.5 倍に短くしたトラックを使えます。

:::example {id="smart-components/switch/track" label="標準トラックと短いトラック"}
:::

### ラベルと説明

`label`、`description`、`help` • [属性の一覧](#属性)

`label` は設定名、`description` は何が変わるかを説明します。`help` を指定するとラベルの後に「?」ボタンが付き、必要な人だけが詳しい説明を開けます。ボタンの名前には「詳細」と対象のラベルが含まれます。

:::example {id="smart-components/switch/labels" label="ラベル、説明、ヘルプ"}
:::

## 状態

### オン

`checked` • [属性の一覧](#属性)

`checked` でオンにします。利用者が押すと、状態に合わせてこの属性が追加または削除されます。

:::example {id="smart-components/switch/state-checked" label="オフとオン"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

`disabled` を指定すると切り替えられなくなり、フォーム送信にも含まれません。

:::example {id="smart-components/switch/state-disabled" label="無効なスイッチ"}
:::

## 動作

### フォームの値

オンのスイッチは `FormData` とフォーム送信に含まれます。オフの場合は含まれません。フォームをリセットするとマークアップの `checked` で指定した初期状態に戻ります。

### 設定の適用とイベント

利用者が押すと、内部の入力要素からネイティブの `change` が発生し、`<sf-switch>` を通じてバブリングします。`detail` はありません。`event.target.checked` から新しい状態を読み取り、その場で設定を適用します。

`setChecked()` と `setDisabled()` はスクリプトから状態と操作可否を変更します。`change` は発行しません。設定を保存できなかったら、元の状態に戻します。

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

この例ではコンパクト表示をオンにすると、すぐに一覧の行間が狭くなります。「サーバーが応答しない」を有効にすると保存に失敗し、スイッチと一覧が元に戻ります。

:::example {id="smart-components/switch/apply" label="保存に失敗した設定を元に戻す" preview=sandbox}
:::

## アクセシビリティ

- 設定名を `label` で表示します。ページ側ですでにラベルを表示している場合は `aria-label` を指定します。名前は内部の入力要素に渡されます。
- 内部の入力要素は `role="switch"` を持ち、スクリーンリーダーはスイッチであることとオン、オフの状態を読み上げます。
- 各スイッチに `Tab` で移動し、スペースキーで切り替えます。
- つまみは支援技術から隠します。現在の状態は入力要素が伝えます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | 大きい値ほどスイッチが大きくなります。 |
| `short` | 真偽値 | 偽 | — | トラック幅を高さの 2 倍から 1.5 倍に短縮し、密な一覧に収めます。CSS クラス `sf-switch--short` と同じです。 |
| `label` | 文字列 | 空 | — | 設定名。 |
| `description` | 文字列 | 空 | — | 設定内容の説明。 |
| `help` | 文字列 | 空 | — | ラベルの最後の語から `--sf-space-1/4` 空けて「?」ボタン（`sf-help-mark`）を置きます。ラベルが折り返しても最終行に配置します。ボタンを押すと説明が開き、設定値は変わりません。`help` スロットで独自の `sf-help-mark` も使えます。 |
| `position` | 文字列 | `start` | `start`, `end` | `sf-checkbox` と同じく、テキストに対するインジケーターの論理位置です（C251）。`end` はテキスト列の後ろの行末に置きます。右から左の文書では文書の方向に従います。 |
| `icon` | 文字列 | 空 | — | つまみの装飾アイコン（C251、CSS の `.sf-switch-inner .sf-icon`）。単独なら両方の状態で表示します。`icon-on` と併用するとオフ時のアイコンになり、つまみが端に届くと切り替わります。設定名はラベルで示します。 |
| `icon-on` | 文字列 | 空 | — | オン時のつまみのアイコン（C251、`.sf-switch-icon--on`）。オフ時は `icon`（`.sf-switch-icon--off`）を表示します。 |
| `disabled` | 真偽値 | 偽 | — | 操作を無効にします。 |
| `name` | 文字列 | 空 | — | フォームに送信するフィールド名。 |
| `value` | 文字列 | `on` | — | オンのときに送信する値。省略するとネイティブのチェックボックスと同じ `on` を送ります（simai/ui-source#38）。 |
| `invalid` | 真偽値 | 偽 | — | トラックの枠をエラー色にし、内部の入力要素に `aria-invalid` を設定します。 |
| `error-message` | 文字列 | 空 | — | `invalid` の間だけ、要素の下にエラー色で説明を表示します。`sf-input` や `sf-input-choice` と同様、内部の入力要素に関連付けられます。 |
| `checked` | 真偽値 | 偽 | — | オンにします。 |
| `aria-label` | 文字列 | 空 | — | レコードの設定パネルなどで別途ラベルを表示するときのアクセシブルな名前。 |
| `inherited-value` | 文字列 | 空 | — | 自身の値がない間に使う継承値。オンは `true` または `on`、オフは `false` または `off` です。つまみは指定位置に淡く表示され、継承中の印が付き、フォームには値を送りません。この属性があるとき、利用者が選んだオフは独自の値 `checked="false"` として保存されます。`checked` がなければ継承状態です。リセットボタンで継承に戻せます。 |
| `inherited-text` | 文字列 | 空 | — | 継承値を使っている間の表示ラベル。省略時はページの言語に従います（英語では “inherited”）。 |
| `reset-label` | 文字列 | 空 | — | 継承値に戻すボタンのアクセシブルな名前。省略時はページの言語に従います（英語では “Reset to inherited”）。 |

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
| `getInputElement()` | オブジェクトまたは null | 内部のスイッチを返します。描画前は `null` です。 |
| `setChecked(nextValue?: boolean)` | オブジェクト | 内部の入力要素の `checked` プロパティと状態を更新します。`change` は発行しません。 |
| `setDisabled(nextValue?: boolean)` | オブジェクト | タグと内部の入力要素の `disabled` を設定または解除します。 |
| `setState(nextState: object)` | オブジェクト | `checked` と `disabled` を設定します。 |
| `onChange(handler: function, options?: object\|boolean)` | オブジェクト | スイッチの `change` にハンドラーを登録します。 |
| `onFocus(handler: function, options?: object\|boolean)` | オブジェクト | タグの `focusin` にハンドラーを登録します。 |
| `onBlur(handler: function, options?: object\|boolean)` | オブジェクト | タグの `focusout` にハンドラーを登録します。 |
| `resetToInherited()` | 真偽値 | リセットボタンと同じ処理で継承値に戻します。キャンセル可能な `sf-field-reset` を発行し、独自の値を消去してフォーカスを戻します。リセット対象がない、無効、読み取り専用、またはイベントがキャンセルされた場合は `false` を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `null` | スイッチをオンまたはオフにしたとき。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 継承値に戻す操作をしたとき、独自の値を消去する前に発行します。同じ種類のフィールドで共通のイベントであり、フォームは `detail.tag` で対象を判別できます。`preventDefault()` で現在値を保持します。それ以外はフィールドをクリアし、通常の `change` を発行して継承値を再表示し、フォーカスを戻します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-switch>`、契約 `smart.switch`、バージョン `1.10.3` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | スイッチとして読み上げられます。ラベルまたは `aria-label` が必要です。`Tab` で移動し、スペースキーで状態を切り替えます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/switch` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-switch` |

## 関連項目

- [チェックボックス](/ja/smart/forms/checkbox/) — フォームの確定時に値を送信。
- [スイッチの CSS クラス](/ja/components/forms/switch/) — 静的なマークアップで同じ外観を表示。
- 実装例：[設定フォーム](/ja/recipes/edit/settings-form/)
