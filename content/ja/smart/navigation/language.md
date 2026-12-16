---
title: "言語選択"
description: "サイトの表示言語を切り替えます。現在の言語コードを示すボタンからメニューを開き、8 言語以上では検索も使えます。"
---

# 言語選択

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

サイトのヘッダーでは翻訳アイコンと現在の言語コード（例：JA ▾）を持つ一つのボタンから言語を選びます。8 言語以上ではメニュー内に検索欄が付きます。プロフィールの設定ページでは横並び、フォームでは選択欄として表示できます。

## 使用例

:::example {id="smart-components/language/overview" label="言語数による表示の違い" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

`languages` に BCP 47 の言語コードを空白またはコンマ区切りで指定します。

```html
<sf-language languages="ja en"></sf-language>
```

各言語は「日本語」「English」「Deutsch」「العربية」のように自称名で示し、メニューにはページ言語での名前（例「Deutsch ドイツ語」）も添えます。同じ名前は重ねません。主な言語名は内蔵し、その他はブラウザーから取得します。名称を決めたい場合はプロパティまたは JSON で `items` を渡します。その場合 `languages` は使いません。

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| フィールド | 必須 | 意味 |
|:---|:---|:---|
| `code` | 必須 | BCP 47 の言語コード。 |
| `label` | | 自動取得した名称の代わりに使う名前。 |
| `short` | | labels="code" のとき大文字コードの代わりに使う短縮名。 |
| `href` | | この言語のページ URL。 |
| `missing` | | true はこのページが未翻訳です。[翻訳のない言語](#翻訳のない言語)を参照してください。 |

`value` を省略すると `<html lang>` に一致する言語を選びます。完全一致、同じ基本言語、先頭項目の順に使います。

翻訳アイコン付きの[ボタン](/ja/smart/actions/buttons/)、検索対応の[コンテキストメニュー](/ja/smart/navigation/context-menu/)、[セグメント切り替え](/ja/smart/actions/segmented/)を組み合わせています。国旗は国を表すため、言語の識別には使いません。

## バリエーション

### 表示形式

`mode` • 既定値 `auto` • [属性の一覧](#属性)

既定の `mode="auto"` は候補数に合わせて次のように表示します。

- 1 言語だけなら何も表示しません。
- 2 言語以上ならアイコン、言語コード、矢印を持つ固定幅のボタンです。設定パネル幅のメニューで現在言語に薄い背景を付けます。
- 8 言語（search-from）以上ならメニューに検索欄を追加します。自称名、ページ言語での名前、コードから探せるため、「ドイツ」「Deutsch」「de」でドイツ語を見つけられます。携帯では下からシートが開き、キーボードは自動表示しません。

`mode="inline"` は全候補を横に並べ、矢印でフォーカス、Enter またはスペースで確定します。`mode="field"` はラベル付きの[フォームの選択欄](#フォームの選択欄)です。メニューを固定するには `mode="menu"`、検索付きは `mode="search"` を指定します。現在の表示形式は `look` プロパティまたはホストの `data-look` 属性で取得できます。

:::example {id="smart-components/language/looks" label="メニュー、検索付きメニュー、横並び" preview=inline}
:::

### メニューを開くボタン

`trigger` • 既定値 `code` • [属性の一覧](#属性)

auto、menu、search は同じメニューを開きます。呼び出すボタンを 3 種類から選べます。

- `code` は翻訳アイコン、現在のコード、矢印（例：文A JA ▾）を表示します。
- `icon` は狭いヘッダー向けの正方形のアイコンボタンです。ヒントに「言語：日本語」のように現在の言語を示します。
- `name` はアイコンと現在言語の自称名をリンク風に表示します。フッターなど言語名を読んで選ぶ場所に適しています。

:::example {id="smart-components/language/triggers" label="コード、アイコン、言語名" preview=sandbox log="change" log_console=true log_open=false}
:::

### 横並びに言語コードを表示

`labels` • 既定値 `name` • [属性の一覧](#属性)

`mode="inline"` で `labels="code"` を指定すると JA・EN・DE のような表示になります。読み上げ名は正式な名称のままです。短い表示名は `items` の `short` で変えられます。標準のボタンはコード、メニュー項目は名称を示します。

:::example {id="smart-components/language/compact" label="横並びの名称とコード" preview=inline}
:::

### サイズ

`size` は `1/3`、`1/2`、`1`（既定）、`2`、`3` です。トリガーとセグメントは同サイズの[ボタン](/ja/smart/actions/buttons/)に揃います。メニューの行は 1/2 以下では低く、1 以上では高くなります。ヘッダーでテーマ切り替えと並べる場合は 1/2 が目安です。

:::example {id="smart-components/language/sizes" label="1/3 から 3 のサイズ" preview=inline}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、言語の切り替えがボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/language/density" label="標準密度とコンパクト" preview=inline}
:::

## 状態

### 翻訳のない言語

`missing`, `home` • [属性の一覧](#属性)

ページの翻訳がない言語もメニューに残し、選ぶとその言語のトップへ移動することを表示します。`home` に `{code}` を含むテンプレートでトップの URL を指定できます。例ではドイツ語とフランス語が未翻訳です。

:::example {id="smart-components/language/missing" label="ドイツ語とフランス語が未翻訳" preview=sandbox log="change" log_console=true log_open=false}
:::

### 無効

`disabled` は現在の言語を表示したまま操作を無効にします。無効なフォーム欄は送信しません。

:::example {id="smart-components/language/state-disabled" label="無効な切り替え" preview=inline}
:::

## 動作

### 選択したときの処理

変更前にキャンセル可能な `change` が `{value, previous, href, dir, reason}` を渡します。reason は利用者の操作なら press、select() からなら api です。キャンセル時は以前の表示に戻します。許可された場合は次のように処理します。

1. value を新しいコードにし、remember が設定されていれば保存します。
2. href がある言語なら location.assign(href) で移動します。
3. URL がなく、既定の apply="page" なら SF.language.use(code) でコンポーネントの文言と html の lang を変更し、右から左に書く言語では dir を rtl、その他では ltr にします。

`apply="none"` は値だけを変更します。サーバーが言語設定を適用するフォームなどに使えます。

例ではドキュメント全体ではなくプレビュー内の言語が変わり、下のページネーションが選んだ言語になります。

:::example {id="smart-components/language/apply" label="プレビューの言語を切り替える" preview=sandbox log="change" log_console=true log_open=false}
:::

### 言語ごとの URL

`/ja/` と `/en/` のように言語ごとの URL があるサイトは `href` に `{code}` を含むテンプレートを指定します。個別の `items[].href` を優先します。

```html
<sf-language languages="ja en" href="/{code}/"></sf-language>
```

Docara のようにパスを保って `/ja/docs/install/` から `/en/docs/install/` に移る場合や独自ルーターを使う場合は、change をキャンセルしてページ側で移動します。

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="URL テンプレート" preview=sandbox log="change" log_console=true log_open=false}
:::

### 選択の記憶

`remember="site"` は `SF.Preferences` の `sf-language/site` にコードを保存します。ブラウザーでは localStorage の `sf-pref:sf-language/site` に `"ja"` のような JSON として入り、設定の保存先を `SF.Preferences.useHost` で接続していればそちらにも渡ります。

一度別の言語で表示してから切り替わらないよう、最初の描画前にサイト側で復元します。次のスクリプトを Core より前の `<head>` の先頭に置きます。

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

コンポーネントは `<html lang>` を読んで対応する言語を選択状態にします。言語ごとに URL を持つサイトではサーバー側でリダイレクトできます。

### フォームの選択欄

`mode="field"`, `name`, `label` • [属性の一覧](#属性)

設定フォームで `mode="field"` を使うと他の欄と同じように表示ラベル付きのドロップダウンになります。

:::example {id="smart-components/language/field" label="フォームの表示言語" preview=sandbox log="change" log_console=true log_open=false}
:::

### フォーム送信

`name` があると選択コードをフォームとともに送ります。リセットは初期値に戻し、無効な欄は送信しません。別の言語用の隠し欄は不要です。

:::example {id="smart-components/language/form" label="フォームでの言語選択" preview=sandbox log="change" log_console=true log_open=false}
:::

### スクリプトからの操作

`select({value})` は操作時と同様に言語を選び、`reason: "api"` を渡します。成功は `{outcome: "applied", value}`、拒否は `{outcome: "refused", reason}`。理由は unknown、unchanged、disabled、prevented です。`toggleMenu()` は menu と search のメニューを開閉します。

:::example {id="smart-components/language/api" label="スクリプトから選択" preview=sandbox log="change" log_console=true log_open=false}
:::

## 利用場面

### サイトヘッダー

`size="1/2"` にすると[サイトヘッダー](/ja/smart/composite/site-header/)の tools スロットでテーマ切り替えと高さが揃います。

```html
<sf-header-site>
  <sf-language slot="tools" languages="ja en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### 設定メニュー

ヘッダーに余裕がなければテーマや文字サイズと一緒に設定に入れられます。[設定](/ja/smart/navigation/settings/)の `look="drill"` は「言語」の下に現在言語を示し、選ぶと同じ場所に言語リストを開きます。`id: "language"` の `sf-settings-changed` を受けてサイトが対象ページへ移動します。ここでも項目は言語の自称名を使います。

:::example {id="smart-components/language/settings-menu" label="設定メニューの言語" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### フッター

フッターでは、言語をほかのリンクと並べて置きます。`trigger="name"` は現在の言語の名前を、置かれた場所の色と文字サイズのリンクとして表示します。そのため、フッターの小さな文字がこのリンクのサイズも決めます。開くメニューはヘッダーのボタンと同じです。

:::example {id="smart-components/language/footer" label="フッターの言語リンク" preview=sandbox log="change" log_console=true log_open=false}
:::

### 右から左に書く言語

アラビア語、ヘブライ語、ペルシア語、ウルドゥー語などでは `dir="rtl"` を設定し、行の開始端が右になります。`change` の `detail.dir` は変更前に方向を伝えるので、独自に移動する場合も利用できます。

:::example {id="smart-components/language/rtl" label="アラビア語の表示" preview=sandbox log="change" log_console=true log_open=false}
:::

## アクセシビリティ

- ボタンは「言語：日本語」のようにラベルと自称名で読み上げ、コードは名前に含めません。メニューの有無と開閉状態も伝えます。
- 横並びは label を名前に持つラジオグループです。各候補にその言語の lang が付き、Deutsch はドイツ語の音声で読めます。Tab で現在言語へ移動し、矢印、Home、End でフォーカスを動かし、Enter またはスペースで確定します。
- メニューも label で命名し、各言語はラジオ形式のメニュー項目です。矢印・先頭文字で移動し、Enter で選択、Escape で閉じてトリガーに戻ります。検索ありでは検索欄から下矢印で候補へ移動できます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `languages` | 文字列 | 空 | — | 言語。BCP 47 コードをスペースまたはカンマで区切ります（「ru en de ar」「pt-BR」）。各言語はその言語自身の名前と英語名で表示されます。対応する 56 言語の名前はコンポーネントに含まれ（`data/names.json`、CLDR）、それ以外はブラウザーが名前を付けます（`Intl.DisplayNames`）。`published` を指定するとこれに代わり、`items` を指定すると両方に代わります。 |
| `published` | 文字列 | 空 | — | サイトで公開している言語のコード（「en ru ar」。それぞれ SIMAI 言語レジストリのロケール、slug、または別名）。ローカライズ標準（1.10.0）§6 の切り替えです。一覧はレジストリ（`SF.locales`、コア）から取得します。公開言語をレジストリの順に並べ、それぞれレジストリにあるその言語自身の名前、URL のセグメントとしてレジストリの slug（zh-Hans は zh-hans）、レジストリの書字方向を使います。レジストリにないコードは除外されます（オーナー決定 C278）。`languages` に代わり、`items` を指定すると両方に代わります。レジストリを公開しないコアでは、コードは `languages` として読み取られます。 |
| `href` | 文字列 | 空 | — | 各言語のサイトのアドレスのテンプレート。`{code}` は BCP 47 の言語コード、`{slug}` は URL のセグメント（レジストリの slug、`zh-hans`。なければ小文字のコード）、`{path}` はこのページのパスの残りです。「/{code}/」は /ru/ と /en/ になります。「/{slug}/{path}」はローカライズ標準（1.10.0）§6 の規則で、/ru/framework/button/?tab=api#props では英語の行が /en/framework/button/?tab=api#props に移動します。言語のセグメントだけを置き換え、パスの残り、クエリ、アンカーは保ちます（ページのパスが言語で始まらない場合は何も保ちません）。独自の `href` を持つ言語はそれを使います。アドレスを持つ言語は、ページに適用するのではなく移動先になり、メニューの行は本物のリンクになります。この `href`、`hreflang` を持つアンカーで、ページが開かれている言語には `aria-current="page"` が付きます。 |
| `missing` | 文字列 | 空 | — | このページの翻訳がない言語コード。候補に残し、翻訳がなくトップへ移動する旨を表示します。 |
| `home` | 文字列 | 空 | — | 各言語のサイトのトップページのアドレス。`{code}` または `{slug}` を使ったテンプレート（「/{slug}/」）で、`missing` の言語の移動先になります。未指定なら、未翻訳の言語はその言語の `href` に移動します。 |
| `mode` | 文字列 | `auto` | `auto`, `inline`, `menu`, `search`, `field` | auto は既定で 2 言語からボタンとメニュー、search-from 以上で検索欄も表示します。inline はすべての言語をセグメントで表示、menu はメニュー、search は検索付きメニュー、field はフォーム欄です。 |
| `inline-max` | 整数 | `1` | 1 以上 | auto がセグメント表示にする最大言語数。既定の 1 では複数候補は常にメニューです。 |
| `search-from` | 整数 | `8` | 2 以上 | auto で検索欄を表示し始める言語数。 |
| `labels` | 文字列 | `name` | `name`, `code` | inline で言語自身の名前を出すか、コードを出すか。コード表示時も読み上げ名は言語名です。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 共通のサイズ段階。ボタン・セグメントともに同サイズの操作と高さが揃います。メニュー行の高さは 1/2 以下と 1 以上の 2 段階です。 |
| `trigger` | 文字列 | `code` | `code`, `icon`, `name` | メニューを開く外観。code は翻訳アイコン・コード・矢印、icon はアイコンのみ、name はアイコンと現在言語の自称名をリンク風に表示します。 |
| `shrink` | 文字列 | `none` | `none`, `code` | 親から省スペース表示を要求されたとき、code は翻訳アイコンを隠して言語コードと矢印だけにします。読み上げ名とヒントは保たれます。sf-header-site はナビゲーションを縮小する前に data-shrunk を設定できます。none または icon、name、inline、field は縮小しません。 |
| `apply` | 文字列 | `page` | `page`, `none` | URL のない言語を選択した際、page はページの言語と方向を更新し、none は値だけを変えます。 |
| `remember` | 文字列 | 空 | — | 選択を保存するキーの名前。SF.Preferences の sf-language/ 以下、ブラウザーでは sf-pref:sf-language/ 以下に保存し、設定ホストにも通知します。初回描画前の復元はサイトが行います。 |
| `label` | 文字列 | — | — | グループとメニューの名前。トリガーでは現在言語の自称名も含めて読み上げます。 |
| `name` | 文字列 | 空 | — | フォーム送信の名前。選択した言語コードを送り、フォームリセットは初期値、無効な欄は送信対象外です。 |
| `disabled` | 真偽値 | 偽 | — | トリガーまたは切り替えを無効にします。 |
| `value` | 文字列 | 空 | — | 選択中のコード。省略時は html の lang に完全一致する言語、同じ基本言語、先頭候補の順に使います。 |
| `items` | リスト | `[]` | — | 独自リスト [{code, label?, short?, href?, missing?}]。label は自動の言語名を置き換え、short は短縮表示、href は個別 URL、missing はこのページが未翻訳であることを指定します。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `select(args: object\|string)` | オブジェクト | reason が api の change を送って言語を選びます。対象外は unknown、選択済みは unchanged、無効は disabled、イベントのキャンセルは prevented で拒否します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | 言語が選ばれたとき、変更の前に送られる要求。キャンセルすると何も変わりません（切り替えは元に戻ります）。自分で移動するサイト（ルーター、パスを保つ Docara のページ）はキャンセルしてから移動します。キャンセルしなければ値がコードになり、`remember` が記憶し、要素は `href` に移動するか（新しいタブで開いたメニューのリンク行は change を送りません）、`apply page` ならページに言語を適用します。連携に使うイベント名です。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-language>`、契約 `smart.language`、バージョン `1.10.4` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると初期領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 横並びは Tab、矢印、Home、End、Enter、スペースで操作します。メニューは矢印と先頭文字で移動し、Escape で呼び出し元に戻ります。検索付きは検索欄に、検索なしは選択中の項目にフォーカスします。携帯のシートではキーボードが出ないよう選択項目にフォーカスします。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## 関連項目

- [サイトヘッダー](/ja/smart/composite/site-header/) — 言語選択の配置。
- [セグメント切り替え](/ja/smart/actions/segmented/) — 少数の言語を横並びで表示。
- [コンテキストメニュー](/ja/smart/navigation/context-menu/) — menu と search のメニュー。
- レシピ「[サイトヘッダー](/ja/recipes/navigate/site-header/)」。
