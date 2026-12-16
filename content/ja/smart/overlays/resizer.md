---
title: "幅の調整"
description: "パネルの端にマウスホイール：幅はドラッグまたはキーボードで変更し、ダブルクリックで元のサイズに戻します。"
---

# 幅の調整

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

幅の変更 — パネルの端にあるハンドル：マウス、ペン、またはタッチでドラッグして幅を調整し、キーボードの矢印キーで変更、またはダブルクリックで元のサイズに戻します。メニューのカラム、サイドパネル、および詳細に隣接するリスト領域に適用します。

## サンプル

:::example {id="smart-components/resizer/overview" label="メニューの幅"}
:::

## マークアップ

ハンドは自身の親の内部端に配置されます。（`inline-end`）パネルが親でない場合、最も近い親要素をセレクターで指定します。（`target`）パネルは `position: static` ハンドにより `relative` を実行します。

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="メニューの幅"></sf-resizer>
</nav>
```

- `min` および `max` — CSS の単位で指定できる幅の上限、トークンも対応；パーセントはパネルの親要素に対して計算されます。デフォルトでは `12rem` および `40rem` です。
- `property` — シンプル変数に幅を記録します。これがないと、幅は `inline-size` パネルに記録されます。
- `step` は矢印キー一回で幅を変えるピクセル数で、既定値は 16 です。`Shift` を押しながら操作すると四倍になります。ハンドルをつかめる範囲は境界を中心に幅 24 px、タッチ操作では 44 px です。通常はパネル自体の細い境界線だけが見えます。ポインターを境界にしばらく置くと 2 px の線が現れ、ドラッグ中やフォーカス時にはすぐに表示されます。キーボードでフォーカスすると、この範囲を囲む通常のフォーカスリングが現れます。

パネルがスクロールする場合や、`.sf-workspace` の領域のように `overflow` が `visible` ではなく内容が切り取られる場合、ハンドルは切り取り範囲の外に出して実測したパネル端に配置します。そのため行と一緒にスクロールしません。ハンドルは第 7 層（`z-index: 70`）にあり、第 6 層にある[管理メニュー](/ja/sets/admin/admin-menu/)のルートなど、パネル内の位置指定された要素より上、ページのポップアップレイヤーより下に表示されます。

## バリエーション

### 端末

パネルの開始部でハンドは `edge="inline-start"` で指定され、デフォルトでは `inline-end` です。

:::example {id="smart-components/resizer/edge" label="パネルの開始側の端にあるハンドル"}
:::

### 折りたたみ

`collapsible` を指定するとパネルを折りたためます。最小幅を越えてさらに最小幅の半分だけ端を引くと、境界線とハンドル、「表示」ボタンだけが残ります。反対方向にドラッグするか「表示」を押すとパネルが戻ります。ハンドルで `Enter` を押すと折りたたみと直前の幅への復元を切り替えます。折りたたんだパネルには `data-folded` が付き、内容は非表示になります。折りたたみ状態は幅とともに記憶されます。サイト側で幅を管理する場合は、`width: 0` を受け取り、復元時に `value="0"` を渡します。

:::example {id="smart-components/resizer/collapsible" label="パネルを折りたたむ"}
:::

## 状態

### 無効状態

`disabled` — ハンドは見えますが、幅は変更しません。

:::example {id="smart-components/resizer/state-disabled" label="無効なハンドル"}
:::

## 行動

### 言語

ハンドルの名前とヒントはページの共通言語で提供されます：最も近い `[lang]`、それ以外はドキュメントの言語、それ以外は英語です。パッケージには2つの言語が含まれます。

| 言語 | 名前 | ヒント | 値 | 折りたたまれた | ボタン |
|:---|:---|:---|:---|:---|:---|
| `ru` | Изменить ширину | Тяните или нажимайте стрелки; двойной щелчок возвращает ширину. | 27 % | Свёрнуто | Показать |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

キーワード：`label`, `hint`, `value` (`{n}` — パーセント), `folded`, `show`

`SF.language.use('en')` 言語を切り替えます。ページ上に既に存在するラーメンは、再読み込みなしで直ちに名前を変更します。他の言語は、共通語彙リストを通じて追加されます。

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

言語の切り替え時にアトリビュート `label` の値は変更されません：サイトがその値を設定しています。ページの言語については、[インターフェイスの言語](/ja/guide/size-and-type/language/) の項目をご覧ください。

### 幅はどこに保存されていますか

自社コンポーネントはサーバーに何ら送信しません。3つのメモリレベルがあります。

1. `storage-key` および `value` がなければ、幅はページの再読み込みまで維持されます。
2. `storage-key` があれば、幅は `sf-resizer/<storage-key>` をキーとする[個人の表示設定](/ja/guide/smart-components/view-preferences/)としてブラウザーに保存されます。サイトで利用者別の設定保存（`SF.Preferences.useHost`）を有効にしていれば、サーバーにも保存されます。ダブルクリックすると記録を消去します。
3. 個人設定を管理していて `SF.Preferences.useHost` を使わないサイトは、`sf-resizer-resize` を監視し、`phase: 'end'` と `'reset'` で利用者の幅を保存します。次回は保存値を `value` に渡します。`value` はブラウザー内の記録より優先されるため、どの端末でも同じ幅になります。

1つの方法を選択してください。 `SF.Preferences.useHost` に接続されたサイトは、スライダーにのみ `storage-key` を設定し、値 `sf-resizer/<storage-key>` をブロック `data-sf-preferences` に格納します。値が存在しない場合、 `null` になります（詳細は[ホストストレージの接続](/ja/guide/smart-components/view-preferences/#ホストのストレージを接続する)を参照してください）。

イベント `sf-resizer-resize` は `{width, phase}` から来ます： `move` — ドラッグ中、 `end` — キー押下またはドラッグ後に、 `reset` — 戻り後に。ウィンドウがすでに閉じられた場合、保存された幅は範囲内に戻されます。

保存された幅は、ロードローダーが要素を接続した後、最初のフレームで設定されます。その前に、パネルはCSSのデフォルト幅で表示され、遅い接続ではその端がずれることもあります。パネルがすぐにユーザーの幅で表示されるようにするには、そのユーザーの幅を知っているサーバーがパネルのマークアップにその幅を記述します。

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

サーバーなしのページは直ちに変数を設定します。 `core.js`: `SF.Preferences` はすでに存在し、値は `sf-resizer/<storage-key>` キーの下に `{v: 1, width}`（ピクセル単位の幅）として保持されています。

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

スクリプトはパネルのマークアップの後に配置されます。

### ハンドが存在しない場所

パネルの隣のコンテンツには少なくとも `min` の幅を残します。狭い画面では残りの空間に収まるようパネル幅が制限され、余裕が戻ると元の幅に戻ります。パネルと隣接要素が収まる領域が 40rem 未満の場合（`.sf-workspace` と同じ基準）、または `.sf-workspace` が狭幅レイアウトの場合、ハンドルは表示されません。

幅の基準になるのは、パネルの幅に依存しない最も近い親ブロックです。カラムを包むだけの要素（`display: contents`、インラインブロック、`float`、幅が `max-content` または `fit-content` の要素、横方向の flex 内で伸びず内容に幅を合わせる要素）は飛ばし、その外側のブロックを使います。`container-type` を持つブロック自体は基準になります。そのため、管理メニューの二つのカラムがページ領域の横に並ぶ場合、広い画面ではハンドルを表示し、狭い領域やスマートフォンでは隠します。ハンドルがないときはパネルを一つだけ表示し、利用者が選んだ幅と折りたたみ状態は画面が広くなるまで保持します。

### タブレットでカラムになるパネル

狭い画面では通常、サイドメニューを本文の上に全幅で表示するため、幅の調整は不要です。幅を変数から設定するルールはプロジェクトの CSS で `md` 以上に限定し、`md` 未満でハンドルを隠すルールもそこに記述してください。`<sf-resizer>` の `display` は、ユーティリティより優先されるコンポーネントレイヤーにあるため、`hidden` ユーティリティだけでは隠せません。[ユーティリティとコンポーネント](/ja/guide/utilities/utilities-and-components/)を参照してください。

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### 他の地域にも同じ動作です: `SF.Resizer.attach`

パネルの内部に配置できない境界は、関数 `SF.Resizer.attach(root, {handles, session})` で同じ動作に接続されます。テーブルの列の境界はこのように構成されています。 `handles` は `root` 内のスライダー（スライダーは再描画可能）を指します； `session(handle)` は変更される内容を返します。

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

ドラッグ、キーバインド、ダブルクリック、カーソル、アクセシビリティの端末設定はすべて同じです。

## アクセシビリティ

- ハンドル — 分離要素： `role="separator"`、正常です `Tab` かつパネル（`aria-controls`；パネルに `id` が存在しない場合、ハンドルを提供します）。
- その値は、 `min` から `max` までの割合、0 から 100 まで：ディクターより「メニューの幅、27％」、収められたパネルでは「収められた状態」となります。
- 利用可能な名前は `label` です；その名前がなければ、ページの言語で「幅を変更」になります（詳細は [言語](#言語) を参照）。
- 矢印は、指す方向に端を1ステップ移動させ、右から左へも同様です。 `Home` および `End` は境界を設定します。
- `Enter` を収め、`collapsible` のパネルを返す。その他の場合は、ページのスタイルから幅を返す。ダブルクリックは常にページのスタイルから幅を返す。スペースは何もしない。

## ガイド

### 属性

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `min` | 文字列 | `12rem` | — | パネルの最小幅、たとえば `12rem` または `50%` です。 |
| `max` | 文字列 | `40rem` | — | 最大の幅は、CSSの長さです。 |
| `property` | 文字列 | 空です | — | パネルのCSS変数に幅を記録します。その変数がない場合、幅はinline-sizeに記録されます。 |
| `target` | 文字列 | 空です | — | 最も近い親要素で、パネルであることを指定します。これがない場合、親要素になります。 |
| `edge` | 文字列 | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | 数 | `16` | 1 から | 矢はピクセル単位でシフトされます。Shiftを押すと4ステップ分シフトされます。 |
| `storage-key` | 文字列 | 空です | — | このブラウザでの幅（および展開状態）を、ビューの設定として保存します `sf-resizer/<key>`（`SF.Preferences`）；ダブルクリックでその設定を削除します。 |
| `label` | 文字列 | — | — | 利用可能な名前；デフォルトではページの言語で「幅を変更」です。 |
| `disabled` | はい/いいえ | いいえ | — | — |
| `collapsible` | はい/いいえ | いいえ | — | パネルを半分の `min` をドラッグして `min` に引き寄せると、端に収められます。Enterキーでパネルを収め、元の幅に戻します。端にある「表示」ボタンをクリックするとパネルが表示されます。デフォルトでは無効です。 |
| `value` | 数 | — | — | ホスト（ユーザー設定）が保管するピクセル単位の幅；ブラウザのメモリよりも強い。 `collapsible` `0` — 抜き出しパネル。 |
| `aria-label` | 文字列 | 空です | — | — |

#### すべてのコンポーネントで使用されるもの

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空です | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空です | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

パブリックメソッドは存在しません。

### イベント

イベントは自身の要素に到達し、上昇します。名前内の動詞は、[共通の辞書](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | いつになるか |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### パーソナルビュー

キー `sf-resizer/<storage-key>`；フォーマットのバージョン — `v: 1`。「最初のレンダリング用」という列で「はい」という意味は、サーバーがフィールドをページのブロック `data-sf-preferences` に設定できるということです。

| フィールド | タイプ | 書きます | 最初の描画のため | その中には何があるのか |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | はい | 人がパネルに触れられる範囲の幅（ピクセル単位のCSS）；適用時には `min` および `max` に制限されます。 |
| `folded` | `boolean` | `sf-resizer` | いいえ | パネルが折りたたまれています（`collapsible`）； `width` — そのパネルが戻る幅です。 |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-resizer>`、契約 `smart.resizer`、バージョン `1.5.2` |
| 提供バージョン | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。Studio で動作確認済みです。製品への組み込みは未検証です。 |
| コードの読み込み前 | 読み込み前のプレースホルダーはありません。詳しくは[読み込み前の領域の確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 読み方として区切り；署名の付記を推奨しますまたは `aria-label`；キーボードから： `←`, `→`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`. |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| クラスの定義 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## 関連項目

- [ドラッグ＆ドロップ](/ja/smart/editor/sortable/)
- [データの表現](/ja/sets/view/table/)
