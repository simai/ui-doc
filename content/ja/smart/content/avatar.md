---
title: "アバター"
description: "人物や組織を写真、頭文字、アイコンで表します。名前や説明付きの表示も選べます。"
---

# アバター

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

人物または組織の写真、頭文字、代替アイコンを表示します。接続状態や認証済みプロフィールの印も付けられます。リンク付き表示やグループには[アバターの組み合わせ](/ja/smart/content/avatars/)を使えます。

静的なマークアップには同じ外観の[アバターの CSS クラス](/ja/components/content/avatars/)を使います。このコンポーネントも同じクラスを利用しています。

## 使用例

:::example {id="smart-components/avatar/overview" label="頭文字、状態、名前付きのアバター"}
:::

## マークアップ

aria-label に人物名を指定し、写真、表示テキスト、または頭文字の元になる名前を渡します。

```html
<sf-avatar text="青" aria-label="青木 花"></sf-avatar>
```

template は default（アバターのみ）、label（[名前付き](#名前付き)）、card（[カード](#カード)）から選びます。online-indicator、company-badge、verified-badge の各スロットで状態アイコンを置き換えられます。

## バリエーション

### 表示内容

`image-url`, `text`, `heading` • [属性の一覧](#属性)

image-url の画像、text の文字、heading または明示的な aria-label の頭文字の順に表示します。どれもない場合は人物アイコンです。通常の画像は装飾扱いで、人物名はアバターのアクセシブルな名前で伝えます。

:::example {id="smart-components/avatar/content" label="画像、頭文字、アイコン"}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

size は 1/4 から 3 の段階で選べます。既定は 1 です。

:::example {id="smart-components/avatar/sizes" label="1/4 から 3 までのサイズ"}
:::

### テキストの行高に合わせる

`line` • [属性の一覧](#属性)

一覧や表のセルでラベルの横に置く場合、line に 1/2、1、2 を設定すると同じフォームサイズのテキストの行高に収まり、行が広がりません。

:::example {id="smart-components/avatar/line" label="テキスト行に合わせたサイズ"}
:::

### 形状

`shape` • 既定値 `circle` • [属性の一覧](#属性)

既定の circle は円形です。組織やプロジェクトには shape="square" で角形にできます。

:::example {id="smart-components/avatar/shapes" label="円形と角形"}
:::

### 状態

`status`, `aria-label` • [属性の一覧](#属性)

status はアバターの隅に印を付けます。online は点、away はリング、offline は印を表示せず、company と verified は専用アイコンを使います。online-indicator、company-badge、verified-badge でアイコンを変更できます。接続状態はアクセシブルな名前にも含まれます。

:::example {id="smart-components/avatar/status" label="接続状態とプロフィールの種類"}
:::

### 件数と新着の点

`badge-count`, `size`, `badge-dot` • [属性の一覧](#属性)

- badge-count は上部の行末側に付ける正の整数の件数です。空または 0 なら消えます。1/4、1/3、1/2 のサイズでは件数を点で表示します。
- badge-dot は数を示さず新着の存在を伝えます。
- badge-cap は表示上限（既定 99）で、超えると 99+ のようになります。
- badge-label で未読や新着の文言を変更できます。件数の位置には {count} を使い、複数形がある言語では縦線で区切ります。

読み上げ名は「青木 花、未読 3 件」のように正確な件数を含みます。status は下部の行末側に残ります。バッジの配置は[アンカー付きバッジ](/ja/components/feedback/badges/#アンカー用のバージョン)を参照してください。

:::example {id="smart-components/avatar/badge" label="件数バッジと新着の点"}
:::

### 名前付き

`heading`, `description`, `no-wrap` • [属性の一覧](#属性)

template="label" はアバターの横に heading の名前と description の 2 行目を置きます。no-wrap を付けると両方とも 1 行で末尾を省略します。

:::example {id="smart-components/avatar/label" label="名前と説明"}
:::

### カード

`heading`, `meta`, `description` • [属性の一覧](#属性)

`template="card"` はカードです。画像、`heading`、アイコン `meta-icon` 付きの行 `meta`（または `description`）で構成します。`card-variant` は画像の比率を `square` または `portrait` で指定し、`image-alt` はその代替テキストです。写真がない場合も、カードは同じ比率で画像の領域を確保します。`heading` に名前があれば色付きの背景にイニシャルを表示し（`hue` が空なら `hue="auto"`）、名前がなければニュートラルな背景に人物のアイコンを表示します。

:::example {id="smart-components/avatar/card" label="写真ありと写真なしのカード" preview=sandbox}
:::

### 頭文字の色

`hue`, `heading`, `aria-label` • [属性の一覧](#属性)

頭文字の既定色はグレーです。hue を使うと[固定パレット](/ja/guide/colour/palettes/#固定パレット)から色を選び、明暗両テーマで明るい背景に濃い文字を表示します。会話一覧などで人物を文字と色の両方で見分けられます。

hue="auto" は heading、aria-label、text の順で名前を取り、pink、amber、lime、green、teal、sky、indigo、violet の 8 色から選びます。同じ名前はブラウザーでもサーバーでも同じ色になり、サーバーが初期 HTML にクラスを出力できます。名前がなければグレーです。

色が変わるのは頭文字だけです。写真は写真のまま、人物アイコンはグレーです。--sf-avatar-background-color を指定すると hue より優先されます。静的なマークアップでは `sf-avatar sf-avatar--text sf-hue-teal` のように指定します。

:::example {id="smart-components/avatar/tones" label="頭文字の色"}
:::

## 状態

### 無効

`disabled` • [属性の一覧](#属性)

disabled は default と label のアバターがボタンとして動作する場合に操作を無効にします。

:::example {id="smart-components/avatar/state-disabled" label="通常と無効のアバター"}
:::

## 動作

### クリックとスクリプトからの生成

メニューやポップオーバーを開くアバターはボタンです。固有のクリックイベントはないため、プロフィールへの移動には href、独自の操作には通常の click を使います。コードから生成してメニューを開く場合も、トリガーであることを明示してください。

```js
const avatar = await SF.createAsync('avatar', {
  text: '青',
  ariaLabel: '青木 花',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.setAttribute('href', '/profiles/aoki/');
```

## 利用場面

### ユーザーメニュー

ヘッダーのアバターから[ユーザーメニュー](/ja/smart/navigation/context-menu/)を開きます。最初に名前とメールアドレスを示して、利用中のアカウントを確認できるようにします。その後にプロフィール、通知、テーマ、設定を置き、最後に分けてログアウトを配置します。badge-count はメニューを開く前に新着を示します。「青木 花、ユーザーメニュー」のように名前と目的を伝え、aria-haspopup="menu" を付けます。

:::example {id="smart-components/avatar/user-menu" label="アバターで開くメニュー"}
:::

### ゲストとログイン

未ログイン時は同じ位置にログインボタンを表示します。ボタンとアバターを同じ size="1/2" にすれば、ログインの前後でヘッダーの高さが変わりません。

:::example {id="smart-components/avatar/sign-in" label="ゲストとログイン後の表示"}
:::

## アクセシビリティ

- プロフィールへのリンクやメニューのトリガーは Tab で移動できます。一般的な「アバター」という名前だけでは区別できないため、人物名を指定してください。
- 装飾の画像や状態のアイコン自体は読み上げの対象外です。状態や目的がアクセシブルな名前から分かることを確認してください。
- label では表示名の heading と操作要素の aria-label が同じ人物を指すようにします。一方は表示テキスト、もう一方は操作の名前です。
- card の画像の代替テキストは image-alt で指定します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | アバターのサイズ段階。 |
| `line` | 文字列 | 空 | 空、`1/2`, `1`, `2` | 表のセルやラベルの横で同段階のテキスト行の高さに合わせます。 |
| `shape` | 文字列 | `circle` | `circle`, `square` | 円形、または組織・プロジェクトなどに使う角形。 |
| `href` | 文字列 | 空 | — | プロフィールの URL を指定すると、人物名を名前に持つリンクとして Tab で移動できます。操作のないアバターは名前付きの画像で、Tab 順に入りません。メニューなどのトリガー（slot="trigger" またはホストの aria-haspopup）はボタンになります。 |
| `image-url` | 文字列 | 空 | — | 画像の URL。読み込み中や読み込み失敗時には text・heading の頭文字、または代替アイコンを表示し、読み込み後に写真を重ねます。 |
| `image-alt` | 文字列 | 空 | — | カードテンプレートの画像の代替テキスト。 |
| `no-wrap` | 真偽値 | 偽 | — | label と card の見出し・説明をそれぞれ 1 行に抑え、末尾を省略します。 |
| `text` | 文字列 | 空 | — | 写真の代わりに表示する頭文字。画像の読み込み中にも使います。未指定なら名前から生成します。 |
| `icon` | 文字列 | 空 | — | ボット、システム、サービスの代替アイコンとして使う Material Symbols の名前。画像や頭文字を表示できない場合に使います。 |
| `hue` | 文字列 | 空 | 空、`auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | 頭文字の色。固定パレットの色を明示するか、auto で名前から一貫した色を選びます。 |
| `expressive` | 真偽値 | 偽 | — | 64 px 以上の色付き頭文字に、同じ色調のグラデーション背景を付けます。サイズ段階 3 までは最大 56 px のため平坦なままです。写真、代替アイコン、中立色の表示には適用しません。data-sf-style="expressive" で範囲全体、strict で通常表示に戻せます。 |
| `status` | 文字列 | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | online は点、away はリング、offline はマーカーなし。company と verified は専用アイコン、none は表示なしです。接続状態はページの言語でアクセシブルな名前に含まれます。 |
| `heading` | 文字列 | 空 | — | 人物名。label と card で表示し、頭文字とアクセシブルな名前の生成にも使います。 |
| `description` | 文字列 | 空 | — | 人物名の下の説明。役割やチーム名などを label と card で表示します。 |
| `meta` | 文字列 | 空 | — | カードに表示する都市名などの短い情報。 |
| `meta-icon` | 文字列 | 空 | — | カードの meta の前に置く Material Symbols のアイコン。 |
| `card-variant` | 文字列 | `square` | `square`, `portrait` | カード画像の縦横比。square は正方形、portrait は縦長です。 |
| `disabled` | 真偽値 | 偽 | — | 無効な外観にし、操作ボタンの場合は操作できなくします。 |
| `badge-count` | 文字列 | 空 | — | 正の整数で件数を表示します。空または 0 は非表示。badge-cap を超える値は「99+」のように省略しますが、読み上げ名は実際の数です。 |
| `badge-dot` | 真偽値 | 偽 | — | 件数がない場合に新着を示す点を付けます。件数の指定が優先されます。 |
| `badge-cap` | 整数 | `99` | 1 以上 | 表示する最大値。超えるとプラス記号を付けます。 |
| `badge-label` | 文字列 | 空 | — | バッジの読み上げとツールチップの文言。点の場合はメッセージ全体を指定し、件数の場合は {count} を使い、言語に複数形があれば縦線で区切ります。 |
| `aria-label` | 文字列 | 空 | — | アクセシブルな名前。省略時は heading、text、ページ言語の既定名の順に使います。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-avatar>`、契約 `smart.avatar`、バージョン `1.8.8` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 操作のない場合は名前付き画像です。ラベルまたは aria-label を指定し、リンクやトリガーの場合は Tab で移動できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## 関連項目

- [アバターの CSS クラス](/ja/components/content/avatars/) — 静的なマークアップによる同じ外観。
- [アバターの組み合わせ](/ja/smart/content/avatars/) — リンクやグループなど。
- レシピ「[メールと会話の一覧](/ja/recipes/find/mail-chat-list/)」。
