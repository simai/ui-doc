---
title: "色の役割"
description: "色の役割は、色の用途に名前を付け、テーマごとにパレットのトーンを割り当てるトークンです。"
---

# 色の役割

色の役割は、色の用途に名前を付け、テーマごとにパレットのトーンを割り当てるトークンです。役割を使えば、同じマークアップでライトテーマとダークテーマの両方に対応できます。

## 色の役割とは

**色の役割** — それは色の目的を示すトークンです。「主要なアクセント」「領域の背景」「エラーフォンのテキスト」「コントロールの境界線」などです。役割は、各テーマごとにパレットから特定のトーンに目的を結びつけます。

コンポーネントとユーティリティは、役割でしか色を定義しません。ボタンは `--sf-primary` を要求し、特定のトーンはテーマで決定されます。

状態（ホバー、選択、クリック）は、要素の上に独立したスローサーフェスではなく、それぞれの役割—— `-hover`, `-active`, `-state-*`——で表現されます。これらは通常のCSSプロパティおよび通常のユーティリティクラスで適用できます。

## 役割、前景色、コンテナの関係

各色の役割は、1つの色ではなく、**ファミリー**です。そのファミリーは、1つのスケジュールに基づいて構成されています。 `primary`、`secondary`、`tertiary`、`success`、`warning`、`error`、`info` に対しては、同じスケジュールが適用されます。 `primary` の例を挙げます。

| 役割 | 用途 | 明るいテーマ | ダークテーマ |
|:---|:---|:---|:---|
| `--sf-primary` | 濃い色の塗りつぶし、強調テキストおよびアイコン | トーン 40 | トーン 80 |
| `--sf-primary-hover` / `-active` | ホバー / ナビゲーションで | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | テキストとアイコン `--sf-primary` | 白 | トーン 20 |
| `--sf-primary-container` | トーンの役割をもつ落ち着いたパラメータ | トーン 50、12 % | トーン 50、24 % |
| `--sf-primary-container-hover` / `-active` | ホバー／クリック時のパラクス | 16 % / 20 % | 28 % / 32 % |
| `--sf-on-primary-container` | プレースホルダーのテキストとアイコン | トーン 10 | トーン 90 |
| `--sf-on-primary-container-graphic` | プレースホルダーの大きなグラフィック | トーン 50 | トーン 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | 表面の上に配置される状態のレイヤー | トーン 50: 4 / 8 / 12 % | トーン 90: 4 / 8 / 12 % |
| `--sf-primary-container-strong` | 色の役割における強いヴァルの効果 | トーン 50、24 % | トーン 90、24 % |
| `--sf-primary-outline` | トーンの役割 | トーン 50 | トーン 60 |

システムのルール：

- **背景とコンテンツはペアで使用されます。** `--sf-primary` には `--sf-on-primary` を、 `--sf-primary-container` には `--sf-on-primary-container` を設定します。このペアは、両方のテーマでコントラストを保つように選ばれます。異なるペア（たとえば、 `--sf-on-surface` と `--sf-primary`）は、あるテーマでは正常に動作するものの、別のテーマでは失敗する可能性があります。
- **同じ色でも、強い塗りとコンテナでは強調の度合いが異なります。** 強い塗りは画面で最も重要な操作に1か所だけ使います。トーナルボタン、ステータスラベル、選択中の行など、控えめに示す要素にはコンテナを使います。
- **コンテナの背景は半透明です。** 役割に対応する色のトーン50をサーフェスに重ねるため、白いページでも、灰色の背景でも、浮き上がったパネルでも、同じように見分けられます（[不透明度](/ja/guide/colour/transparency/)）。
- **ダークテーマはインバースではありません。** ダークテーマにおける濃淡の役割は、明るいトーン（80）で表現され、その上に表示されるテキストはより濃いトーン（20）になります。トーンの段階がこの読めないテーマを可能にしています。

コンポーネントが役割をどのように使用するか — カーソルの例で：

