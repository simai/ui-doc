---
title: "初回利用時のチェックリスト"
description: "初回の作業を「5 件中 3 件完了」のように示します。任意の順に項目を選んで作業を開き、すべて完了したら完了メッセージを表示して一覧を閉じます。"
---

# 初回利用時のチェックリスト

サイトの設置、SIMAI Pro の接続、ポータルへの登録後には、テーマ選択、ロゴ追加、ページ作成、ドメイン接続、同僚の招待などの作業が発生します。順番は人によって異なり、後回しにできる項目もあります。完了印と全体の進捗を示し、項目から該当作業へ移動できるようにします。すべて完了したら「準備ができました」と表示し、以降は一覧を表示しません。

## 使用例

未処理の行をクリックすると、例ではすぐに処理されます。（製品では、行はタスクを起動し、サーバーはタスクが完了したときにチェックを行います）。進捗バーと「M件中X件」は自動で更新されます。すべてのタスクが完了したら、「完了」と表示されます。

:::example {id="recipes/onboarding-checklist/overview" label="初回利用時のチェックリスト" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 利用開始時の複数の作業を任意の順序で進める | [リスト](/ja/smart/content/list/)と「M 件中 N 件完了」、[進捗バー](/ja/smart/feedback/progress-bar/)を一枚のカードに配置 |
| 作業の移動先のセクションが空 | [空の状態](/ja/recipes/progress/empty-state/)で初回利用を案内し、主操作を一つ表示 |
| 全作業が完了 | 最後の完了直後に「すべて完了しました」と「一覧を閉じる」を表示。次回のログイン時は非表示 |

このレシピは、以下の場合には使用しないでください。

- 順序が厳格(設置、注文) - これは [ステップ](/ja/smart/navigation/steps/);
- サーバーが行う仕事は [時間のかかる処理](/ja/recipes/progress/long-job/)です。
- 画面の1つの場所に1つのヒントが必要です - リストではなく [通知](/ja/smart/feedback/alert/)です。

## 状態

:::example {id="recipes/onboarding-checklist/states" label="状態" preview=sandbox}
:::

サイト管理者がタスクリストを最初に見ます。編集者やゲストには、このリストを表示しない方が良いです。アクセス権がないという状態を表示するのは、無駄な情報になります。もしタスクが権限のないセクションに移動した場合、そのセクションが自動的にそれを知らせます。

## スマートフォンでの表示

このカードは幅全体を占有し、「3/5」はタイトルから右側に表示されます。長いタスク名は完全に表示され、「非表示」は右側のリストの下に表示されます。画面全体で例を表示し、携帯電話の幅を選択してください。

:::example {id="recipes/onboarding-checklist/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理者とSIMAIプロのリストは、コンパクト密度: `data-sf-density="compact"` 画面の根には、ライン、テキスト、ステップにラインを下げます。

:::example {id="recipes/onboarding-checklist/density" label="表示密度" preview=sandbox}
:::

## 文言

| どこで | 表示方法 | いいえ |
|:---|:---|:---|
| 見出し | 「最初のステップ」「まずはここから」 | 「オンボーディング」「設定ウィザード」 |
| タスク | 「ロゴを追加」「ドメインを接続」など対象と操作を示す | 「ロゴ」「ドメイン」だけ |
| 補足 | 「2 分」などの目安時間、または「完了」 | 「未完了」「必須！」 |
| 達成度 | 「5 件中 3 件」 | 「60%」だけ |
| 完了時 | 「設定が完了し、サイトを利用できるようになりました」 | 「おめでとうございます！オンボーディング 100% 達成！」 |
| 非表示 | 「リストを非表示」。ヘルプの「最初のステップ」から再表示 | 復帰方法のない「今後表示しない」 |

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 見出しと「5 件中 3 件」 | ページのマークアップ | カードの階層に合った見出しを使う。件数は控えめな色で表示し、バーと二重に読み上げないようにする |
| 目的を伝える一文 | テキスト | 「次の 5 項目を設定するとサイトを利用できます。どれから始めても構いません」 |
| 全体の進捗 | [プログレスバー](/ja/smart/feedback/progress-bar/) | `value` は完了数 ÷ 総数 × 100。`value-text="5 件中 3 件完了"` と `label` を指定し、全件完了時に `status="success"` とする |
| タスク | [リスト](/ja/smart/content/list/) | `text`、`supporting`、`icon` を設定。完了は `check_circle` と「完了」、未完了は `radio_button_unchecked` と目安時間で示し、`sf-list-open` で対象の作業を開く |
| 非表示 | [ボタン](/ja/smart/actions/buttons/) | `appearance="ghost"` と `scheme="on-surface"` を使い、「リストを非表示」を常に選べるようにする |
| タスクの移動先が空 | [空の状態](/ja/smart/feedback/empty-state/) | `kind="first-use"` とセクションの `icon` を指定し、「ドメインを接続」など主操作を一つ置く |

この作業は、リスト内の行に表示されるアイコンとテキストです。行に独立した「完了」の状態は不要です。アイコンの形式とテキストは、色を使わなくても読み取れます。

## アクセシビリティ

- カードは実際の見出し「最初のステップ」を `aria-labelledby` で参照して名前を付けます。
- バーは「最初のステップ、5 件中 3 件完了」と読み上げます。見出し横の件数は二重に読み上げないようにします。
- 行では名前と「完了」「2 分」などの補足を読み上げます。完了をアイコンだけで示さないでください。
- 完了時はページの `role="status"` で「ロゴを追加しました。5 件中 4 件完了」のように読み上げます。全件完了時も同じ方法で通知します。
- Tab で一覧に入り、矢印キーで行を移動し、Enter で作業を開きます。次の Tab で「リストを非表示」に移動します。非表示にした後は、リストを再表示する方法の案内にフォーカスを移します。
- バーを緑にするのは全件完了したときだけです。

## 実装のポイント

:::example {id="recipes/onboarding-checklist/do-dont" label="実装のポイント"}
:::

- 順序を問わない作業はチェックリストにします。番号付きステップでは、ロゴの追加前にドメインを接続できないように見えます。
- 進捗は「60%」より「5 件中 3 件」と示すと、残った作業の数が分かります。
- 最後のタスクを完了した直後だけ「すべて完了」と表示し、次回からはリストを表示しません。
- 「リストを非表示」はいつでも選べるようにし、ヘルプメニューから再表示できるようにします。

## AI 向けコピー

このブロック全体をコピーしてください。これは、そのブロックの構造と、それを構成するためのルールを含んでいます。

```html
<!-- SIMAI Framework レシピ「初回利用時のチェックリスト」。リリース ui-1ed6b6c9a040。
実装のルール：
1. 順序が自由な作業には sf-list と sf-progress-bar を含むカードを使う。sf-steps は順番が決まっている場合に使う。
2. カードの見出しの横に「M 件中 N 件完了」を控えめな色で表示する。同じ情報をバーが読み上げるため、隣の件数には aria-hidden="true" を指定する。
3. sf-progress-bar の value は完了数 ÷ 総数 × 100。value-text に「M 件中 N 件完了」、label にカード名を設定し、すべて完了したら status="success" とする。
4. sf-list の text は対象を含む動作名にする。完了時は icon: check_circle と supporting:「完了」、未完了時は icon: radio_button_unchecked と所要時間を表示する。専用の行状態を追加する必要はない。
5. sf-list-open で作業を開く。実際に完了したらサーバーが完了を記録する。
6. ページ内の role="status" で「ロゴを追加しました。5 件中 4 件完了」のように進捗を読み上げる。
7. 最後の作業を終えた直後に「すべて完了しました」と「一覧を閉じる」を表示する。次回は非表示にし、ヘルプメニューから再表示できるようにする。閉じるボタンは sf-button appearance="ghost" scheme="on-surface"。
8. 空のセクションに移動したら sf-empty-state kind="first-use" に主操作を一つ置く。管理画面には data-sf-density="compact" を指定する。 -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">初回利用時のチェックリスト</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 から 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">サイトは、これらの5つのことを行うときに稼ぐ。.</p>
  <sf-progress-bar value="60" label="初回利用時のチェックリスト" value-text="3 から 5 課題"></sf-progress-bar>
  <sf-list id="start-list" label="課題開始"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="リストを隠す"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: '設定を選択', supporting: '完了', icon: 'check_circle'},
    {id: 'logo', text: 'ロゴを追加する', supporting: '完了', icon: 'check_circle'},
    {id: 'page', text: '最初のページを作成', supporting: '完了', icon: 'check_circle'},
    {id: 'domain', text: 'ドメインを接続', supporting: '5 1分', icon: 'radio_button_unchecked'},
    {id: 'team', text: '同僚を呼び出す', supporting: '1 1分', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | 初サイト開始 |
| SIMAI Pro | 仕事の始まり |
| ポータル simai.io | 「何から始めるか」 |

## 関連項目

- [リスト](/ja/smart/content/list/) ライン、シグナル、第2行
- [進歩の流れ](/ja/smart/feedback/progress-bar/) 言葉の意味と意味
- [空の画面と最初の操作](/ja/recipes/progress/empty-state/) どこに事態が起きているのか。
- [時間のかかる処理](/ja/recipes/progress/long-job/) サーバーが仕事をするとき
