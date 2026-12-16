---
title: "アイコンを選ぶ"
description: "SF.icons.choices は、セクション、メニュー項目、タイルなどのアイコンを選ぶときに使える共通の一覧です。"
---

# アイコンを選ぶ

人が自ら記録のチェックマークやメニュー項目、またはパネルのタイルを付ける際には、明確な選択が必要で、アイコンのすべてのフォントは不要です。 `SF.icons.choices` — すべてのセットに共通するアイコン一覧で、意味に基づいてグループ分けされています：何なのか、誰のものなのか、いつなのか、いくらなのか、構成要素は何か。選択は、チェックマークのグリッド形式のポップアップリストで表示されます。

## 呼び出し

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // 一覧にあるアイコンの数
```

| メンバー | 意味 |
|:---|:---|
| `choices` | Material Symbolsのアイテム名を変更できない配列です。 |

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

グリッド形式のドロップダウンリストは `SF.icons.choices` から構成されています。各項目は `icon` のビューを持ちます。ログでは選択されたアイコンが表示されます。

:::example {id="guide/functions/icons" label="アイコンを選ぶ" preview=sandbox log_console=true}
:::

## 個別のケース

- 凍結されたリスト：変更できません。選択した内容は、コピーを取ってください — `[...SF.icons.choices, 'rocket']`。
- リストにはのみ名前が表示されます。スクリーンリーダー用の項目のサマリーはページ自体が提供します。

## 関連項目

- [ドロップダウンリスト](/ja/smart/navigation/dropdown/)：グリッド表示とアイコン付き項目。
- [アイコン](/ja/components/content/icons/)：アイコンフォントと Loader による読み込み。
