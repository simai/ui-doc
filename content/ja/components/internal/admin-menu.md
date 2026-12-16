---
title: "管理者メニューの基盤"
description: "管理画面のサイドナビゲーションに、パネル、メニュー項目、コンパクト表示を組み込めます。"
profile: reference
---

# 管理者メニューの基盤

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

管理画面のサイドナビゲーションです。利用者はアイコン付きのセクションから子パネルを開き、項目名で検索し、メニューを細いアイコン列に折りたためます。画面に収まらない項目にもアクセスできます。検索や設定まで組み込んだ実装にはスマートコンポーネントの[管理者メニュー](/ja/sets/admin/admin-menu/)を、一般的なサイトのナビゲーションには[メニュー](/ja/components/navigation/menu/)を使用してください。

## サンプル

:::example {id="components/admin-menu/overview" label="管理画面のメニュー"}
:::

## マークアップ

最小構成は上のサンプルで確認できます。`<aside class="sf-admin-menu">` にパネル `sf-admin-menu-panel` を置き、その中にヘッダー `sf-admin-menu-head`、検索欄 `sf-admin-menu-search`、セクション `sf-admin-menu-section sf-admin-menu-main`、フッター `sf-admin-menu-bottom` を配置します。

- ルート要素 `sf-admin-menu` にユーティリティ `flex` と `aria-label` を、パネルに `flex flex-col` を指定します。パネルの幅はコンポーネントが設定します。
- ヘッダー `sf-admin-menu-head` の中に `sf-admin-menu-head-container` を置き、アイコンとタイトルを収めます。
- 各セクションは `aria-label` を持つ `<nav>` です。その中にリスト `<ul class="p-0 m-0">` を置き、各項目を `<li class="sf-admin-menu-item-wrap flex flex-col">` で囲みます。
- 項目は `sf-admin-menu-item flex items-cross-center` を指定したリンクまたはボタンです。内部の `sf-admin-menu-item-container` に `sf-icon` と、ラベルを含む `<span>` を置きます。コンテナーの後ろに[バッジ](/ja/components/feedback/badges/)を追加すると件数を表示できます。
- 設定など常にパネル下部に置く項目は、フッター `sf-admin-menu-bottom` に配置します。

## バリエーション

### 子パネル

子パネルには 2 つ目の `sf-admin-menu-panel` を使い、クラス `sf-admin-menu-panel-sub`、セクション `sf-admin-menu-main-sub`、ヘッダー内の戻るボタン `sf-admin-menu-back-button` を追加します。閉じたパネルはメニューの外側にあります。アプリが `open` クラスを付けると開き、外すと閉じます。`button[data-menu="name"]` と `section[data-panel="name"]` に同じ名前を指定して関連付けます。ボタンを押すと、スクリプトがパネルの `inline-end-full` と `inline-end-0` を切り替えます。

:::example {id="components/admin-menu/submenu" label="セクションの子パネル"}
:::

### コンパクト表示

パネルに `small` クラスを付けると、ラベルが隠れてアイコンだけの列になり、ヘッダーは中央に揃います。`data-admin-menu-toggle` 属性を持つボタンで表示を切り替えます。コンパクト表示でも各項目の名前が伝わるよう、`aria-label` を指定してください。

:::example {id="components/admin-menu/compact" label="通常表示とコンパクト表示"}
:::

### 高さを制限したメニュー

メニューの高さが外側のレイアウトで決まる場合は、ルートとパネルに `h-full` を指定します。スクリプトは収まる項目だけを表示し、残りを「展開」にまとめます。「展開」を押すと全項目をスクロールできるようになり、ラベルが「折りたたむ」に変わります。高さを制限しなければ全項目が表示されます。

:::example {id="components/admin-menu/overflow" label="高さを制限したメニュー"}
:::

## 状態

項目にポインターを重ねたり、押したりすると、自動的に強調表示されます。項目に `disabled` クラスまたは属性を付けるとホバー時の強調は止まりますが、淡色にはなりません。利用できない項目はメニューから外す方が分かりやすくなります。

### 現在のセクション

現在のセクションの項目に `active` クラスを付けると背景が強調されます。リンクには `aria-current="page"` も指定してください。

:::example {id="components/admin-menu/state-current" label="現在のセクション"}
:::

## アクセシビリティ

- ルートには `aria-label` を指定した `<aside>` を使い、各セクションには `aria-label` を指定した `<nav>` を使います。
- 現在の項目には `active` クラスと `aria-current="page"` を指定します。
- アイコンには `aria-hidden="true"` を指定します。コンパクト表示では `aria-label` が項目の名前になります。
- 子パネルを開くボタンにはセクション名を、戻るボタンには戻り先の名前を付けます。
- 項目にはネイティブのリンクとボタンを使います。Tab キーで移動し、Enter キーで実行できます。

## JavaScript

スクリプトは自動的に起動し、後から追加したものも含めて各 `.sf-admin-menu` を処理します。スマートコンポーネント `<sf-admin-menu>` 内のルートは処理対象外です。スクリプトは項目と子パネルの関連付け、コンパクト表示の切り替え、高さの変更に伴う表示項目の再計算を行います。イベントは送出しません。

`SF.AdminMenu.init(scope)` は `scope` 内のメニューを初期化します。コンポーネントは `AdminMenu` クラスを登録します。`window` で `sf-loader-init` が発生すると `SF.Loader` が使えます。`SF.Loader.ready('AdminMenu', callback)` はスクリプトの読み込み後に `callback` を呼び出します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-admin-menu` |
| 構成要素 | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-admin-menu`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | 未設定。モディファイアによる設定例：`.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## 関連項目

- [メニュー](/ja/components/navigation/menu/)
- [管理者メニュー（スマートコンポーネント）](/ja/sets/admin/admin-menu/)
