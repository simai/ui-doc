---
title: "テーマ"
description: "SF.Loader.setTheme、changeTheme、theme、themePreference を使ったライト・ダーク・システム設定の切り替えと、テーマ変更イベントを説明します。"
---

# テーマ

ページのテーマ（明るい、暗い、またはシステムの設定に従う）は、Loaderが選択し、ユーザーの選択を記憶します。ページスクリプトは、既存のテーマ切り替えボタンと同じ機能で、選択を設定、明るいまたは暗いに切り替える、現在のテーマを読み取り、各切り替えの変更を通知します。

## 呼び出し

```js
SF.Loader.setTheme('dark');     // 選択したテーマを保存
SF.Loader.setTheme('system');   // システム設定に戻す
SF.Loader.changeTheme();        // ライトとダークを切り替える

SF.Loader.theme;                // 'light' または 'dark'：現在のページのテーマ
SF.Loader.themePreference;      // 'system'、'light'、'dark' のいずれか：ユーザーが選んだ設定

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| メンバー | 動作 |
|:---|:---|
| `setTheme(preference)` | `'light'` と `'dark'` は Cookie `sf-theme` に保存します。`'system'` を指定すると Cookie を削除し、デバイスの設定に従います。成功時は `true`、値が無効な場合や Loader がテーマを管理していない場合は `false` を返します。 |
| `changeTheme()` | 見えることとは逆のテーマを設定する。 `setTheme` を返す。 |
| `theme` | 現在のページで表示されているテーマです。 |
| `themePreference` | 人の選択。 `system` — 明確な選択は存在しない。 |

イベント `sf-theme-change` は `window` で一度だけ発生し、テーマの変更または選択ごとにその後毎回発生します。

## 利用可能になるタイミング

ローダー：テーマ関連の機能は `SF.Loader` と共に、イベント `sf-loader-init` 後に表示されます。値 `theme` および `themePreference` は、ローダーが起動時にテーマを選択した時点で設定されます。ローダーを待つために [`await SF.ready`](/ja/guide/functions/loading/ready/) を使用してください。

## 使用例

このドキュメントのテーマはサイト自体が担当します。以下の例では、Loaderは自らのフレームのテーマを管理しています。ボタンは `setTheme` および `changeTheme` を呼び出します。それらの下の行は `theme` および `themePreference` を表示し、ログは `sf-theme-change` を表示します。Cookieが存在しないため、選択は再読み込みまで保持されます。

:::example {id="guide/functions/theme" label="スクリプトからテーマを指定" theme_switch=true log_console=true}
:::

Loader があるページならどこでも使える、クラスベースの切り替えです。

```html
<button type="button" class="sf-theme-button" data-theme="system">システム設定に合わせる</button>
<button type="button" class="sf-theme-button" data-theme="light">ライト</button>
<button type="button" class="sf-theme-button" data-theme="dark">ダーク</button>
```

ライブスイッチ — [トピックス](/ja/guide/colour/themes/)ページおよびこのドキュメントのヘッダーで。

## 個別のケース

- `window.SF_BOOT_CONFIG = {theme: false}` トピックの制御を停止します：関数は `false` を返し、トピッククラスは `<html>` にプロジェクト自身を設定します。
- クッキーなし（孤立したフレーム内）の選択は、ページセッションの終了まで保持されます。
- `system` を選択すると、テーマはデバイスの設定に合わせてリアルタイムで変更されます。

## 関連項目

- [テーマ](/ja/guide/colour/themes/)：全体または特定領域のテーマを選ぶ方法。
- [セグメント切り替え](/ja/smart/actions/segmented/)：テーマを切り替える既製のコントロール。
