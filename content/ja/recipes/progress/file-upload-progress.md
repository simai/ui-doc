---
title: "進捗を表示するファイルアップロード"
description: "ファイルごとの進捗、エラー時の再試行、多数のアップロードを、作業を妨げない画面隅のパネルに表示します。"
---

# 進捗を表示するファイルアップロード

ニュース、ファイル一覧、チャットメッセージ、メールなどに文書や写真を添付します。各ファイルに進捗を表示し、失敗したファイルは理由を示して再試行できるようにします。10 ファイルを超える場合や 30 秒以上かかる場合は、画面隅の一つのパネルにまとめます。アップロード中も作業を続けられます。

## 使用例

選択してください：何が起こっているのか、または独自のファイルをアップロードしてください。それらは勝手に読み込まれます。10個以上のファイルや30秒以上の長さのファイルは、見過ごされます。

:::example {id="recipes/file-upload-progress/overview" label="ニュースへの文書" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| レコード、メール、メッセージにファイルを添付する | このレシピ |
| 10 ファイル以下で 30 秒未満のアップロード | 各ファイルの行に進捗を表示 |
| 10 ファイルを超えるか 30 秒を超える | 画面隅のパネルに進捗をまとめる |
| レコードの画像を一枚だけ選ぶ | 単一画像の入力欄 |
| サーバーで解析するインポート（テーブルやサイトのアーカイブなど） | [長時間の処理](/ja/recipes/progress/long-job/) |
| 同期など、利用者の操作なしに実行する転送 | 通知バーまたは通知センター |

## 状態

:::example {id="recipes/file-upload-progress/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

携帯電話でファイルの移動は、選択のみでできません。「ファイルを選択」という画面が残ります。画面の隅にあるアイコンが、ほぼ画面の全幅にわたって、下部にパネルとして表示されます。フルスクリーンの例を開き、携帯電話の幅を選択してください。

:::example {id="recipes/file-upload-progress/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面のファイル欄において、表示密度が `data-sf-density="compact"` に設定すると、画面の領域、行、およびバーのサイズが縮小されます。

:::example {id="recipes/file-upload-progress/density" label="表示密度" preview=sandbox}
:::

## 文言

| 事件 | 表示方法 | いいえ |
|:---|:---|:---|
| 非対応の形式 | 「見積.zip は追加できません。PDF、DOCX、XLSX、JPG、PNG を選択してください」 | 「ファイル形式が無効です」 |
| 容量の上限超過 | 「動画.mov は 340 MB です。上限は 20 MB です」 | 「ファイルが大きすぎます」 |
| 転送失敗 | 「62% で接続が切れました」＋「再試行」 | 「アップロードエラー（ERR_NETWORK）」 |
| 一括アップロードの結果 | 「48 件中 46 件をアップロードしました。2 件に失敗しました」 | 「エラーありで完了」 |

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 対応形式を示すドロップ領域 | [ファイルアップロード](/ja/smart/forms/file-upload/) | `formats`、`accept`、`max-size`、`multiple` |
| ファイルの種類、名前、サイズ、進捗 | [ファイルアップロード](/ja/smart/forms/file-upload/) | `items[]` に `state: 'process'`、`progress` |
| 選択時の不適合と転送中の失敗 | [ファイルアップロード](/ja/smart/forms/file-upload/) | 前者は `sf-file-upload-rejected` で欄の下に案内。後者は `state: 'error'`、`errorMessage`、`retryText` で行内に理由と再試行を表示 |
| 画面隅の一括進捗パネル | [処理の進捗](/ja/smart/feedback/progress-run/) | `look="notice"`、`total`、`value`、`remaining`、`cancelable`、`minimizable`。配置はページ側で指定 |
| パネルにまとめる条件 | ページ | 10 ファイルを超えるか、見込み時間が 30 秒を超える場合 |
| メッセージの添付ファイル | [進捗リング](/ja/smart/feedback/progress-ring/) | ファイル名の横に `size="1/3"`、`value`、`label` を指定 |
| 一括アップロードの完了 | [`SF.notify`](/ja/guide/functions/actions/notify/) | 成功は `status: 'success'`。エラーを含む結果は閉じるまでパネルに残す |

## アクセシビリティ

- ドロップ領域に名前と対応形式を示したファイル選択ボタンを置きます。Enter や Space でファイル選択を開けます。
- 各行でファイル名、サイズ、進捗をまとめて読み上げます。プログレスバーには値を設定します。
- 行のエラーはテキストで示し、「再試行」ボタンにも対象のファイル名を含めます。
- 画面隅のパネルにフォーカスを奪わせません。完了時に「48 ファイルをアップロードしました」と通知します。
- キーボードでは、ドロップ領域→ファイル行の削除・再試行→画面隅のパネルの折りたたみ・キャンセルの順に操作します。

## 実装のポイント

- 理由：ファイルの行にあります。「banner.jpg: 62% で接続が切断されました」と「再試行」が隣接しており、「読み込みエラー」のような一般的なエラーメッセージではありません。
- 大量のファイルや30秒以上の場合、隅の1つのパネルを使用し、48行の形式ではなくなります。
- 成功通知は少し経つと自動で消えます。エラーを含む結果は利用者が閉じるまで残します。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「進捗を表示するファイルアップロード」。リリース ui-1ed6b6c9a040。
実装のルール：
1. sf-file-upload multiple に formats、accept、max-size を指定する。各行は items[] {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: '再試行'}。
2. アップロードはページの uploader またはサーバーが処理する。失敗した行に「62% で接続が切れました」のような理由を示し、sf-file-upload-retry で再試行する。
3. 10 ファイルを超えるか見込み時間が 30 秒を超える場合は、個別の行を画面隅の sf-progress-run look="notice" にまとめる。total、value、remaining、cancelable、minimizable を設定し、一部失敗なら run-state="partial"、result-text、errors、retryable を渡す。
4. 全件成功時は SF.notify({status: 'success', title: 'アップロードしました'}) を表示する。
5. メッセージの添付ファイルには、ファイル名の隣に sf-progress-ring size="1/3" を置く。 -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="ファイルを選択してください" text="または、ここにドラッグしておきましょう"
  formats="PDF, DOCX, XLSX, JPG または PNG, まで 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="写真のアップロード" unit="ファイル" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'ファイルがアップロード'}));
</script>
```

## 使用箇所

- レコードと「ファイル」セクションはLarenaにあります。
- SIMAI Pro チャットでは、メッセージの添付ファイルの隣に進捗リングを表示します。
- メールの添付ファイル。

## 留意点

ファイル内の行が角に収まらない場合：これは、例示されているように、ページが適切に調整されます。

## 関連項目

- [ファイルのアップロード](/ja/smart/forms/file-upload/) コンポーネント
- [時間のかかる処理](/ja/recipes/progress/long-job/) 輸入とサーバーの他の作業
- [ページの初回描画](/ja/recipes/progress/first-paint/)