| ボタンの種類 | 背景 | テキストとアイコン |
|:---|:---|:---|
| 塗られた（`default`） | `--sf-primary` | `--sf-on-primary` |
| トーン（`tonal`） | `--sf-primary-container` | `--sf-on-primary-container` |
| 枠線付き（`outline`）と `ghost` | 透明 | `--sf-primary` |
| 無効な塗りつぶしボタンまたはトーナルボタン | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

コンポーネントの `scheme`（[設定：コンポーネント共通の用語](/ja/guide/components/settings/#コンポーネント共通の設定)）で役割の系統を選びます。`scheme="primary"` ではprimary系、`scheme="on-surface"` ではニュートラルなコンテンツ色を使用します。

以下のサンプルは現在版の変数から集めたものです。ドキュメントの設定で明るいテーマと暗いテーマを切り替えます。各カードの背景とテキストは自動的に変化します。これは「役割」であるため、プリミティブではありません。

:::example {label="組み合わせ"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primary</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondary</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiary</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Success</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Warning</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Error</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface Container</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface Inverse</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## アクセントカラー

- **Primary** — メインの強調。最も重要なアクションまたは選択された状態。画面に1〜2つの primary を推奨します：すべてが選択されている状態と、何も選択されていない状態で。
- **セカンダリ** — primary の弱い関連要素で、頻出・繰り返しの要素に使用：メニュー項目、タブ、リスト内のボタンなど。
- ** tertiary ** — primary アクセントと対比：主要な行動とは対照的に、異なるものを強調します。訪問済みのリンクやコードの背景にはこの色が使われます。

3つのアクセントにより階層が定義されます。主要なもの — primary、頻出なもの — secondary、特別なもの — tertiary です。

図は、インターフェイス内で primary の役割とそのペア on-primary がどこに位置するかを示しています。

![primaryの使用例：主要なボタン、選択中のタブ、自分が送信したチャットメッセージ](/ja/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## 状態を示す色

- **Info** — 情報メッセージ。
- **成功** — 成功した結果。
- **警告** — 注意を要する通知。
- **エラー** — エラーまたは危険な操作。

状態の役割もアクセントと同じ構成です（[役割、前景色、コンテナの関係](#役割-前景色-コンテナの関係)）。コンポーネントの `status` の値（`info`、`success`、`warning`、`error`）に対応します。詳しくは[設定：コンポーネント共通の用語](/ja/guide/components/settings/#コンポーネント共通の設定)を参照してください。状態が `neutral` の場合は、ニュートラル系の `--sf-neutral`、`--sf-on-neutral`、`--sf-neutral-container` を使います。

ステータスパレットは固定です。[ブランドカラー](/ja/smart/forms/color/#ブランドカラー)を変えるとアクセント系とニュートラル系のパレットが変わりますが、`info`、`success`、`warning`、`error` は変わりません。状態を示す色は固定パレットを参照します。たとえば `info` には青の `--sf-blue-50` を使うため、情報メッセージはブランドカラーによらず青で表示されます。

ステータスは意味であり、装飾ではありません。エラーは必ずその役割を完全に持ちます：赤い境界線、赤いメッセージテキスト、赤いアイコン。エラーのアイコンは中性の灰色で、これは欠陥を意味し、そのような状況は契約で検証されます。

イラストレーションは、インターフェイス内のステータスロール、そのコンテナー、およびカラーバージャーを示しています。

![errorの使用例：エラーメッセージ、削除ボタン、エラー通知](/ja/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![warningの使用例：セールのラベル、警告通知、バッテリー残量表示](/ja/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![successの使用例：オンライン表示、支払いの確認、更新完了の通知](/ja/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## サーフェスとその上のコンテンツ

**サーフェス**（`surface`）—— ページ、領域、パネルのネイティブな背景。どのフォントを使うかは、個別のページ[フォント](/ja/guide/colour/surfaces/)で決定される。ここでは役割について述べる。

| 役割 | 用途 |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | ページとその隣の領域。ページは明るいテーマでは白色、暗いテーマでは最も濃い色です。 |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | ページの上部領域：カード、浮上、ポップアップ、ネストされたポップアップ。ライトテーマではページ全体、ダークテーマではそれぞれ1段階明るく。 |
| `--sf-surface-2` … `--sf-surface-5` | 暗いテーマで使用される中立的なパレットの段階。コンポーネントは段階を取得せず、場所を取得します。 |
| `--sf-surface-container` (+ `-hover`, `-active`) | 半透明な中立的なサーフェス：色の役割を持つフィールド、トーンのボタンでアピールなし |
| `--sf-surface-inverse` | 逆表面：明るいテーマでは暗い、暗いテーマでは明るい（ヒント、トースト） |
| `--sf-surface-veil` | 軽いヴール：黒または白8％。窓やカーテンの上には暗転があります `--sf-scrim-color` |
| `--sf-on-surface` | メインのテキストとアイコン |
| `--sf-on-surface-hover` / `-active` | マウスオーバーまたはクリック時のメインテキスト |
| `--sf-on-surface-variant` | 補助テキストおよびサブアイコン |
| `--sf-on-surface-container-variant` | フラグメントの補助テキスト `--sf-surface-container`。フラグメントを持つコンポーネントは自身でそれを適用します。 |
| `--sf-on-surface-muted` | さらに弱い段階 — だけは無効で装飾用です |
| `--sf-on-surface-inverse` | 逆表面のテキスト |

終端が `-fixed`（`--sf-on-surface-fixed`、`--sf-surface-inverse-fixed`、`--sf-on-surface-inverse-fixed`）であるロールは、テーマに応じて変化しません。両方のテーマで意図的に同じように見える要素用に使用されます。

サーフェスの段階は2つの異なる役割を担当します。

*スクリーンゾーン*はレイアウト時に選択され、変更されません。ルール：**ページのメインコンテンツに近いほど、そのゾーンの表面はページに近くなります。**

| 領域 | サーフェス |
|:---|:---|
| ワークエリア | `--sf-surface-page` |
| 補助パネル：リスト、サイドカラム | `--sf-surface-area` |
| 補助的表面: サイドバー、レール | `--sf-surface-area` と線 `--sf-outline-variant` |

カードゾーン内では、カードが `--sf-surface-card` と `--sf-outline-variant` を取得します。カードの背景にはその境界だけが適用されます。そのため、どの深さにあるかにかかわらず、ぼやけたテキストはコントラストのしきい値を超え続けます。

例は、ページ上のカードとそれらの上部にあるポップアップメニュー、および3つのゾーンを示しています。

:::example {id="guide/fundamentals/surfaces" label="マケットにおけるサーフェス"}
:::

ダークテーマでは、ページは最も濃い色で、領域は一歩明るく、ページよりも上の要素は高さに応じて少しずつ明るくなります。

*高さ*は状態によって変化します。メニューが表示されたり、モーダルウィンドウが開かれたりするときです。各場所には「サーフェスと陰影」のペアが存在します（[サーフェスと陰影](/ja/guide/colour/elevation/)）。ステージ `--sf-surface-2` 〜 `--sf-surface-5` はゾーンに割り当てられません。これらのステージは暗いテーマの場所に集められています。

![サーフェスの使用例：ページの背景、商品カード、キーボード、検索結果の一覧](/ja/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**テキストの強調度は3段階です。** `on-surface` は本文、`variant` は補足説明、`muted` は無効状態や装飾専用です。`muted` のコントラスト比はライトテーマで約3.2:1、ダークテーマで約2.9:1です。文字や意味のある図形を表示するには足りないため、ラベル、ヒント、プレースホルダー、アイコンには使えません。この使い分けはコントラクトで検証します。`muted` 用の文字色ユーティリティはありません。本文と補足説明には `color-on-surface` と `color-on-surface-variant` を使います（[文字色](/ja/utilities/text-formatting/text-color/)）。

**半透明の背景上に置く補助テキスト。** `--sf-surface-container` は半透明で、ダークテーマでは下の背景より明るくなります。その上に通常の補助テキストを置くと、コントラスト比が4.5:1を下回ります。この場合は専用の役割 `--sf-on-surface-container-variant` を使います。タグ、イニシャル入りアバター、通知、アコーディオン、入力欄、キー表示、トーストなど、コンテンツの下に背景を敷くコンポーネントでは自動的に切り替わり、内部の `var(--sf-on-surface-variant)` が適切な値を返します。`bg-surface-container` も `bg-surface-card` や `bg-surface-popup` と同じ仕組みで役割を割り当てるため、内部の補助テキストは自動的にその値を使います。独自のCSSで半透明の背景を使う場合は、浮き上がったサーフェスと同様に役割を上書きしてください。

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### 紙面とくぼみ

ドキュメント内のインターフェイスにおける2つの役割 — 本文、ページ、印刷用レイアウト。

| 役割 | 明るいテーマ | ダークテーマ | 何のためですか |
|:---|:---|:---|:---|
| `--sf-paper` | 白 | 白 | ドキュメントが描かれたリスト |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | ドキュメント自身に属さない、リスト上のテキスト |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | ホルダーの周辺領域 |
| `--sf-paper-primary` | `primary-40` | `primary-40` | 選択枠および編集ツールのその他のマーク on the レイヤー |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | リストの上にマウスを乗せた際のコンター |
| `--sf-paper-hover` | `primary-50`, 4 % | `primary-50`, 4 % | ポインターを合わせたブロックのハイライト |
| `--sf-paper-select` | `primary-50`, 8 % | `primary-50`, 8 % | 選択されたブロックのハイライト |

**紙はテーマに応じて変化しない。** ドキュメントは白い背景に適した色をもつため、紙は白く、テキストは濃い色で表示され、両方のテーマにおいて `--sf-on-paper` に対して `--sf-paper` は 17.2 : 1 のコントラストを維持する。紙はインターフェイスのサーフェスではない：操作要素は紙に設置されず、インターフェイスのテキストは `--sf-on-surface` に保持される。

**くぼみは周囲より低い位置に見せます。** ライトテーマでは領域 `--sf-surface-area` より1段低いトーンにし、その上に置く白い紙面を `--sf-shadow-raised` の影で浮かせます。ダークテーマでは、くぼみに最も暗いトーンを使うため、紙面との違いが自然に表れます。プレビュー幅のラベルなど、くぼみの上のテキストには通常の `--sf-on-surface` と `--sf-on-surface-variant` を使います。

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="メールのプレビュー" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**紙面上のマーカーにはライトテーマの色を使います。** エディターは紙面の上に、選択したブロックの枠線、ホバー時の輪郭、強調表示を描きます。ダークテーマの画面の色をそのまま使うと、白い紙面に明るい色を重ねることになります。そのため、4つの `--sf-paper-*` は両テーマでライトテーマと同じ値を使います。紙面上では `--sf-paper-primary` が6.5:1、`--sf-paper-outline` が3:1を超えるコントラスト比を確保します。これらの役割は `iframe` に重なるホストページのレイヤーからも参照できます。紙面内では `class="theme-light"` によって、コントロールを含むすべての役割をライトテーマに切り替えます。

```js
// ホストページのレイヤーで、紙面上の選択中のブロックを示す。
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## 操作状態を示す色

要素の状態は役割で表現されます。スタイルは、要素が独自の塗りつぶしを持つかどうかに依存します。

**要素に塗りつぶしがある** — ターンを変更する： `--sf-primary` → `--sf-primary-hover` → `--sf-primary-active`；コンテナーに対しては `-container-hover`、 `-container-active`。

**要素に塗りつぶしはない**（メニュー項目、テーブルの行、境界線付きボタン）— ステートは半透明レイヤーを表面の上に配置します：

| 役割 | 状態 |
|:---|:---|
| `--sf-{role}-state-hover` | ホバー |
| `--sf-{role}-state-select` | 選択 |
| `--sf-{role}-state-active` | 押下 |

半透明なレイヤーはその下のサーフェスに依存せず、どんな場面でも適切です。中立的な要素にはこのパターンが `--sf-surface-state-*` として適用されます。選択されたものおよび現在の状態（メニューの項目、タブ、選択されたチップ）は、レイヤーではなく `--sf-primary-container` とテキスト `--sf-on-primary-container` を使用します — すべてのコンポーネントで同じ役割を果たします（[背景](/ja/guide/colour/surfaces/#選択状態と現在位置)）。

## 境界線

中性の境界には**2つの役割があり、それぞれに異なる目的があります**。

- **`--sf-outline`** — ユーザーが**見つけなければならない**要素：テキスト入力、複数行テキスト入力、ドロップダウン、チェックボックス、ラジオボタン、スイッチ、ボーダー付きボタン。これらは**表面に対して3:1のコントラスト**を保つ必要があります（詳細は[コントラスト](/ja/guide/colour/contrast/)を参照）。
- **`--sf-outline-variant`** — フォーム領域およびその内部の線：パネル、カード、テーブル、行。これらの線は空間を分割しますが、探求されません。役割は静的で、比は約1.3:1および1.9:1であり、コントロールの境界に適していません。

コントロールの境界状態は**色で表現され、より濃い灰色とは限らない**：ナビゲーションでは `--sf-primary`、フォーカスではリング `--sf-focus`（[フォーカス](/ja/guide/size-and-type/focus/)を参照）、エラーでは `--sf-error`、無効時は `--sf-outline-disabled`。入力フィールドでの実装例は以下の通りです。

```css
--sf-input-field--border-color: var(--sf-outline);          /* 通常時 */
--sf-input-field--border-color: var(--sf-primary);          /* ホバー時 */
--sf-input-field--border-color: var(--sf-error);            /* エラー時 */
--sf-input-field--border-color: var(--sf-outline-disabled); /* 無効時 */
```

色付きの境界線 `--sf-{role}-outline`（`--sf-primary-outline`、`--sf-error-outline` など）は、ライトテーマではトーン50、ダークテーマではトーン60を使います。

塗られたコントロール（トーンボタン、塗られたフィールド）は境界線を持たない：その塗りつぶし、定常的なラベル、および状態によって識別される。

コントロールの境界線は3:1の基準を満たします（ライトテーマで3.1:1、ダークテーマで4.1:1）。より高いコントラストが必要な場合は、プロジェクトのCSSで共通の役割を1か所変更すれば、すべてのコントロールに反映されます。

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## 無効状態

| 役割 | 用途 |
|:---|:---|
| `--sf-surface-disabled` | 非アクティブ要素の塗りつぶし |
| `--sf-on-surface-disabled` | 非アクティブな要素のテキストおよびアイコン |
| `--sf-outline-disabled` | 非アクティブ要素の境界 |

アクティブな状態から無効な状態への遷移は、1つのスキーマで行われます：すべての塗りつぶし（`primary`, `primary-container`）→ `surface-disabled`；すべてのコンテンツ（`on-primary`, `on-primary-container`）→ `on-surface-disabled`；すべての境界線 → `outline-disabled`。

ルール

1. **非表示は表示よりも優先されます。** チェックボックス、ラジオボタン、オンオフスイッチといった状態はすべて「primary」に塗りつぶされます。要素がオフの状態である場合、disableが優先され、それ以外ではブロッキングされた状態は、解除可能な状態と同等に見えます。
2. **`--sf-surface-disabled` — フォンカラーであり、テキストの色ではありません。** 12％は、背景を置き換えるのに十分ですが、テキストには不足です。非アクティブな要素のラベルと記号は `--sf-on-surface-disabled` を使用します。
3. **境界が無効の場合、活性境界よりも弱いが、見える**。境界のないコントロールは形状を失うだけでなく、アクセス性も失う。

![無効状態の使用例：在庫切れのボタン、カート内の購入できない商品、無効な送信ボタン](/ja/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

WCAGの対象外となる非表示要素のコントラスト要件は適用されませんが、Frameworkにおける非表示のラベルは読みやすさを維持しています（明るいテーマでは約3.1:1、暗いテーマでは4.1:1）。そうでなければ、チェックボックスのブロックされた状態においてチェックマーク自体が消え、値が見えなくなることになります。

## 補助的な役割

- **リンク** — `--sf-link` およびその状態 `-hover`, `-active`, `-visited`。リンクは primary のトーンを用い、訪問済みは tertiary に変更します。
- **フォーカス** — `--sf-focus`、フォーカスリングの色。明るいテーマでは primary: `--sf-primary-50`、暗いテーマでは `--sf-primary-90` を使用するため、パレットの変更 `primary` によりリングの色も変更されます。リングは完全に塗りつぶされたもので、半透明ではありません。フォーカスインジケータには3:1のコントラストが必要であり、半透明リングはこの基準を満たしません。リングの線の太さ、インデント、描画ルールは [フォーカス](/ja/guide/size-and-type/focus/) で定義されています。
- **マーキング** — `--sf-mark`、テキストの一部をハイライト（検索結果、注記）。半透明な黄色：パレット `yellow` のトーン50、24％（暗いテーマではトーン90）。
- **コード** — `--sf-code`、コードのフレグメントの背景。 tertiary の半透明なトーン。

![focusとmarkの使用例：入力欄のフォーカスリング、本文と検索結果にある一致箇所の強調](/ja/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## アイコンの色を決める3つの役割

アイコンはテキストの横に表示されるため、その色はテキストの重みに一致します。アイコンの色はちょうど3つの役割を持ちます。

| 役割 | 適用する場面 |
|:---|:---|
| `--sf-on-surface` | アイコンはテキストと同じように意味をもつ: ヘッダーにおいて、メニュー項目において、アクションボタンにおいて。 |
| `--sf-on-surface-variant` | 補助アイコン：ドラッグハンドル、閉じるボタン、設定ボタン、ヒント、並べ替えの矢印 |
| `--sf-on-surface-disabled` | 要素が無効です |

色が塗られたコントロール内では、アイコンはそのテキストの色を取得します： `--sf-on-primary` フィルされたボタン、 `--sf-error` エラーフィールド。コントロール外のアクセントまたはステータスアイコンは、濃い色（`--sf-primary`、`--sf-error` など）を取得します。役割テーブルでは、これはアクセントテキストおよびアイコンの色です。

避けるべき使い方

- `--sf-on-surface-muted` — 明るすぎて、重要なグラフィックには不適切です；
- `--sf-outline`, `--sf-outline-variant`, `--sf-outline-disabled` — これは境界線の役割です。テーマが境界線を再設定した場合、アイコンもずれてしまいます。

特別な指定がない場合、アイコンは `currentColor` — テキストの色を基にします。プロジェクトのレイアウトで、アイコンの色はアイコン自体またはその親要素に適用された色のユーティリティクラスで定義されます。

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

アイコンのルールがレイヤー `sf.base` に宣言されているため、アイコン上のユーティリティ `color-*` が機能します。コンポーネント内でアイコンの色は内部変数 `--sf-icon--color` に渡されます。プロジェクト側でその値を定義していません。

### ブランドマークとインラインSVG

ヘッダー部分のブランドロゴおよびマークは、アイコンではなく、単色のマークです。その塗りつぶしの役割は、ユーティリティクラス `fill-*` および `stroke-*` ([塗りつぶしの色](/ja/utilities/svg/svg-fill-color/)) によって直接 `<svg>` またはその部分に設定されます。たとえば、強調用マークには `fill-primary`、中立的マークには `fill-on-surface` が使用されます。このマークはテーマに合わせて色を変更します。

```html
<a href="/" aria-label="トップページ">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

別の方法は、SVG で `fill="currentColor"`（または `stroke="currentColor"`）と、その周辺の記号またはリンクに色のユーティリティクラス `color-*` を適用することです。記号はテキストの色を取得します。

多色のロゴは、自社の色を維持し、翻訳されません。両方のテーマにおいて、表面でのコントラストを確認してください。SNSのアイコンカラーは、[ファイリングカラー](/ja/utilities/svg/svg-fill-brand/)を提供します。

## 関連項目

- [不透明度](/ja/guide/colour/transparency/) — 役割に使う不透明度の段階
- [変数一覧](/ja/guide/colour/all-tokens/) — ライトテーマとダークテーマでの各役割の値
- [コントラスト](/ja/guide/colour/contrast/) — 役割ごとのコントラスト
- [フォーカス](/ja/guide/size-and-type/focus/) — フォーカスリング
- [設定：コンポーネント共通の用語](/ja/guide/components/settings/#コンポーネント共通の設定) — `scheme` と `status` の設定
