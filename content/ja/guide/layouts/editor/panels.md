---
title: "プロパティパネルと入力欄"
description: "ブロックライブラリと選択したノードのプロパティは、キャンバスを覆わないパネルに配置できます。"
---

# プロパティパネルと入力欄

この章は、エディタの固定された側面パネルおよび選択されたノードのプロパティフィールドについて説明しています。

## サイドパネル

選択されたノードのブロックやプロパティをパネルで管理するのは、ホルストを閉じないことで便利です。このために `<sf-drawer>` には `docked` モードがあります。パネルは暗黒化せずフォーカスを保持せず、ページ上の領域として機能し、属性 `data-sf-drawer-dock-host` を持つコンテナーには開いているパネルの幅分のマージンが自動で適用されます。

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="ブロック">
  <sf-sortable group="blocks" mode="copy" label="ブロックライブラリ">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="プロパティ">…</sf-drawer>
```

パネルの動作：

- 左・右のパネルは同時に開きます。それぞれの側面に対して、インデントは独立して計算されます。
- 狭い画面ではページが狭まらず、パネルがページを覆います。
- エスケープは、すでにインラインエディタで処理またはドラッグアンドドロップで処理された場合、パネルが閉じない。
- エディタのヘッダーの高さは変数 `--sf-drawer-dock-block-start` で設定されます。

固定されたパネルは、作業者がホルストと設定の間を長時間切り替えなければならない場所に適しています。短時間の確認や設定後、元のページに戻る必要がある場合は、モーダルウィンドウ `<sf-modal>` または通常のモーダル・ドロワーを使用してください。参考: [サイドパネル](/ja/smart/overlays/drawer/)

## ノードのプロパティフィールド

プロパティパネルは、各タイプごとに手動で構築するのではなく、**エディターマニフェスト**（`simai.composition.editor-manifest`）を使用します。これは、ユーザーが変更できるフィールドを記述したものです。フィールドがどこに書き込まれるか（`props`、`data`、または`presentation`）、フィールドの種類、制限やオプション、デフォルト値、およびサインキーなどの情報を含みます。

フィールドの種類は固定されています： `choice`（リストから選択）、 `integer`（整数）、 `text`（文字列）および `toggle`（スイッチ）。たとえば、セクションにはプリセットの選択フィールド `surface` または `contrast` があり、カラムにはカラム数（1〜12）があり、ヘッダーにはレベル（1〜6）があります。

エディタのマニフェストは、RecipeもDocumentも変更しません。その中にある権限のヒントは、製品リポジトリでの検索用の名前だけです。これらの名前に基づいてFrameworkは何らの許可も禁止も行いません。トランスレーション、権限、ドラフト、保存、公開は製品が担当します。スクリプトを使わずにフィールドを描画する場合、サーバー側の代替手段（`renderFieldFallback`）や送信されたフォームの解析（`parseFieldSubmission`）が利用可能です。
