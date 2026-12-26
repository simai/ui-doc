---
title: "サイズ、余白、文字、形状"
description: "SIMAI Framework のサイズ、余白、文字サイズと行の高さ、境界線の太さ、角丸、フォーカスリングを解説します。"
---

# サイズ、余白、文字、形状

この章では、サイズ、余白、文字サイズと行の高さ、境界線の太さ、角丸の半径、フォーカスリングを扱います。表示の形や文言に影響する書字方向とページの言語も取り上げます。

**画面ごとに独自の値を決めず、共通のスケールから選びます。** ボタンの高さと入力欄の余白は行の高さから、ブロックの角丸は内側の余白と同じ段階から決まります。基準となる値を変えると、関連する寸法も一緒に変わります。目測で選んだ値は、違和感の理由を言葉にしにくくても画面上では目につきます。

色については[トークン、色、テーマ](/ja/guide/colour/)を、寸法をクラスで指定する方法（`p-4`、`md:gap-2`、`text-3`）は[ユーティリティとレイアウト](/ja/guide/utilities/)を参照してください。コンポーネントへの適用方法は[全コンポーネント共通のサイズスケール](/ja/guide/components/settings/#全コンポーネント共通のサイズスケール)で説明します。

- [スケールと基本単位](/ja/guide/size-and-type/scales/)
- [レスポンシブなサイズ](/ja/guide/size-and-type/adaptive-sizing/)と[縦方向の寸法一覧](/ja/guide/size-and-type/vertical-sizing/)
- [共通のサイズスケール](/ja/guide/size-and-type/size-ladder/)
- [表示密度](/ja/guide/size-and-type/density/)：コンパクトな領域
- [余白](/ja/guide/size-and-type/spacing/)と[余白の値一覧](/ja/guide/size-and-type/spacing-scale/)
- [水平方向の余白](/ja/guide/size-and-type/horizontal-spacing/)：アイコンと文字、入力欄の端、隣接要素とグループ
- [タイポグラフィ](/ja/guide/size-and-type/typography/)と[既定のテキスト](/ja/guide/size-and-type/default-text/)
- [境界線、角丸、高さ](/ja/guide/size-and-type/borders-and-radii/)
- [フォーカス](/ja/guide/size-and-type/focus/)
- [タッチスクリーン](/ja/guide/size-and-type/touch-screens/)：レイアウト、ポインター、ジェスチャー、モバイル用項目、44 px のタップ領域
- [テキストの方向](/ja/guide/size-and-type/directions/)
- [インターフェースの言語](/ja/guide/size-and-type/language/)と[言語ファイルの仕様](/ja/guide/size-and-type/language-file/)：独自言語の追加と文言の上書き
- [寸法の規約と検証](/ja/guide/size-and-type/geometry/)
- [モーション](/ja/guide/size-and-type/motion/)：トランジションの時間とイージング曲線
