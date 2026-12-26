---
title: "背景エフェクト"
description: "ページの一領域にアニメーション背景を表示します。`effect.json` マニフェスト、配色、テーマモード、`mount` を持つモジュール、整合性を検証する効果カタログ、マークアップと `SF.Effects` による組み込み、検証項目を説明します。"
---

# 背景エフェクト

**背景効果**は、ページ内の特定領域に描画するアニメーションです。ログイン画面の片側、大きなブロックの背景、複数のカード越しに見える共通のシーンなどに使います。効果は `effect.json` マニフェストと一つの JavaScript モジュールで構成します。製品はコードを実行する前にマニフェストを読み、一覧、説明、設定フォームを表示できます。規則は [`simai.effect` 1.5.0](#標準の要件) にあります。Framework はマニフェストのスキーマ、Core の `SF.Effects`、検証セットを提供します。既製の効果は[効果カタログ](#効果カタログ)にあります。インストール、有効化、設定の保存は製品が担当します。

## マニフェスト

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"ja": "ドット", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"ja": "点の数"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"ja": "速度"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"ja": "形状"}, "default": "round",
      "options": [{"value": "round", "label": {"ja": "円"}}, {"value": "square", "label": {"ja": "正方形"}}]}
  ],
  "needs": {"network": false}
}
```

| フィールド | 必ず | 用途 |
|:---|:---|:---|
| `schema` | はい | フォーマットの名前 `simai.effect` と共に `"schema_version": 1`。スキーマは `simai.effect.v1` を取り、そのメタラベルに対して `schema_version` は不要です |
| `schema_version` | `simai.effect` | `1` |
| `id` | はい | 効果名: ラテン文字1文字、その後1〜40文字の小文字、数字、またはハイフン |
| `version` | はい | エフェクトのバージョン（`<major>.<minor>.<patch>`） |
| `label` | はい | 言語別のラベル（`{"ru": "…", "en": "…"}`）。最大 200 文字です。 |
| `author` | なし | 作者、200文字まで |
| `homepage` | なし | ログインやパスワードなしで、作成者が効果を表示するページ：アドレス `http` または `https` |
| `interactive` | なし | `true`: エフェクトはポインタに応答します — ナビゲーション、クリック、スワイプ、タッチはページのコンテンツが存在しない場所でそのノードに達します。フィールドが存在しない場合や `false` の場合、ポインタ領域は受け取りません |
| `entry` | はい | マニフェストの近くのモジュールファイル、 `.js` または `.mjs` |
| `styles` | なし | マニフェストと同じ場所に置く最大8個の `.css` ファイル |
| `preview` | なし | 一覧に表示する画像。形式は `.png`、`.jpg`、`.jpeg`、`.webp` のいずれかです。効果の標準配色を示します。 |
| `surfaces` | はい | 効果を選択できるページの範囲、たとえば `sign-in` |
| `schemes` | なし | 効果が描かれたテーマ： `dark`、 `light` または両方。1つ目は **住宅スケム** です。効果フィールドが存在しない場合、両方を描きます。 |
| `pair` | なし | 別のスケマの同じ役割での効果 — [ペア](#組み合わせ)を参照してください |
| `capabilities` | なし | `["windows"]` は、この効果を[ウィンドウモード](#ウィンドウモード)で描画できることを示します。 |
| `settings` | はい | 40までに設定が可能です。リストは空になることもあります。 |
| `needs` | はい | 正確に `{"network": false}`: エフェクトはネットに送信されません |

他のフィールドは存在しません。マニフェストのスキーマは1.3.0バージョンで、パッケージ `ui`（`distr/core/contracts/effect.v1.schema.json`）に含まれています。 `schemes`、 `pair`、 `capabilities` を含まないマニフェストも同様に検証されます。

### 組み合わせ

`pair` 他のスケマの効果を指すが、同じ役割を果たす。一つのスケマの効果だけがこれを指す。ペアの確認は、その効果そのものと同じ厳密さで行われる。

- 識別子はその同じディレクトリで検索され、実行前にそのインデックス内のSHA-256ハッシュと一致確認されます。
- 固定したカタログに含まれない `https://…/effect.json` は外部の効果です。[隔離されたフレーム](#外部の効果を隔離されたフレームで実行する)でのみ実行し、ページ本体では実行しません。`foreign: 'refuse'` で外部の効果を無効にすると、それを組み合わせ先とする領域が非表示になり、理由 `foreign-pair-needs-sandbox` とともに `sf-effect-refused` が発生します。

信頼効果は、信頼できないペアをページに引きずり込むことは一切ありません。

## 設定

各設定には `key`（ラテン文字、その後に最大40文字および数字）、 `type`、 `label`、 `default` があり、これらはそれぞれ設定の検証を経る。必須項目でないフィールドは `hint`、 `unit`、 `step` です。

| `type` | 何を保持しているか | 必ず |
|:---|:---|:---|
| `choice` | `options` の値の一つ | `options` — リスト `{value, label}` |
| `integer` | 範囲内の整数 | `min` および `max` |
| `number` | 範囲内にある数 | `min` および `max` |
| `boolean` | はい または いいえ | — |
| `string` | 改行なしの文字列 | `max` — 最大長さ |
| `text` | 複数行のテキスト | `max` — 最大長さ |
| `color` | 色 `#rgb`、`#rrggbb`、または `#rrggbbaa` | — |
| `file` | サイトファイル: プロダクトが既に確認したアドレスまたは識別子、または空 | 必須の設定はありません。任意の `accept` に、許可するファイル形式（例：`image/webp`）を指定できます。 |

