---
title: "外観の設定：色とテーマ"
description: "ブランドカラーとテーマを選ぶとプレビューが即座に変わり、保存時にサイトへ反映されます。"
---

# 外観の設定：色とテーマ

サイトのブランドカラーとテーマ（ライト、ダーク、システム設定に従う）を選ぶと、プレビューにすぐ反映されます。公開サイトへの反映は「保存」を押した時点です。色を試している間、訪問者には従来の配色が表示されます。

## 使用例

Larena 管理画面の「外観」設定です。ロゴの色を選ぶと、右のプレビューが変わり、背景の明るさに応じて文字色も切り替わります。ボタンの下には、サイトにはまだ反映されていないことを示すメッセージが出ます。「保存」で反映します。サーバーエラーのオプションを有効にすると、失敗時の表示を確認できます。

:::example {id="recipes/brand-theme/overview" label="サイト作成" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| サイトの所有者がブランドカラーとテーマを設定する | このレシピ。色、テーマ、プレビューを「外観」画面にまとめます。 |
| ヘッダーから色だけをすばやく選ぶ | `variant="theme"` の色見本。ラベルやテーマ選択は表示しません。 |
| 訪問者が自分用のテーマと色を選ぶ | [設定メニュー](/ja/smart/navigation/settings/)の「テーマ」と「色」。 |
| ラベルやグラフの系列の色を選ぶ | 通常の[カラー入力](/ja/smart/forms/color/)。 |

## 状態

:::example {id="recipes/brand-theme/states" label="編集状態" preview=sandbox}
:::

## スマートフォンでの表示

最初の使用例を全画面で開き、スマートフォンの幅に切り替えてください。色、テーマ、ボタンが縦に並び、その下にプレビューが表示されます。モバイルではカラーピッカーが画面下から開きます。

## 表示密度

Larenaの管理画面はコンパクトです。ポータルのブランド表示は、通常の密度で表示可能です。

:::example {id="recipes/brand-theme/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- 欄の名前は「ブランドカラー」「サイトのテーマ」。テーマの選択肢は「ライト」「ダーク」「システム設定に従う」です。
- 色見本には「SIMAI ブルー」「ロゴの色」などの名前を付けます。
- 保存前の状態：「変更が保存されていません。現在、サイトは元のデザインです。」
- 保存時：「保存しました。サイトの外観を更新しました」。
- エラー時は、訪問者には従来の配色が表示されていることを伝え、もう一度「保存」を押すよう案内します。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| ブランドカラー | [カラー入力](/ja/smart/forms/color/) | `variant="brand"`。製品の色を `swatches` に、プレビューを `target` に指定すると選択したテーマをその場で確認できます。`clearable` で SIMAI の色に戻せます。 |
| サイトのテーマ | [セグメント切替](/ja/smart/actions/segmented/) | 「ライト」「ダーク」「システム設定に従う」。保存前はプレビューだけが切り替わります。 |
| プレビュー | ページのマークアップ | ヘッダーには `--sf-brand` と `--sf-on-brand`、カバーとボタンにはテーマの色を使います。 |
| 保存 | [ボタン](/ja/smart/actions/buttons/) | 主ボタンを先頭に置き、保存中は `loading` にします。「SIMAI の色に戻す」は `appearance="ghost"`、`scheme="on-surface"`。 |
| 未保存の通知と保存結果 | `role="status"` の行 | ボタンの下に配置します。 |
| エラー | [アラート](/ja/smart/feedback/alert/) | `status="error"` |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. 色を選択する機能：色の選択ウィンドウを開く（Enterキー）、選択（矢印キー）、ウィンドウを閉じ、フォーカスを戻す（Escapeキー）。
2. テーマの選択肢全体で Tab 移動先は一つです。矢印キーでテーマを切り替えます。
3. 「保存」「SIMAI の色に戻す」の順に移動します。未保存の通知と保存結果は自動で読み上げられます。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| 色の入力欄 | 「ブランドカラー、SIMAI ブルー」 | `label` と `swatches` の色名 |
| テーマ | 「サイトのテーマ、システム設定に従う、選択中」 | `aria-labelledby` |
| プレビュー | 「サイトのプレビュー」 | `aria-label` |
| 未保存の通知 | 「保存されていない変更があります…」 | `role="status"` |

## 実装のポイント

:::example {id="recipes/brand-theme/do-dont" label="実装のポイント" preview=sandbox}
:::

- プレビューには即時反映し、公開サイトには「保存」で反映します。色を試している間、訪問者には変更前の外観が表示されます。
- 変更の適用先をプレビューに限定し、操作中の管理画面や管理用ボタンの色は維持します。
- テキストの色は、システムが自動で選択します。明るい色の場合は、暗い色のテキスト、暗い色の場合は、白いテキストになります。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「テーマ・色・テーマ・編集 ui-1ed6b6c9a040.
ルール:
1. ブランドカラーは sf-input-color variant="brand"。label、swatches（製品の色名）、target（プレビューのセレクター）、clearable を指定する。
2. サイトのテーマは sf-segmented でライト、ダーク、システム設定から選ぶ。変更時はプレビューだけの theme-dark / theme-light を切り替える。
3. プレビューは即時、サイトは「保存」で反映する。未保存の間は role="status" で現在のサイトにはまだ反映されていないことを示す。
4. プレビューのヘッダーには --sf-brand と --sf-on-brand を使い、ブランドカラー上の文字色を手作業で決めない。
5. 「保存」を先頭に置き、保存中は loading にする。「SIMAI の色に戻す」は appearance="ghost" scheme="on-surface"。間隔は gap-1/3。
6. エラー時は sf-alert status="error" を表示する。プレビューの編集内容を保持し、公開サイトの外観は変えない。
7. 管理画面は data-sf-density="compact"。管理画面自体の配色は変えない。 -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="公式カラー" name="brand" value="#0b57d0" swatches="#0b57d0|ブルー SIMAI, #e8a33d|ロゴ" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="サイトテーマ" name="theme" value="system" items='[{"value":"light","label":"ライト"},{"value":"dark","label":"ダーク"},{"value":"system","label":"システム設定に合わせる"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="保存する"></sf-button>
    <sf-button text="色を取り戻す SIMAI" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="サイトモデル">…</div>
</div>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | サイトの「外観」設定 |
| simai.io ポータル | 組織のブランド設定 |

## 関連項目

- [色のフィールド](/ja/smart/forms/color/) - 規則 `brand`および `theme`
- [メニュー設定](/ja/smart/navigation/settings/) 訪問者向けのテーマと色
- [設定フォーム](/ja/recipes/edit/settings-form/) - サイトの他の設定
