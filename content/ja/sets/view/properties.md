---
title: "レコードの詳細"
description: "一つのオブジェクトのフィールドをセクションと領域に分けて表示・編集し、領域ごとの変更をアプリ経由で一つのリビジョンとして保存します。"
---

# レコードの詳細

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

オブジェクトの情報を表示する機能—、注文、商品、プロファイル、ウェブサイト設定といった、単体のオブジェクトの情報を表示します。項目は領域にグループ化され、領域はセクションに分けられます。ユーザーはカードを閲覧し、全体を修正し、アプリケーションはそれを単一の記録として保存します。この機能を単一の記録として利用してください。多数の記録は、[データの紹介](/ja/sets/view/table/) を示します。

**`view` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI View](/ja/sets/view/)（リポジトリ `simai/ui-view`、npm `@simai-studio/view`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [データビュー](/ja/sets/view/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/property-view/overview" label="決定事項の詳細カード"}
:::

## 用途

### セットの組み込み

この要素は `view` セットから読み込みます。Core のスクリプトに `data-sf-sets="view"` と一行指定してください（[セットの組み込み](/ja/sets/connect/) を参照）。旧 `pro` パッケージのリリースを固定済みのプロジェクトは、[Pro](/ja/pro/) の手順でそのコピーを読み込みます。

### レコードとプロパティポート

このコンポーネントはデータを持っていません。 識別子は、対象となるオブジェクトを指定します (`record-id` — どのオブジェクトを読み取るか、`collection` — アプリケーションの辞書におけるそのタイプ)。 アプリケーションは、ポート (`simai.property-view-port`) を通じて、識別子、バージョン、権限、およびアドレスを伝えます。 `record-id` の変更は、オブジェクトを再読み込みし、前のものを保存しません。

ポートは、`version`、`capabilities`、および`raise(intent, payload, {signal})`というフィールドを持つオブジェクトであり、アプリケーションからの応答を返す。このコンポーネントは、ポートのバージョンを`1.0.0`から`1.22.1`の範囲で受け取り、`setHostPort`の方法で、または接続時に送信する`sf-host-port-request`というイベントに応答して、ポートがない場合にポートを送信します。

上記の例は、単なるアプリケーションとしての役割を果たします。 `record.load` 既存のデータを送信し、 `group.save` 修正されたフィールドを受け取り、次のバージョンを返します。 該当の領域をクリックして値を変更し、「保存」をクリックすると、編集は完了した時点でパネルは終了します。

### 機能と操作の要求

`capabilities` はアプリが対応する機能の一覧です。対応しない機能の操作部品は表示しません。対応がない場合でもエラーにはならず、フィールドには値を読み取り専用で表示します。

| 意図 | 機会 | 昇る時 | 答え `applied` |
|:---|:---|:---|:---|
| `record.load` | — | 接続と交換の際 `record-id` | `{answer, record}` |
| `group.save` | — | 保存ボタンで | 次のレビューの記録 |
| `record.save` | — | 全体の物体を保存 `edit` | 次のレビューの記録 |
| `record.create` | — | 施設の構築を順番に `create` | 作成記録 |
| `record.delete` | — | 除去する場合、w `record.actions` ある `record.delete` | 削除の確認 |
| `field.options` | `field-options` | リンクフィールドが候補者リストを開く | オプションページ |
| `field.upload` | `field-upload` | ファイルを選択した人は、ファイルに | 保存ファイル |
| `record.open` | `record-open` | 関連リンクの有効化 | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | 人間は、層を変えるか、層を捨てるか。 | 新規審査の実施 |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | 名称の種類との作業 | 選択したタイプによる記録 |

応答は `answer` フィールドを持つオブジェクトで、値は `applied`、`conflict`、`refused`、`unavailable` のいずれかです。保存時に `conflict` が返ると入力を保持し、アプリのメッセージか `conflict-text` を表示します。`refused` と `errors` のマップが返ると該当フィールドにエラーを表示し、`unavailable` ではカードをエラー状態にします。読み込み後にリビジョンが進んだ場合、アプリは `refused` または `conflict` で保存を拒否できます。いずれも理由 `revision_moved` と現在のリビジョンを返し、カードは両形式を扱います。

### 表示、編集、作成モード

ある表面は、あらゆる対象に適用できます。その表面が何をするかは、モード `mode` と記録からの権限によって決まります。

- `view` — オブジェクトを表示するだけのモード。利用者の権限にかかわらず、編集、フッター、削除、配置設定を表示しません。
- `auto`（デフォルト）— この人にできること、つまり、修正、もし`record.actions`に`record.edit`が含まれている場合、ライフサイクルの動作と、記録可能な種の特徴層を表示する。
- `edit` — すべての領域を開き、一つの要求 `record.save` と一つのリビジョンでオブジェクト全体を保存します。
- `create` — `record.load` を、`create` モードで利用することで、空のコレクションオブジェクトを、そのレイアウトに従って生成し、すべてのフィールドを有効にします。このオブジェクトは、`record.create` の意図に基づいて作成されます。作成後、コンポーネントは `auto` モードで新しいオブジェクトを表示し、アプリケーションはそれ自身のページに移行できます。

`edit` および `create` のモードでのキャンセルは、`sf-property-view-cancel` によって送信されます。ページ上のカードは入力されたものを保持します。パネル (`panel`) は自動的に閉じられません。クリックスや `Escape` と同様に、パネルを閉じるように、`sf-property-view-close` のイベント（理由 `cancelled` と未保存のフィールド数）を用いて、入力されたものを保持します。アプリケーションがパネルを削除するまで、入力された状態を維持します。そのため、アプリケーションからの「いいえ」という質問は、何も失いません。これらのモードは、バージョン `1.12.0` を必要とします。

この例は `edit` モードです。すべての領域が開き、「保存」を押すと一つの `record.save` で注文全体を送信します。

:::example {id="smart-components/property-view/edit" label="編集モードの注文" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### 領域の保存

編集と保存は領域単位です。保存ボタンを一度押すごとに、一つの `group.save` と一つのリビジョンを送信します。フォーカスを移すだけでは送信せず、フィールドごとの保存もしません。送るのは変更されたフィールドと読み込み時のリビジョンだけで、リビジョンの照合はアプリが担当します。

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: '新しい名称' },
  revision: 4
}
```

#### 確認してから保存する

他のオブジェクトにも影響する変更など、確認後にのみ実行する保存があります。アプリは `group.save` または `save` に対し、理由 `confirm_required` とオブジェクト `confirm` を添えて拒否します。`summary` は影響を利用者に伝える説明、`digest` はその保存内容を識別するフィンガープリントです。この時点では書き込みません。コンポーネントは `summary` を表示し、入力値を保持します。確認後は `confirm` に `digest` を設定して同じ保存を再送します。アプリは保存内容とフィンガープリントを照合し、古くなっていれば適用せずに再確認を求めます。

```js
// アプリケーションの最初の保存
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: '契約の種類が変更される。 12 記録', digest: 'c41f…' } }
```

商品の種類を変更し、保存する：このアプリはまず確認を求めるので、その後でのみ保存が完了します。

:::example {id="smart-components/property-view/confirm" label="確認してから保存する" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### レコードの構造

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: '一般', groups: [
      { key: 'main', label: '主要', columns: 2, fields: [
        { key: 'title', label: '名前', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections`は1つのセクションにも必須です; 1 つのセクションはセクションのリストなしで描かれています. フィールドは半分または全幅の領域(`width`)を占め、領域は1または2つの列(`columns`)に分けられます。 フィールドのリフレッシュは、コンポーネントの名前ではなく `propertyType`によって選択されます. 特性の種類、その価値とラインの要素は、章 [特性の種類によるフィールド](/ja/guide/smart-components/field-renderers/)を記述します. 複数の値(`choices`)のフィールドは、新しいラインにタグを移動し、それぞれのタグは、そのテキストの幅を残し、13のバージョンとより多くのラインのリストになります。

