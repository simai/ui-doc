---
title: "スマートコンポーネント"
description: "SIMAI Framework のスマートコンポーネント標準 simai.smart-component 1.3.15 と、標準 1.4 の五つのファイルを使うフォルダー構成を説明します。インターフェースの四要素、初期表示、要素が宣言するポート、共通ランタイム、データと規則を持つ複合コンポーネント、マークアップ、サーバーデータ、パートナーのパッケージ、言語、アクセシビリティ、検証を扱います。"
---

# スマートコンポーネント

この章では、単独のスイッチから管理画面全体までを対象に、SIMAI Framework のスマートコンポーネント標準を説明します。要素をページに配置し、組み合わせて画面を作り、データを接続し、独自のコンポーネントを実装する方法を扱います。

> **対象バージョン。** この章は `simai.smart-component` 1.3.15、語彙 `simai.smart-vocabulary` 1.1.5、作成者が五つのファイルを記述するフォルダー標準 1.4 に対応しています。SIMAI Framework のすべてのスマートコンポーネントには標準に従ったマニフェストと初期表示があり、1.4 形式のフォルダーに配置されています。従来の考え方との対応は[以前の構成との比較](/ja/guide/smart-components/comparison/)を参照してください。

## モデルの全体図

どんなスマート・コンポーネントでも、外側だけを見ると、四つの側面を持つ一つの箱です。

:::diagram {engine=mermaid title="スマートコンポーネントの四つの側面：設定と操作は入力、値とイベントは出力です"}
flowchart LR
    settings["設定"] --> box["スマートコンポーネント：部品または複合コンポーネント"]
    actions["操作"] --> box
    box --> values["値"]
    box --> events["イベント"]
:::

- **設定** および **操作** は、そのページまたは親のコレクションが定義し、それに応じて求めます。
- **値** および **イベント** が送出されます：コンポーネントが保持しているものと、それに起きたこと。
- 外部に何もありません。この4つのリストは、ページ、スタジオ、AIを確認します。