境界外の値は切り捨てられず、誤りと扱われます。保存される値は、意味が明確な場所でのみ設定されます。数値文字列は数値に、 `"1"`、 `"0"`、 `"true"`、 `"false"` は論理値に変換されます。設定画面のフォームは、 `settings` が記録の表現から構築されます。

### 条件に応じた設定

`simai.effect` 1.3 では、設定はその効果の他の設定が定義された値のいずれかを保持している間、表示され、読める。

```json
{"key": "trail", "type": "boolean", "label": {"ja": "軌跡"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"ja": "軌跡の長さ"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` は自分自身以外の設定を指します。 `when.is` は1つの値または複数の値で、それぞれがその設定に対して正しいです（ `choice` はその中の1つのオプションです）。条件は連鎖的に並ぶことができますが、ループはできません。それ以外は `checkEffectManifest` を除外し、その結果、チェックのセットも除外されます。
- 条件が偽の間、設定は読み込まれません： `effectSettings` はそのキーを返しません、保存された値を取得せず、デフォルト値も設定せず、 `invalid` にその名前を指定しません。その効果は `mount` および `update` においてもその値を受け取りません。
- 設定フォームには、現在の入力値に対して `effectSettings` が返したキーだけを表示します。値が変わるたびに再評価します。非表示の設定値は製品側に保持し、条件を再び満たしたときに読み取ります。

## 配色、色、コントラスト

