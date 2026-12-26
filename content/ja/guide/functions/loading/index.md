---
title: "読み込みと準備完了の確認"
description: "Loader とスマートコンポーネント基盤の準備完了を待つ方法、必要に応じた読み込み、要素の生成、独自のスマートコンポーネントの実装、セット API の取得を説明します。"
---

# 読み込みと準備完了の確認

フレームワークはページ上に段階的に表示されます。最初にコア部分、次にローダー、その後スマートコンポーネントのベース、そしてそのコンポーネント自身が表示されます。このグループの機能は、必要な部分が存在しているかどうかを確認し、ページにまだ存在しない要素をロードします。

- [Loader の準備完了](/ja/guide/functions/loading/ready/)：Loader の起動完了を待つ方法。
- [必要に応じた読み込み](/ja/guide/functions/loading/loader/)：マークアップにない要素を読み込み、新しく追加した領域を監視する方法。
- [要素の定義を待つ](/ja/guide/functions/loading/when-defined/)：ページ上にすでにあるタグの定義を待つ方法。
- [要素の作成](/ja/guide/functions/loading/create/)：スクリプトからコンポーネント要素を作成する方法。
- [スマートコンポーネント基盤の読み込み](/ja/guide/functions/loading/smart-base/)：スマート要素のないページで基盤を取得する方法。
- [独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)：プロジェクト独自のコンポーネントの基底クラスとテンプレート。
- [セットの API](/ja/guide/functions/loading/package/)：コンポーネントセットが提供する関数。
