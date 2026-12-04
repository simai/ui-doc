---
title: "テキストをコピーする"
description: "SF.copyText はテキストをクリップボードにコピーします。ブラウザーで Clipboard API を使えない場合は代替手段を試します。"
---

# テキストをコピーする

`SF.copyText` セルフをバッファーに保存する — キー、リンク、注文番号。ブラウザが現代的な方法を提供しない場合（ページが保護されていない、埋め込まれたフレーム、ポリシーの禁止）、その場合、代替手段でコピーを行う。その結果は、どの方法でコピーされたか、またはなぜコピーできなかったかを説明する。[コピーボタン](/ja/smart/actions/copy-button/) および [コピークラス](/ja/components/actions/clipboard/) で使用される。

## 呼び出し

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' または 'legacy'
} catch (error) {
  // テキストを選択し、Ctrl+C を押すよう案内
}
```

| パラメーター | 動作 |
|:---|:---|
| `text` | クリップボードにコピーするテキスト。 |
| `{document}` | コピー元となるドキュメント。別のウィンドウの要素に対しては `element.ownerDocument`。 |

約束は値 `'native'`（Clipboard API）または `'legacy'`（隠しフィールドを介したコピー、そのフィールドはすぐに削除される）で実行されます。

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

ボタンは、番号をコピーします。ログでは、その番号がどのようにコピーされたかが記録されています。以下のフィールドに貼り付けて確認してください。

:::example {id="guide/functions/copy-text" label="テキストをコピーする" preview=sandbox log_console=true}
:::

## 個別のケース

- コピーが失敗し、いずれの方法も実行されなかった場合、メッセージ `copy_unsupported` でエラーが発生します。または、ブラウザがコピーを禁止した場合、ブラウザのエラー（`NotAllowedError`、`SecurityError`）が発生します。その場合、テキストをハイライトし、人間が Ctrl+C を押すように指示します。これはコピーボタンが実行する方法です。
- ブラウザは、ユーザーの行動に応じてコピーを許可します: 選択イベントのハンドラーから関数を呼び出してください。
- `SF.Clipboard` 大文字で始まる — コンポーネントのクラスベーススクリプトであり、この関数ではありません。

## 独自のボタンへのフィードバック

`SF.copyFeedback` — 自分のコントロールに対して、コピーボタンと同じ反応をもつ: コピーし、状態を保持し、文字を返すとともに、その文字を自分の要素に描画する。通常のボタンにはこれが必要ない — `data-sf-copy` または `data-sf-copy-target` の属性で十分です（参照: [コピーボタン](/ja/smart/actions/copy-button/#既存のボタンにコピー機能を追加)）。

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending、success または error を経て、2 秒後に idle に戻る
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} または {outcome: 'refused', reason}
});
```

`run()` ブラウザが拒否した場合、そのソースは自動的にハイライトされます。 「ハイライトされました — Ctrl+C（Macでは⌘C）」は `onPhase` に表示されます。 コピー中は、再び `run()` を実行すると `{outcome: 'refused', reason: 'busy'}` が返されます。

## 関連項目

- [コピーボタン](/ja/smart/actions/copy-button/)：「コピーしました」と表示するボタン。
- [本文中のコードのコピー](/ja/guide/functions/actions/code-copy/)：本文中のコードをクリックしてコピーする方法。
