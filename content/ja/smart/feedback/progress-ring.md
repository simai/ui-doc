---
title: "プログレスリング"
description: "ツールバーや一覧の行、アバターの周囲など、操作部品と同じ大きさのリングで完了率を表示します。"
---

# プログレスリング

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

ツールバー、サイドバー、アバターの周囲などで、0～100 の値を操作部品と同じ大きさの円で表示します。ページ本文で長い処理の進捗を示すなら[プログレスバー](/ja/smart/feedback/progress-bar/)、処理中であることしか分からない場合は[スピナー](/ja/smart/feedback/spinner/)を使います。

この要素は[プログレスリングの CSS クラス](/ja/components/feedback/progress-ring/)を使って描画します。静的なマークアップなら JavaScript なしで同じ外観を作れます。

## 使用例

:::example {id="smart-components/progress-ring/overview" label="ファイルのアップロード"}
:::

## マークアップ

`<sf-progress-ring>` にアクセシブルな名前を `label`、値を `value` で指定します。

```html
<sf-progress-ring label="ファイルのアップロード" value="62"></sf-progress-ring>
```

- `value` は 0～100 の割合です。範囲外の値は上限または下限に補正されます。
- `label` は何の進捗かを示すアクセシブルな名前です。省略時はタグ自身の `aria-label` を使います。
- `value-text` を指定すると、割合の代わりに「5 ファイル中 3 件」などのテキストが読み上げられます。
- `show-text` はサイズ `2` 以上で中央に割合を表示します。`1` 以下は中央に表示せず、ポインターを重ねると濃色のツールチップに「62%」などの値が出ます。読み上げには `aria-valuenow` と `aria-valuetext` を使います。「100%」は文字サイズが 1 段階小さくなり、広い画面のコンパクトな領域ではサイズ `2` でもツールチップに移ります。
- `content` スロットは割合の代わりに中央を占めます。各辺に線幅 2 px と隙間 2 px を確保するため、画像は線に触れません。リング `1` に `size="1/2"`、リング `2` に `size="1"` のように、1 段階小さいアバターが収まります。

## バリエーション

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

共通のサイズ段階を使います。例は `1/2`、`1`、`2` です。どの段階でも同じサイズのアイコンボタンやアバターと外寸が揃うため、同じ行に並べられます。

:::example {id="smart-components/progress-ring/sizes" label="3 段階のサイズ"}
:::

### ステータス