現行の主要なブラウザーすべてで利用できる機能を前提とし、特定のエンジンにしかない機能は追加の改善として使います。最低バージョンの一覧は設けていません。詳細は[対応ブラウザー](/ja/guide/smart-components/runtime/#対応ブラウザー)を参照してください。

内部構造には二つの種類があります。**部品**は作成者がコードで実装します。**複合コンポーネント**は複数の部品を組み合わせ、次の三つの考え方で定義します。

| 概念 | 内容 |
|:---|:---|
| **部品** | ロールごとの組み立てにおけるコンポーネント: 「検索」、「一覧」、「ソース」 |
| **データ** | ビルドの名前付き値。それぞれ一つの所有者があります |
| **ルール** | 「いつか → しかしこのときだけ → 実行」 |

部品は互いに直接呼び出しません。データを読み書きし、イベントは規則が処理します。複合コンポーネントは外部からは一つの部品と同じように見えるので、より大きな複合コンポーネントに組み込めます。

## 役割別の読み進め方

| 役割 | ページ |
|:---|:---|
| ページにコンポーネントを配置します | [コンポーネントモデル](/ja/guide/smart-components/model/)、[ページの面](/ja/guide/smart-components/page/)、[スロット](/ja/guide/smart-components/slots/) |
| コンポーネントから画面を構成します | [ビルド](/ja/guide/smart-components/assemblies/)、[適用ルール](/ja/guide/smart-components/rules/)、[サーバーから取得するデータ](/ja/guide/smart-components/data/)、[表示のパーソナライズ](/ja/guide/smart-components/view-preferences/) |
| レコードのプロパティを表示および編集する | [プロパティの型に対応する入力欄](/ja/guide/smart-components/field-renderers/)、[プロパティ型ギャラリー](/ja/guide/smart-components/property-types/) |
| コンポーネントを作成する | [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/)、[読み込みと共通の実行環境](/ja/guide/smart-components/runtime/)、[マークアップとテンプレート](/ja/guide/smart-components/markup/)、[確認項目](/ja/guide/smart-components/quality/)、[作成者向けの規則](/ja/guide/smart-components/authors/) |
| スタディで働くことか、AIと働くことか | [Studio](/ja/guide/smart-components/studio/)、[AI 向けの情報](/ja/guide/smart-components/ai/) |
| パートナーまたはプロジェクトに自社のコンポーネントを提供します | [パートナー用およびプロジェクト用パッケージ](/ja/guide/smart-components/packages/)、[確認項目](/ja/guide/smart-components/quality/) |

## この章のページ

- [コンポーネントモデル](/ja/guide/smart-components/model/)：インターフェースの四要素、型、値、操作と結果、副作用、バージョン。
- [ページでの使い方](/ja/guide/smart-components/page/)：要素のイベントと操作、`data-sf-action` ボタン、キャンセル可能な要求。
- [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/)：開発場所、作成者が編集する五つのファイルと生成物、予約名、マニフェストと保存形式、契約のフィンガープリント、例。
- [マークアップとテンプレート](/ja/guide/smart-components/markup/)：HTML テンプレート、マークアップから参照できる状態、静的マークアップとその引き継ぎ。
- [複合コンポーネント](/ja/guide/smart-components/assemblies/)：データの管理元、派生キー、ロールと接続、部品の表示条件、レコード別のロール、レイアウト、インターフェース、外枠、インスタンススコープ。
- [初回描画と遅延読み込み](/ja/guide/smart-components/first-paint/)：ビルド時の初期表示、スナップショットや実データによるスケルトン、領域の確保、マークアップの引き継ぎ、複合コンポーネントの最初のフレーム、三段階の描画、部品をすぐに、表示時に、または開いたときに起動する方法。
- [読み込みと共通の実行環境](/ja/guide/smart-components/runtime/)：ページ共通のスマート要素ランタイムと ABI、読み込み順、対応ブラウザー。
- [適用ルール](/ja/guide/smart-components/rules/)：トリガー、定義済みのステップ、値の読み取りと条件、ホストの応答待ち、代替分岐、並行実行、ループ防止。
- [サーバーから取得するデータ](/ja/guide/smart-components/data/)：ポート、要素が宣言するポート、初回応答と再検証、データソース、ホストの応答と状態、変更、ストリーム。
- [表示のパーソナライズ](/ja/guide/smart-components/view-preferences/)：ユーザー別の表示設定、キーと値のフィールド、`SF.Preferences`、ホストのストレージ、リセット。
- [スロット](/ja/guide/smart-components/slots/)：コンポーネントに挿入するページの内容、インターフェース付きスロット、レコード別のスロット。
- [フォーム入力欄](/ja/guide/smart-components/forms/)：フォームの値、リセット、検証、フォームとしての複合コンポーネント、継承値。
- [プロパティの型に対応する入力欄](/ja/guide/smart-components/field-renderers/)：`SF.fieldRenderers` を使った、プロパティ型に応じたレコードの閲覧、編集、セル表示。
- [プロパティ型ギャラリー](/ja/guide/smart-components/property-types/)：各プロパティ型の閲覧表示と編集表示。
- [レコード：行とノード](/ja/guide/smart-components/entries/)：レコードの状態、選択、セル内のレコード、大きなリストの表示範囲。
- [ウィンドウとパネル](/ja/guide/smart-components/layers/)：共通のレイヤースタック、フォーカス、閉じる理由、ユーザーへの確認。
- [外観](/ja/guide/smart-components/look/)：設定、テンプレート、独自のコンポーネントによる外観の変更と、公開 CSS 変数の階層。
- [言語](/ja/guide/smart-components/language/)：辞書ファイル、規則のコードと固定リストの文言、言語の優先順位。
- [アクセシビリティ](/ja/guide/smart-components/accessibility/)：アクセシブルネーム、キーと動作、複合コンポーネントの読み上げ。
- [命名と共通用語](/ja/guide/smart-components/names/)：タグ名、動詞、データの語彙、旧名の別名。
- [パートナー用およびプロジェクト用パッケージ](/ja/guide/smart-components/packages/)：独自の接頭辞、公開インターフェース経由の連携、メジャーバージョン別の要素レジストリ。
- [検証](/ja/guide/smart-components/quality/)：ビルド検証、リリース前の管理画面テスト環境、品質プロファイル、CI での検査。
- [作成者向けの規則](/ja/guide/smart-components/authors/)：契約変更後の再生成、外観変更後のスナップショット更新、ファイル変更後のバージョン更新。
- [Studio](/ja/guide/smart-components/studio/)：エディターに表示されるモデルと、情報を保持した読み込み・保存。
- [AI 向けの情報](/ja/guide/smart-components/ai/)：マニフェスト例と部品カタログを含む機械可読な標準の要約と、AI 向けの規則。
- [以前の構成との比較](/ja/guide/smart-components/comparison/)：従来の仕組みと現行標準の対応関係。

## 参照元

- 作成者向けの標準は `simai.smart-component` 1.3.15、五つのファイルを使うフォルダー構成は標準 1.4 です（simai/ui-source の `docs/developer/component-files-1.4-report.md`）。
- 共通ランタイムと要素が宣言するポートの開発者向け資料は、simai/ui-source の `docs/developer/shared-runtime.md` と `docs/developer/early-port.md` です。
- パスポート、概要書およびバージョンの確認： `simai.linkage` 1.0.0.
- 一般的な語彙、動詞および状態: `simai.smart-vocabulary` 1.1.5.
- AI 向けの要約 `simai.smart-component.ai.json` は、標準、語彙、マニフェスト例、配布する部品のインターフェースを集めた `parts-catalogue.json` から `build-ai-summary.mjs` が生成します。

規格の法的文書は英語です。矛盾が生じた場合は、英語版が優先されます。
