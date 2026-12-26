---
title: "プロフィール"
description: "管理画面で個人設定を変更します。プロフィール情報はボタンで保存し、表示設定は即座に反映します。パスワードとセッションは個別に管理します。"
---

# プロフィール

管理画面のプロフィール、表示、ログインとセッションを設定するページです。プロフィールは「保存」で確定し、表示設定はすぐに反映します。ログインとセッションの操作には専用ボタンを用意し、どの操作がいつ反映されるかを区別します。

## 使用例

メールアドレスを変更して「保存」を押すと、ボタンが処理中になり、完了時にその下に「14:35 に保存しました」と表示されます。テーマは選ぶだけですぐに反映されます。「ほかの端末からログアウト」は同じ行で確認します。

:::example {id="recipes/profile/overview" label="プロフィール" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## 適した場面

- 名前、ログイン用メールアドレス、電話番号などの個人情報。
- テーマや表の表示密度など、利用者が自分用に選ぶ表示設定。

テーマ、言語、文字サイズは、メニュー下端のアバターからも変更でき、すぐに反映されます。プロフィールには設定の全項目を、ユーザーメニューにはよく使う項目を置きます。

## 三つのセクション

- **個人情報**：`guard` 付きの `sf-form` で編集し、「保存」で確定します。保存中は `busy`、完了時には `saved()` を使います。メール欄は `propertyType: "email"` で、形式チェック、メール入力用キーボード、ブラウザーの自動入力（`autocomplete="email"`）に対応します。
- **表示設定**：`sf-form apply="instant"` を使い、変更するたびに反映します。保存ボタンは置かず、フォーム下部に「適用しました」と表示します。
- **ログインとセキュリティ**：各行の末尾に操作ボタンを置きます。「パスワードを変更」は専用の手順を開き、「ほかの端末からログアウト」はその行で確認します（`sf-confirm appearance="inline" status="danger"`）。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 個人情報 | [フォーム](/ja/smart/forms/form/) | `labels="start"`、`guard`。フィールド型は `string`、`email`、`phone`。 |
| 表示設定 | [フォーム](/ja/smart/forms/form/) | `apply="instant"`。テーマは `choice` と `template: "buttons"`、密度は `boolean`。 |
| ログインとセッション | [ボタン](/ja/smart/actions/buttons/)、[確認](/ja/smart/actions/confirm/) | `appearance="outline"`。ログアウトは `status="danger"` で行内確認。 |

## 実装のポイント

- **即時反映と一括保存は別々のフォームにします。** どの変更がすでに反映され、どれが「保存」を待っているかを明確にします。
- **パスワード変更は独立した操作にします。** 現在のパスワードを確認する専用手順を用意し、名前と一緒に誤って保存されるのを防ぎます。
- **メール欄には email 型を使います。** 入力形式の検証、メール用キーボード、自動入力に対応できます。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「プロフィール」.
ルール:
1. 個人情報は sf-form labels="start" guard。sf-form-submit で preventDefault() を呼び、form.busy = true、成功時は form.saved()。
2. メールの propertyType は "email"、電話番号は "phone"。
3. 表示設定は独立した sf-form apply="instant" に置き、ボタンなしで即時反映する。
4. パスワードとセッションの各行には操作ボタンを置く。ほかの端末からのログアウトには sf-confirm appearance="inline" status="danger" を使う。 -->
<sf-form labels="start" guard label="データ">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "名前", "propertyType": "string", "required": true},
       {"key": "mail", "label": "メール", "propertyType": "email", "required": true}],
     "value": {"name": "アンナ・コトー", "mail": "anna@example.ru"}}
  </script>
</sf-form>
```