`status` • 既定はテーマのプライマリーカラー • [属性の一覧](#属性)

`neutral`、`info`、`success`、`warning`、`error` から意味に合う値を選びます。リングは数値だけで状態を推測しません。「80% 以上は警告」などの基準は、ページ側で `status` を変更するか、しきい値を明示して設定します。

:::example {id="smart-components/progress-ring/statuses" label="5 つのステータス"}
:::

### 使用量の表示

`meter` • [属性の一覧](#属性)

割り当て容量の使用率など、上限のある量を表す場合は `meter` を付けます。ロールが `progressbar` から `meter` に変わります。

:::example {id="smart-components/progress-ring/meter" label="使用量と中央のアバター"}
:::

## 状態

### 値が不明な場合

`indeterminate` • [属性の一覧](#属性)

処理中で完了率が分からないときは、リング上で円弧が回り、値の読み上げは行われません。

:::example {id="smart-components/progress-ring/indeterminate" label="進捗が分からない準備中の処理"}
:::

## 動作

### スクリプトから値を設定する

処理が進むたびに `value` を変えると、塗りの長さと `aria-valuenow` が更新されます。`chunk({done, total})` で完了量と総量を渡せば、総量 (既定値は
100) に対する完了量の割合が `value` になります。アクションの結果は `applied` または `refused` です。

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'ファイルのアップロードが完了しました');
```

:::example {id="smart-components/progress-ring/upload" label="ファイルを順番にアップロード" preview=sandbox}
:::

### 画像を囲むリング

アバターの位置を変えずに、その周囲に割合を表示できます。ロールと値はリングが持ち、スロットの内容はアクセシビリティツリー上で隣に置かれるため、画像自身の名前も残ります。ボタン内にリングを置く場合は、ボタンの名前にも値を含めます。

```html
<button type="button" class="account" aria-label="田中 葵、使用率 62%">
  <sf-progress-ring value="62" meter label="使用率">
    <sf-avatar slot="content" size="1/2" text="葵"></sf-avatar>
  </sf-progress-ring>
</button>
```

### JavaScript を使わない場合

ページ読み込み後に値が変わらない場合は CSS クラスを使えます。コンポーネントがスクリプト実行前に描画するのと同じ構造です。`sf-progress-ring` に `sf-progress-ring--size-*` と `sf-progress-ring--success`、`--warning`、`--error`、`--info` などを付け、`--sf-progress-ring--value` に 0～100 の値を渡します。内部の `sf-progress-ring-indicator` に `progressbar` ロールと読み上げ用の値を置きます。任意の表示テキスト `sf-progress-ring-content` は重複して読まれないよう隠します。不確定状態には `sf-progress-ring--indeterminate` を使います。

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="ファイルのアップロード"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

クラス版で値を変更する場合は CSS 変数と `aria-valuenow` の両方を更新してください。値が変化する用途には `<sf-progress-ring>` が適しています。

:::example {id="smart-components/progress-ring/static" label="CSS クラスによるリング"}
:::

### 外観の調整

公開変数は `--sf-progress-ring-size`、`--sf-progress-ring-line-width`（2 px）、`--sf-progress-ring-gap`（2 px）、`--sf-progress-ring-fill-color`、`--sf-progress-ring-track-color`、割合の文字色 `--sf-progress-ring-color` です。線幅と隙間には 0 も指定できます。通常は値の変化に合わせて塗りが滑らかに動きます。システムの動きを減らす設定では、塗りのアニメーションも不確定状態の円弧も動きません。

## アクセシビリティ

- リングは `progressbar`、`meter` 指定時は `meter` ロールを持ちます。`aria-valuemin="0"`、`aria-valuemax="100"`、現在の `aria-valuenow` を設定します。`indeterminate` のとき現在値はありません。
- `label` で処理の名前を伝えます。`value-text` は割合の代わりに読み上げます。
- リングはフォーカスやキー入力を受けません。ボタン内ではボタンに名前を付けます。
- 値の変化はすべて読み上げられるわけではありません。完了や失敗は `role="status"` のテキストや[アラート](/ja/smart/feedback/alert/)で別に知らせてください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | アバターと同じ寸法です。`1/4`～`3` の順に、広い画面では 16/24/32/40/48/56 px、スマートフォンでは 16/20/28/36/44/52 px、コンパクトな領域では 16/20/24/32/40/48 px です。`1/4` は常に 16 px。リングを同サイズのアバターと置き換えられます。1 段階小さいアバターを囲めるのは広い画面で `1/3` から、スマートフォンとコンパクト領域で `1/2` からです（これらの `1/3` は 20 px、内径 12 px）。`1/4` に入る一段小さなアバターはありません。`3` はページの空状態にも使えます。中央の数値表示の条件は `show-text` を参照してください。 |
| `value` | 数値 | `0` | 0～100、パターン `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | 完了率または使用率。範囲外の値は 0 または 100 に補正されます。 |
| `status` | 文字列 | 空 | 空、`neutral`、`info`、`success`、`warning`、`error` | 共通の状態色です。空ならテーマのプライマリーカラー、`neutral` は `sf-dot` や `sf-badge` と同じグレーです。旧値 `primary` は空と同じです。`warning-at` や `error-at` と併用すると、明示した状態と達したしきい値のうち深刻度が高いほうを使います。 |
| `warning-at` | 数値 | — | 0～100 | 警告に切り替えるしきい値。たとえば 80 に設定するとディスク使用率 83% は警告色です。省略時はしきい値なし。 |
| `error-at` | 数値 | — | 0～100 | エラーに切り替えるしきい値。たとえば 80 に設定すると使用率 83% はエラー色です。省略時はしきい値なし。両方を指定するときは `warning-at` より高い値にします。 |
| `indeterminate` | 真偽値 | 偽 | — | 進捗が不明な状態です。円弧が移動し、数値は表示しません。 |
| `meter` | 真偽値 | 偽 | — | タスクの進捗ではなく、上限のある量（割り当て容量の使用率など）として扱い、ロールを `progressbar` から `meter` にします。 |
| `show-text` | 真偽値 | 偽 | — | サイズ `2` 以上で中央に割合を表示します。`1` 以下ではツールチップで表示します。「100%」のような 4 文字の表示は `2` と `3` で文字を一段階小さくします。広い画面のコンパクト領域では `2` の 4 文字表示もツールチップに移ります。スロットがあれば中央はその内容になります。 |
| `label` | 文字列 | 空 | — | アクセシブルな名前。省略時はタグの `aria-label` を使います。 |
| `value-text` | 文字列 | 空 | — | 「5 ファイル中 3 件」など読み上げ用の説明。割合の代わりに読み上げます。 |
| `aria-label` | 文字列 | 空 | — | アクセシブルな名前。 |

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
| `chunk(args: object)` | オブジェクト | `chunk({done, total})` または `chunk(done, total)` で処理済みの量と総量を渡すと、`done / total` の百分率を `value` に設定します。`total` の既定値は 100 です。 |

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-progress-ring>`、契約 `smart.progress-ring`、バージョン `1.8.0` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 進捗や使用量を表すインジケーターとして読み上げられます。ラベルまたは `aria-label` が必要です。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-ring` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-ring` |

## 関連項目

- [プログレスバー](/ja/smart/feedback/progress-bar/) — ページ本文で長い処理の進捗を示す。
- [段階式の進捗表示](/ja/smart/feedback/progress-scale/) — 割合の代わりに大きな段階で示す。
- [スピナー](/ja/smart/feedback/spinner/) — 進捗が不明でリングを置く場所がない場合に使う。
- 実装例：[進捗表示付きのファイルアップロード](/ja/recipes/progress/file-upload-progress/)