セクション、領域またはフィールド `rare: true` 任命されるまで隠されている。 `show-rare`; アプリケーションは常にそれらを送信するので、稀なフィールドの表示は、何も読み直し、意味を変更しません。 `hidden: true` 描かない。

### セクションとレイアウト

`sections-as="list"` フィールドの隣に列を置く分割リスト - 多くの分割を含む設定スクリーンのために; `sections-as="tabs"` 複数のページで記録するためにフィールドの上の投稿の近くに、狭い画面で、リストに戻るボタンを持つ別々の画面でセクションが開きます(`back-label`).

帽子と床は固定され、分部とフィールドの柱だけが回転します。

この例のセクションはタブで構成されています。「配達」のセクションに、そして「履歴」の「業務」のセクションは、希少です。「希少フィールドを表示」で開けます。

:::example {id="smart-components/property-view/sections" label="タブで切り替えるセクションと使用頻度の低いフィールド" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 一覧の隣に表示するパネル

`panel`は、オブジェクトが開くリストの隣に非モダルパネルでカードを表示します:リストは見ることができ、アクセス可能になります. `panel-label`は、パネルの帽子の記録の名前とそのアクセス可能な名前; 幅は `panel-size`(`1/2`、 `1`、 `2`、 `full`)または正確な長さは `panel-width`で指定されます。

パネルの幅は、階段の幅と同じ（`1/2`、`1`、`2`それぞれ44、52、64文字）であり、パネル全体がフィールド領域に割り当てられます。 領域の列は、階段の側面に付加され、階段から引かれることはありません。 広い画面では、`1`サイズのパネルと領域の列を使用した場合、416 + 240 pxになります。 領域は常に416を維持します。 階段と領域の列がウィンドウの60%以上を占める場合、領域はフィールド上にあるタブとして表示され、パネルは引き続き階段として表示されます。 ウィンドウの幅が変更されると、レイアウトが再計算されます。 スマートフォンでは、パネルは画面全体を占めます。 領域の列は、タブの水平列を保持しません。

:::example {id="smart-components/property-view/record-panel" label="セクション付きのレコードパネル" preview=sandbox log_console=true log_open=false}
:::

パネル帽子は、アプリケーションが許可したものを提供します:

- 閉じる—あるイベント`sf-property-view-close`と連携するイベント`{reason, record_id, unsaved_fields}`; アプリのパネルを閉じる（「パネルの閉じる」を参照）。
- 選ばれた星 – `sf-property-view-favourite` と `{record_id, collection, favourite}`; 星は、アプリが `favourite` を設定したときに変化します。星は、スイッチボタンのような機能です。オンになると、柔らかなメインの背景に、細い枠で囲まれ、アイコンは輪郭のみを表示し、記録のタイトルは星がすぐにその後に表示されます。
- リンクのコピーは、記録に `address`がある場合 - `sf-property-view-address-copy`と `{address, url, copied, record_id}`;
- もし `address` があり、かつ `record-open` が可能であれば、別ページに `sf-property-view-open-full` を `{address, record_id}` で記載します。
- もし`record.actions`に`record.delete`が含まれている場合、回答後には`sf-property-view-delete`が`{record_id, collection, revision, answer}`とともに表示されます。確認を求めるかどうかは、アプリケーションが決定します。以前の名称である`sf-property-view-delete-record`は、2026年12月1日までは表示されます。

#### パネルを閉じる

このパネルは、自動で閉じません。このパネルから出る方法はすべて、`sf-property-view-close` を送信し、`reason` がどの方法であるかを伝えます。

| `reason` | いつ |
|:---|:---|
| `close` | パネルの帽子に十字架を押す |
| `escape` | 圧力 `Escape`開かれた日程やリストがない場合 |
| `cancelled` | タップ「解除」 順番 `edit`または `create` |
| `deleted` | パネルメニューから削除 |

`unsaved_fields`は、すべての方法で同じとみなされます:変更されたフィールドと始まったがまだ意味がなくなったすべての - 例えば、時間が空いている間に日付を選択した日。 焦点が立っているフィールドは、最初にその意味を与えるので、印刷され、まだ捨てられていない時間も考慮されます。

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

意味リンクは `record.open`を上げて、その後 `sf-property-view-open`を `{field, value, answer}`から送信します。カードの状態の変更(充電、準備、洗浄、エラー)は `sf-property-view-state`を `{state, message}`から送信します。

十字形でパネルを閉じてください。または、`Escape`：このログは、保存されなかったフィールドの理由と日付を表示し、パネルのページを非表示にします。

:::example {id="smart-components/property-view/panel" label="注文パネルを閉じる操作" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### 名前付きビュー

種類は、継続的に名前を持つ、独立した設定です。ユーザーは、以下の選択肢の中から選ぶことができます：「標準」、「専門」、「販売用」、「個人用」。これらの種類は、選択された種類内での共通と個人というレイヤーで解決されます。種類の一覧は記録に渡されます。

```js
view: {
  profiles: [
    {id: 'default', label: '通常', shared: true},
    {id: 'expert', label: '専門家', shared: true},
    {id: 'mine', label: '個人', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- 種類の一意の識別子は変更しても、識別子自体は変わりません。識別子に関連するすべてのものが、引き続き同じ識別子を参照します。
- `shared` 主人公は「誰が共通のものを見るか」と語り、主人公は「誰が共通のものを見るか」と語り、主人公は「誰が共通のものを見るか」と語り、主人公は「誰が共通のものを見るか」と語り、主人公は「誰が共通のものを見るか」と語り、主人公は「誰が `editable`.
- 選択されたタイプは、個人の選択（ポート 1.13.0）。このアプリは、個人の情報とコレクションのために保存し、個人の選択に基づいて `record.load` と `record.open` に応答します。個人が別のものを選択するか、このタイプを削除するまで、このタイプを使用し続けます。再起動後、選択したタイプを表示します。
- 見た目が1つなら、選択肢はなく、構成要素はそれを描かない。
- 最後の共通の表示を削除することはできません。この機能は提供されておらず、もし削除を試みると、アプリケーションは拒否します。

解決策はここにない:

- コンポーネントのデフォルト表示について：ユーザーが最初の選択を行うまで、あるいは選択された表示が削除された場合に、アプリケーションが決定します。例えば、個人のグループに基づいて。
- コンポーネントにおける選択の保存：ブラウザで保存された選択は、別のブラウザでは失われるため、アプリケーションが選択を保持します。
- 種の遺産:それぞれの種は完全な構成です。

| 意図 | いつ | アプリを返すもの |
|:---|:---|:---|
| `view.profile` | 別の種類を選択 | この機能を介して読み取られた記録; アプリが、ユーザーの選択とコレクションを記憶します。 |
| `view.create` | 新しい姿を描いた。 | 新しいタイプを通じて記録; アイデンティティはアプリケーションを提供します |
| `view.rename` | 表示名を変更したとき | レコード。識別子は変わりません |
| `view.delete` | 遠くの見た目 | 現行の記録を経て |

商品のカードには、主に3種類の形式があります。「基本」は原価とサプライヤーを隠します。「販売用」は価格と在庫を最初に表示します。「専門」はすべての項目を表示します。「表示形式を設定」モードでは、これらの形式をさらに追加、変更、または短縮できます。ログは意図を表示します。

:::example {id="smart-components/property-view/views" label="商品カードの種類" preview=sandbox log_console=true log_open=false}
:::

### ビューの配置設定

もしアプリケーションが`view-settings`の機能を提供し、ユーザーが少なくとも1つのレイヤーを変更できる場合、ヘッダーに「表示を調整」というボタンが表示されます (`configure-text`)。配置モードでは：

- グループ間の移動と、左側のリスト内のセクションへの移動を行います。狭いパネルで、セクションのリストは別の画面として、フィールドはグループ間の移動のみを行います。
- 対象となる要素を、ドラッグ＆ドロップまたは「上に」と「下に」のボタンを使って、より使いやすいように移動させることができます。
- 隣のグループやフィールドに領域を追加し、名前を変更したり削除したりできます。領域からフィールドを削除することも可能です。セクションの名前やアイコンを変更したり、削除したりすると、その領域は残りのセクションに移動します。
- 「表示されない場所にあるフィールドが存在します。「非表示」のフィールドも同様に、何も失われることなく、ここに移動します。
- 「フィールドの設定」は、フィールドを文字列の全幅に設定したり、半分の幅に設定したり、その設定の名称、テンプレート、およびヒントを表示します。

各変更は、対象レイヤー（共通または個人用）とそのリビジョンを含む `view.save` ですぐに保存します。「完了」は設定モードを閉じるだけです。「取り消し」は開始時の配置に戻し、「リセット」は確認後に `view.reset` でレイヤー全体を取り除き、下のレイヤーの設定を表示します。他の利用者が同じレイヤーを更新していた場合は配置を読み直し、`view-conflict-text` で通知します。書き込み権限のないレイヤーは、アプリが返す理由とともに無効表示します。

この例では、部署全体の表示に「弁護士」の項目が隠されており、それを誰かに変更することはできません。 「表示を調整」をクリックすると、項目を移動、領域の名前を変更、「未使用」に項目を移動できます。すべての変更は、`view.save`という目的で個人のレイヤーに記録されます。「リセット」は個人のレイヤーを削除します。

:::example {id="smart-components/property-view/layout" label="契約情報のレイアウト" preview=sandbox log_console=true log_open=false}
:::

### リファレンスの項目をフィールドに使う

`lookup` はアプリの参照データに含まれる値 `{value, label}`、または `multiple` の場合にはその配列です。短いリストは `options` でフィールドとともに渡し、その場で選択できます。長いリストは `source` で指定し、コンポーネントが `source` と `limit` を含む `field.options` で候補を要求します。全体の検索とページ送りはアプリが担当します。閲覧時には値のラベルだけを表示し、選択画面を開きません。

```js
{ key: 'region', label: '地域', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'タタルスタン' } }
```

例では、在庫のタイプは短いリストから選択されますが、地域は長い参照表から選択されます。選択肢は、アプリケーションから5つ提供されます。

:::example {id="smart-components/property-view/lookup" label="ローカルの参照リストとアプリケーションから取得する参照リスト" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 条件によるフィールドの表示

フィールドの `when` で表示・必須・有効の条件を指定します。`visible`、`required`、`enabled` の各キーに、画面内の別フィールドの値を参照する条件を設定します。条件は `{field, op, value}` で、演算子 `eq`、`ne`、`in`、`not_in`、`empty`、`not_empty` を使用でき、`all`、`any`、`not` で結合できます。編集時に再評価し、非表示のフィールドは描画も保存も行わず、値は保持します。`required` は必須マークを付けますが値の検証はアプリが行います。`enabled: false` では `readonly` と同様にフィールドを無効表示します。

```js
{ key: 'valid_until', label: '働くまで', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

編集モードを開いて、「購入方法」を「卸売」に変更すると、契約番号と期間が非表示になり、割引が利用できなくなります。

:::example {id="smart-components/property-view/when" label="条件に応じて表示する契約フィールド" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### フィールドのヒント

フィールドの `hint` は、ラベルの横に [sf-help-mark](/ja/smart/feedback/help-mark/) として表示します。「?」をクリック、タップ、`Enter`、スペースで開くと、説明を穏やかに読み上げます。読み上げ名はヒント本文と同じなので、フォーカス時にも同じ内容が伝わります。`sf-help-mark` はセットが自動的に読み込みます。

フィールドのサインに「?」を押して、ヒントを読み取る。

:::example {id="smart-components/property-view/hints" label="設定フィールドのヒント" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 日付と時刻

`date`、`datetime`、`time` の各フィールドは、対応するモードの `sf-input-date` コントロールを一つ使います。`datetime` では「15.11.2026 10:30」のように日付と時刻をまとめて入力します。カレンダーでは日付選択の下に時刻入力欄が表示されます。`time` は時刻のみを表示します。アクセシブルネームにはフィールドのラベルを使います。

アプリケーションは ISO 8601 形式で値を渡します。日付だけを変えてもレコードの時刻とタイムゾーンは保持され、時刻を変えてもタイムゾーンは保持されます。タイムゾーンを指定しない新しい値は、そのまま保存します。変更していないフィールドや元の値に戻したフィールドは保存の対象から外れます。コントロールは完全な値だけを送ります。`readonly` の `datetime` は表示専用です。

表示時は、アプリケーションが `formatFieldValue` で書式を指定しない限り、SIMAI Framework の `format-date` がページの言語に合わせて値を整形します。キャンペーン期間を編集すると、日付と時刻を一つの欄で入力できます。

:::example {id="smart-components/property-view/datetime" label="キャンペーンの開始と終了" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### ラベル

ボタン、ヒント、状態の表示テキストは、ページの言語（ロシア語または英語）で記述されます。 `*-text` と `*-label` の属性— `edit-text`、 `save-text`、 `empty-text`、 `close-label` などの、参照ドキュメントに記載されている他の属性は、それぞれの言葉で置き換えられます（例えば、専門分野の言葉）。

## アクセシビリティ

- カードは、セクション `region` です。パネルに名前を `aria-label` で設定し、パネルには、ヘッダーにも表示される `panel-label` で設定します。ユーザーは、どの記録が開いているかを、パネルから知る必要があります。
- フィールドとボタンは、通常の順序でコントロールの元素と子のスマートコンポーネント `Tab`; 各フィールドは `label`から見えるサインを持っています. パネルはサインを印刷し、日付、電話と「はい/ノー」スイッチはそれを `aria-label`として受け取りますので、サインは2回引き出されません。
- レコードの読み取りは焦点を動かさない。
- アプリケーションが保存を拒否した際の誤りは、それぞれの入力フィールドに表示され、その件数をアクションパネルに表示されます (`errors-text`)。
- ボタンにテキストがない場合、閉じる、リンクのコピー、星、メニュー「…」は、ページの言語で利用可能な名前を使用します。これらのボタンの表示を、属性 `close-label`、`copy-link-label`、`favourite-label`、および `menu-label` で置き換えることができます。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `view` 放出 `view-576ff3348e33` フレームワークの発行について `ui-da57c86bfa12` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-view-properties>` |
| 名称 | 対象のオブジェクトの各項目を、グループと個々の項目で分類します。各項目は、自身の種類のレンダラーを使用して、アプリケーションの個別のポートを通じてデータを描画します。グループは、ボタン一つで編集および保存され、参照フィールドの値を、要素ごとに候補から選択します。データ表示のためのペアのコンポーネント：一つは複数のレコードを表示し、もう一つは単一のオブジェクトを表示します。 |
| 契約 | `smart.view-properties`、バージョン `1.33.1` |
| 供給 | パッケージ `view`(`SF_BOOT_CONFIG.packages.view`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="record"`を書くが、データを待つ間、その骨格を描く([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

### 属性

- `template` - `string`、前提に従って `default`. 図が描かれているサンプル。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `add-field-text` — `string`. このグループが受け入れることができるフィールドのリストを表示します：表示場所には配置されないフィールドと、別のグループにあるフィールド。
- `add-group-text` - `string`. コンポーネントの終わりに新しい領域を作成するボタンを呼びます。
- `add-section-text` - `string`. 新しいセクションを作成するボタンを呼びます。
- `back-label` — `string`。 画面のセクションページから、「戻る」ボタンを、セクションのリストに戻すことができます。狭い画面でのみ表示されます。広い画面では、グループの近くに表示されます。
- `cancel-configuring-text` — `string`. このボタンは、配置モードから抜け出し、入った時の配置に戻します。これはリセットではなく、以前の状態に戻すための機能です。
- `cancel-name-text` — `string`名前の変わらずに残す十字架を呼ぶ。
- `cancel-text` — `string`. 登録された内容を破棄する操作の記述。何も記録されていないため、キャンセルすることはできません。
- `changed-text` — `string`。操作パネルで変更済みフィールドの件数の前に表示するラベル。
- `close-label` — `string`. パネルの閉じる要素の表示名。デフォルトでは、ページで使用されている単語が使用されます。ただし、この属性を上書きすることで変更可能です。
- `collection` — `string`、デフォルトでは空。 アプリケーションのターミナルにおける、そのオブジェクトのタイプ。 ターミナルは、そのオブジェクトを解析せず、単に元の値を返します。
- `collection-icon` — `string`、デフォルトでは空白です。フレームワークのアイコンフォントで表示されるコレクションのタイトル横に表示されるアイコン。
- `collection-label` – `string`、デフォルトでは空。コレクションのタイトルは、個別の行で表示されます。コレクションのキーをポートが伝送します。読み取り可能なタイトルはアプリケーションに属し、ここに渡されます。
- `configure-hint-narrow-text` — `string`。設定画面で、細いパネルに表示されます。このパネルでは、セクションのリストが別の画面と、その項目をドラッグしても移動できない状態です。
- `configure-hint-text` — `string`. 調整中に、画面に表示されます。ドラッグ操作と、適用される変更がどのような動作で適用されるかを示します。
- `configure-text` — `string`. 設定モードを有効にするボタン。 アプリが設定機能をサポートしており、ユーザーが少なくとも1つのレイヤーを変更できる場合にのみ表示されます。
- `conflict-text` — `string`紛争のテキストは、アプリケーションがメッセージを送信しない場合。
- `copy-link-label` — `string`. 「コピー」ボタンの、画面用読み上げアプリのボタン。このボタンは、アプリがアドレスを送信したときにのみ表示されます。
- `delete-text` — `string`. アプリケーションに記録を削除するように促すボタン。記録の項目の中に`record.delete`が含まれる場合にのみ表示されます。
- `done-configuring-text` — `string`。配置設定モードを閉じます。変更はすでに保存されているため、この操作で追加の確定は行いません。
- `edit-text` — `string`. 編集グループの開始を示すラベル。デフォルトでは、ページで使用されている言語の単語が表示されます。この単語は、属性によって上書きされます。
- `empty-record-text` — `string`. アプリケーションが内容のない記録で応答した場合に表示されます。このラベルがない場合、パネルは空白のフレームとして表示され、未完了のダウンロードのように見えます。
- `empty-text` — `string`. 空の値を読み込む方法。デフォルトでは、ページの言語の単語を使用します。この属性は、デフォルト値を上書きします。
- `errors-text` — `string`. アプリケーションが、フィールドの保存を拒否した、エラーの前の注釈。
- `favourite` – `boolean`、デフォルトでは `false`。 ユーザーがブックマークを設定したかどうかを示す。ブックマークのアイコンは、アプリケーションがこの設定を復元する際に更新される。ブックマークの機能は、アプリケーション自身の役割。
- `favourite-label` - `string`. 記録の名前の隣に星の名前が利用可能。
- `field-label-text` — `string`. フォーム内で、フィールドの名前を、そのフィールドの設定で指定する場所の名前を指します。コレクションは自身の名前を保持し、レイヤーをリセットすると、その名前が復元されます。
- `field-settings-text` — `string`. 構成時に、幅、テンプレート、およびフィールドのヒントを含む表面を特定します。
- `hidden-text` — `string`. このレイヤーでの記録を非表示にします。上位のレイヤーで非表示にされている場合、無効になります。各記録に対して、この情報を伝えます。
- `hide-rare-text` - `string`. 稀な記録を再度表示するのをやめることを提案します。
- `hint-text` - `string`. この層のフィールドに保存されたサイン。
- `in-this-group-text` — `string`. この領域が既に含まれている、リストの特定のフィールドの範囲を特定します。リストは、そのフィールドが現在存在する場所を、存在する場所とともに示します。
- `inherited-text` — `string`. この値は、記録が設定していない値であり、パッケージまたはテーマから引き継がれている値です。この値を表示することで、ユーザーは、ソースを変更するとこの値も変更されることを理解できます。
- `link-copied-label` — `string`. 「コピー中」のように、チェックマークが表示されている間、コピーボタンの表示名を変更します。その後、ボタンは通常の状態に戻ります。
- `menu-label` - `string`. メニュー名は「...」の帽子にあります。
- `move-down-text` - `string`. グループを一つの位置に移動します。
- `move-up-text` — `string`. 同じセクション内のグループを、ドラッグではなくクリックで1つ上に移動させる機能。
- `new-group-title` — `string`. ユーザーが自身の名前を入力するまで、新しい領域に割り当てられる名前。
- `new-section-title` — `string`. ユーザーが自身の名前を入力するまで、新しいセクションに割り当てられる名前。
- `no-match-text` - `string`. 検索が一つのフィールドを見つけることができなかった場合にリストの代わりに引き出されます。
- `open-full-label` — `string`. 「全画面表示」というボタンの、画面読み上げアプリにおける表示ボタン。このボタンは、アプリからアドレスを受信したときにのみ表示されます。
- `panel` – `boolean`、デフォルトでは `false` です。 オブジェクトが開されたリストの近くに、非モーダルパネルに表示されます。 非モーダルパネルは意図的に使用されており、リストは引き続き表示され、アクセス可能になります。
- `panel-label` – `string`、デフォルトでは空です。パネルのタイトルと、利用可能なパネル名です。利用可能なパネル名だけでは不十分です。見えないタイトルがないパネルは、現在開いている記録を知らせず、パネルスタックではユーザーにとってより重要です。完全なヘッダー（コレクションと星を含む）は、別のステップです。
- `panel-size` — `string`、デフォルトでは `2`、値： `1/2`、 `1`、 `2`、 `full`。 パネルの幅： `1/2`、 `1` および `2` — テキスト44、52および64ピクセルにおける測定段階： 352px、416pxおよび512px（標準的なピクセル密度の場合）、パネル内のコンテンツ： 320px、384pxおよび480px；列によるセクション領域の場合、セクションは左側に配置されます； `full` — 画面全体；記録カードのデフォルト値は64。
- `size` — `string`、デフォルトでは `1`、値： `1`、 `1/2`。 サイズ：テキスト、フィールドラベル、見出し、およびボタン。 `1/2` はサイズテーブル `1/2` と一致します。
- `mode` — `string`、既定値は `auto`。指定できる値は `view`、`auto`、`edit`、`create` です。view では利用者の権限にかかわらず、編集、フッター、削除、配置設定のない閲覧専用画面になります。auto は record.edit、ライフサイクル操作、書き込み可能なレイヤーなど、許可された操作だけを表示します。edit はすべてのグループを開き、一つの record.save で保存します。create は create モードの record.load で空のオブジェクトを取得し、全フィールドを開き、一つの record.create で作成します。
- `personal-layer-text` — `string`. このユーザーのみが見える層です。通常の「普通」や「専門家」の近くにリストされている名前付きの表示と並んでおり、その名前は他のものと同様の質問に答えます。
- `rare-text` — `string`. 氏名とともに、コレクションが希少と指定した情報を表示します。
- `record-id` – `string`、デフォルトでは空です。 どのオブジェクトを読み込むか指定します。 値が変更されると、データはポートを通して再度読み込まれます。 以前のオブジェクトの情報は保持されません。
- `remove-field-text` — `string`. このボタンのラベルは、領域からフィールドを削除します。フィールドは非表示領域に移動し、そこから復元できます。データは失われません。
- `remove-group-text` — `string`. このボタンのラベルは、領域を削除します。領域は削除されず、非表示になります。
- `remove-section-text` — `string`. このボタンのラベルは、そのセクションを削除します。そのセクションの内容は、残りのセクションに移動します。
- `rename-text` — `string`. 描画時に、図面や領域の名前とともに、その領域を指し示す鉛筆を表示し、その領域を開示する。
- `reset-view-ask-text` — `string`. 削除を行う前に設定される質問。このレイヤーでのユーザーの設定をすべてリセットし、これは「完了」ボタンの近くで1回のボタンクリックでは起こるべきではありません。
- `reset-view-text` - `string`. 選択した層をその下にあるものに返します。
- `save-name-text` - `string`. 入力された名前の層に記録するカラスと呼ばれる。
- `save-text` — `string`. 状態を維持する操作の記録。一度の操作ごとに記録が更新されます。
- `section-icon-text` — `string`. 画面の構成時に、セグメントのシンボル選択を指定します。
- `section-icons` – `string` は、デフォルトでは空です。セクションにマークするためのアイコンは、スペース区切りまたはカンマ区切りの名前で、例えば `star flag` のようになります。 「空」は、120個の最も重要なアイコンのリストです。このリストは、既存のアイコンのリストを置き換えるものであり、追加するものではありません。
- `sections-as` — `string`、既定値は `list`。指定できる値は `list`、`tabs` です。セクションが多い場合はグループの左にリストを置き、少ない場合は上部にタブを並べます。1.22.0 以降の既定値は場所に依存し、サイドパネル（`panel`）はリスト、通常のページはタブです。明示した値が常に優先されます。リスト付きサイドパネルはセクション列の分だけ広くなり、フィールドは `panel-size` の幅を保ちます。内部は縦に並び、`full` サイズでも列を維持します。スマートフォンでは一覧を行として表示します。
- `sections-label` — `string`. 項目リストのデフォルト表示名。通常は、ページの言語で使われる単語で設定されますが、属性で上書きできます。
- `shared-layer-text` — `string`. あらゆる人が見える層。人がそれを変えることができない場合、それはアクセス不能な状態として提示され、隠されているわけではありません。
- `show-rare` – `boolean`、デフォルトでは `false` と表示されます。 アプリケーションが「希少」とマークしたセクション、グループ、およびフィールドを表示する機能です。 この表示形式は、データを記録したり変更したりしません。
- `show-rare-text` — `string`. コレクションが希少と指定した記録を表示することを提案します。 記録が希少と指定されている場合にのみ提案します。
- `shown-text` — `string`. このレイヤー内の記録を表示または非表示にするボタンのラベル。
- `unplaced-title` — `string`. 提示されるのは、この表現でどのグループにも含まれない、フィールドを持つ領域。 表現の構成時にのみ表示されます。
- `variant-text` — `string`. このフィールドに適したテンプレートの選択肢から、アプリケーションが提示するものを選びます。
- `view-conflict-text` — `string`. ユーザーが関与せず、レイヤーが変更され、位置情報が再読み取られた場合に表示されます。
- `view-denied-text` — `string`。利用者が書き込めないレイヤーについて、アプリが個別の理由を返さない場合に表示する既定の説明です。
- `width-text` — `string`. 全行を占めるスイッチ（半行ではなく）を指します。
- `view-profile-label` — `string`. 選択要素の識別可能な名前が設定されている場合、表示される名前付きの表現を決定します。設定されていない場合、コンポーネントはページで使用されている言語を使用します。
- `add-view-text` — `string`. 現在のレイアウトを新しいプレビューとして保存するボタンのラベル。空白は、ページ上のテキストを意味します。
- `new-view-text` — `string`. プレゼンテーションの作成時の名称、ユーザーが変更するまで。 「新しいプレゼンテーション」というプレゼンテーションは、通常の4つのプレゼンテーションと区別がつかないため、名前の入力がすぐに可能になります。
- `delete-view-text` - `string`. スクリーンディクターの視覚削除ボタンの名称。
- `last-shared-view-text` — `string`. 最後の共通設定を削除することはできません。なぜなら、設定がないと、自分の設定に頼れないからです。操作方法がわかりにくいボタンに表示されています。
- `full` — `boolean`、デフォルトでは `false` です。 ページのように記録: パネルはページの上に重ねるのではなく、ページ上に描画されます (component.json 設定 - 全体)。
- `open` – `boolean`、デフォルトでは `true` です。 パネルは、開いている間、または非表示のときには表示されます。 `open=false` または `hidden` によって、このパネルを閉じて、それをまとめてから、再び戻すことができます (component.json 設定、simai/ui-pro#4)。
- `edit` — `string`、デフォルトでは `group+quick`、値： `group`、 `group+quick`、 `none`。 記録の書き方： `group` – 各グループごとに、それぞれの保存ボタン付き。 `group+quick` (デフォルト、ここで記録を編集可能) – さらに短い入力欄 (一つ選択、日付、時間、はい/否、人物、数字；この欄は、`quick`のように、自身で説明することも可能) – その値のウィンドウ、表のセルのように、一つの値、同じバージョン、そして確認と共に `group.save` として保存されます。 `none` – 読み取り専用。 「すべて変更」 (⋯) をクリックすると、すべてのグループが同時に変更されます。
- `history` — `string`、デフォルトでは `auto`、値： `auto`、 `off`。 変更履歴の記録の履歴: `auto` – 提案、ホストが `record.history` に応答 (可能性 `record-history`): 「⋯ → 変更履歴」は、同じパネルのフルスクリーン (80rem) で、その列に保持します; `off` – 提案されません。
- `modal` – `string`、デフォルトでは `auto`、値： `auto`、 `true`。 パネルの配置： `auto` – 64rem の列とリストの隣 (`sf-drawer`、ドック内のページで、ページがリストを (`data-sf-drawer-dock-host`) 示している)。リストは引き続き使用可能で、別の記録は同じパネルで開かれます。すでに、スマートフォンでも、オーバーレイの上に表示されます。 `true` – 常にオーバーレイの上に表示されます。 全画面パネルは常にページの上に表示されます。
- `aria-label` — `string`沈黙は空っぽ。

### レイアウト文書内のプロパティ

`smart.view-properties`のタイプのノードは [マケドの文書](/ja/guide/layouts/building/smart-component/)(`simai.composition.document.v1`)に以下を認めます。

- 特性：`template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`

属性の意味は、同じ名前の属性と同様に、属性のリストに記載されている類型:ラインの意味は行で書かれている(`"size": "1"`ではなく `1` - 数字は診断によって異なります `schema_enum`または `schema_type`)、論理的な - `true`または `false`。

### メソッド

- `refresh()` - 返却 `object`. アクション refresh.
- `load(args?: object|string)` - 返却 `object`. 港を通して物体を再読する。
- `editGroup(args: object)` - 返す `object`. 編集のためのグループを開く。
- `cancelEdit()` - 返す `object`. 開いたグループを閉じ、入力したグループを削除します. 何も記録しません。
- `saveGroup(args?: object)` - 返品 `object`. 変更されたフィールドを 1 つのレビューで開かれたグループに保管します。
- `selectSection(args: object|string)` - 返す `object`. 1 つのセクションを開く。
- `closePanel(args?: object|string)` - 返却 `object`. パネルが閉鎖されるべきであることを通知します. 閉鎖の決定は附属書に付属します。
- `copyAddress()` - 返信 `object`. アプリケーションによって送信されたアドレスをコピーし、ブラウザが許可したかどうかを報告します。
- `openFullPage()` — 戻り値：`object`。このオブジェクトを別ページで開くよう通知します。
- `confirmSave()` — 戻り値：`object`。ホストが発行したフィンガープリントを添え、確認を求められた保存を再実行します（ポート 1.14.0）。
- `cancelConfirmation()` — 戻り値：`object`。アプリによる確認画面から編集に戻ります。送信は行わず、すべての入力値を保持します。
- `openHistory()` - 返信 `object`. レベルのレコードの歴史を開く; ホストが `record.history`に反応しない場合、 `unavailable`を拒否します。
- `editField(args: object)` — 戻り値：`object`。一つのフィールドを編集します。短い入力欄では値の隣に編集ウィンドウが開き、それ以外では所属グループを開いて該当欄にフォーカスします。
- `step(args: object)` — 元に戻します。 (`object`) のような形式の入力（例えば、 (`sf-view-properties-step`)）を要求します。入力が存在しない場合、最初に尋ねます。
- `setHostPort(host: object)` — 戻り値：`object`。`raise(intent, payload, {signal})`、`version`、`capabilities` を提供するアプリのアダプターを接続します。
- `changeField(field: object, value: any)` — 戻り値：`object`。フィールドの変更を記録します。`undefined` は変更を取り消し、そのフィールドを保存要求から除外します。編集テンプレートが呼び出すため、アプリからの呼び出しは不要です。
- `getFieldOptionsPage(field: object)` — 戻り値：`object` または `null`。一つのフィールドについて、アプリが最後に返した候補のページを取得します。
- `getFieldOptionSearch(field: object)` - 返信 `string`. ユーザーが選択する単一フィールドの要素に挿入したテキスト。
- `setFieldOptionSearch(field: object, text: string)` - 返品 `object`. 入力されたテキストを記録し、附属書に参照しない。
- `loadFieldOptions(field: object, options?: object)` - 返す `object`. アプリケーションに1つのフィールドのオプションページを要求します。
- `getFieldUploads(field: object)` — 戻り値：`array`。フィールド一つ分のアップロード中のファイルを、sf-file-upload が読み取る形式で返します。
- `startFieldUpload(field: object, items: array)` — 戻り値：`object`。選択したファイルを一件につき一つの要求としてアプリに渡します。
- `retryFieldUpload(field: object, index: number)` - 返却 `object`. 再度ダウンロードが失敗したファイルを送信します。
- `openReference(field: object, value: any)` — 戻り値：`object`。利用者が選んだリンクを開くようアプリに要求します。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-view-properties-close` — `detail`：`{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`。閉じるボタン、Esc、背景のクリック、「キャンセル」でパネルを閉じる要求を通知します。変更後に未保存のフィールドと、入力中で値が確定していないフィールドの件数を含みます。1.18.0 以降、未保存の入力があればカードが先に確認します。利用者が「保存せずに閉じる」を選択済みなら `asked` は `true` となり、ホストは再度確認しません。
- `sf-view-properties-open-full` — `detail`: `{ id: any, address: string, record_id: any }`。 アプリケーションが伝えたアドレスの、フルページでこのオブジェクトをユーザーがリクエストしました。
- `sf-view-properties-saved` - `detail`: `{ id: any, revision?: string }`. 適用された保存後の事実(`group.save`または `record.save`): `{id, revision}`。
- `sf-view-properties-failed` — `detail`：`{ reason: string, message?: string }`。レコードを読み込めなかった後に発生する通知です。`{reason, message}` にアプリのコード（古いリンクなら record-unknown）と説明文が入ります。
- `sf-view-properties-open` — `detail`：`{ field: string, value: object, answer: string }`。関連レコードを開く要求を通知します。操作語彙の第5節 `open` では `{field, value, answer}` に対応します。旧名 `sf-property-view-open-record` は 2027-01-01 まで一回だけ通知されます（aliases.json）。
- `sf-view-properties-delete` — `detail`：`{ collection: string, revision: string, answer: string, record_id: any }`。レコードの削除を要求し、応答を受けた時点で通知します。操作語彙の第5節 `delete` では `{record_id, collection, revision, answer}` に対応します。旧名 `sf-property-view-delete-record` は 2027-01-01 まで一回だけ通知されます（aliases.json）。
- `sf-view-properties-created` — `detail`: `{ collection: string|null, record_id: any }`。この形式によってオブジェクトが生成され、アプリケーションは自身の場所に移動できます。このコンポーネントは、自動モードで新しいオブジェクトを表示します。
- `sf-view-properties-cancel` — `detail`：`{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`。編集を取り消すと入力値を破棄します。フォーム全体を開いた状態（`edit`、`create`）では `scope` を渡さず、パネルを閉じるなどの処理をアプリが決めます。グループ単位の取り消しでは、セクションとグループを指定した `scope` `group` を渡し、未保存の変更を監視するアプリに入力の破棄を知らせます。
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` — 何も伝わっていません。ウィンドウの住所がコピーされたか、ブラウザがクリップボードへのアクセスを拒否した可能性があります。
- `sf-view-properties-favourite` — `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`。 該当の要素が選択されました。 記録、コレクション、および要求された状態を送信します。 アプリケーションが「favorite」を再設定するまで、このコンポーネントは何も変更しません。
- `sf-view-properties-step` — `detail`：`{ direction: "next" | "previous", record_id: any, next_record_id: any }`。Alt+↓ / Alt+↑（または `step()`）で、パネルを開いたビュー内の次または前のレコードを要求します。`record-neighbours` を宣言するホストは、現在のビューにおける隣のレコードを `record.neighbours {record_id, collection}` への `{listed, previous: {record_id}, next: {record_id}}` 応答で指定します。イベントはこれを `next_record_id` として伝え、ページがイベントをキャンセルしなければカードが開きます。それ以外ではページが `sf-view` の `recordBeside` を使い、`record-id` で特定した隣のレコードを同じパネルに開きます。未保存の入力があれば先に確認します。
- `sf-view-properties-history` — `detail`：`{ record_id: any }`。履歴の階層を開いたときに発生します。カードがポート（`record.history`）から履歴を取得し、イベントはページに事実を伝えるだけです。
- `sf-view-properties-structure` — `detail`: `{ collection: string|null, section: string|null, group: string|null }`。「新しいフィールド…」モードで設定: フィールドを追加することは、構造であり、見た目ではありません。そして、データ所有者のフィールドエディタを開きます。このカードは、コレクションと場所を特定します。エディタはホストを開きます。
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`。 アプリケーションのページから、接続ごとに一度だけ、要素が存在しない場合にのみ、必要な情報を取得します。すべての要素が`setHostPort`を受け取るコンポーネントに共通のルールです。応答は、イベントのターゲットへの`setHostPort`の呼び出しです。

### アクセシビリティ

- 役割:領域(`region`)
- 名称:必須
- キー:通常の形式要素と組み込まれたコンポーネント。
- 注目:再読の際の焦点は動かない

### 最小構成のマークアップ

```html
<sf-view-properties collection="storage" record-id="42" aria-label="記録"></sf-view-properties>
```

### ソース

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## 関連項目

- [データの紹介](/ja/sets/view/table/) - カードを開く複数の記録。
- [管理メニュー](/ja/sets/admin/admin-menu/) - 管理者のセット `admin`からのナビゲーション。
