---
title: "テーマ"
description: "ライトテーマとダークテーマを切り替えます。システム設定に合わせることもできます。"
profile: reference
---

# テーマ

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

テーマはインターフェイス全体の明るい還是暗い外観を設定します。保存されていない選択の場合は、フレームワークがユーザーのシステム設定に従います。テーマボタンを使用して、明確にスケジュールを選択できます。

## サンプル

:::example {id="components/theme/overview" label="ダークテーマボタン" preview=sandbox}
:::

このサイトではドキュメント設定パネルがテーマを管理していますので、プレビューのボタンはマーキングを表示し、テーマの切り替えを行いません。通常のページでは、ロード後にすぐにボタンが動作します。追加のコードは必要ありません。

## マークアップ

上記の例は、最小限の構成を示しています：クラス `sf-theme-button` で背景のないアイコンボタンで、値は空です。Framework が名前、アイコン、およびヒントを自動で設定します。

- クラス `sf-theme-button` を、Framework のボタン（通常のボタンまたはアイコンボタン）に追加できます。独自の外観は存在しません。
- `data-theme` のないボタンは `<sf-button-icon theme-cycle>` と同じくライトとダークを切り替えます。アイコンは現在のテーマを表し、ダークでは月、ライトでは太陽になります。アクセシブルな名前は「テーマ：ダーク」のように現在のテーマを示し、ヒントでは「テーマ：ダーク。押すとライトに切り替え」のように操作結果も伝えます。押下状態は使いません。Framework は起動時とテーマ変更時にアイコン、名前、ヒントを更新します。対象は空のアイコンとこの 2 種類だけなので、独自アイコンは保持されます。
- `data-theme="system"`、`"light"`、または`"dark"`のボタンをクリックすると、このモードが選択されます。
- テーマのフレームワークは、要素 `html` に `theme-light` または `theme-dark` のクラスで定義されます。コンポーネントおよびユーティリティの色はこれに従います。

## バリエーション

### モードの選択

テーマを明示的に選ぶ場合は[セグメント切り替え](/ja/smart/actions/segmented/) `<sf-segmented theme-switch>` を使います。システム設定、ライト、ダークから選べ、ボタンと同じ高さのトラック上で現在の選択が強調されます。クラスで組む場合は `data-theme` 付きの `sf-theme-button` を 8 px 間隔（`gap-1/3`）で並べます。現在のモードと値が一致するボタンが選択され、明示的な選択がない場合は `system` です。単に明暗を切り替えるヘッダーには `data-theme` のない単独ボタンを、システム設定に戻す操作も必要なヘッダーや設定ページにはモード選択を使用します。

:::example {id="components/theme/preferences" label="モードの選択" preview=sandbox}
:::

## 使い方

### プロフィールの設定でテーマを選択します

3つのボタン（アイコンとテキスト付き） `sf-theme-button` は、スペースが十分な場合に、1つのボタンよりも分かりやすいです。このように「システム内の状態に戻す」ことが可能になります。例では選択されたテーマが表示されています。このサイトは自らテーマを保持しています（`SF_BOOT_CONFIG.theme = false`）ため、例ではそのテーマ選択をカードに適用しています。SIMAI Frameworkのページでは、ページ全体のテーマが変更されますので、例のコードは必要ありません。

:::example {id="components/theme/settings-card" label="設定におけるテーマ"}
:::

どこに何を配置するか：テーマが重要でないときは、1つのボタンをヘッダーに配置する。システムテーマに戻る機能が必要なときは、[セグメント型スイッチ](/ja/smart/actions/segmented/) と `theme-switch` をヘッダーに配置する。ラベル付きのグループは、設定ページに配置する。

## アクセシビリティ

- テーマの切り替え時に、およびテーマが変更された後、そして追加されたボタンにも、 `data-theme` Framework に `role="radio"` および `aria-checked` を設定します。複数の選択肢から1つを選択するボタンはスイッチではありません。これらのボタンを `role="radiogroup"` および `aria-label`（「テーマの選択」）を含む要素に囲みます。
- `aria-checked` Framework が選択されたボタンに `active` クラスを設定するため、選択されたモードが目で確認できます。
- `data-theme` がなければ、ページの言語に従って「テーマ: 暗い」または「テーマ: 明るい」という名前と、そのクリックによる動作を説明するヒント `title` を持つ。 `aria-pressed` にはそのような情報は存在しない。
- テーマの切り替えでフォーカスが移動しません。

## JavaScript

`SF.Loader.setTheme(preference)` は `system`、`light`、`dark` を受け付け、それ以外の値には `false` を返します。明示的な選択は Cookie `sf-theme` に 30 日間保存されます。パスは `/`、ドメインは未指定のため、同じホストの全ページで共有され、サブドメインには適用されません。`setTheme('system')` は Cookie を削除し、システム設定の変更に再び追従します。`SF.Loader.changeTheme()` は `data-theme` のないボタンと同じように明暗を切り替えます。

テーマの切り替え後、 `window` でイベント `sf-theme-change` が発生し、フィールド `theme`（`light` または `dark` — 現在のテーマ）と `preference`（`system`、`light` または `dark` — 選択されたモード）が `detail` に存在します。

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

ページのテーマが別に設定されている場合、Coreの起動前に `SF_BOOT_CONFIG.theme = false` を設定してください。このとき、フレームワークはテーマクラスを変更せず、保存された選択を読み取りません。

## 関連項目

- [明るいテーマと暗いテーマ](/ja/guide/colour/themes/#テーマ)
- [すべての変数](/ja/guide/colour/all-tokens/)
