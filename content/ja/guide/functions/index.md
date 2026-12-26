---
title: "関数"
description: "読み込み、テキストと言語、操作、画面、ユーザー設定など、ページのスクリプトから使える SIMAI Framework の共通関数を、関数ごとに例を添えて説明します。"
---

# 関数

SIMAI Framework がページのスクリプト向けに提供する関数を扱います。読み込み待ち、要素の生成、ページの言語に応じた日付表示、テキストのコピー、通知、フィード内の閲覧位置の保持などがあります。各ページでは関数の役割、呼び出し方、利用可能になるタイミングを、操作できる例とともに説明します。`window.SF` の名前を階層別に調べるには、[JavaScript API](/ja/guide/connection/js-api/) を参照してください。

## 読み込みと準備完了の確認

Loaderを待つ、コンポーネントをロードし、要素を作成して、自作スマートコンポーネントを書く。

- [Loader の準備完了](/ja/guide/functions/loading/ready/)：`SF.ready`。
- [必要に応じた読み込み](/ja/guide/functions/loading/loader/)：`SF.Loader`。
- [要素の定義を待つ](/ja/guide/functions/loading/when-defined/)：`SF.whenDefined`。
- [要素の作成](/ja/guide/functions/loading/create/)：`SF.create`, `SF.createAsync`。
- [スマートコンポーネント基盤の読み込み](/ja/guide/functions/loading/smart-base/)：`SF.loadSmartBase`, `SF.smartBaseReady`。
- [独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)：`SF.smart`。
- [セットの API](/ja/guide/functions/loading/package/)：`SF.package`。

## テキスト、言語、値

ページの言語で値を出力し、コンポーネントの単語を取得して、外部のHTMLを挿入し、フィールドにマスクを適用します。

- [日付、数値、サイズ](/ja/guide/functions/text/format/)：`SF.format`。
- [ページの言語](/ja/guide/functions/text/language/)：`SF.language`。
- [コンポーネントの文言](/ja/guide/functions/text/page-text/)：`SF.pageLanguage`, `SF.pageText`。
- [外部 HTML の処理](/ja/guide/functions/text/sanitize-html/)：`SF.sanitizeHtml`, `SF.safeHref`。
- [入力マスク](/ja/guide/functions/text/mask/)：`SF.Mask`。

## ページ上の操作

テキストをコピーし、結果を通知し、テーマを変更します。

- [テキストのコピー](/ja/guide/functions/actions/copy-text/)：`SF.copyText`。
- [本文中のコードのコピー](/ja/guide/functions/actions/code-copy/)：`SF.codeCopy`。
- [通知](/ja/guide/functions/actions/notify/)：`SF.notify`, `SF.notifications`。
- [テーマ](/ja/guide/functions/actions/theme/)：`SF.Loader.setTheme`, `SF.Loader.changeTheme`。

## 画面とスクロール

ページの幅を取得し、リーダーバーに位置を維持し、パネルをアンカーに配置します。

- [ブレークポイント](/ja/guide/functions/screen/breakpoints/)：`SF.breakpoints`。
- [閲覧位置の保持](/ja/guide/functions/screen/reading-position/)：`SF.readingPosition`。
- [アンカーへの配置](/ja/guide/functions/screen/position/)：`SF.Position`。
- [デバイスのレイアウトとポインター](/ja/guide/functions/screen/device/)：`SF.device`。
- [長押し](/ja/guide/functions/screen/long-press/)：`SF.longPress`。

## ユーザーの選択

人が選んだビジュアルを記憶し、その人に対してアイコンを選ばせる。

- [表示設定の保存](/ja/guide/functions/person/preferences/)：`SF.Preferences`。
- [選択可能なアイコン](/ja/guide/functions/person/icons/)：`SF.icons`。

## セットの関数

コンポーネントセット（pro、view、chat、mail、editor、effects、chart）は [`SF.package('<セット名>')`](/ja/guide/functions/loading/package/) を通じて関数を提供します。各関数の詳細はセットのドキュメントを参照してください。