各効果のスケムは、それぞれの背景に合わせて描かれます。暗い背景には暗いスケム、明るい背景には明るいスケムを使用し、他のスケムの逆の画像にはなりません。効果が描かれる領域は、そのスケムのクラス（`theme-dark`または`theme-light`）を取得します。ページのテーマがどうであれ、その領域はそのスケムのクラスを取得します。効果の上に表示されるテキストや操作要素は、その効果のテーマとしてそのクラスを採用します。また、テーマクラスとともに、領域は `sf-effect-area` クラスも取得します。このクラスの色は、テーマのテキストカラー（`color: var(--sf-on-surface)`）で決定されるため、明るいページにおいて暗い効果の上に表示されるテキストは、追加のクラスを必要とせず明るく表示されます。色のユーティリティは、その領域において依然として重要です。効果が読み込まれているか、非表示の状態では、表示される背景は、領域自身で設定してください。たとえば `bg-surface` ([別のテーマの領域](/ja/guide/colour/themes/#ページの一部に別のテーマを使う))。

効果の描画には**パレットのトーン**（`--sf-<パレット>-<トーン>`、例：`--sf-primary-40`、`--sf-neutral-98`）を使います。トーンはテーマ間で共通で、プロジェクトの色を表します。各配色で使うトーンは効果側で選びます。`--sf-surface`、`--sf-on-surface` などのテーマロールは領域のテーマによって変わり、Framework のスタイルシートがないページでは使えないため、効果の描画には使いません。`var()` や `light-dark()` を解決できるように、一時的な要素を使って色を読み取ります。スタイルシートのないページ用に代替色を用意し、テーマやプロジェクトの色が変わったらトーンを再取得します（[色のプリミティブとパレット](/ja/guide/colour/palettes/)）。

設定がデフォルトのとき、効果の上にテキストのコントラスト、最も明るいフレームで：

| テキスト | 役割 | コントラストは1.0以上です |
|:---|:---|:---|
| 主要 | `--sf-on-surface` | 4.5:1 |
| 静かです | `--sf-on-surface-variant` | 3:1 |

効果の上に配置されたテキストは、その効果により僅かに暗く、サイズは24px（または18.66pxの太字）で、WCAGが3:1の対比を許容する範囲内です。効果の上に配置された小さなテキストは主な役割を担います。デフォルト値よりも設定値を上昇させた場合は、その結果となる対比について責任を持ちます。効果の約束は、そのデフォルト値にあります。

デフォルト設定では、効果は同じように描画されます： `Math.random` でスターミングなし。ランダム性は、定数スターミングまたは設定から取得されたスターミングを使用します。それ以外では、コントラストのチェックやパターンのスケールが、実行ごとに異なる結果をもたらします。

## 効果モジュール

モジュールは1つの関数 `mount(host, settings, context)` をエクスポートし、メソッド `update(settings, context)`、 `pause()`、 `resume()`、 `destroy()` を持つオブジェクトを返します。 `context` には:

| フィールド | 意味 |
|:---|:---|
| `reducedMotion` | 人が少ない動きを望んでいました |
| `locale` | ページの言語 |
| `scheme` | 現在、エフェクトが描画しているスケマ: `dark` または `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* values を基に scheme の配色と ratio のピクセル密度でフレームを描画する */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

エフェクトは `host` 内部のみを描画します — その場所に `canvas` または `video` を追加し、ページの他の部分には影響を与えません。ピクセル密度は2つに制限されます。 `reducedMotion` のときには1つの静止画像を描画し、以降のフレームは要求しません。新しい設定やスケマの変更は `update(settings, context)` で適用され、再マウントなしに反映されます。 `destroy` 以降は、ノードやフレーム、観測者、リスナーのいずれも存在しません。

## 効果カタログ

公式カタログ — [effects.simai.io](https://effects.simai.io/)：エフェクト、そのスケムおよび設定のギャラリー。ソースコードおよびカタログファイルはリポジトリ `simai/ui-effects` に保存されています。ページは、コミットに基づいてカタログを読み込み、ブランチではなくコミットを指定します。このドキュメントのサンプルはコミット `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e` に固定されています。パラメータのないエフェクト：

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| スケム | エフェクト |
|:---|:---|
| 両方 | `constellation-net`, `hex-conduits`, `glyph-tide`（住宅用－濃い）。`contour-map`, `halftone-tide`（住宅用－明るい） |
| only dark | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass`, `liquid-chrome` |
| ただ明るい | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets`, `paper-hills` |

すべての17が `capabilities: ["windows"]` と発言します。カタログは `core.js` まで接続されます。

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| キー `SF_BOOT_CONFIG.effects` | 必ず | 用途 |
|:---|:---|:---|
| `catalogue` | はい | カタログのアドレス。そのコミットをアドレスに固定します |
| `index` | なし | ディレクトリアドレスからインデックスへのパス。デフォルトは `catalogue/index.json` |
| `indexSha256` | なし | インデックスファイルの SHA-256 フィンガープリント。インデックス自体も照合します。 |
| `foreign` | なし | 他人のエフェクトについて： `sandbox`（デフォルト）— [隔離されたフレーム](#外部の効果を隔離されたフレームで実行する)内で実行、 `refuse` — 拒否 |

効果に含まれる各ファイル（`effect.json`、モジュール、`styles` が指定したスタイルシート）は一度だけ読み込みます。実行前に SHA-256 をカタログ索引の `effects[].files[].sha256` と照合し、検証したバイト列からモジュールを実行します。再取得はしません。検証には `crypto.subtle` が必要なので、`https` または `localhost` でページを開いてください。固定カタログ外の URL は外部の効果として扱い、Core は[隔離されたフレーム](#外部の効果を隔離されたフレームで実行する)でのみ実行します。

## 外部の効果を隔離されたフレームで実行する

固定されたカタログに含まれない効果（別の `effect.json` の URL や、カタログ内の効果が URL で指定した組み合わせ先）は、ページ内では実行しません。Core はその効果を専用のフレームで実行します。

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // 既定値。'refuse' は外部の効果を拒否する
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- インデックスが存在しないため、信頼範囲はフレームです。ページはマニフェストおよびその中で指定されたファイルを一度にロードし、クッキーもページのアドレスも使用しませんが、それらを確認する対象がありません。マニフェストはいずれにせよ `checkEffectManifest` を通して検証され、ページ上のモジュールのテキストは実行されません。サーバーのエフェクトはCORSを対応すべきであり、 `connect-src` のページはその許可を提供すべきです。アドレスは `https` またはページ自体のアドレスで、 `/effect.json` で終わらなければ、ロードは `invalid-reference` の理由で拒否されます。
- **フレーム。** `<iframe sandbox="allow-scripts">` オブジェクトサイズがエフェクト領域と同等で、 `allow-same-origin` なし：フレームのソースは不透明であるため、クッキー、ストレージ、ページドキュメントへのアクセスは存在しない。 `allow-top-navigation`、 `allow-popups`、 `allow-forms`、 `allow-modals` のいずれもなし：トップウィンドウの遷移ではエラーが発生し、 `window.open` は `null` を返す。ダイアログやフォームは動作しない。フレームはアクセシビリティツリー外にあり、ポインタの操作を受けない。
- **フレームのポリシー**。フレームドキュメントは、コア実行スクリプト（署名確認あり）、 `blob:` のエフェクトモジュール、組み込みスタイルおよび `data:` および `blob:` からインポートされた画像、音声、フォント以外のすべてを禁止します。リクエスト、ワーカー、ネストされたフレーム、外部画像、スクリプト、スタイルは存在しません（`connect-src 'none'`、`default-src 'none'`）。
- **メッセージ。** ページはフレームに `MessagePort` を渡します。これを通じて `mount`（モジュールのテキスト、スタイル、設定、すでに検証済みの `effectSettings`、コンテキスト、サイズおよびパレットのトーン）が、 `update`、 `size`、 `pause`、 `resume`、 `destroy` と流れます。フレームはただ `mounted` および `error` を担当し、ページはこれらをデータとして読み取ります。
- **ルールは同じです。** 動きの減少時に静止画像、隠れたタブ内のポーズ、画面外、 `destroy` の後に空の領域です。
- **テーマ。** フレームの `<html>` に実際に描画する配色の `theme-dark` または `theme-light` と `color-scheme` を設定します。外側の領域には通常の配置と同じテーマを適用します。フレーム内には Framework のスタイルシートがないため、ページ側が領域からパレットのトーン（`--sf-<パレット>-<トーン>`）を読み取って渡します。これによりページと同じ色で描画できます。
- **ウィンドウ。** グループのカードの裏に異なる効果が描かれるのは、 `capabilities: ["windows"]` を宣言したときのみです。フレームはグループを覆い、レイヤーはウィンドウに合わせて切り取られます。カタログの効果と同様です。
- **ペア。** アドレスで指定されたカタログのペア効果は、フレームにロードされ、ページ上では実行されません。識別子で指定された外部の効果は、固定されたカタログでは何も表示されません。ロードされません（`sf-effect-refused` の理由：`pair-of-foreign-effect`）。

コンテンツの安全ポリシーを示すページ。フレーム `srcdoc` はページのポリシーを上書きして継承します。ページが `script-src` を設定している場合、実行者と `blob:` のハッシュをそれに追加してください。その他の場合、実行者も効果も実行されません。

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

ハッシュ値 — あなたのバージョンの文字列 `SF.Effects.SANDBOX_RUNNER_SHA256`。Frameworkが更新された場合、再確認してください。

フレームが閉じない理由：

- フレームは常に別のアドレスに自動で遷移でき、その行動はポリシーによって禁止されません。コアは、ドキュメントが変更されたフレームを削除し、 `sf-effect-error` から `phase: 'sandbox'` へリクエストを送信します。このリクエストは、フレームが取得した情報だけを含みます：設定、サイズ、スキーマ、トーンです。
- フレームはページにメッセージを送信できます（`parent.postMessage`）。 `message`を受信するページは `event.source` および `event.origin` を確認します。
- フレームはページのプロセス内で動作し、ブラウザが分離されたフレームを別々に扱わないため、プロセッサの時間を消費する可能性があります。

`foreign: 'refuse'` では外部の効果を `foreign-effect-needs-sandbox` として拒否し、外部の組み合わせ先が必要な領域は `foreign-pair-needs-sandbox` として非表示にします。外部 URL にはリクエストを送りません。`'sandbox'` 以外の値は拒否として扱うため、設定の誤記で実行が許可されることはありません。現在のモードは `SF.Effects.foreignMode()` で取得できます。

## マークアップで組み込む

属性 `data-sf-effect` の領域は、ページロード後にカタログから効果を取得し、領域がページから離れた際にはコアが配置を削除します。後の追加された領域についての監視は、最初の表示時に一度だけ決定されます。その時点で `SF_BOOT_CONFIG.effects.catalogue` が設定されているか、またはページにすでに効果を持つ領域が存在する場合に「はい」と判断します。ロード後にカタログが設定された場合は、その監視は含まれず、そのようなページは、 `core.js` までにカタログを設定または `placeEffect` を通じて配置します。カタログなしの効果の識別子は、理由 `no-catalogue` で拒否されます。

| 属性 | 使用箇所 | 用途 |
|:---|:---|:---|
| `data-sf-effect` | 領域 | カタログ内の効果の識別子、またはその `effect.json` の URL。カタログにない URL は[外部の効果](#外部の効果を隔離されたフレームで実行する)として扱います。 |
| `data-sf-effect-settings` | 領域 | 設定 — JSON オブジェクト。不正な JSON はコンソールに警告を表示しつつ、デフォルト値で置き換えます |
| `data-sf-effect-theme` | 領域 | [テーマモード](#テーマモード)：`auto`（既定）、`dark`、`light`。 |
| `data-sf-effect-windows` | グループ | [ウィンドウモード](#ウィンドウモード)で使う効果。`data-sf-effect` の代わりに指定します。 |
| `data-sf-effect-window` | グループカード | カード — シーンが見える窓のようなウィンドウ |

効果は `[data-sf-effect-layer]` に描画され、コアは領域の最初の子要素としてそのレイヤーを設定します。静的領域は `position: relative` を取得し、各領域は `isolation: isolate` を持つため、レイヤーはコンテンツの下に残ります。配置状態は属性を通じて表示されます。

| 属性 | 設定値 |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | なぜ効果が非表示またはずれてしまうのか。 `hidden` および `refused` のときのみ発生する |

:::example {id="guide/background-effects/declarative" label="カタログのレイアウト効果"}
:::

### テーマモード

表示にはテーマモードがあります： `auto` — ページと同じ、 `dark` — いつでもダーク、 `light` — いつでもライト。描く内容は順番に決定されます。

1. 効果自体が指定の配色で描画できる場合は、その効果が配色を適用します。
2. 彼のペアが、必要な図を描いている場合です
3. `auto` エフェクトで1つのスケマを保存します。暗いスケマは明るいページでは暗いまま、明るいスケマは暗いページでは明るいままになります。その領域はそのスケマのクラスを取得します。
4. otherwise — これは常に有効なモードで、エフェクトもペアも描画されず、エフェクトは隠されている：領域は適切なテーマクラスを取得し、通常の表面を表示する。

`auto` はページの後に配置されます。テーマクラス `<html>`、イベント `sf-theme-change`、および `prefers-color-scheme`の後に続きます。同じ効果は `update` を通じてスイッチングされ、再マウントを必要としません。エディタは、効果またはそのペアが描画できる定常モードのみを提供します（`allowedModes`）。

| 表示の非表示の理由 | 適用する場面 |
|:---|:---|
| `mode-not-drawable` | 効果もペアも描画しない定常モード |
| `foreign-pair-needs-sandbox` | パアが必要ですが、外部のアドレスが指定されており、外部のエフェクトは無効になっています（`foreign: 'refuse'`）またはペアモジュールは `loadEffect` を介して渡されていません。 |
| `pair-refused` | 数件が提供されませんでした：そのロードは拒否されました |
| `pair-not-loaded` | 必要なパラメータが用意されていないか、その配置に渡されなかったか、または誤ったマニフェストまたは別のエフェクトのマニフェストが渡されたか |
| `pair-without-windows` | ウィンドウモードではいくつか必要ですが、それらは宣言していません `windows` |
| `unknown-theme-mode` | モードが `auto`、 `dark`、または `light` ではありません |

:::example {id="guide/background-effects/theme-modes" label="ダーク、ライトおよび非表示効果"}
:::

### ウィンドウモード

ウィンドウモードでは、1つの効果は1回だけ描画され、グループサイズに合わせたレイヤーに描かれており、ウィンドウカードを通してのみ見えるため、ウィンドウからウィンドウへと継続的に表示されます。ウィンドウのマスクは、サイズ変更、スクロール、カードの追加・削除・タグ付け時にコアが再構成します。効果のテーマはウィンドウにのみ適用され、他のカードはページのテーマを維持します。ウィンドウの背景は描画されません。このモードは、 `capabilities: ["windows"]` の効果にのみ利用可能です。他の効果のマーキングには `refused` と理由 `windows-not-declared` が適用されます。

:::example {id="guide/background-effects/windows" label="2枚のカードを介して1つのシーン"}
:::

## スクリプトから組み込む

`SF.Effects`は `core.js` の実行後にすぐに利用可能になります。

| メンバー | 効果 |
|:---|:---|
| `checkEffectManifest(manifest)` | マニフェストを検証し、問題のリストを返します。問題がなければ空のリストを返します。 |
| `checkSetting(setting, value)` | 1つの値を検証し、 `{ok, value}` を返します |
| `effectSettings(manifest, stored)` | 保存された値をエフェクト設定に変換します。マニフェスト内の各読み取り可能なキー（条件が偽の場合、そのキーをスキップ）に対して、正しい保存値またはデフォルト値を設定します。返す `{settings, invalid}` で、 `invalid` は除外されたキーです。 |
| `effectSchemes(manifest)` | 効果のスケム。 `schemes` なし — `['dark', 'light']` |
| `pairIsForeign(manifest)` | `true`、ペアがアドレスで指定されている場合、ではなくディレクトリ識別子で指定されている場合 |
| `pageScheme(document?)` | `'dark'` または `'light'`: テーマクラスを `<html>` に、それがない場合はシステム設定 |
| `allowedModes(manifest, {pair?, foreign?})` | 編集者が提供できるモード：常に `'auto'`、定常モード — エフェクトまたはペアを描画する場合にのみ。 `pair` — ペアが認識されている場合、マニフェストを生成。外部のペアは、フレーム内で外部のエフェクトが描かれる間は考慮され、 `foreign: 'refuse'` の場合に考慮されない。 |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | 何を描くか： `{effect: 'self' \| 'pair', scheme}`（ `pair` 用のペアと `sandboxed: true` 用のペアアドレス）または `{hidden: true, reason}` |
| `mountEffect(host, options)` | ロードされたモジュールをルールに従ってマウントします。 `themeMode` — テーマモードで配置します |
| `mountWindows(group, options)` | ロードされたモジュールをウィンドウモードでマウントします |
| `loadEffect(reference, {catalogue?, foreign?})` | カタログからエフェクトをロードし、整合性を確認。外部——隔離されたフレーム用。 |
| `placeEffect(element, options)` | エフェクトをロードし、領域またはグループのウィンドウの後方へ配置します |
| `foreignMode(value?)` | `'sandbox'` または `'refuse'`: 他人のエフェクトについてどうするか。引数がなければ `SF_BOOT_CONFIG.effects.foreign` を読みます |
| `SANDBOX_RUNNER_SHA256` | フレーム内で実行するスクリプトの SHA-256 フィンガープリント（base64）。ページ独自のポリシーの `script-src` に使用します。 |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}` — マンifest に埋め込むためのフォーマットのフィールド、その作成者が `effect.json` に代入する |
| `EFFECT_SCHEMA` | 以前のフォーマットのマーカー `simai.effect.v1`。2026-12-01まで適用されます。その代わりに `EFFECT_FORMAT` を使用してください。 |

### `loadEffect` および `placeEffect`

`loadEffect(reference, {catalogue, foreign})` には、効果の識別子か `effect.json` の URL を渡します。`catalogue` の既定値は `SF_BOOT_CONFIG.effects.catalogue`、`foreign` の既定値は `SF_BOOT_CONFIG.effects.foreign` です。Promise は `{id, url, manifest, module, styles, sandboxed}` を返します。カタログ内の効果では `sandboxed` が `false`、外部の効果では `true` となり、外部モジュールはフレーム内でのみ実行されます。拒否した場合は `reason` を持つエラーを返します。

| `reason` | 理由 |
|:---|:---|
| `integrity` | ファイルのハッシュ値がインデックスと一致しません。ファイル名は `detail.file` です |
| `foreign-effect-needs-sandbox` | カタログ外のアドレス、および他人のエフェクトが無効です（`foreign: 'refuse'`） |
| `invalid-reference` | 別のアドレスは `https` でもなく、ページ自体のアドレスでもなく、 `/effect.json` で終わらないです |
| `no-catalogue` | カタログが指定されていません |
| `not-in-catalogue` | インデックスにエフェクトは存在しません |
| `file-not-in-index` | 効果のインデックスにファイルが存在しません |
| `invalid-index` | インデックスが読み込まれないか、不正な形式です |
| `invalid-manifest` | マニフェストが検証に通らない |
| `manifest-mismatch` | `id` マニフェストがインデックスの記録と一致しません |
| `fetch-failed` | ファイルがアップロードされませんでした |
| `module-failed` | モジュールが実行されなかったか、 `mount` をエクスポートしていません。 |
| `no-integrity-check` | `crypto.subtle`: ページが保護されたコンテキストにない |
| `no-effect` | 効果のリンクが空です |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})`
効果とその組み合わせ先を読み込み、領域のコンテンツの背後に描画します。カタログ ID は整合性を検証し、外部 URL はフレームで実行します。`windows` に `true` またはセレクターを指定すると、グループ内のウィンドウの背後に描画します。成功時は `sandboxed` を持つ配置オブジェクトを、拒否時は `null` を返します。拒否時は領域に `data-sf-effect-state="refused"` を設定し、`data-sf-effect-reason` に `loadEffect` の拒否理由を入れます。`capabilities: ["windows"]` のない効果はウィンドウモードで `windows-not-declared` として拒否します。

パアをロードできなかった場合、そのパアに対して `sf-effect-refused` を送信し、原因としてそのパアのロード理由を指定する。あるいは `pair-of-foreign-effect`（外部効果はパアをカテゴリIDとして識別）または `pair-failed`（原因のないロード失敗）を指定する。ただし、効果は常に展開される。その後、テーマモードがパアの展開を要求する場合、展開はテーブル[テーマモード](#テーマモード)から指定された理由で隠される。

:::example {id="guide/background-effects/catalogue" label="loadEffect および placeEffect のインデックスチェック"}
:::

### `mountEffect` および `mountWindows`

`mountEffect` および `mountWindows` は、製品が既にロードし、自ら検証したインテグレート効果をモジュールとしてインストールします。

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| `mountEffect` のバリエーション | 効果 |
|:---|:---|
| `themeMode`なし | 効果は `scheme` の配色で描画します。対応していない場合は標準の配色を使用します。`update(settings, {scheme})` で設定と配色を更新します。 |
| `themeMode` | 配置：テーマモードを選択して、スケジュールと効果を決定。 `pair` — カテゴリから既にロードされたペア、 `{manifest, module}`。 `area` — テーマクラスを取得する要素で、デフォルトは `host`。 `update(settings, {themeMode})` — 設定とモードを変更する |

配置オブジェクトには `update`、`pause`、`resume`、`destroy` のほか、`effect`（`'self'`、`'pair'`、非表示なら `null`）、`resolution`（`resolveTheme` の結果）、`scheme`（描画した配色または `null`）、`themeMode` があります。描画対象がフレーム内で動作している間、`sandboxed` は `true` です。`destroy` 後には元のテーマクラスが戻ります。`mountEffect` は渡されたモジュールをページ内で実行するため、外部コードをフレームで実行するには `loadEffect` か `placeEffect` を使います。URL で指定した組み合わせ先は、`loadEffect(URL)` が返した状態のままフレームでのみ使用できます。他の方法で渡したモジュールは実行せず、配置を `foreign-pair-needs-sandbox` として非表示にします。

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})`
グループのウィンドウの周辺にエフェクトを描画します。デフォルトでは `windows` — ウィンドウセレクター、デフォルトは `[data-sf-effect-window]`、 `themeMode` はデフォルトで `auto` です。メソッド `refresh()` は、セレクター（たとえばクラス）によって変更されたウィンドウが変更された場合にマスクを再構成します。 `capabilities: ["windows"]` なしで `mountWindows` を使用しない場合、エフェクトは受け取らず `TypeError` を吐き出します。

