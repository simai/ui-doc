---
title: "フォームを含むダイアログ"
description: "ダイアログで二、三項目を編集し、各入力欄にエラーを表示します。ページを離れずに保存し、未保存の変更がある状態で閉じるときだけ確認します。"
---

# フォームを含むダイアログ

一覧を離れず、ダイアログの二、三個の入力欄を編集して保存します。エラーは該当する欄に表示し、保存中はサーバーからの応答を待ちます。誤って Escape を押しても入力内容が失われないよう、閉じる前に確認します。

## 使用例

「新しいページ」をクリックし、すぐに「ページを作成」をクリックすると、「タイトル」の欄にエラーが表示され、カーソルがそこに移動します。「アドレス」の欄にスペースを入力すると、エラーが2つ表示され、入力欄の上にリンクを含む概要が表示されます。「入力」を開始し、「Esc」キーを押すと、保存せずに閉じるかどうかを尋ねるウィンドウが表示されます。「サーバーがエラーで応答する」を有効にすると、保存時にエラーが表示されます。

:::example {id="recipes/dialog-form/overview" label="新しいページ" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 一覧を離れずに一～五項目を入力して、レコードを作成・改名する | このレシピ |
| 六項目以上ある、またはタブやセクションが必要 | [設定フォーム](/ja/recipes/edit/settings-form/)のような専用ページか、横から開く[ドロワー](/ja/smart/overlays/drawer/) |
| 入力欄なしで「はい／いいえ」を尋ねる | 確認ダイアログか[確認コンポーネント](/ja/smart/actions/confirm/) |
| 一覧の一行で一つの値を変更する | [リスト](/ja/smart/content/list/)の行内で直接編集 |

## 状態

すべての状態を一度に比較できるよう、この例ではダイアログをページ内に並べています。実際の製品ではページに重ねて表示します。

:::example {id="recipes/dialog-form/states" label="窓の状態" preview=sandbox}
:::

ダイアログに入れる入力欄は五つまでが目安です。

## スマートフォンでの表示

使用例を全画面で開き、幅を狭くしてください。下部の二つのボタンは横幅を等分し、主ボタンを先頭に置きます。入力欄が一つならダイアログをページに重ね、四つあれば画面全体を使います。

:::example {id="recipes/dialog-form/phone" label="電話の窓" preview=sandbox}
:::

## 表示密度

アプリケーション全体で、インターフェースはコンパクトに設計されています。操作バー、入力欄、ボタンは、すべて近い位置に配置され、ボタン同士の配置も密になります。

:::example {id="recipes/dialog-form/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- ウィンドウのタイトルには、操作と対象が表示されます：「新しいページ」、「セクションの変更」。
- 主なボタンは、同じ操作を繰り返します。「ページを作成」、「保存」—「OK」ではありません。
- エラー文には次の操作を示します。「ページ名を入力してください」「半角英数字とハイフンのみ使用できます」などです。
- 概要には「2 項目を修正してください」のように件数を示し、各リンクから入力欄に移動できるようにします。
- 通信エラー時は「サーバーから応答がありません。入力内容は保持されています。もう一度『ページを作成』を押してください」と案内します。
- 閉じる時の確認：「保存せずに閉じる？」「保存しない」と「編集を続ける」という回答。
- ダイアログには常時「未保存の変更があります」と表示する必要はありません。変更の破棄は閉じる時の確認で防ぎます。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| ダイアログ | [モーダル](/ja/smart/overlays/modal/) | `heading` に操作名、`initial-focus="first"` を指定。入力中に背景を押しても閉じないよう `close-on-overlay="false"` とします。 |
| エラーの概要 | [アラート](/ja/smart/feedback/alert/) | エラーが二件以上なら `status="error"` で各欄へのリンクを表示し、`tabindex="-1"` のラッパーにフォーカスします。 |
| 入力欄 | [テキスト入力](/ja/smart/forms/inputs/)、[ドロップダウン](/ja/smart/navigation/dropdown/)、[チェックボックス](/ja/smart/forms/checkbox/) | 一列に並べ、ラベルは欄の上。必須欄には `required` と `error-message` を指定します。 |
| 操作 | [ボタン](/ja/smart/actions/buttons/) | 先頭の主ボタンに `native-type="submit"` と `form`、末尾の「キャンセル」に `appearance="ghost"` と `scheme="on-surface"` を指定。間隔は `gap-1/3`。 |
| 保存中 | [ボタン](/ja/smart/actions/buttons/) | 主ボタンは `loading`、各欄は `readonly`。キャンセルもダイアログを閉じる操作も無効にします。 |
| 保存せずに閉じる確認 | [モーダル](/ja/smart/overlays/modal/) | 未保存なら `sf-modal-close` で `preventDefault()` を呼び、`size="question"` の別ダイアログを開きます。「保存しない」は `status="danger"` で先頭に、初期フォーカスは「編集を続ける」に置きます。 |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. 「Tab」で「新しいページ」へ移動し、「Enter」キーを押すと、ウィンドウが開く。カーソルは「タイトル」にフォーカスし、ウィンドウからフォーカスが外れない。
2. フォーカスの順序は、入力欄 →「ページを作成」→「キャンセル」→ 閉じるボタンです。
3. 入力欄に誤りがあると、その入力欄にフォーカスが当てられます。2つ以上の誤りがある場合は、エラーメッセージが表示され、そのリンクは該当の入力欄に繋がります。
4. Escape を押すと閉じます。未保存の変更がある場合は確認ダイアログを開き、「編集を続ける」にフォーカスします。閉じた後は元の起動ボタンにフォーカスを戻します。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| ダイアログ | 「新しいページ、ダイアログ」 | `heading` |
| 閉じるボタン | 「閉じる」 | ウィンドウ、ページの言語 |
| エラーのある欄 | 「名前、必須、無効な値、ページ名を入力してください」 | `required`、`invalid`、`error-message` |
| 保存 | 「ページを作成、処理中」 | `loading` |
| 結果 | 「ページを作成しました」 | ページ内の `role="status"` |

## 実装のポイント

:::example {id="recipes/dialog-form/do-dont" label="実装のポイント" preview=sandbox}
:::

- 入力エラーがあっても主ボタンを無効にしません。送信時に問題を説明し、修正する欄に移動できるようにします。
- 背景を押してもダイアログを閉じないようにします。誤操作で入力内容を失わないためです。
- エラーは、そのフィールドに発生します。フィールド上部の概要は、2つのエラーが発生した場合に表示され、それらへのリンクを表示します。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「窓口「形」 ui-1ed6b6c9a040.
ルール:
1. sf-modal に操作を示す heading、initial-focus="first"、close-on-overlay="false" を指定。入力欄は五つまで、一列に並べ、欄の上にラベルを置く。
2. <form slot="content" novalidate> と、フッターの sf-button native-type="submit" form="<フォームのID>" を関連付ける。一行入力では Enter でも送信できるようにする。
3. 主ボタンを先頭、「キャンセル」（appearance="ghost" scheme="on-surface"）を末尾に置く。間隔は gap-1/3。レコード自体の操作（「商品を削除」など）は反対端に置く。
4. エラーは invalid と error-message で示す。一件ならその欄、二件以上なら欄へのリンクを持つ sf-alert status="error" のラッパー（tabindex="-1"）にフォーカスする。主ボタンは有効のまま。
5. 保存中は主ボタンを loading、各欄を readonly、「キャンセル」を disabled にし、sf-modal-close を取り消す。サーバーエラーは sf-alert status="error" で欄の上に示し、入力値を保持する。
6. 未保存なら unsaved を設定し、sf-modal-close の preventDefault() 後に size="question" の確認を開く。「保存しない」は先頭で status="danger"、初期フォーカスは「編集を続ける」（data-sf-safe、initial-focus="safe"）。
7. ダイアログ内に未保存の通知を常時表示しない。 -->
<sf-modal id="new-page" heading="新しいページ" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="名前" required error-message="ページ名を入力"></sf-input>
    <sf-input name="slug" label="アドレス" hint="こんな感じになる。: shop.example.ru/catalog/住所"></sf-input>
    <sf-dropdown name="parent" label="セクション" options='[{"text":"カタログ","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="サイトメニューに表示"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="ページを作成" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="キャンセル" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="保存なしで閉じる?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">新しいページの名前と住所が消えていく。.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="保存しない" status="danger"></sf-button>
    <sf-button text="進む方向" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | 新しいページ、新しいカタログセクション、改名 |
| SIMAI Pro | フォルダーの作成、レコードのプロパティ |
| ポータル simai.io | 新しいサイト、プロジェクトへの招待状 |

## 留意点

入力欄、エラー時のフォーカス、保存せずに閉じる確認を組み合わせるのはページ側の役割です。実装は上の使用例を参照してください。

## 関連項目

- [ウィンドウ](/ja/smart/overlays/modal/) すべての窓の設定
- [設定フォーム](/ja/recipes/edit/settings-form/) — 入力欄が五つを超える場合
- [削除](/ja/recipes/remove/delete/) — 影響の大きな操作の確認
