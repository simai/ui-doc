---
title: "管理画面の設定ページ"
description: "管理画面のサイト設定を sf-form で構成します。固定の保存・キャンセルバー、値の継承元、影響の大きい変更の確認、公開、未保存のままの離脱を扱います。"
---

# 管理画面の設定ページ

Larena または Pro の管理画面でサイト設定を編集します。「サイト」メニューの各項目には一つずつページがあり、ページには `sf-form` と下端の「保存／キャンセル」バーを一つずつ配置します。フォームには設定値の継承元を表示します。保存中はボタンを処理中にし、完了したら「14:35 に保存しました」と表示します。未保存の変更を残して移動する際には「保存せずに移動しますか？」と確認します。

## 使用例

タイムゾーンを変更すると、欄の下にこのサイトの値、全サイトの共通値、「共通値に戻す」ボタンが表示されます。言語欄には、上位の設定で変更が制限されている理由が表示されます。メンテナンスモードを有効にして「保存」を押すと、影響を確認できます。上部の「プレビュー」で訪問者に見える変更を確認し、「公開」で反映します。

:::example {id="recipes/admin-settings/overview" label="セクション「基本」" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## 適した場面

- 上位から設定を継承する場合。サイト固有の値を指定するまでは「全サイト」の設定が適用されます。
- 変更はまとめて、一つのボタンで保存できます。一部の変更には、確認が必要な影響があります。

密度や列など画面の表示設定には[設定メニュー](/ja/smart/navigation/settings/)を、利用者個人の設定には[プロフィール](/ja/recipes/edit/profile/)を使います。

## 設定値の継承元

フィールドの下に説明を表示するのは、次の二つの場合です。

- **サイト固有の値**：「このサイトの設定値：simai.example.jp」「全サイトの共通値：東京、UTC+9」と「共通値に戻す」ボタンを表示します。ボタンは共通値に戻し、`sf-form-reset-field` を送出します。ページ側でこの操作を取り消せます。
- **上位で固定された値**：フィールドを読み取り専用にし、「全サイトの設定で固定されています。変更できるのは管理者のみです」のように理由を示します。

共通値をそのまま使う欄には注記を付けません。フォーム上部には「変更の対象：simai.example.jp」と一度だけ表示します。表示文言はフォームの `origin`、各欄の継承元はフィールド定義の `origin` で指定します。`{value}` は共通値、`{locked, reason}` は変更禁止とその理由です。

## 保存

- 「保存」はページに一つだけ用意し、フォーム下端に固定します（`footer="sticky"`）。
- ページ側で `sf-form-submit` の `preventDefault()` を呼び、`busy` を設定します。「保存」は処理中、「キャンセル」は無効、入力欄は読み取り専用になります。イベントの `value` は現在値、`inherited` は上位から値を継承しているフィールドのキーです。
- 成功時は `saved()` を呼び、次の編集まで「14:35 に保存しました」と表示します。入力エラーは `setErrors({errors})` で設定します。通信エラーなら `busy = false` に戻し、「再試行」付きの通知を表示して入力内容を保持します。
- 危険な値（メンテナンスモード、コードの無効化によるログイン）を保存する際に、確認のダイアログ `sf-modal size="question"` と `sf-confirm status="danger"` を表示します。「保存」と「キャンセル」のオプションを表示します。

## 公開

訪問者に影響する変更も、公開前は管理者だけが確認できます。公開するまで上部の[ステータスバー](/ja/smart/feedback/alert-bar/)に変更を表示します。「プレビュー」は[変更の確認](/ja/smart/actions/confirm-change/)を開いて変更前後を示し、「公開」は変更を反映します。

## 保存せずに移動する場合

`guard` を指定すると、未保存の変更がある状態でメニューやパンくずリストのリンクを押した際に、フォームが「保存せずに移動しますか？」と尋ねます。「保存しない」は変更を破棄して移動し、初期フォーカスの「編集を続ける」はページにとどまります。タブを閉じる際はブラウザーが確認します。独自ルーターからは `confirmLeave()` を呼びます。

## 編集権限がない場合

ステータスバーに「読み取り専用」と理由を表示し、フォームには `readonly` と `readonly-reason` を指定します。値をテキストで表示し、「編集」「保存」ボタンは出しません。

:::example {id="recipes/admin-settings/read-only" label="読み取り専用" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 管理画面の枠 | `sf-admin-shell`（SIMAI Admin パッケージ） | `width="read"`。設定の各セクションを `sf-admin-menu` の「サイト」列に並べます。 |
| ページ名と経路 | [ページヘッダー](/ja/smart/composite/page-header/) | `heading` はセクション名。経路はサイト →「サイト設定」。 |
| フォーム | [フォーム](/ja/smart/forms/form/) | `labels="start"`、`footer="sticky"`、`guard`。フォームの `origin` に説明文、各欄に `origin: {value}` または `{locked, reason}` を指定します。メール欄は `propertyType: "email"`。 |
| 影響の大きい設定 | [モーダル](/ja/smart/overlays/modal/)、[確認](/ja/smart/actions/confirm/) | `size="question"` と `sf-confirm appearance="window" status="danger"`。 |
| 公開 | [ステータスバー](/ja/smart/feedback/alert-bar/)、[変更の確認](/ja/smart/actions/confirm-change/) | `level: "info"` の項目に `action`「プレビュー」と `acknowledge`「公開」を設定します。 |
| 通信エラー | [通知](/ja/smart/feedback/toast/) | `status="error"` と「再試行」アクション。 |

## アクセシビリティ

- 値の継承元を示す行には `role="status"` を指定し、編集後に表示した説明を読み上げます。
- 保存中のフォームは `aria-busy="true"` にし、「保存」ボタンが処理中であることを伝えます。
- 「データを保存せずに離れる」という問いにおいて、「修正を続ける」という点が重要です。誤ってEnterキーを押しても、修正は失われません。
- 読み取り専用の理由はテキストで示します。欄の色だけには頼りません。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「管理画面の設定ページ」.
ルール:
1. 設定セクションごとに sf-admin-shell width="read" のページを用意する。sf-admin-menu の「サイト」列に各セクションを並べる。
2. ページには sf-form を一つ置き、labels="start" footer="sticky" guard を指定する。継承元の表示文言は origin {own, above}。
3. 各欄の共通値は origin {value: <共通値>}、上位で固定する欄は origin {locked: true, reason}。
4. sf-form-submit で preventDefault() を呼ぶ。影響の大きい変更は sf-modal size="question" と sf-confirm status="danger" で確認し、form.busy = true にする。応答に合わせて form.saved()、form.setErrors({errors})、または form.busy = false と「再試行」通知を使う。
5. 未公開の変更を sf-alert-bar に表示する。action は「プレビュー」（ダイアログ内の sf-confirm-change）、acknowledge は「公開」。
6. 権限がない場合はバーに理由を表示し、sf-form readonly readonly-reason="…" を指定する。 -->
<sf-form labels="start" footer="sticky" guard label="主要">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "このサイトの設定値： simai.example.jp", "above": "全サイトの共通値"},
     "fields": [
       {"key": "name", "label": "サイト名", "propertyType": "string", "required": true},
       {"key": "from", "label": "送信元メールアドレス", "propertyType": "email", "required": true},
       {"key": "tz", "label": "タイムゾーン", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "tokyo", "label": "東京, UTC+9"}, {"value": "singapore", "label": "シンガポール, UTC+8"}],
        "origin": {"value": "tokyo"}},
       {"key": "lang", "label": "サイトの言語", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "ru", "label": "日本語"}, {"value": "en", "label": "English"}],
        "origin": {"locked": true, "reason": "「すべてのサイト」で固定」."}}],
     "value": {"name": "SIMAI", "from": "noreply@simai.example.jp", "tz": "singapore", "lang": "ru"}}
  </script>
</sf-form>
```