`mountEffect` は、マニフェストが不正であるか、モジュールが `mount` をエクスポートしない場合に `TypeError` を吐却します。各マウントに対して：

- 効果を描く要素（`host`。 `placeEffect` およびレイアウト——スローアイテム）に、効果名をもつ `aria-hidden="true"`、`pointer-events: none`、`data-sf-effect` を設定します。その結果、背景はスクリーンリーダーで読み取られず、ポインタ操作を妨げません。
- 設定効果を `effectSettings` 介して伝送するため、誤ったまたは存在しない値はデフォルト値で置き換えられます。
- 表示が非表示またはスクリーン外にあるときは `pause()` を呼び出し、再び表示されたときは `resume()` を呼び出します。
- 動きの減速をオン・オフで切り替えるときに、効果を再マウントします — 静止フレームはすぐに表示されます。
- `destroy()` でこの要素をクリアし、リスナーを解除します。メソッドは任意の順序で呼び出し、再び呼び出すことができます。

### イベント

| イベント | 適用する場面 | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | 効果の読み込みが拒否された場合や、外部の組み合わせまたは拒否済みの組み合わせにより表示が抑止された場合に発生します。イベントは領域からバブリングし、コンソールに警告が表示されます。 | `{effect, reason, …}` |
| `sf-effect-error` | エフェクトが `update`、`pause`、`resume`、または `destroy` でエラーを発生させたり、レイアウトから配置がマウントされない（`phase: 'mount'`）状態になります。 | `{effect, phase, message}`、フレーム内の効果にはまだ `sandboxed: true` |

