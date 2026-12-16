---
title: "ページの初回描画"
description: "初回描画でページの形を示します。メニューはサーバーで出力し、一覧とタイルには同じ寸法のスケルトンを置き、実行中のボタンにはその状態を表示します。"
---

# ページの初回描画

管理画面、メール、チャットの表示時間はネットワークとデータ量で変わります。最初の描画で配置を示し、読み込み後も読んでいた位置が動かないようにします。メニューはサーバーで出力し、一覧やタイルはデータが表示される位置に同じ大きさのスケルトンを置きます。更新を実行したボタンには処理中の状態を表示します。

## 使用例

ネットワーク速度を選択してください。 「ニュース」セクションのダウンロードを繰り返す例を表示します。 メニューは、最初の画面から、リストとタイルなどの要素をスムーズに置き換えます。「更新」ボタンで動作を表示します。

:::example {id="recipes/first-paint/overview" label="ニュース" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 行、タイル、カードなど、読み込み後の形が決まっている | 同じ位置に同じ形のスケルトンを置く |
| 読み込みに 0.3 秒以上かかる場合がある | 初回描画からスケルトンを表示 |
| データが順次届く | 届いた部分から該当するスケルトンを置き換える |
| メニューとヘッダーをサーバーで出力できる | 初回描画で本物を表示。スケルトンは不要 |
| ボタンで処理を開始する | ボタン自体に `loading` を指定 |
| ファイルアイコンや「ファイルを準備中」など、完成形を表しにくい小さな領域 | 説明付きのスピナー |

ページ全体、またはセクションにスピンナーが表示されると、ページレイアウトが見えなくなり、読み込み後に画面が勝手に動き、どれくらいの時間待つべきかわかりません。

## 状態

:::example {id="recipes/first-paint/states" label="状態" preview=sandbox}
:::

読み込みが 10 秒を超えたら、スケルトンの下に状況を示します。例：「12,400 件を読み込んでいます。約 1 分かかります」。

## スマートフォンでの表示

メニューはボタンに統合され、リストは画面の全幅を占めます。基本的な構造は同じです。例を全画面表示し、携帯電話の幅を選択してください。

:::example {id="recipes/first-paint/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面のコンパクト表示では、スケルトンの各行も実際のデータ行と同じ高さに縮めます。

:::example {id="recipes/first-paint/density" label="表示密度" preview=sandbox}
:::

## 文言

- スケルトン自体には「読み込み中…」と表示する必要はありません。形で読み込み後の配置を示します。
- スピナーを単独で使う場合は、「ファイルを準備しています…」のような補足を、控えめな色の小さな文字で隣に添えます。
- 10 秒を超えたら、スケルトンの下に処理の内容と所要時間を記します。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| メニュー | [メニュー](/ja/smart/navigation/menu/) | サーバーから初回描画に含める |
| 一覧のスケルトン | [リスト](/ja/smart/content/list/) | 最初は `loading` を指定。データを `items` に渡してから `loading` を解除 |
| タイルと同じ大きさのプレースホルダー | [スケルトン](/ja/smart/feedback/skeleton/) | `kind="rounded"`、`width="100%"`、タイルと同じ `height`（`var(--sf-e1)`） |
| 明滅のアニメーション | [スケルトン](/ja/smart/feedback/skeleton/) | `animation="pulse"`（既定値） |
| 処理中のボタン | [ボタン](/ja/smart/actions/buttons/) | `loading` |
| 狭い領域でのスピナー | [スピナー](/ja/smart/feedback/spinner/) | `size="1/2"` と `label` を設定し、隣に説明を表示 |
| データがない場合とエラー時 | [空の状態](/ja/smart/feedback/empty-state/) | `kind="first-use"`、`kind="error"` |

## アクセシビリティ

- 読み込み中の領域は処理中であることを示し、スケルトン自体はスクリーンリーダーから隠します。
- データが届いたときは自動で読み上げず、フォーカスも移動しません。
- ボタンは処理中であることを伝えます。スピナーには名前付きのステータス領域を使います。
- OS で視差効果やアニメーションを減らす設定が有効な場合は明滅を止めます。

## 実装のポイント

:::example {id="recipes/first-paint/do-dont" label="実装のポイント" preview=sandbox}
:::

- スケルトンは、表示されるデータと同じ行数、同じ高さにします。
- メニューをサーバーからすぐに返せるなら、そのまま表示します。別のリクエストで取得する場合だけ、行の形のスケルトンを使います。
- ボタンから始めた処理は、そのボタンの上で進行中と示します。別の通知やスピナーを追加する必要はありません。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「ページの初回描画」。リリース ui-1ed6b6c9a040。
ルール:
1. メニューとヘッダーはサーバー側で出力し、初回描画に含める。メニューをスケルトンで置き換えない。
2. 一覧は sf-list loading で開始し、取得したデータを items に渡してから loading を解除する。
3. タイルやカードには同じサイズの sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" を配置する。領域には aria-busy="true"、スケルトンには aria-hidden を指定する。
4. ボタンの処理中は sf-button loading を使う。完成形が決まっていない小さな場所にだけ、説明付きの sf-spinner を置く。
5. 10 秒以上待つ場合は、処理内容と所要時間をスケルトンの下に表示する。 -->
<sf-menu label="アドミン画面のセクション" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="ニュース"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## 使用箇所

- Larena の管理画面：セクション、一覧、ダッシュボード。
- SIMAI Pro のメール一覧とチャット一覧。

## 留意点

現在のリストではスケルトンとデータ行の形にずれがあります。アイコンと 2 行目のスペースが一致せず、読み込み後に行の高さが変わります。

## 関連項目

- [スケルトン](/ja/smart/feedback/skeleton/)、[スピナー](/ja/smart/feedback/spinner/)
- [空っぽのセクション](/ja/recipes/progress/empty-state/)
- [進捗を表示するファイルアップロード](/ja/recipes/progress/file-upload-progress/)
