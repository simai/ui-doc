---
title: "アラート"
description: "ページ内にメッセージを表示し続けます。状態、説明、最大 2 個のアクション、閉じるボタンを指定できます。"
---

# アラート

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

操作前の警告、フォームのエラー、検証結果など、利用者が閉じるまでページに残したいメッセージに使います。画面に重ねて短時間だけ結果を示すには[トースト](/ja/smart/feedback/toast/)を使います。

この要素は[アラートの CSS クラス](/ja/components/feedback/alerts/)を使って表示します。静的なマークアップなら CSS クラスだけで実装できます。

## 使用例

:::example {id="smart-components/alert/overview" label="警告と成功の通知" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## マークアップ

ステータスと見出しを指定します。

```html
<sf-alert status="info" heading="アップデートがあります"
  supporting-text="ページを更新する前に変更を保存してください。"></sf-alert>
```

`heading` は要点を短く示し、`supporting-text` は通常の文字サイズで補足します。`supporting-text` スロットにはマークアップを置けるため、説明の末尾にヘルプへのリンクを含められます。

```html
<sf-alert status="warning" heading="メールを配信できませんでした">
  <span slot="supporting-text">宛先をご確認ください。<a href="/help/mail">確認方法を見る</a></span>
</sf-alert>
```

## バリエーション

### ステータス

`status` • 既定値は `neutral` • [属性の一覧](#属性)

メッセージの意味に合った値を `neutral`、`info`、`success`、`warning`、`error` から選びます。状態に応じて色とアイコンが設定されます。

:::example {id="smart-components/alert/status" label="アラートのステータス"}
:::

### 外観

`appearance` • 既定値は `default` • [属性の一覧](#属性)

`default` は背景と枠、`outlined` は枠だけで周囲と区別します。コンテナ自体に枠がある場合は、背景だけを塗る `flat` が使えます。

:::example {id="smart-components/alert/appearance" label="アラートの外観"}
:::

### 構成

`icon`、`action-text`、`secondary-action-text` • [属性の一覧](#属性)

見出しだけが必須です。`icon` は状態アイコンを置き換え、`icon="none"` で非表示にします。`action-text` で主要なボタン、`secondary-action-text` で副次的なボタン、`closable` で閉じるボタンを表示します。

:::example {id="smart-components/alert/composition" label="アラートの構成要素"}
:::

### アクションの位置

`actions-layout` • 既定値は `auto` • [属性の一覧](#属性)

`auto` では幅に余裕があるとボタンがテキストの横に並び、狭くなると下に移ります。長い説明と 2 個のボタンを置く場合など、常にテキストの下に表示するには `actions-layout="under"` にします。最後のボタンの下には、状態アイコンの上と同じ余白が付きます。

本文内のリンクは「詳しく見る」などのヘルプへのリンク一つにとどめます。それ以外の操作にはボタンを使います。

:::example {id="smart-components/alert/actions-layout" label="テキストの横と下にボタンを配置"}
:::

## 動作

### アクション

`action` と `secondary-action` は各ボタンの識別子で、既定値は `action` と `secondary` です。押すと `sf-alert-action` がバブリングし、`event.detail.action` にその値が入ります。アラートは表示されたままになり、操作はアプリケーションで処理します。

### 閉じる操作

閉じるときは `sf-alert-close` を発行します。`event.detail.reason` はボタンなら `close`、スクリプトからの `close()` なら `api` です。`preventDefault()` でメッセージを残せます。それ以外は退出アニメーションの後に削除します。システムで動きを減らす設定を有効にしていれば、すぐに削除します。

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` はアクションの値、`detail`、イベントをハンドラーに渡します。`onClose(handler)` は `detail` とイベントを渡します。

:::example {id="smart-components/alert/actions" label="アクションと閉じる操作" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### スクリプトで作成する

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: '保存できませんでした',
  supportingText: '接続を確認してから、もう一度お試しください。',
  role: 'alert',
});
form.prepend(alert);
```

## アクセシビリティ

- 初期表示から存在するメッセージは通常のテキストとして読めるため、ライブリージョンは不要です。操作後に追加するメッセージには `role="status"`、緊急のエラーには `role="alert"` を付けると、スクリーンリーダーが通知します。
- アイコンは装飾です。色だけに頼らず、`heading` に何が起きたのかを記述します。
- アクションと閉じる操作には、通常の `Tab` 順序に従うネイティブボタンを使います。閉じるボタンの既定名はロシア語以外では “Close alert” になるため、日本語では `close-label="メッセージを閉じる"` のように指定できます。
- アラート内にフォーカスがある状態で閉じるときは、メッセージの対象だった入力欄などへフォーカスを戻してください。コンポーネントは自動で移動しません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `status` | 文字列 | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | メッセージの意味に対応する色を選びます。`clear` は `neutral`、`danger` は `error` としても受け付けます。 |
| `appearance` | 文字列 | `default` | `default`, `outlined`, `flat` | `default` は枠と状態色の背景、`outlined` は枠だけ、`flat` は枠のない状態色の背景とカードの影を使います。 |
| `icon` | 文字列 | 空 | — | 状態アイコンを置き換えます。`none` で非表示にします。 |
| `heading` | 文字列 | 空 | — | メッセージの見出し。 |
| `supporting-text` | 文字列 | 空 | — | 標準の文字サイズで表示する補足説明。 |
| `action-text` | 文字列 | 空 | — | 任意の主要アクションのボタンに表示するラベル。 |
| `action` | 文字列 | `action` | — | `sf-alert-action` に渡す主要アクションの識別子。 |
| `secondary-action-text` | 文字列 | 空 | — | 任意の副次アクションのボタンに表示するラベル。 |
| `secondary-action` | 文字列 | `secondary` | — | `sf-alert-action` に渡す副次アクションの識別子。 |
| `actions-layout` | 文字列 | `auto` | `auto`, `under` | `auto` は幅が十分ならテキストの横、狭い場合は下に配置します。`under` は長い説明に適し、常に下に配置します。そのほかの値は `auto` として扱います。 |
| `closable` | 真偽値 | 偽 | — | 名前を持つ閉じるボタンを表示します。 |
| `close-label` | 文字列 | — | — | 閉じる操作のアクセシブルな名前。省略時は既定の翻訳を使います（英語では “Close alert”）。 |
| `aria-label` | 文字列 | 空 | — | アクセシブルな名前。 |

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
| `onAction(handler: function, options?: object\|boolean)` | オブジェクト | `sf-alert-action` に `(action, detail, event)` を受け取るハンドラーを登録し、要素を返します。 |
| `onClose(handler: function, options?: object\|boolean)` | オブジェクト | `sf-alert-close` に `(detail, event)` を受け取るハンドラーを登録し、要素を返します。 |
| `dismiss()` | オブジェクト | `close()` の旧名です。`sf-alert-close` を発行し、キャンセルされなければ退出アニメーションの後に要素を DOM から削除します。動きを減らす設定ならすぐに削除します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | 通知内で `[data-action]` または `[data-alert-action]` のボタンを実行したとき。バブリングし、`composed: true` です。キャンセルできず、通知は残ります。 |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | 閉じるボタンまたは `dismiss()`、`close()` の呼び出しで発行します。バブリングし、`composed: true` です。キャンセルされなければ通知を削除します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-alert>`、契約 `smart.alert`、バージョン `1.5.5` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ステータスメッセージとして読み上げられます。名前は自動設定され、操作には `Tab` で移動できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert` |

## 関連項目

- [アラートの CSS クラス](/ja/components/feedback/alerts/) — CSS クラスで通知を表示。
- [トースト](/ja/smart/feedback/toast/) — 一時的なメッセージを画面に重ねて表示。
- 実装例：[カードから選択](/ja/recipes/find/choice-cards/)、[フォーム付きダイアログ](/ja/recipes/edit/dialog-form/)、[ブランドカラーとテーマ](/ja/recipes/edit/brand-theme/)、[フォームの保存とエラー](/ja/recipes/edit/save-and-errors/)、[注文や申請の状態](/ja/recipes/progress/order-status/)