フレーム内の効果 `phase` — `module` は、モジュールがロードされなかったか、または `mount` をエクスポートしなかった場合に発生します。 `mount` またはメソッド名、エラーがスローされた場合に発生します。 `sandbox`、フレームが別のアドレスに遷移し、そのフレームのコアがその状態を削除した場合に発生します。

マウントに失敗した場合は、製品側でエラーを処理して既定の効果に切り替えます。製品が配布しておらず、独自に検証もしていない効果は、Core が[隔離されたフレーム](#外部の効果を隔離されたフレームで実行する)内でのみ実行します。

## 検証項目

効果を一覧に追加する前に、該当リリースの Framework ソース（`simai/ui-source`）にある `scripts/effect-kit.mjs` で検証してください。Node.js と、Chromium をインストールした Playwright が必要です。引数には効果のフォルダー（`effect.json` とそこから参照するファイル）と、`sf-build framework --out` の出力先（[パッケージのビルド：`sf-build`](/ja/guide/introduction/structure/#sf-buildによるパッケージのビルド)）を指定します。スクリプトは出力先から `core/core/js/core.js` を読み込みます。同じリリースの `ui` 配布物の `distr/core` を `core/core` として配置したフォルダーも使えます。

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

スクリプトは、各チェックの結果（`ok` または `FAIL` および詳細）を出力し、少なくとも1つが失敗した場合、終了コードを1とします。各効果では11のチェックが実行されます。

| 確認 | どのようなチェックを実行するか |
|:---|:---|
| `manifest` | マニフェストが `checkEffectManifest` である場合にのみ、他のチェックが実行されます。 |
| `defaults` | 各設定のデフォルト値は正しいです |
| `mounts` | `mount()` は `update`、`pause`、`resume`、`destroy` を返し、その領域に描画します |
| `no-network` | エフェクトは、自身のファイル以外の何らかのものも要求しません。 |
| `still-motion` | 動きの減少に伴い、効果がフレームを描き、その描画を要求しなくなる |
| `hidden-tab` | タブが非表示の間は、フレームは要求されません。 |
| `pixel-ratio` | `canvas` 2倍以下のサイズです |
| `update` | `update()` 新しい設定では効果を再マウントしない：領域内のノードは残る |
| `cleanup` | `destroy()`以降、領域は空で、フレームは要求されません。 |
| `remount` | `destroy()` の効果が再び適用されます |
| `accessibility` | アクセシビリティツリーの外の領域で、ポインタを受信しません。 |

その他のチェックは、マニフェストが宣言しているものに基づいて行われます。

| 確認 | どのようなチェックを実行するか |
|:---|:---|
| `scheme-<scheme>` | 宣言した各配色について、`.theme-<配色>` の領域で取得した全フレームの明暗を確認します。平均相対輝度はダーク配色で 0.18 未満、ライト配色で 0.18 以上が基準です。 |
| `contrast-<scheme>` | デフォルト設定で5つのフレーム中最も悪いフレームにおいては、 `--sf-on-surface` で4.5:1以上、 `--sf-on-surface-variant` で3:1以上と、ピクセルの95％以上を達成します。 |
| `scheme-switch` | 2つのスケマによる効果は `update(settings, {scheme})` を通じて再マウントなしに切り替えられ、フレームは極性を変更します。 |
| `windows` | 効果 `windows` は、マスクの下に3つの窓に1度だけ描かれます。窓の外では何も見えず、シーンはグループ全体を覆い、グループの縮小後もその状態が維持されます。 |
| `pair` | パラアドレスは、孤立したフレーム内でのみ動作するものとマークされ、ページ上では起動されません。パラ識別子は、カタログ内で発見され、そのインデックスと照合されます。 |

フラグ `--sandbox` でセットされている場合、セットは外部からの効果としても検証されます。

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| 確認 | どのようなチェックを実行するか |
|:---|:---|
| `sandbox` | `effect.json` の URL から効果を読み込み、隔離されたフレーム（`sandboxed`）でエラーなくマウントされ、指定領域に描画されることを確認します。`destroy()` の後は領域が空になります。 |

ソースコードにはサンプルが存在します: `tests/fixtures/effect-sample` はすべてのチェックを通過し、 `tests/fixtures/effect-schemes` は2つのスキーマとウィンドウモードの効果を示し、 `tests/fixtures/effect-bad` は4つのルールを破っています — ネットワークに接続し、移動の減少時に描画を行い、隠れたタブで動作し、 `destroy` の後にフレームを要求し続け、 `no-network`、 `still-motion`、 `hidden-tab` および `cleanup` を通過しません。

## 標準の要件

スタンダード `simai.effect` 1.5.0 — 二十の要件、すべて必須です。

| 要件 | 本質 |
|:---|:---|
| `manifest-describes-everything` | 効果はマニフェストでのみ記述されます：名前、バージョン、署名、モジュール、スタイル、プレビュー、領域、スキーマ、ペア、機能、設定、ニーズ。製品はその内容を表示・設定しますが、コードを実行せず、設定フォームはそのマニフェストの記録表現から構築されます。 |
| `settings-are-typed-and-bounded` | 各設定には、キー、タイプ、署名、およびデフォルト値が含まれます。数値は境界、文字列は長さ、選択はオプション、ファイルはサイトファイルの種類を指します。条件 `when` は別の設定とその正しい値を指定します。括弧は使用しません。 |
| `values-checked-before-use` | 保存または効果に渡す前に、保存される各保存値が検証され、不正または存在しない値はデフォルト値に置き換えられる。条件が偽の場合の設定は読み込まれないです。 |
| `one-module-one-mount` | モジュールは `mount(host, settings, context)` をエクスポートし、 `update`、 `pause`、 `resume`、 `destroy` のメソッドで対応しています。新しい設定やスキーマの変更は `update(settings, context)` を通じて行われ、再マウントは不要です。 |
| `draws-in-its-host-only` | エフェクトは自身の領域内でのみ描画され、ピクセル密度は2以下であり、他のページ部分には影響を与えません。 |
| `no-network` | エフェクトはリクエストを実行しません。自らのファイルおよびサイトの設定を指定されたファイルのみを対象にします。 |
| `reduced-motion-still` | 動きの減少に伴い——1フレームだけが静止した状態。設定を有効にしたユーザーはその場で取得します |
| `hidden-tab-idle` | 非表示タブのエフェクトではフレームが描画されず、フレーム要求も行われません。 |
| `not-in-the-way` | アクセシビリティツリー外の領域でマウスを操作できません。ページのコントロール要素の上に表示される効果は、その上にページコンテンツが存在しない場所でマウスを操作できますが、フォーカスは取得せず、Tabキーで移動することもできません。離されたフレーム内の効果は、マウス操作を一切受けません。効果の背景部分を右クリックすると、効果名、バージョン、作成者、その効果のページへのリンク、および一時停止のオプションを含む小さなメニューが表示されます。`interactive: true` |
| `clean-destroy` | `destroy` 以降、ノードやフレーム、オブザーバー、リスナーは残らず削除され、効果を再マウントできます。 |
| `schemes-and-pair-declared` | 効果は対応する配色を宣言し、標準の配色を先頭に置きます。それぞれの背景に合わせて描画します。指定がない場合は両方の配色に対応します。一つの配色だけに対応する効果では、もう一方の配色用に組み合わせる効果を指定できます。 |
| `theme-follows-the-placement` | テーマの表示モード `auto`、`dark`、または`light`。選択順は効果、ペア、暗い効果（明るいページ上）、それ以外は通常の表面。編集者は描画可能なモードのみを提供します |
| `area-takes-the-drawn-theme` | 領域は描かれたテーマのクラスを取得します。デフォルト設定では、メインテキストは4.5:1以上、フェイクテキストは3:1以上で、かつ大文字のみです。 |
| `drawn-with-palette-tones` | エフェクトは、各スケマに対してパレットをトーンで選ぶことで描きます。テーマの役割ではなく、スケマごとにパレットを選択します。 |
| `windows-are-mask-safe` | 効果は `windows` で1つの連続したシーンをグループのカードで描画し、マスクによる隠しを前提としていません。この効果のテーマは、のみウィンドウに与えられます。 |
| `failure-falls-back` | マウントされなかったか、またはエラーが発生したエフェクトは、デフォルトのエフェクトで置き換えられ、エラーは（`sf-effect-error`）で通知されます。破損したページは表示されません。 |
| `foreign-effects-sandboxed` | 外部の効果は、厳格なコンテンツセキュリティポリシーを適用した、`allow-same-origin` のないフレーム内でのみ実行します。設定はメッセージで渡します。 |
| `pair-under-the-same-trust` | 組み合わせる効果にも元の効果と同じ信頼条件を適用します。識別子はカタログの索引と照合します。外部 URL は隔離されたフレームでのみ使用でき、フレームがなければ拒否します。 |
| `installed-effects-checked` | この効果はパッケージの検証後にのみ設定されます — 有効なファイル、サイズ、マニフェスト、各ファイルのハッシュ値 — そして、人間がオンにしない限り無効です。 |
| `kit-before-listing` | 一覧に載せる前に、製品側で配色、コントラスト、配色の切り替え、ウィンドウモード、組み合わせの信頼性を検証します。 |

動きの扱いと障害の分離は、[コンポーネント間の連携規則](/ja/guide/standards/interaction-rules/)に従います。手動で確認し、ブラウザーで計測できる項目は検証セットで測定します。

## 関連項目

- [スタンダードのマップ](/ja/guide/standards/map/) — スタンダードの位置とマシン可読コピー。
- [コンポーネント間の相互作用のルール](/ja/guide/standards/interaction-rules/) — 運動の最小化とエラーの隔離。
- [テーマ](/ja/guide/colour/themes/)では `theme-dark` と `theme-light`、一部分だけ別のテーマにする方法を説明します。
- [色のプリミティブとパレット](/ja/guide/colour/palettes/)では、効果の描画に使うトーンを説明します。
- [動き](/ja/guide/size-and-type/motion/) — モバイルの動きを減らすためのシステム設定。
- [パッケージのビルド：`sf-build`](/ja/guide/introduction/structure/#sf-buildによるパッケージのビルド)では、検証セットで使う Framework をビルドする方法を説明します。
