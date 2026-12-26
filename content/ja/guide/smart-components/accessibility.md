---
title: "アクセシビリティ"
description: "スマートコンポーネントのロール、アクセシブルネーム、キー操作の宣言、スクリーンリーダーへの通知、各例でブラウザー検証する項目を説明します。"
---

# アクセシビリティ

コンポーネントのアクセシビリティは、マニフェストで記述されており、自動的に確認できます。役割、名前の取得元、キー操作の動作、スクリーンリーダーに通知される内容が含まれます。ページは `accessibility` データとアセンブリの部品およびブラウザでの検証について説明しています。

## `accessibility` セクション

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## 定義したソースと一致するアクセシブルネーム

- `name.from` は名前のソースを順にリストアップしています：設定、スロット、`aria-label`。各例では名前に必ずソースが付与される必要があります。
- **名前は正確である。** 計算されたアクセス可能名は、 `from` から最初の非空のソースに等しい。単語は大きくなりません。
- ヘルプ、説明、ヒントは（`aria-describedby`）説明に移され、名前には決して移なりません。その説明を自身の `<label>` に配置するスイッチはこのルールを破ります：ディクターはその説明を名前の一部として読み上げます。

## キー操作とその動作

`accessibility.keys` は、各キーをその動作との間の閉じたリストで関連付ける。

| 操作 | キーは何をしますか？ |
|:---|:---|
| `reach` | 要素に到達するにはキーボードで |
| `toggle:<状態>` | 状態を切り替えます： `toggle:checked` |
| `step:<±n  または  ±page>` | ステップまたはページに従って値を変更します |
| `to:<min, max, first  または  last>` | 端を向ける |
| `focus:<next, prev, first または last>` | フォーカスを移動します |
| `open`, `close` | 開きます、閉じます |
| `commit`, `revert` | 入力を確定させ、キャンセルする |
| `select` | 選ぶです |
| `activate` | クリックする要素で、ボタンのように動作するがボタンではないもの：行、カード、プレート、ステップ |
| `remove` | 複数選択フィールドで最後に選んだ値を削除します（検索欄が空のときに Backspace）。 |

特定の設定のみで動作するキーは、これにより `when` でその点を伝えます。

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

アクセシビリティキーのほか、マニフェストは要素ごとのキーボードをホスト、`row`、`cell`、`header`、`panel` で上位レベルのフィールド `keyboard` に宣言します。

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

フィールドは `keyboard` と呼ばれます。これは、アセンブリのデータが `keys` であるためです。両方のフィールドは1つのマニフェストに収まる必要があります。

宣言されたキーは、どこかの例で押される必要があります。ドキュメントが保証しているキーで、コンポーネントに存在しないキーはエラーです。

## 複合コンポーネントの読み上げ

- 複合コンポーネントは、他のコンポーネントと同様にロールと名前を宣言します。
- `accessibility.announces` — `{"total": "polite"}` — サンプルが通知する値を列挙します。1つのライブ領域（live region）を描画し、その値の変更時にその領域に値を表示します。

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```
- データの状態（`loading`, `ready`）は常に「そのまま」とは宣言されません。語彙はファイルから取得されます。「リストの読み込み中」、「25件の記録が見つかりました」。
- ヘッダーを描画するビルドは、設定 `heading-level` からヘッダーのレベルを取得します。設定がなければ、グループのサブタイトルを描画し、ヘッダーを描画しません。例 `sf-record-list` では、そのタグはパッケージに含まれていません。

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## ブラウザーで確認する項目

各例に対して：

- アクセシビリティツリーからの役割と名前。名前はそのソースと等しいです
- それぞれのキーが `accessibility.keys` 回押され、その動作が確認できます。
- フォーカス中の要素またはその部分には、フォーカスリングが表示されます。
- 値の変更は、ツリー（`checked`, `expanded`, `valuenow`, `selected`）またはライブ領域で表示されます。
- axe-core ではレベル `serious` 以上に違反がないです。ページのルール（`heading-order`, `region`, `landmark-*`）は、サンプルページで実行され、コンポーネントでは実行しません。

さらに、副作用が宣言されており、バージョンが指定されているかが確認されます。

## 関連項目

- [言語](/ja/guide/smart-components/language/)：読み上げ文言の取得元。
- [ウィンドウとパネル](/ja/guide/smart-components/layers/)：レイヤー内のフォーカス。
- [検証](/ja/guide/smart-components/quality/)：コンポーネントの検証項目。
