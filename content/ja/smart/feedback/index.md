---
title: "通知と状態表示"
description: "メッセージ、状態、進捗、待機、補足説明、空の画面を伝えるコンポーネントを用途別に紹介します。"
profile: reference
---

# 通知と状態表示

起きたことや進行中の処理を知らせるコンポーネントです。伝える内容と、どの程度目立たせる必要があるかで選びます。

| 用途 | 選ぶコンポーネント |
|:---|:---|
| ページ本文内のメッセージ | [アラート](/ja/smart/feedback/alert/) |
| ページ全体に関わる重要なお知らせ | [通知バー](/ja/smart/feedback/alert-bar/) |
| 対応が必要な問題の一覧 | [要対応リスト](/ja/smart/feedback/list-attention/) |
| 完了後に自動で消える短い通知 | [トースト通知](/ja/smart/feedback/toast/) |
| 対象に添える状態や件数 | [バッジ](/ja/smart/feedback/badges/) |
| 完了割合が分かる処理 | [プログレスバー](/ja/smart/feedback/progress-bar/)、[プログレスリング](/ja/smart/feedback/progress-ring/)、[進捗スケール](/ja/smart/feedback/progress-scale/) |
| ステップがある長時間の処理 | [実行状況](/ja/smart/feedback/progress-run/) |
| データの読み込み待ち | [スケルトン](/ja/smart/feedback/skeleton/)。表示する形が決まっていなければ [スピナー](/ja/smart/feedback/spinner/) |
| 要素の短い補足説明 | [ツールチップ](/ja/smart/feedback/tooltip/)。「?」ボタンから開く場合は [ヘルプマーク](/ja/smart/feedback/help-mark/) |
| 空のリストや画面 | [空の状態](/ja/smart/feedback/empty-state/) |

## このセクションのコンポーネント

- [アラート](/ja/smart/feedback/alert/) — 状態とメッセージをページ内に表示し続けます。最大二つの操作と閉じるボタンを配置できます。
- [通知バー](/ja/smart/feedback/alert-bar/) — エラー、警告、お知らせなど、すぐに注意を向けてほしい内容をヘッダーの上に全幅で表示します。
- [要対応リスト](/ja/smart/feedback/list-attention/) — 人による対応が必要な問題を重要度順に表示し、それぞれに一つの操作を添えます。
- [トースト通知](/ja/smart/feedback/toast/) — ユーザーの作業を中断することなく、画面に重ねて操作結果を短く伝えます。
- [バッジ](/ja/smart/feedback/badges/) — 対象の横に状態、カテゴリー、バージョン、数値などの短いラベルを表示します。ラベル自体は操作しません。
- [プログレスバー](/ja/smart/feedback/progress-bar/) — 完了割合が分かる処理の進捗を、0～100% の連続したバーで示します。
- [プログレスリング](/ja/smart/feedback/progress-ring/) — 操作部品ほどの大きさのリングで完了割合を示します。パネル内、リスト行、アバターの周囲などに配置できます。
- [進捗スケール](/ja/smart/feedback/progress-scale/) — 進捗を目盛りで示します。割合には10区分、レベル表示には2～10区分を使います。
- [実行状況](/ja/smart/feedback/progress-run/) — 長時間のタスクについて、各ステップの状態と時刻、出力、結果を表示し、中止や再実行を受け付けます。
- [スケルトン](/ja/smart/feedback/skeleton/) — データの読み込み中、後から表示する内容に合わせた形で領域を確保します。
- [スピナー](/ja/smart/feedback/spinner/) — 所要時間が分からない待機状態を、回転する円弧とラベルで表します。
- [ツールチップ](/ja/smart/feedback/tooltip/) — 表示のタイミングを自身で制御するコンポーネントに、短いテキスト、補足説明、吹き出しの矢印を提供します。
- [ヘルプマーク](/ja/smart/feedback/help-mark/) — ラベルの横の「?」を押すと短い説明が開きます。タッチ操作に対応し、説明内にリンクも配置できます。
- [空の状態](/ja/smart/feedback/empty-state/) — リスト、パネル、ページに内容がない理由を示します。未登録、該当なし、権限不足、エラーなどを区別できます。
