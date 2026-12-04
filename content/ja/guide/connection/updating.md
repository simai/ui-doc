---
title: "プロジェクトの更新方法"
description: "Framework と製品パッケージを新しいリリースに移行し、変更履歴に従って古い名前や使い方を更新します。"
---

# プロジェクトの更新方法

プロジェクトの更新 — チェンジノートの新バージョンへの移行：機械的な置き換えはツールが担当し、残りは人間が担当します。ここでは、更新手順と、実例をもとにした変更記録の解説を示します。

## プロジェクトの更新方法

アップデートとは、プロジェクトがFrameworkの一つのリリースから別のリリースに移行する（関連付けられた製品パッケージが存在する場合はそれらも含む）。このページは、移行手順、ツール`sf-upgrade`、およびAIの利用方法を説明しています。

### 更新の手順

1. 現在のプロジェクトが使用しているリリースを特定します（下記参照）。
2. 新しい Framework リリースを選び、リリース ID と完全なコミット ID を記録します。CDN を使う場合は、そのリリースの npm パッケージ `@simai-studio/ui` のバージョンも控え、CDN にアクセスする前に npm 上で公開済みであることを確認します（[npm パッケージ](/ja/guide/connection/delivery/#npm-パッケージ)）。製品パッケージを使う場合は、ビルド証明書に同じ Framework リリースが記載されたビルドを取得します。
3. プロジェクトに `sf-upgrade` を実行し、検出箇所をすべて修正します（[`sf-upgrade` ツール](#sf-upgrade-ツール)）。`--apply` の実行後はソースが新しいリリース向けになるため、修正したコードと新しい配布物を一緒にデプロイしてください。
4. テスト環境の配布物全体を切り替えます。自前で配信する場合は `distr/` を新しいリリースのディレクトリに置き換えます。CDN を使う場合は 3 つの URL すべてでパッケージのバージョンを更新します。
5. 主要ページをモバイル幅とデスクトップ幅で開き、両方のテーマで表示を確認します。開発者ツールの Network と Console を確認し、スマートコンポーネントがあるページでは `SF.deprecations.list()` が空であることを確認します。
6. 新しいリリース ID、完全なコミット ID、npm パッケージのバージョン（CDN を使う場合）、各製品パッケージのビルド証明書を記録します。
7. テストで確認したファイルをそのまま本番環境に配置します。

**現在のリリースを調べる方法。** 配布物自体にはリリース ID が含まれないため、ページだけでは確認できません。次の順に確認してください。

- プロジェクトにロックファイルがある場合は、その内容を確認します（[リリースの固定方法](/ja/guide/connection/versions/)）。
- 配布元の URL を確認します。CDN の URL にある npm パッケージのバージョンから、`npm view @simai-studio/ui@<version> simai` でリリース ID とコミットを確認できます。各リリースのコミットは `ui` のリリース記録（`contracts/releases/`）の `runtime_sources.core.commit` にも記載されています。
- 自前のコピーに記録がない場合は、`distr/` の全ファイルを `ui` リポジトリのリリースコミットの `distr/` と比較します。すべて一致するものが現在のリリースです。次の例では `diff` の出力が空なら一致しています。

  ```bash
  mkdir -p /tmp/release
  git -C simai-ui archive <release-commit> distr | tar -x -C /tmp/release
  diff -r /tmp/release/distr public/assets/simai-framework/ui/distr
  ```

ロールバック時も、以前の Framework リリースと製品パッケージのビルドを一緒に復元します。異なるリリースのファイルを混在させないでください。

### `sf-upgrade` ツール

`ui-source` リポジトリの `scripts/sf-upgrade.mjs` は変更レジストリを読み取り、プロジェクトのソースから非推奨の名前を検出します。対象は HTML、PHP、Blade、Twig、Vue、JavaScript、TypeScript、CSS、SCSS、Markdown、JSON です。ツールとレジストリは公開リポジトリ [`simai/ui-source`](https://github.com/simai/ui-source) にあり、配布物 `ui` には含まれません。リリースのビルド元である `ui-source` のリビジョンは、リリース記録の `build_inputs.source.commit` で確認できます（[リリースとリリース記録](/ja/guide/connection/delivery/#リリースとリリース記録)）。

ツールと変更レジストリには、**移行先**のリリースに対応する `ui-source` のリビジョンを使います（`git checkout <build_inputs.source.commit>`）。それより新しいレジストリには移行先で未対応の正式名が含まれる可能性があり、`--apply` がその名前を書き込むとプロジェクトで使用できません。リリース `ui-da57c86bfa12` に対応するリビジョンは `a3c7589a8d328ec67a2e7293aa83067c07e32c4a` です。

必要なのは Node.js のみです。追加の依存関係のインストールは不要です。

```bash
node scripts/sf-upgrade.mjs ../my-product                      # レポートのみ
node scripts/sf-upgrade.mjs ../my-product --apply              # 自動置換を適用
node scripts/sf-upgrade.mjs ../my-product --json               # AI やスクリプト向けのレポート
node scripts/sf-upgrade.mjs ../my-product --since 2026-10-01   # 指定日以降の項目のみ
node scripts/sf-upgrade.mjs ../my-product --journal ./journal.json   # 別の変更レジストリを指定
```

|パラメータ|機能|
|:---|:---|
|`<project-folder>`|必須。サブディレクトリを含めて走査するプロジェクトのディレクトリ|
| `--apply` |機械的に置換できる箇所をファイルに書き戻す|
| `--json` |レポートを一つの JSON オブジェクトとして出力する。`--apply` を指定すると `applied: true` になる|
|`--since YYYY-MM-DD`|指定日以降に非推奨となった項目（`deprecated_on`）だけを対象とする|
|`--journal <path>`|ツールに同梱の `contracts/changes/journal.json` に代えて、指定したファイルから変更レジストリを読み込む|

パラメータが組み合わられる：`--apply --json`は置換を行い、レポートを出力する。

レポート `--json` — 1つのJSONオブジェクト

```json
{
  "summary": {"project": "/abs/my-product", "files": 214, "findings": 3,
              "mechanical": 2, "applied": false, "manual": 1},
  "findings": [
    {"file": "templates/cart.html", "line": 12, "record": "attribute-type-to-appearance",
     "stage": "compat", "from": "type", "to": "appearance", "mechanical": true}
  ],
  "manual": [
    {"id": "…", "summary": "…", "manual": "…", "examples": {"before": "…", "after": "…"},
     "places": ["templates/cart.html:40 …"]}
  ]
}
```

|フィールド|それは何ですか|
|:---|:---|
| `summary` |走査したディレクトリ、ファイル数、検出件数、そのうち機械的に置換できる件数、置換を実行したか（`applied`）、手動対応が必要な項目数（`manual`）|
| `findings` |検出ごとに、プロジェクトからの相対パス、行番号、変更レジストリの項目と段階、旧名と正式名（置き換え先がなければ `to` は `null`）、機械的に置換できるかを記録します。`--apply` を付けても置換済みの項目は一覧に残り、`summary.applied` は `true` になります。|
| `manual` |手動対応が必要な項目ごとに `id`、`summary`、手順 `manual`、例 `examples`、該当箇所 `places`（`file:line name` 形式）を出力します。|

終了コードは、検出なし、または `--apply` ですべて自動置換できた場合は `0`、未対応の検出箇所が残る場合（`--apply` なしならすべて、`--apply` ありなら手動対応分）は `1`、プロジェクトディレクトリを指定しなかった場合は `2` です。

走査対象外のディレクトリは `node_modules`、`vendor`、`.git`、`dist`、`build`、`build_production`、`storage`、`.artifacts` です。**`distr` は走査されます。** 走査範囲内に配布物のコピー（例えば `public/assets/simai-framework/ui/distr/`）があると、Framework 自体に含まれる旧名も検出し、`--apply` がそのファイルを書き換えます。ツールにはプロジェクトのソースディレクトリを指定するか、配布物を走査範囲の外に置いてください。

- `--apply` を指定しない場合はファイル名、行番号、旧名、正式名、変更レジストリの項目を報告するだけです。検出箇所が残る場合は終了コード 1 を返すため、プロジェクトの自動チェックに組み込めます。
- `--apply` を指定すると、属性、値、イベント、クラス、トークン、ユーティリティの機械的な置換を実行します。タグに正式名がすでにある場合は旧名だけを削除します。ページの実行時も正式名が優先されます。
- 対象ファイルは `.html`、`.htm`、`.php`（`.blade.php` を含む）、`.twig`、`.vue`、`.js`、`.mjs`、`.ts`、`.jsx`、`.tsx`、`.css`、`.scss`、`.md`、`.json` です。どの種類のファイルでも、シングルクォート、ダブルクォート、バッククォートで囲まれた文字列の旧イベント名を置換します。JavaScript、Vue、Blade 内でも `addEventListener('sf-range-slider-change', …)` は `addEventListener('change', …)` になります。
- コンポーネントの属性名はそのコンポーネントの開始タグ内、属性値は `<sf-…>` の開始タグ内、イベント名は引用符で囲まれた文字列内、クラス名とトークン名は独立した単語としてファイル全体から検出します。そのため、`.json` や `.md` 内のキー `"type"` なども検出されます。`--apply` の前に確認してください。
- その他のものは記録の記述と例とともに手動でリスト表示する。
- **機械的に置換できる項目については、ツールは `manual` の手順を表示しません。** 手動修正箇所のみが対象です。自動置換される項目に `manual` がある場合は、変更レジストリの該当項目を参照してください。置換による動作の違いを確認できます（例は[機械的な置換ができる例](#機械的な置換ができる例)）。
- `--since`は、指定された日またはそれ以降に古くなった記録をチェックに制限する。リリース記録には日付が記載されていない。プロジェクトのバージョンや更新日時が不明な場合は、`--since`を省略してツールを実行してください。そのツールはすべてのログ記録をチェックします。
- このツールは削除された記録も読み取りますので、何回もリリース遅れたプロジェクトも更新できます。
- パッケージのコンポーネントは、ページでパッケージを宣言した場合にだけ読み込まれます。変更レジストリでコンポーネントがパッケージに移管され（`to` が `SF_BOOT_CONFIG.packages.<name>`）、プロジェクトにタグはあるものの、`packages: {<name>: …}`、`packages.<name> = …`、`SF.RuleLoader.registerPackage('<name>', …)` のいずれでもそのパッケージが宣言されていない場合、ツールは手動対応として報告し、パッケージ宣言の追加を案内します（[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）。製品パッケージ `pro`（ソースは `simai/ui-pro`）には、この方法で `sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu` の 4 要素が移管されました。変更レジストリの項目は `component-larena-package-move` です。これらは配布物 `ui` に含まれません。ページでパッケージ `pro` を宣言し（例 `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}`、パスの規則は[コンポーネントパッケージ](/ja/guide/connection/loader/#コンポーネントパッケージ)）、同じ Framework リリースがビルド証明書に記載されたパッケージを読み込んでください。Larena を使わない場合は `simai/ui-pro` のリリースからビルドを取得します（[ビルド済みの `pro` パッケージ](/ja/guide/introduction/structure/#ビルド済みの-pro-パッケージ)）。

手動修正後、インストールツールを再実行し、何も見つからないまで繰り返します。ある場所の手動修正は、次のメカニズムの代替を可能にすることがあります。たとえば、手動で修正した属性値の変更です。

プロジェクトは、3つの条件が満たされたときに更新されます:

1. `sf-upgrade`何もないものが見つからない；
2. プロジェクトの検証が行われています；
3. `SF.deprecations.list()`影響を受けるページでは空欄。

### AI を使った更新

ジャーナルは、対応関係を予測せずにAIが動作できるように構成されています。AIは以下の3つの要素を受け取ります：

1. レポート `sf-upgrade --json` — 発見された場所と手動作業リスト；
2. このレポートが参照しているログの記録；
3. 製品自体の検証。

AI 用ルール：

- まず`--apply`を介して機械的置換が実施され、その後各手動作業はその記録内の指示および例に従って厳密に実施される。
- そのような一致は、ログに記録されていないため、思いつくことはできない；
- 人と同じ3つの条件で作業が完了した（[`sf-upgrade` ツール](#sf-upgrade-ツール)）。

AIの利用に関する基本的なルールは[AI の活用](/ja/guide/standards/ai/#ai-と連携した開発)を参照してください。

## 変更履歴と適用例

このセクションでは、ログの記録がプロジェクトの修正に変換される様子を一つの例で示します。ログの記録は、2つの種類に分けられます。機械的置換と手動作業です。

### 機械的な置換ができる例

`attribute-type-to-appearance`の記録（[変更履歴](/ja/guide/connection/change-lifecycle/#変更履歴)）：`rewrite`は`rename-attribute`に等しく、`sf-button`の属性`type`は`appearance`に置き換えられる。

プロジェクトのテンプレートにこのようなレイアウトがあります：

```html
<sf-button type="outline" text="キャンセル"></sf-button>
```

各ステップで何が起こっているか：

1. **ページ上では。** 互換性チェック段階において、ボタンが動作しています。スマートコンポーネントは `type` を `appearance` として読み取ります。`SF.deprecations.list()` はコンポーネント `sf-button` の行を表示していますが、その名前は古く、`type` であり、標準名は `appearance` です。
2. **報告書。** `node scripts/sf-upgrade.mjs ../my-product` はファイル、行、置換 `type` → `appearance` および記録 `attribute-type-to-appearance` を報告し、これを機械的であるとマークする。
3. **置き換え。** `--apply`インストールツールはレイアウトを自ら再構成する。

   ```html
   <sf-button appearance="outline" text="キャンセル"></sf-button>
   ```

   タグにすでに両方の属性が存在していた場合、`type`は削除され、`appearance`は残る。
4. **確認。** `sf-upgrade`の再起動は何も見つからない。このページの`SF.deprecations.list()`のリストは空です。

重要なこととして、人間もAIも新しい名前を自ら選ぶことはありません — その名前は記録場所`to`が与えます。

**一つの項目に複数の旧名がある場合。** `event-change-aliases` は変更イベントの旧名をすべて `change` に置き換えます。対象は `sf-button-group` の `sf-button-group-change`、`sf-datepicker` の `sf-datepicker-change` と `sf-change`、`sf-dropdown` の `sf-dropdown:change`、`sf-range-slider` の `sf-range-slider-change` と `onSliderChange` です。`sf-button-group` のメソッド `select()` と `clear()` は旧名のイベントと同様に `change` も送出します。互換期間中は旧名のイベントと `change` が両方届くため、旧名を使うコードも置換まで動作します。`sf-datepicker` の旧イベント `sf-change` は `detail` の内容が異なり、`change` で定義した項目ではなくコンポーネントの全データを含みます（[ページ上での確認](/ja/guide/smart-components/page/)）。

**自動置換後に動作が変わる場合があります。** `event-change-aliases` は変更イベントの旧名を `change` に自動置換します。`sf-range-slider` の `sf-range-slider-change` も対象です。この項目の `manual` にあるとおり、`sf-range-slider-change` はコードから値を設定した場合も発生しますが、`change` はユーザー操作時のみ発生します（[`change` イベント](/ja/guide/smart-components/page/#change-イベント)）。コードから値を設定した直後にも処理が必要な場合は、置換後に自分でハンドラーを呼び出します。`sf-upgrade --apply` はこの注意事項を表示しないため（[`sf-upgrade` ツール](#sf-upgrade-ツール)）、適用した項目ごとにレジストリの `manual` を確認してください。

### 手作業が必要な例

もし記録 `rewrite` が `manual` に等しい場合、機械的な置き換えは存在しません：古くなった名前は、プロジェクトの作者が解決しない限り、一つの標準名で置き換えることはできません。

1. **報告書。** `sf-upgrade`は古い名前を持つ場所を検出するが、`--apply`でもその名前を変更しない。このような場所は、記録の`manual`フィールドと`examples`の例とともに、手動作業リストに含まれる。
2. **修正。** 人間またはAIは`manual`の指示に従って各場所を厳密に管理する。
3. **検証。** プロジェクトは、同じ3つの条件（[`sf-upgrade` ツール](#sf-upgrade-ツール)）のもとで更新されました。

`sf-upgrade` は動作の変更（`kind` が `behaviour`）や JavaScript プロパティの改名（`kind` が `property`）を検出しません。変更レジストリの `manual` で確認箇所と修正方法を調べ、`from` と `to` を手がかりに開発者または AI が該当箇所を特定し、プロジェクトのチェックで修正結果を確認します。

## タグ名の変更

`ui-da57c86bfa12`（`@simai-studio/ui`5.20261128.1600）のリリース以降、スマートコンポーネントの名称は、まず「ファミリーネーム」、次に「詳細名」（`sf-input-date`、ではなく`sf-datepicker`）で表記されます。旧名称のタグは2027年1月1日まで使用されます。ローダーはそのタグを新しいものへの仮名として認識するため、以前の名前のページが壊れません。まだ開かれた名前は`SF.tags.list()`（詳細は[JavaScript API](/ja/guide/connection/js-api/)を参照）に記載されています。現在のドキュメントページでは、旧タグを使った例が表示されていますが、新しい名前は各ページの参照情報に記載されています。

|旧タグ|新しいタグ|
|:---|:---|
| `sf-avatars` | `sf-avatar-group` |
| `sf-close` | `sf-button-close` |
| `sf-copy-button` | `sf-button-copy` |
| `sf-icon-button` | `sf-button-icon` |
| `sf-change-confirm` | `sf-confirm-change` |
| `sf-inline-editor` | `sf-editor-inline` |
| `sf-composition-overlay` | `sf-editor-overlay` |
| `sf-download-file` | `sf-file-download` |
| `sf-page-header` | `sf-header-page` |
| `sf-site-header` | `sf-header-site` |
| `sf-code-input` | `sf-input-code` |
| `sf-color` | `sf-input-color` |
| `sf-country-code` | `sf-input-country` |
| `sf-datepicker` | `sf-input-date` |
| `sf-image-field` | `sf-input-image` |
| `sf-lookup` | `sf-input-lookup` |
| `sf-quantity` | `sf-input-quantity` |
| `sf-rich-text` | `sf-input-rich` |
| `sf-textarea` | `sf-input-textarea` |
| `sf-context-menu` | `sf-menu-context` |
| `sf-range-slider` | `sf-slider-range` |

パッケージのコンポーネントは同様に名前を変更しました：`pro`

|旧タグ|新しいタグ|
|:---|:---|
| `sf-thread-list` | `sf-chat-threads` |
| `sf-content-editor` | `sf-editor-content` |
| `sf-property-view` | `sf-view-properties` |
| `sf-table` | `sf-view-table` |
| `sf-data-view` | `sf-view` |

`sf-change-confirm`この場合、パッケージ`pro`からSIMAI Frameworkのリリース（参照[変更の確認](/ja/smart/actions/confirm-change/)）に移行した。

## 影の名前の変更

シャドウシステム導入後の名前は番号ではなく用途（ページ上、浮き上がった要素、ポップアップ、ウィンドウ）を示します（[サーフェスと影](/ja/guide/colour/elevation/)）。旧名は 2027-01-01 まで利用でき、対応する用途の影を表示します。そのため旧名を使うページも動作しますが、新しい用途の影と従来の段階の影が異なる箇所は見た目が変わります。変更レジストリの項目は `token-c20-shadow-places`、`utility-c20-shadow-places`、`utility-c20-elevation-former`、`utility-c20-coloured-shadows` です。名前の置換は `sf-upgrade` が自動で行います。高さのクラスと色付きの影は手動で修正してください（下記参照）。

クラス

|旧クラス|新しいクラス|
|:---|:---|
| `shadow-0` | `shadow-flat` |
| `shadow-1` | `shadow-raised` |
| `shadow-2`, `shadow-3` | `shadow-overlay` |
| `shadow-4`, `shadow-5` | `shadow-modal` |
| `drop-shadow-0` | `drop-shadow-flat` |
| `drop-shadow-1` | `drop-shadow-raised` |
| `drop-shadow-2`, `drop-shadow-3` | `drop-shadow-overlay` |
| `drop-shadow-4`, `drop-shadow-5` | `drop-shadow-modal` |

プレフィックス `hover:` — それも同様に (`hover:shadow-1` → `hover:shadow-raised`)。 クラス `elevation-0` … `elevation-5` も以前と同じ名前（2027-01-01まで）: 各クラスはペアになる — 自分の場所のフォンとその陰。 `sf-upgrade` はそれらを見つけ出すが、上書きしない: 1つのクラスではなく、2つになる。

|旧クラス|新しい記述|
|:---|:---|
| `elevation-0` | `bg-surface-page shadow-flat` |
| `elevation-1` | `bg-surface-card shadow-raised` |
| `elevation-2`, `elevation-3` | `bg-surface-popup shadow-overlay` |
| `elevation-4`, `elevation-5` | `bg-surface-popup-nested shadow-modal` |

変数

|旧変数|新変数|
|:---|:---|
| `--sf-ui-shadow-top` | `--sf-shadow-flat` |
| `--sf-ui-shadow-1`, `--sf-elevation-1--shadow`, `--sf-shadow-card` | `--sf-shadow-raised` |
| `--sf-ui-shadow-2`, `--sf-ui-shadow-3`, `--sf-elevation-2--shadow`, `--sf-elevation-3--shadow`, `--sf-shadow-popup`, `--sf-shadow-popup-nested` | `--sf-shadow-overlay` |
| `--sf-ui-shadow-4`, `--sf-ui-shadow-5`, `--sf-elevation-4--shadow`, `--sf-elevation-5--shadow` | `--sf-shadow-modal` |
| `--sf-shadow--color-fill`, `--sf-shadow--color-outline` | `--sf-shadow-key-color` |
| `--sf-shadow--color-shading`, `--sf-shadow--color-shade` | `--sf-shadow-ambient-color` |
| `--sf-elevation-1--surface` | `--sf-surface-card` |
| `--sf-elevation-2--surface`, `--sf-elevation-3--surface` | `--sf-surface-popup` |
| `--sf-elevation-4--surface`, `--sf-elevation-5--surface` | `--sf-surface-popup-nested` |
| `--sf-on-elevation-1--variant` | `--sf-on-surface-card-variant` |
| `--sf-on-elevation-2--variant`, `--sf-on-elevation-3--variant` | `--sf-on-surface-popup-variant` |
| `--sf-on-elevation-4--variant`, `--sf-on-elevation-5--variant` | `--sf-on-surface-popup-nested-variant` |

代替なしで削除される項目

- `--sf-shadow--rim` — 각 그림자에 항상 비활성화된 최후 계층; 2027-01-01까지 `0 0 0 0 transparent`의 값을 유지한다;
- 色付き陰影 `shadow-{color}`, `hover:shadow-{color}`, `active:shadow-{color}`, `drop-shadow-{color}`, `hover:drop-shadow-{color}`: 陰影は色を持たない（参照[要素の影の色](/ja/utilities/shadows/element-color/)）；この日まで、クラスは自らの要素の陰影を塗装する；
- `shadow`または`drop-shadow`がクラスに含まれる場合、その要素に陰影を付与するルール：陰影は陰影クラスだけを描画する。

窓とカーテンの陰影 — `--sf-scrim-color`、透過性スケールの黒64；`--sf-scrim-opacity`はデフォルトで`1`。以前に`--sf-scrim-opacity`を設定していたページは、さらに透過性の高い陰影を生成しています。

## 変数の旧名

コアがリネームまたは削除した変数。旧名称は3列目の日付まで有効です。新しいコードでは2列目の名前を使用してください。この表はリリース変更ログ（`node scripts/build-token-reference.mjs`）から作成されました。

|旧名|新しい名前|使用期限|変更履歴の項目|
| :--- | :--- | :--- | :--- |
| `--sf-text--size-1/7` |代替なし| 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-text--size-1/6` |代替なし| 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-text--size-1/5` |代替なし| 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/7` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/6` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/5` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-heading--font-family` | `--sf-heading--family` | 2026-12-01 | `token-heading-font-unused` |
| `--sf-heading--font-weight` | `--sf-heading--weight` | 2026-12-01 | `token-heading-font-unused` |
| `--sf-heading--font-style` |代替なし| 2026-12-01 | `token-heading-font-unused` |
| `--sf-button-loading-stripe` |代替なし| 2026-12-01 | `token-button-loading-stripe` |
| `--sf-icon-button-loading-stripe` |代替なし| 2026-12-01 | `token-button-loading-stripe` |
| `--sf-disable` | `--sf-surface-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-1--shadow` | `--sf-shadow-raised` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-1--surface` | `--sf-surface-card` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-3--shadow` | `--sf-shadow-overlay` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-3--surface` | `--sf-surface-popup` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-4--shadow` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-4--surface` | `--sf-surface-popup-nested` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-active` | `--sf-error-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-hover` | `--sf-error-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-overlay` | `--sf-error-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-select` | `--sf-error-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-disable` | `--sf-on-surface-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-1--variant` | `--sf-on-surface-card-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-3--variant` | `--sf-on-surface-popup-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-4--variant` | `--sf-on-surface-popup-nested-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-surface-container--variant` | `--sf-on-surface-container-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-disable` | `--sf-outline-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-error` | `--sf-error-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-info` | `--sf-info-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-primary` | `--sf-primary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-secondary` | `--sf-secondary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-success` | `--sf-success-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-tertiary` | `--sf-tertiary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-warning` | `--sf-warning-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-active` | `--sf-primary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-hover` | `--sf-primary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-overlay` | `--sf-primary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-select` | `--sf-primary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-active` | `--sf-secondary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-hover` | `--sf-secondary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-overlay` | `--sf-secondary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-select` | `--sf-secondary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-active` | `--sf-success-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-hover` | `--sf-success-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-overlay` | `--sf-success-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-select` | `--sf-success-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-0` | `--sf-surface-page` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-1` | `--sf-surface-area` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-overlay` | `--sf-surface-veil` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-active` | `--sf-surface-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-hover` | `--sf-surface-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-overlay` | `--sf-surface-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-select` | `--sf-surface-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-active` | `--sf-tertiary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-hover` | `--sf-tertiary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-overlay` | `--sf-tertiary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-select` | `--sf-tertiary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-active` | `--sf-warning-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-hover` | `--sf-warning-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-overlay` | `--sf-warning-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-select` | `--sf-warning-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-alert-bar-danger-background` | `--sf-alert-bar-error-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-info-background` | `--sf-alert-bar-info-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-list-background` | `--sf-alert-bar-list-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-warning-background` | `--sf-alert-bar-warning-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-card-background` | `--sf-card-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-code-background` | `--sf-code-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-contents-background` | `--sf-contents-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-figure-background` | `--sf-figure-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-kbd-background` | `--sf-kbd-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-list-attention-background` | `--sf-list-attention-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-pager-card-background` | `--sf-pager-card-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-procedure-marker-background` | `--sf-procedure-marker-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-progress-run-background` | `--sf-progress-run-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-progress-run-output-background` | `--sf-progress-run-output-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-search-background` | `--sf-search-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-site-header-background` | `--sf-site-header-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-tile-metric-background` | `--sf-tile-metric-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-tile-metric-hover-background` | `--sf-tile-metric-hover-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-wizard-background` | `--sf-wizard-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-workspace-drawer-background` | `--sf-workspace-drawer-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-shadow-card` | `--sf-shadow-raised` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow-popup` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow-popup-nested` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-2--shadow` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-5--shadow` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-2--surface` | `--sf-surface-popup` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-5--surface` | `--sf-surface-popup-nested` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-on-elevation-2--variant` | `--sf-on-surface-popup-variant` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-on-elevation-5--variant` | `--sf-on-surface-popup-nested-variant` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-1` | `--sf-shadow-raised` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-2` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-3` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-4` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-5` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-top` | `--sf-shadow-flat` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-fill` | `--sf-shadow-key-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-outline` | `--sf-shadow-key-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-shading` | `--sf-shadow-ambient-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-shade` | `--sf-shadow-ambient-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--rim` |代替なし| 2027-01-01 | `token-c20-shadow-places` |
| `--sf-tone-rose-50--alfa-12` | `--sf-pink-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-16` | `--sf-pink-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-20` | `--sf-pink-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-24` | `--sf-pink-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-28` | `--sf-pink-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-32` | `--sf-pink-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-30` | `--sf-pink-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50` | `--sf-pink-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-60` | `--sf-pink-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-85` | `--sf-pink-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-12` | `--sf-amber-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-16` | `--sf-amber-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-20` | `--sf-amber-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-24` | `--sf-amber-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-28` | `--sf-amber-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-32` | `--sf-amber-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-30` | `--sf-amber-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-60` | `--sf-amber-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-85` | `--sf-amber-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-12` | `--sf-lime-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-16` | `--sf-lime-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-20` | `--sf-lime-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-24` | `--sf-lime-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-28` | `--sf-lime-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-32` | `--sf-lime-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-30` | `--sf-lime-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50` | `--sf-lime-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-60` | `--sf-lime-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-85` | `--sf-lime-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-12` | `--sf-green-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-16` | `--sf-green-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-20` | `--sf-green-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-24` | `--sf-green-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-28` | `--sf-green-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-32` | `--sf-green-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-30` | `--sf-green-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-85` | `--sf-green-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-12` | `--sf-teal-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-16` | `--sf-teal-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-20` | `--sf-teal-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-24` | `--sf-teal-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-28` | `--sf-teal-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-32` | `--sf-teal-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-30` | `--sf-teal-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50` | `--sf-teal-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-60` | `--sf-teal-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-85` | `--sf-teal-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-12` | `--sf-sky-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-16` | `--sf-sky-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-20` | `--sf-sky-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-24` | `--sf-sky-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-28` | `--sf-sky-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-32` | `--sf-sky-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-30` | `--sf-sky-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-85` | `--sf-sky-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-50--alfa-20` | `--sf-indigo-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-50--alfa-32` | `--sf-indigo-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-30` | `--sf-indigo-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-85` | `--sf-indigo-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-12` | `--sf-purple-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-16` | `--sf-purple-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-20` | `--sf-purple-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-24` | `--sf-purple-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-28` | `--sf-purple-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-32` | `--sf-purple-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-30` | `--sf-purple-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-85` | `--sf-purple-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-rose-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-amber-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-amber-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-lime-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-lime-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-green-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-green-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-teal-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-teal-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-sky-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-sky-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-indigo-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-indigo-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-violet-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-violet-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-surface-muted` | `--sf-on-surface-disabled` | 2027-01-01 | `token-c43-muted-is-disabled` |
| `--sf-download-file-background-color` | `--sf-file-download-background-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-border-color` | `--sf-file-download-border-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-radius` | `--sf-file-download-radius` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-padding` | `--sf-file-download-padding` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-gap` | `--sf-file-download-gap` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-icon-size` | `--sf-file-download-icon-size` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-icon-color` | `--sf-file-download-icon-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-spinner-track-color` | `--sf-spinner-track-color` | 2027-01-01 | `token-spinner-track-carries-alpha` |
| `--sf-change-confirm-radius` | `--sf-confirm-change-radius` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-inset` | `--sf-confirm-change-inset` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-gap` | `--sf-confirm-change-gap` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-before-background-color` | `--sf-confirm-change-before-background-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-after-background-color` | `--sf-confirm-change-after-background-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-after-color` | `--sf-confirm-change-after-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-font-weight-light` | `--sf-weight--light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-regular` | `--sf-weight--regular` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-medium` | `--sf-weight--medium` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-bold` | `--sf-weight--bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-1` | `--sf-weight--thin` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-2` | `--sf-weight--extra-light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-3` | `--sf-weight--light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-4` | `--sf-weight--regular` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-5` | `--sf-weight--medium` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-6` | `--sf-weight--semi-bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-7` | `--sf-weight--bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-8` | `--sf-weight--extra-bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-9` | `--sf-weight--black` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-focus-outline-width` | `--sf-focus--width` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-ui-blur-small` | `blur(var(--sf-blur-small))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-medium` | `blur(var(--sf-blur-medium))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-large` | `blur(var(--sf-blur-large))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-surface-overlay` | `blur(var(--sf-surface-overlay--blur))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ring--alfa` | `--sf-ring--alpha` | 2027-01-01 | `token-ring-alpha-spelling` |
| `--sf-avatar-offline-background-color` |代替なし| 2027-01-01 | `token-avatar-offline-variables-retired` |
| `--sf-avatar-offline-overlay` |代替なし| 2027-01-01 | `token-avatar-offline-variables-retired` |
| `--sf-text--measure` | `--sf-measure-80` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-text--measure-wide` | `--sf-measure-96` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-text--measure-narrow` | `--sf-measure-52` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-progress-ring--value` | `--sf-progress-ring-value` | 2027-01-01 | `token-progress-ring-value-public` |
| `the brand to navigation space is the row's --sf-site-header-gap` | `--sf-site-header-brand-gap (default: the row's gap)` | 2027-01-01 | `token-header-site-brand-gap` |
| `the text only by size` | `--sf-progress-scale-font-size, --sf-progress-scale-line-height` | 2027-01-01 | `token-progress-scale-text` |

## クラスの旧名

このリリースで廃止するクラスの一覧です。2027-01-01 までは旧クラスで従来どおり描画し、Loader は各ページで初めて使われた旧名を `SF.deprecations` に記録します。各行には旧名、矢印の後に新しいマークアップで使う名前、括弧内に変更の扱いを示します。「置き換え先なし」は、該当機能をユーティリティとして提供しなくなったことを示します。代替手段は該当するユーティリティのページを参照してください。`md:` や `hover:` などの条件付きでも置き換え方は同じです。ユーティリティやコンポーネントの各ページには旧名を記載していません。この一覧はリリースの旧クラス対応表（`node scripts/build-retired-class-reference.mjs`）から生成しています。

```text
table-sm                            →  data-sf-density="compact"  (C185 (2))
table-small                         →  data-sf-density="compact"  (C185 (2))
wrap-none                           →  text-nowrap  (C186 (8))
text-break-word                     →  text-break  (C186 (8))
text-break-all                      →  text-break  (C186 (8))
t-ellipsis                          →  truncate  (C186 (8))
t-clip                              →  truncate  (C186 (8))
max-w-prose                         →  measure  (C212 (3))
regular                             →  weight-regular  (C212 (3))
weight-4                            →  weight-regular  (C212 (3))
weight-5                            →  weight-medium  (C212 (3))
bold                                →  weight-bold  (C212 (3))
weight-7                            →  weight-bold  (C212 (3))
weight-1                            →  weight-regular  (C212 (3))
weight-2                            →  weight-regular  (C212 (3))
weight-3                            →  weight-regular  (C212 (3))
lighter                             →  weight-regular  (C212 (3))
weight-6                            →  weight-medium  (C212 (3))
weight-8                            →  weight-bold  (C212 (3))
weight-9                            →  weight-bold  (C212 (3))
bolder                              →  weight-bold  (C212 (3))
line-tight                          →  line-N  (C212 (3))
line-snug                           →  line-N  (C212 (3))
line-normal                         →  line-N  (C212 (3))
line-relaxed                        →  line-N  (C212 (3))
line-loose                          →  line-N  (C212 (3))
line-none                           →  line-N  (C212 (3))
モジュール内の全クラス： margin-ext        →  代替なし  (C187 (2))
モジュール内の全クラス： padding-ext       →  代替なし  (C187 (2))
モジュール内の全クラス： scroll-margin-ext  →  代替なし  (C187 (2))
モジュール内の全クラス： scroll-padding-ext  →  代替なし  (C187 (2))
モジュール内の全クラス： background-size-ext  →  代替なし  (C187 (2))
モジュール内の全クラス： transform-translate-ext  →  代替なし  (C187 (2))
w-1/1                               →  w-full  (C212 (4))
w-10/12                             →  w-5/6  (C212 (4))
w-2/12                              →  w-1/6  (C212 (4))
w-2/4                               →  w-1/2  (C212 (4))
w-2/6                               →  w-1/3  (C212 (4))
w-3/12                              →  w-1/4  (C212 (4))
w-3/6                               →  w-1/2  (C212 (4))
w-4/12                              →  w-1/3  (C212 (4))
w-4/6                               →  w-2/3  (C212 (4))
w-6/12                              →  w-1/2  (C212 (4))
w-8/12                              →  w-2/3  (C212 (4))
w-9/12                              →  w-3/4  (C212 (4))
basis-1/1                           →  basis-full  (C212 (4))
basis-10/12                         →  basis-5/6  (C212 (4))
basis-2/12                          →  basis-1/6  (C212 (4))
basis-2/4                           →  basis-1/2  (C212 (4))
basis-2/6                           →  basis-1/3  (C212 (4))
basis-3/12                          →  basis-1/4  (C212 (4))
basis-3/6                           →  basis-1/2  (C212 (4))
basis-4/12                          →  basis-1/3  (C212 (4))
basis-4/6                           →  basis-2/3  (C212 (4))
basis-6/12                          →  basis-1/2  (C212 (4))
basis-8/12                          →  basis-2/3  (C212 (4))
basis-9/12                          →  basis-3/4  (C212 (4))
h-2/4                               →  h-1/2  (C212 (4))
h-2/6                               →  h-1/3  (C212 (4))
h-3/6                               →  h-1/2  (C212 (4))
h-4/6                               →  h-2/3  (C212 (4))
h-screen-2/4                        →  h-screen-1/2  (C212 (4))
top-10/12                           →  top-5/6  (C212 (4))
top-2/12                            →  top-1/6  (C212 (4))
top-2/4                             →  top-1/2  (C212 (4))
top-2/6                             →  top-1/3  (C212 (4))
top-3/12                            →  top-1/4  (C212 (4))
top-3/6                             →  top-1/2  (C212 (4))
top-4/12                            →  top-1/3  (C212 (4))
top-4/6                             →  top-2/3  (C212 (4))
top-6/12                            →  top-1/2  (C212 (4))
top-8/12                            →  top-2/3  (C212 (4))
top-9/12                            →  top-3/4  (C212 (4))
bottom-10/12                        →  bottom-5/6  (C212 (4))
bottom-2/12                         →  bottom-1/6  (C212 (4))
bottom-2/4                          →  bottom-1/2  (C212 (4))
bottom-2/6                          →  bottom-1/3  (C212 (4))
bottom-3/12                         →  bottom-1/4  (C212 (4))
bottom-3/6                          →  bottom-1/2  (C212 (4))
bottom-4/12                         →  bottom-1/3  (C212 (4))
bottom-4/6                          →  bottom-2/3  (C212 (4))
bottom-6/12                         →  bottom-1/2  (C212 (4))
bottom-8/12                         →  bottom-2/3  (C212 (4))
bottom-9/12                         →  bottom-3/4  (C212 (4))
inline-start-10/12                  →  inline-start-5/6  (C212 (4))
inline-start-2/12                   →  inline-start-1/6  (C212 (4))
inline-start-2/4                    →  inline-start-1/2  (C212 (4))
inline-start-2/6                    →  inline-start-1/3  (C212 (4))
inline-start-3/12                   →  inline-start-1/4  (C212 (4))
inline-start-3/6                    →  inline-start-1/2  (C212 (4))
inline-start-4/12                   →  inline-start-1/3  (C212 (4))
inline-start-4/6                    →  inline-start-2/3  (C212 (4))
inline-start-6/12                   →  inline-start-1/2  (C212 (4))
inline-start-8/12                   →  inline-start-2/3  (C212 (4))
inline-start-9/12                   →  inline-start-3/4  (C212 (4))
inline-end-10/12                    →  inline-end-5/6  (C212 (4))
inline-end-2/12                     →  inline-end-1/6  (C212 (4))
inline-end-2/4                      →  inline-end-1/2  (C212 (4))
inline-end-2/6                      →  inline-end-1/3  (C212 (4))
inline-end-3/12                     →  inline-end-1/4  (C212 (4))
inline-end-3/6                      →  inline-end-1/2  (C212 (4))
inline-end-4/12                     →  inline-end-1/3  (C212 (4))
inline-end-4/6                      →  inline-end-2/3  (C212 (4))
inline-end-6/12                     →  inline-end-1/2  (C212 (4))
inline-end-8/12                     →  inline-end-2/3  (C212 (4))
inline-end-9/12                     →  inline-end-3/4  (C212 (4))
g-0                                 →  gap-0  (C212 (4))
g-1                                 →  gap-1  (C212 (4))
g-1/2                               →  gap-1/2  (C212 (4))
g-1/3                               →  gap-1/3  (C212 (4))
g-1/4                               →  gap-1/4  (C212 (4))
g-2                                 →  gap-2  (C212 (4))
g-3                                 →  gap-3  (C212 (4))
g-4                                 →  gap-4  (C212 (4))
g-5                                 →  gap-5  (C212 (4))
g-6                                 →  gap-6  (C212 (4))
g-7                                 →  gap-7  (C212 (4))
g-8                                 →  gap-8  (C212 (4))
g-x-0                               →  gap-x-0  (C212 (4))
g-x-1                               →  gap-x-1  (C212 (4))
g-x-1/2                             →  gap-x-1/2  (C212 (4))
g-x-1/3                             →  gap-x-1/3  (C212 (4))
g-x-1/4                             →  gap-x-1/4  (C212 (4))
g-x-2                               →  gap-x-2  (C212 (4))
g-x-3                               →  gap-x-3  (C212 (4))
g-x-4                               →  gap-x-4  (C212 (4))
g-x-5                               →  gap-x-5  (C212 (4))
g-x-6                               →  gap-x-6  (C212 (4))
g-x-7                               →  gap-x-7  (C212 (4))
g-x-8                               →  gap-x-8  (C212 (4))
g-y-0                               →  gap-y-0  (C212 (4))
g-y-1                               →  gap-y-1  (C212 (4))
g-y-1/2                             →  gap-y-1/2  (C212 (4))
g-y-1/3                             →  gap-y-1/3  (C212 (4))
g-y-1/4                             →  gap-y-1/4  (C212 (4))
g-y-2                               →  gap-y-2  (C212 (4))
g-y-3                               →  gap-y-3  (C212 (4))
g-y-4                               →  gap-y-4  (C212 (4))
g-y-5                               →  gap-y-5  (C212 (4))
g-y-6                               →  gap-y-6  (C212 (4))
g-y-7                               →  gap-y-7  (C212 (4))
g-y-8                               →  gap-y-8  (C212 (4))
w-20                                →  w-1/5  (C212 (4))
w-25                                →  w-1/4  (C212 (4))
w-40                                →  w-2/5  (C212 (4))
w-50                                →  w-1/2  (C212 (4))
w-60                                →  w-3/5  (C212 (4))
w-75                                →  w-3/4  (C212 (4))
w-80                                →  w-4/5  (C212 (4))
basis-20                            →  basis-1/5  (C212 (4))
basis-25                            →  basis-1/4  (C212 (4))
basis-40                            →  basis-2/5  (C212 (4))
basis-50                            →  basis-1/2  (C212 (4))
basis-60                            →  basis-3/5  (C212 (4))
basis-75                            →  basis-3/4  (C212 (4))
basis-80                            →  basis-4/5  (C212 (4))
basis-100                           →  basis-full  (C212 (4))
h-content-min                       →  h-min  (C212 (4))
h-content-max                       →  h-max  (C212 (4))
col-gap-* (ファミリー)               →  gap-x-… (同じ段階)  (C212 (4))
row-gap-* (ファミリー)               →  gap-y-… (同じ段階)  (C212 (4))
w-1                                 →  w-1/12  (C212 (4))
w-2                                 →  w-1/12  (C212 (4))
w-3                                 →  w-1/12  (C212 (4))
w-4                                 →  w-1/12  (C212 (4))
w-5                                 →  w-1/12  (C212 (4))
w-6                                 →  w-1/12  (C212 (4))
w-7                                 →  w-1/12  (C212 (4))
w-8                                 →  w-1/12  (C212 (4))
w-9                                 →  w-1/12  (C212 (4))
w-10                                →  w-1/12  (C212 (4))
w-11                                →  w-1/12  (C212 (4))
w-12                                →  w-1/12  (C212 (4))
w-13                                →  w-1/6  (C212 (4))
w-14                                →  w-1/6  (C212 (4))
w-15                                →  w-1/6  (C212 (4))
w-16                                →  w-1/6  (C212 (4))
w-17                                →  w-1/6  (C212 (4))
w-18                                →  w-1/6  (C212 (4))
w-19                                →  w-1/5  (C212 (4))
w-21                                →  w-1/5  (C212 (4))
w-22                                →  w-1/5  (C212 (4))
w-23                                →  w-1/4  (C212 (4))
w-24                                →  w-1/4  (C212 (4))
w-26                                →  w-1/4  (C212 (4))
w-27                                →  w-1/4  (C212 (4))
w-28                                →  w-1/4  (C212 (4))
w-29                                →  w-1/4  (C212 (4))
w-30                                →  w-1/3  (C212 (4))
w-31                                →  w-1/3  (C212 (4))
w-32                                →  w-1/3  (C212 (4))
w-33                                →  w-1/3  (C212 (4))
w-34                                →  w-1/3  (C212 (4))
w-35                                →  w-1/3  (C212 (4))
w-36                                →  w-1/3  (C212 (4))
w-37                                →  w-2/5  (C212 (4))
w-38                                →  w-2/5  (C212 (4))
w-39                                →  w-2/5  (C212 (4))
w-41                                →  w-5/12  (C212 (4))
w-42                                →  w-5/12  (C212 (4))
w-43                                →  w-5/12  (C212 (4))
w-44                                →  w-5/12  (C212 (4))
w-45                                →  w-5/12  (C212 (4))
w-46                                →  w-1/2  (C212 (4))
w-47                                →  w-1/2  (C212 (4))
w-48                                →  w-1/2  (C212 (4))
w-49                                →  w-1/2  (C212 (4))
w-51                                →  w-1/2  (C212 (4))
w-52                                →  w-1/2  (C212 (4))
w-53                                →  w-1/2  (C212 (4))
w-54                                →  w-1/2  (C212 (4))
w-55                                →  w-7/12  (C212 (4))
w-56                                →  w-7/12  (C212 (4))
w-57                                →  w-7/12  (C212 (4))
w-58                                →  w-7/12  (C212 (4))
w-59                                →  w-7/12  (C212 (4))
w-61                                →  w-3/5  (C212 (4))
w-62                                →  w-3/5  (C212 (4))
w-63                                →  w-3/5  (C212 (4))
w-64                                →  w-2/3  (C212 (4))
w-65                                →  w-2/3  (C212 (4))
w-66                                →  w-2/3  (C212 (4))
w-67                                →  w-2/3  (C212 (4))
w-68                                →  w-2/3  (C212 (4))
w-69                                →  w-2/3  (C212 (4))
w-70                                →  w-2/3  (C212 (4))
w-71                                →  w-3/4  (C212 (4))
w-72                                →  w-3/4  (C212 (4))
w-73                                →  w-3/4  (C212 (4))
w-74                                →  w-3/4  (C212 (4))
w-76                                →  w-3/4  (C212 (4))
w-77                                →  w-3/4  (C212 (4))
w-78                                →  w-4/5  (C212 (4))
w-79                                →  w-4/5  (C212 (4))
w-81                                →  w-4/5  (C212 (4))
w-82                                →  w-5/6  (C212 (4))
w-83                                →  w-5/6  (C212 (4))
w-84                                →  w-5/6  (C212 (4))
w-85                                →  w-5/6  (C212 (4))
w-86                                →  w-5/6  (C212 (4))
w-87                                →  w-5/6  (C212 (4))
w-88                                →  w-11/12  (C212 (4))
w-89                                →  w-11/12  (C212 (4))
w-90                                →  w-11/12  (C212 (4))
w-91                                →  w-11/12  (C212 (4))
w-92                                →  w-11/12  (C212 (4))
w-93                                →  w-11/12  (C212 (4))
w-94                                →  w-11/12  (C212 (4))
w-95                                →  w-11/12  (C212 (4))
w-96                                →  w-full  (C212 (4))
w-97                                →  w-full  (C212 (4))
w-98                                →  w-full  (C212 (4))
w-99                                →  w-full  (C212 (4))
space-x-reverse                     →  代替なし  (C212 (4))
space-y-reverse                     →  代替なし  (C212 (4))
basis-1                             →  basis-1/12  (C212 (4))
basis-2                             →  basis-1/12  (C212 (4))
basis-3                             →  basis-1/12  (C212 (4))
basis-4                             →  basis-1/12  (C212 (4))
basis-5                             →  basis-1/12  (C212 (4))
basis-6                             →  basis-1/12  (C212 (4))
basis-7                             →  basis-1/12  (C212 (4))
basis-8                             →  basis-1/12  (C212 (4))
basis-9                             →  basis-1/12  (C212 (4))
basis-10                            →  basis-1/12  (C212 (4))
basis-11                            →  basis-1/12  (C212 (4))
basis-12                            →  basis-1/12  (C212 (4))
basis-13                            →  basis-1/6  (C212 (4))
basis-14                            →  basis-1/6  (C212 (4))
basis-15                            →  basis-1/6  (C212 (4))
basis-16                            →  basis-1/6  (C212 (4))
basis-17                            →  basis-1/6  (C212 (4))
basis-18                            →  basis-1/6  (C212 (4))
basis-19                            →  basis-1/5  (C212 (4))
basis-21                            →  basis-1/5  (C212 (4))
basis-22                            →  basis-1/5  (C212 (4))
basis-23                            →  basis-1/4  (C212 (4))
basis-24                            →  basis-1/4  (C212 (4))
basis-26                            →  basis-1/4  (C212 (4))
basis-27                            →  basis-1/4  (C212 (4))
basis-28                            →  basis-1/4  (C212 (4))
basis-29                            →  basis-1/4  (C212 (4))
basis-30                            →  basis-1/3  (C212 (4))
basis-31                            →  basis-1/3  (C212 (4))
basis-32                            →  basis-1/3  (C212 (4))
basis-33                            →  basis-1/3  (C212 (4))
basis-34                            →  basis-1/3  (C212 (4))
basis-35                            →  basis-1/3  (C212 (4))
basis-36                            →  basis-1/3  (C212 (4))
basis-37                            →  basis-2/5  (C212 (4))
basis-38                            →  basis-2/5  (C212 (4))
basis-39                            →  basis-2/5  (C212 (4))
basis-41                            →  basis-5/12  (C212 (4))
basis-42                            →  basis-5/12  (C212 (4))
basis-43                            →  basis-5/12  (C212 (4))
basis-44                            →  basis-5/12  (C212 (4))
basis-45                            →  basis-5/12  (C212 (4))
basis-46                            →  basis-1/2  (C212 (4))
basis-47                            →  basis-1/2  (C212 (4))
basis-48                            →  basis-1/2  (C212 (4))
basis-49                            →  basis-1/2  (C212 (4))
basis-51                            →  basis-1/2  (C212 (4))
basis-52                            →  basis-1/2  (C212 (4))
basis-53                            →  basis-1/2  (C212 (4))
basis-54                            →  basis-1/2  (C212 (4))
basis-55                            →  basis-7/12  (C212 (4))
basis-56                            →  basis-7/12  (C212 (4))
basis-57                            →  basis-7/12  (C212 (4))
basis-58                            →  basis-7/12  (C212 (4))
basis-59                            →  basis-7/12  (C212 (4))
basis-61                            →  basis-3/5  (C212 (4))
basis-62                            →  basis-3/5  (C212 (4))
basis-63                            →  basis-3/5  (C212 (4))
basis-64                            →  basis-2/3  (C212 (4))
basis-65                            →  basis-2/3  (C212 (4))
basis-66                            →  basis-2/3  (C212 (4))
basis-67                            →  basis-2/3  (C212 (4))
basis-68                            →  basis-2/3  (C212 (4))
basis-69                            →  basis-2/3  (C212 (4))
basis-70                            →  basis-2/3  (C212 (4))
basis-71                            →  basis-3/4  (C212 (4))
basis-72                            →  basis-3/4  (C212 (4))
basis-73                            →  basis-3/4  (C212 (4))
basis-74                            →  basis-3/4  (C212 (4))
basis-76                            →  basis-3/4  (C212 (4))
basis-77                            →  basis-3/4  (C212 (4))
basis-78                            →  basis-4/5  (C212 (4))
basis-79                            →  basis-4/5  (C212 (4))
basis-81                            →  basis-4/5  (C212 (4))
basis-82                            →  basis-5/6  (C212 (4))
basis-83                            →  basis-5/6  (C212 (4))
basis-84                            →  basis-5/6  (C212 (4))
basis-85                            →  basis-5/6  (C212 (4))
basis-86                            →  basis-5/6  (C212 (4))
basis-87                            →  basis-5/6  (C212 (4))
basis-88                            →  basis-11/12  (C212 (4))
basis-89                            →  basis-11/12  (C212 (4))
basis-90                            →  basis-11/12  (C212 (4))
basis-91                            →  basis-11/12  (C212 (4))
basis-92                            →  basis-11/12  (C212 (4))
basis-93                            →  basis-11/12  (C212 (4))
basis-94                            →  basis-11/12  (C212 (4))
basis-95                            →  basis-11/12  (C212 (4))
basis-96                            →  basis-full  (C212 (4))
basis-97                            →  basis-full  (C212 (4))
basis-98                            →  basis-full  (C212 (4))
basis-99                            →  basis-full  (C212 (4))
space-x-* (ファミリー)               →  gap-x-… (同じ段階)  (C212 (4))
space-y-* (ファミリー)               →  gap-y-… (同じ段階)  (C212 (4))
m-, p-, scroll-m-, scroll-p- <a0-i9> (ファミリー)  →  …-… (同じ段階)  (C212 (4))
-scroll-m-, -scroll-p- <a0-i9> (ファミリー)  →  代替なし  (C212 (4))
ring-3                              →  ring-2  (C187 (3))
ring-4                              →  ring-2  (C187 (3))
モジュール内の全クラス： ring-opacity      →  代替なし  (C187 (3))
divider-* (ファミリー)               →  divide-… (同じ段階)  (C187 (4))
モジュール内の全クラス： divider-opacity   →  divide-outline-variant  (C187 (4))
bg-disable                          →  bg-surface-disabled  (C212 (5))
bg-error-transparent-overlay        →  bg-error-container-strong  (C212 (5))
bg-error-transparent-select         →  bg-error-state-select  (C212 (5))
bg-primary-transparent-overlay      →  bg-primary-container-strong  (C212 (5))
bg-primary-transparent-select       →  bg-primary-state-select  (C212 (5))
bg-secondary-transparent-overlay    →  bg-secondary-container-strong  (C212 (5))
bg-secondary-transparent-select     →  bg-secondary-state-select  (C212 (5))
bg-success-transparent-overlay      →  bg-success-container-strong  (C212 (5))
bg-success-transparent-select       →  bg-success-state-select  (C212 (5))
bg-surface-0                        →  bg-surface-page  (C212 (5))
bg-surface-1                        →  bg-surface-area  (C212 (5))
bg-surface-transparent-overlay      →  bg-surface-container-strong  (C212 (5))
bg-surface-transparent-select       →  bg-surface-state-select  (C212 (5))
bg-tertiary-transparent-overlay     →  bg-tertiary-container-strong  (C212 (5))
bg-tertiary-transparent-select      →  bg-tertiary-state-select  (C212 (5))
bg-warning-transparent-overlay      →  bg-warning-container-strong  (C212 (5))
bg-warning-transparent-select       →  bg-warning-state-select  (C212 (5))
border-error-transparent-overlay    →  border-error-container-strong  (C212 (5))
border-primary-transparent-overlay  →  border-primary-container-strong  (C212 (5))
border-secondary-transparent-overlay  →  border-secondary-container-strong  (C212 (5))
border-success-transparent-overlay  →  border-success-container-strong  (C212 (5))
border-surface-0                    →  border-surface-page  (C212 (5))
border-surface-1                    →  border-surface-area  (C212 (5))
border-surface-overlay              →  border-surface-veil  (C212 (5))
border-surface-transparent-overlay  →  border-surface-container-strong  (C212 (5))
border-tertiary-transparent-overlay  →  border-tertiary-container-strong  (C212 (5))
border-warning-transparent-overlay  →  border-warning-container-strong  (C212 (5))
color-on-disable                    →  color-on-surface-disabled  (C212 (5))
drop-shadow-error-transparent-overlay  →  drop-shadow-error-container-strong  (C212 (5))
drop-shadow-error-transparent-select  →  drop-shadow-error-state-select  (C212 (5))
drop-shadow-primary-transparent-overlay  →  drop-shadow-primary-container-strong  (C212 (5))
drop-shadow-primary-transparent-select  →  drop-shadow-primary-state-select  (C212 (5))
drop-shadow-secondary-transparent-overlay  →  drop-shadow-secondary-container-strong  (C212 (5))
drop-shadow-secondary-transparent-select  →  drop-shadow-secondary-state-select  (C212 (5))
drop-shadow-success-transparent-overlay  →  drop-shadow-success-container-strong  (C212 (5))
drop-shadow-success-transparent-select  →  drop-shadow-success-state-select  (C212 (5))
drop-shadow-surface-0               →  drop-shadow-surface-page  (C212 (5))
drop-shadow-surface-1               →  drop-shadow-surface-area  (C212 (5))
drop-shadow-tertiary-transparent-overlay  →  drop-shadow-tertiary-container-strong  (C212 (5))
drop-shadow-tertiary-transparent-select  →  drop-shadow-tertiary-state-select  (C212 (5))
drop-shadow-warning-transparent-overlay  →  drop-shadow-warning-container-strong  (C212 (5))
drop-shadow-warning-transparent-select  →  drop-shadow-warning-state-select  (C212 (5))
fill-disable                        →  fill-surface-disabled  (C212 (5))
fill-error-transparent-overlay      →  fill-error-container-strong  (C212 (5))
fill-error-transparent-select       →  fill-error-state-select  (C212 (5))
fill-primary-transparent-overlay    →  fill-primary-container-strong  (C212 (5))
fill-primary-transparent-select     →  fill-primary-state-select  (C212 (5))
fill-secondary-transparent-overlay  →  fill-secondary-container-strong  (C212 (5))
fill-secondary-transparent-select   →  fill-secondary-state-select  (C212 (5))
fill-success-transparent-overlay    →  fill-success-container-strong  (C212 (5))
fill-success-transparent-select     →  fill-success-state-select  (C212 (5))
fill-surface-0                      →  fill-surface-page  (C212 (5))
fill-surface-1                      →  fill-surface-area  (C212 (5))
fill-surface-transparent-overlay    →  fill-surface-container-strong  (C212 (5))
fill-surface-transparent-select     →  fill-surface-state-select  (C212 (5))
fill-tertiary-transparent-overlay   →  fill-tertiary-container-strong  (C212 (5))
fill-tertiary-transparent-select    →  fill-tertiary-state-select  (C212 (5))
fill-warning-transparent-overlay    →  fill-warning-container-strong  (C212 (5))
fill-warning-transparent-select     →  fill-warning-state-select  (C212 (5))
placeholder-on-disable              →  placeholder-on-surface-disabled  (C212 (5))
ring-error-transparent-overlay      →  ring-error-container-strong  (C212 (5))
ring-offset-error-transparent-overlay  →  ring-offset-error-container-strong  (C212 (5))
ring-offset-primary-transparent-overlay  →  ring-offset-primary-container-strong  (C212 (5))
ring-offset-secondary-transparent-overlay  →  ring-offset-secondary-container-strong  (C212 (5))
ring-offset-success-transparent-overlay  →  ring-offset-success-container-strong  (C212 (5))
ring-offset-surface-0               →  ring-offset-surface-page  (C212 (5))
ring-offset-surface-1               →  ring-offset-surface-area  (C212 (5))
ring-offset-surface-overlay         →  ring-offset-surface-veil  (C212 (5))
ring-offset-surface-transparent-overlay  →  ring-offset-surface-container-strong  (C212 (5))
ring-offset-tertiary-transparent-overlay  →  ring-offset-tertiary-container-strong  (C212 (5))
ring-offset-warning-transparent-overlay  →  ring-offset-warning-container-strong  (C212 (5))
ring-primary-transparent-overlay    →  ring-primary-container-strong  (C212 (5))
ring-secondary-transparent-overlay  →  ring-secondary-container-strong  (C212 (5))
ring-success-transparent-overlay    →  ring-success-container-strong  (C212 (5))
ring-surface-0                      →  ring-surface-page  (C212 (5))
ring-surface-1                      →  ring-surface-area  (C212 (5))
ring-surface-overlay                →  ring-surface-veil  (C212 (5))
ring-surface-transparent-overlay    →  ring-surface-container-strong  (C212 (5))
ring-tertiary-transparent-overlay   →  ring-tertiary-container-strong  (C212 (5))
ring-warning-transparent-overlay    →  ring-warning-container-strong  (C212 (5))
stripe-surface-transparent-overlay  →  stripe-surface-container-strong  (C212 (5))
bg-error-transparent                →  bg-error-state  (C212 (5))
bg-primary-transparent              →  bg-primary-state  (C212 (5))
bg-secondary-transparent            →  bg-secondary-state  (C212 (5))
bg-success-transparent              →  bg-success-state  (C212 (5))
bg-surface                          →  bg-surface-area  (C212 (5))
bg-surface-transparent              →  bg-surface-state  (C212 (5))
bg-tertiary-transparent             →  bg-tertiary-state  (C212 (5))
bg-warning-transparent              →  bg-warning-state  (C212 (5))
border-surface                      →  border-surface-area  (C212 (5))
drop-shadow-surface                 →  drop-shadow-surface-area  (C212 (5))
fill-error-transparent              →  fill-error-state  (C212 (5))
fill-primary-transparent            →  fill-primary-state  (C212 (5))
fill-secondary-transparent          →  fill-secondary-state  (C212 (5))
fill-success-transparent            →  fill-success-state  (C212 (5))
fill-surface                        →  fill-surface-area  (C212 (5))
fill-surface-transparent            →  fill-surface-state  (C212 (5))
fill-tertiary-transparent           →  fill-tertiary-state  (C212 (5))
fill-warning-transparent            →  fill-warning-state  (C212 (5))
ring-offset-surface                 →  ring-offset-surface-area  (C212 (5))
ring-surface                        →  ring-surface-area  (C212 (5))
color-white                         →  color-on-surface-inverse  (C212 (5))
color-black                         →  color-on-surface  (C212 (5))
color-gray                          →  color-on-surface-variant  (C212 (5))
color-gray-0                        →  color-on-surface-inverse  (C212 (5))
color-gray-1                        →  color-on-surface-inverse  (C212 (5))
color-gray-2                        →  color-on-surface-inverse  (C212 (5))
color-gray-3                        →  color-on-surface-inverse  (C212 (5))
color-gray-4                        →  color-on-surface-variant  (C212 (5))
color-gray-5                        →  color-on-surface-variant  (C212 (5))
color-gray-6                        →  color-on-surface-variant  (C212 (5))
color-gray-7                        →  color-on-surface-variant  (C212 (5))
color-gray-8                        →  color-on-surface  (C212 (5))
color-gray-9                        →  color-on-surface  (C212 (5))
color-red                           →  color-error  (C212 (5))
color-red-0                         →  color-on-error  (C212 (5))
color-red-1                         →  color-on-error  (C212 (5))
color-red-2                         →  color-on-error  (C212 (5))
color-red-3                         →  color-error  (C212 (5))
color-red-4                         →  color-error  (C212 (5))
color-red-5                         →  color-error  (C212 (5))
color-red-6                         →  color-error  (C212 (5))
color-red-7                         →  color-error  (C212 (5))
color-red-8                         →  color-error  (C212 (5))
color-red-9                         →  color-error  (C212 (5))
color-orange                        →  color-warning  (C212 (5))
color-orange-0                      →  color-on-warning  (C212 (5))
color-orange-1                      →  color-on-warning  (C212 (5))
color-orange-2                      →  color-on-warning  (C212 (5))
color-orange-3                      →  color-on-warning  (C212 (5))
color-orange-4                      →  color-warning  (C212 (5))
color-orange-5                      →  color-warning  (C212 (5))
color-orange-6                      →  color-warning  (C212 (5))
color-orange-7                      →  color-warning  (C212 (5))
color-orange-8                      →  color-warning  (C212 (5))
color-orange-9                      →  color-warning  (C212 (5))
color-yellow                        →  color-on-warning  (C212 (5))
color-yellow-0                      →  color-on-warning  (C212 (5))
color-yellow-1                      →  color-on-warning  (C212 (5))
color-yellow-2                      →  color-on-warning  (C212 (5))
color-yellow-3                      →  color-on-warning  (C212 (5))
color-yellow-4                      →  color-on-warning  (C212 (5))
color-yellow-5                      →  color-on-warning  (C212 (5))
color-yellow-6                      →  color-on-warning  (C212 (5))
color-yellow-7                      →  color-warning  (C212 (5))
color-yellow-8                      →  color-warning  (C212 (5))
color-yellow-9                      →  color-warning  (C212 (5))
color-green                         →  color-success  (C212 (5))
color-green-0                       →  color-on-success  (C212 (5))
color-green-1                       →  color-on-success  (C212 (5))
color-green-2                       →  color-on-success  (C212 (5))
color-green-3                       →  color-on-success  (C212 (5))
color-green-4                       →  color-success  (C212 (5))
color-green-5                       →  color-success  (C212 (5))
color-green-6                       →  color-success  (C212 (5))
color-green-7                       →  color-success  (C212 (5))
color-green-8                       →  color-success  (C212 (5))
color-green-9                       →  color-on-success-container  (C212 (5))
color-blue                          →  color-primary  (C212 (5))
color-blue-0                        →  color-on-primary  (C212 (5))
color-blue-1                        →  color-on-primary  (C212 (5))
color-blue-2                        →  color-on-primary  (C212 (5))
color-blue-3                        →  color-primary  (C212 (5))
color-blue-4                        →  color-primary  (C212 (5))
color-blue-5                        →  color-primary  (C212 (5))
color-blue-6                        →  color-primary  (C212 (5))
color-blue-7                        →  color-primary  (C212 (5))
color-blue-8                        →  color-on-primary-container  (C212 (5))
color-blue-9                        →  color-on-primary-container  (C212 (5))
color-purple                        →  color-tertiary  (C212 (5))
color-purple-0                      →  color-on-tertiary  (C212 (5))
color-purple-1                      →  color-on-tertiary  (C212 (5))
color-purple-2                      →  color-on-tertiary  (C212 (5))
color-purple-3                      →  color-tertiary  (C212 (5))
color-purple-4                      →  color-tertiary  (C212 (5))
color-purple-5                      →  color-tertiary  (C212 (5))
color-purple-6                      →  color-tertiary  (C212 (5))
color-purple-7                      →  color-tertiary  (C212 (5))
color-purple-8                      →  color-on-tertiary-container  (C212 (5))
color-purple-9                      →  color-on-tertiary-container  (C212 (5))
color-pink                          →  color-tertiary  (C212 (5))
color-pink-0                        →  color-on-tertiary  (C212 (5))
color-pink-1                        →  color-on-tertiary  (C212 (5))
color-pink-2                        →  color-on-tertiary  (C212 (5))
color-pink-3                        →  color-tertiary  (C212 (5))
color-pink-4                        →  color-tertiary  (C212 (5))
color-pink-5                        →  color-tertiary  (C212 (5))
color-pink-6                        →  color-tertiary  (C212 (5))
color-pink-7                        →  color-tertiary  (C212 (5))
color-pink-8                        →  color-tertiary  (C212 (5))
color-pink-9                        →  color-tertiary  (C212 (5))
bg-white                            →  bg-surface-page  (C212 (5))
bg-black                            →  bg-surface-inverse  (C212 (5))
bg-gray                             →  bg-surface-inverse  (C212 (5))
bg-gray-0                           →  bg-surface-area  (C212 (5))
bg-gray-1                           →  bg-surface-area  (C212 (5))
bg-gray-2                           →  bg-surface-container-strong  (C212 (5))
bg-gray-3                           →  bg-surface-container-strong  (C212 (5))
bg-gray-4                           →  bg-surface-container-strong  (C212 (5))
bg-gray-5                           →  bg-surface-inverse  (C212 (5))
bg-gray-6                           →  bg-surface-inverse  (C212 (5))
bg-gray-7                           →  bg-surface-inverse  (C212 (5))
bg-gray-8                           →  bg-surface-inverse  (C212 (5))
bg-gray-9                           →  bg-surface-inverse  (C212 (5))
bg-red                              →  bg-error  (C212 (5))
bg-red-0                            →  bg-error-container  (C212 (5))
bg-red-1                            →  bg-error-container-strong  (C212 (5))
bg-red-2                            →  bg-error-container-strong  (C212 (5))
bg-red-3                            →  bg-error-container-strong  (C212 (5))
bg-red-4                            →  bg-error  (C212 (5))
bg-red-5                            →  bg-error  (C212 (5))
bg-red-6                            →  bg-error  (C212 (5))
bg-red-7                            →  bg-error  (C212 (5))
bg-red-8                            →  bg-error  (C212 (5))
bg-red-9                            →  bg-error  (C212 (5))
bg-orange                           →  bg-warning  (C212 (5))
bg-orange-0                         →  bg-warning-container  (C212 (5))
bg-orange-1                         →  bg-warning-container  (C212 (5))
bg-orange-2                         →  bg-warning-container-strong  (C212 (5))
bg-orange-3                         →  bg-warning-container-strong  (C212 (5))
bg-orange-4                         →  bg-warning-container-strong  (C212 (5))
bg-orange-5                         →  bg-warning  (C212 (5))
bg-orange-6                         →  bg-warning  (C212 (5))
bg-orange-7                         →  bg-warning  (C212 (5))
bg-orange-8                         →  bg-warning  (C212 (5))
bg-orange-9                         →  bg-warning  (C212 (5))
bg-yellow                           →  bg-warning-container-strong  (C212 (5))
bg-yellow-0                         →  bg-warning-container  (C212 (5))
bg-yellow-1                         →  bg-warning-container  (C212 (5))
bg-yellow-2                         →  bg-warning-container  (C212 (5))
bg-yellow-3                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-4                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-5                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-6                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-7                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-8                         →  bg-warning  (C212 (5))
bg-yellow-9                         →  bg-warning  (C212 (5))
bg-green                            →  bg-success  (C212 (5))
bg-green-0                          →  bg-success-container  (C212 (5))
bg-green-1                          →  bg-success-container  (C212 (5))
bg-green-2                          →  bg-success-container-strong  (C212 (5))
bg-green-3                          →  bg-success-container-strong  (C212 (5))
bg-green-4                          →  bg-success-container-strong  (C212 (5))
bg-green-5                          →  bg-success  (C212 (5))
bg-green-6                          →  bg-success  (C212 (5))
bg-green-7                          →  bg-success  (C212 (5))
bg-green-8                          →  bg-success  (C212 (5))
bg-green-9                          →  bg-success  (C212 (5))
bg-blue                             →  bg-primary  (C212 (5))
bg-blue-0                           →  bg-primary-container  (C212 (5))
bg-blue-1                           →  bg-primary-container  (C212 (5))
bg-blue-2                           →  bg-primary-container-strong  (C212 (5))
bg-blue-3                           →  bg-primary-container-strong  (C212 (5))
bg-blue-4                           →  bg-primary  (C212 (5))
bg-blue-5                           →  bg-primary  (C212 (5))
bg-blue-6                           →  bg-primary  (C212 (5))
bg-blue-7                           →  bg-primary  (C212 (5))
bg-blue-8                           →  bg-primary  (C212 (5))
bg-blue-9                           →  bg-primary  (C212 (5))
bg-purple                           →  bg-tertiary  (C212 (5))
bg-purple-0                         →  bg-tertiary-container  (C212 (5))
bg-purple-1                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-2                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-3                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-4                         →  bg-tertiary  (C212 (5))
bg-purple-5                         →  bg-tertiary  (C212 (5))
bg-purple-6                         →  bg-tertiary  (C212 (5))
bg-purple-7                         →  bg-tertiary  (C212 (5))
bg-purple-8                         →  bg-tertiary  (C212 (5))
bg-purple-9                         →  bg-tertiary  (C212 (5))
bg-pink                             →  bg-tertiary  (C212 (5))
bg-pink-0                           →  bg-tertiary-container  (C212 (5))
bg-pink-1                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-2                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-3                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-4                           →  bg-tertiary  (C212 (5))
bg-pink-5                           →  bg-tertiary  (C212 (5))
bg-pink-6                           →  bg-tertiary  (C212 (5))
bg-pink-7                           →  bg-tertiary  (C212 (5))
bg-pink-8                           →  bg-tertiary  (C212 (5))
bg-pink-9                           →  bg-tertiary  (C212 (5))
border-white                        →  border-surface-page  (C212 (5))
border-black                        →  border-on-surface  (C212 (5))
border-gray                         →  border-on-surface-variant  (C212 (5))
border-gray-0                       →  border-surface-page  (C212 (5))
border-gray-1                       →  border-surface-page  (C212 (5))
border-gray-2                       →  border-outline-variant  (C212 (5))
border-gray-3                       →  border-outline-variant  (C212 (5))
border-gray-4                       →  border-outline  (C212 (5))
border-gray-5                       →  border-on-surface-variant  (C212 (5))
border-gray-6                       →  border-on-surface-variant  (C212 (5))
border-gray-7                       →  border-on-surface-variant  (C212 (5))
border-gray-8                       →  border-on-surface  (C212 (5))
border-gray-9                       →  border-on-surface  (C212 (5))
border-red                          →  border-error  (C212 (5))
border-red-0                        →  border-error-container  (C212 (5))
border-red-1                        →  border-error-container-strong  (C212 (5))
border-red-2                        →  border-error-container-strong  (C212 (5))
border-red-3                        →  border-error-container-strong  (C212 (5))
border-red-4                        →  border-error  (C212 (5))
border-red-5                        →  border-error  (C212 (5))
border-red-6                        →  border-error  (C212 (5))
border-red-7                        →  border-error  (C212 (5))
border-red-8                        →  border-error  (C212 (5))
border-red-9                        →  border-error  (C212 (5))
border-orange                       →  border-warning  (C212 (5))
border-orange-0                     →  border-warning-container  (C212 (5))
border-orange-1                     →  border-warning-container  (C212 (5))
border-orange-2                     →  border-warning-container-strong  (C212 (5))
border-orange-3                     →  border-warning-container-strong  (C212 (5))
border-orange-4                     →  border-warning  (C212 (5))
border-orange-5                     →  border-warning  (C212 (5))
border-orange-6                     →  border-warning  (C212 (5))
border-orange-7                     →  border-warning  (C212 (5))
border-orange-8                     →  border-warning  (C212 (5))
border-orange-9                     →  border-warning  (C212 (5))
border-yellow                       →  border-warning-container-strong  (C212 (5))
border-yellow-0                     →  border-warning-container  (C212 (5))
border-yellow-1                     →  border-warning-container  (C212 (5))
border-yellow-2                     →  border-warning-container  (C212 (5))
border-yellow-3                     →  border-warning-container-strong  (C212 (5))
border-yellow-4                     →  border-warning-container-strong  (C212 (5))
border-yellow-5                     →  border-warning-container-strong  (C212 (5))
border-yellow-6                     →  border-warning-container-strong  (C212 (5))
border-yellow-7                     →  border-warning  (C212 (5))
border-yellow-8                     →  border-warning  (C212 (5))
border-yellow-9                     →  border-warning  (C212 (5))
border-green                        →  border-success  (C212 (5))
border-green-0                      →  border-success-container  (C212 (5))
border-green-1                      →  border-success-container  (C212 (5))
border-green-2                      →  border-success-container-strong  (C212 (5))
border-green-3                      →  border-success-container-strong  (C212 (5))
border-green-4                      →  border-success  (C212 (5))
border-green-5                      →  border-success  (C212 (5))
border-green-6                      →  border-success  (C212 (5))
border-green-7                      →  border-success  (C212 (5))
border-green-8                      →  border-success  (C212 (5))
border-green-9                      →  border-success  (C212 (5))
border-blue                         →  border-primary  (C212 (5))
border-blue-0                       →  border-primary-container  (C212 (5))
border-blue-1                       →  border-primary-container  (C212 (5))
border-blue-2                       →  border-primary-container-strong  (C212 (5))
border-blue-3                       →  border-primary-container-strong  (C212 (5))
border-blue-4                       →  border-primary  (C212 (5))
border-blue-5                       →  border-primary  (C212 (5))
border-blue-6                       →  border-primary  (C212 (5))
border-blue-7                       →  border-primary  (C212 (5))
border-blue-8                       →  border-primary  (C212 (5))
border-blue-9                       →  border-primary  (C212 (5))
border-purple                       →  border-tertiary  (C212 (5))
border-purple-0                     →  border-tertiary-container  (C212 (5))
border-purple-1                     →  border-tertiary-container-strong  (C212 (5))
border-purple-2                     →  border-tertiary-container-strong  (C212 (5))
border-purple-3                     →  border-tertiary  (C212 (5))
border-purple-4                     →  border-tertiary  (C212 (5))
border-purple-5                     →  border-tertiary  (C212 (5))
border-purple-6                     →  border-tertiary  (C212 (5))
border-purple-7                     →  border-tertiary  (C212 (5))
border-purple-8                     →  border-tertiary  (C212 (5))
border-purple-9                     →  border-tertiary  (C212 (5))
border-pink                         →  border-tertiary  (C212 (5))
border-pink-0                       →  border-tertiary-container  (C212 (5))
border-pink-1                       →  border-tertiary-container-strong  (C212 (5))
border-pink-2                       →  border-tertiary-container-strong  (C212 (5))
border-pink-3                       →  border-tertiary-container-strong  (C212 (5))
border-pink-4                       →  border-tertiary  (C212 (5))
border-pink-5                       →  border-tertiary  (C212 (5))
border-pink-6                       →  border-tertiary  (C212 (5))
border-pink-7                       →  border-tertiary  (C212 (5))
border-pink-8                       →  border-tertiary  (C212 (5))
border-pink-9                       →  border-tertiary  (C212 (5))
placeholder-disable                 →  placeholder-on-surface-disabled  (C212 (5))
color-disable                       →  color-on-surface-disabled  (C212 (5))
モジュール内の全クラス： mix-blend-mode    →  代替なし  (C187 (5))
モジュール内の全クラス： filter-brightness  →  代替なし  (C187 (5))
モジュール内の全クラス： filter-contrast   →  代替なし  (C187 (5))
モジュール内の全クラス： filter-grayscale  →  代替なし  (C187 (5))
モジュール内の全クラス： filter-hue-rotate  →  代替なし  (C187 (5))
モジュール内の全クラス： filter-invert     →  代替なし  (C187 (5))
モジュール内の全クラス： filter-opacity    →  代替なし  (C187 (5))
モジュール内の全クラス： filter-saturate   →  代替なし  (C187 (5))
モジュール内の全クラス： filter-sepia      →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filer-hue-rotate  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-brightness  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-contrast  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-grayscale  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-invert  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-opacity  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-saturate  →  代替なし  (C187 (5))
モジュール内の全クラス： backdrop-filter-sepia  →  代替なし  (C187 (5))
モジュール内の全クラス： mask-clip         →  代替なし  (C187 (5))
モジュール内の全クラス： mask-composite    →  代替なし  (C187 (5))
モジュール内の全クラス： mask-mode         →  代替なし  (C187 (5))
モジュール内の全クラス： mask-origin       →  代替なし  (C187 (5))
モジュール内の全クラス： mask-position     →  代替なし  (C187 (5))
モジュール内の全クラス： mask-repeat       →  代替なし  (C187 (5))
モジュール内の全クラス： mask-size         →  代替なし  (C187 (5))
モジュール内の全クラス： mask-type         →  代替なし  (C187 (5))
gr1-transparent                     →  from-transparent  (C212 (1))
gr1-current                         →  from-current  (C212 (1))
gr1-inherit                         →  from-inherit  (C212 (1))
gr1-surface-0                       →  from-surface-page  (C212 (1))
gr1-surface-page                    →  from-surface-page  (C212 (1))
gr1-surface-1                       →  from-surface-area  (C212 (1))
gr1-surface-area                    →  from-surface-area  (C212 (1))
gr1-on-surface                      →  from-on-surface  (C212 (1))
gr1-primary                         →  from-primary  (C212 (1))
gr1-primary-container               →  from-primary-container  (C212 (1))
gr1-secondary                       →  from-secondary  (C212 (1))
gr1-secondary-container             →  from-secondary-container  (C212 (1))
gr1-tertiary                        →  from-tertiary  (C212 (1))
gr1-tertiary-container              →  from-tertiary-container  (C212 (1))
gr1-success                         →  from-success  (C212 (1))
gr1-warning                         →  from-warning  (C212 (1))
gr1-info                            →  from-info  (C212 (1))
gr2-transparent                     →  via-transparent  (C212 (1))
gr2-current                         →  via-current  (C212 (1))
gr2-inherit                         →  via-inherit  (C212 (1))
gr2-surface-0                       →  via-surface-page  (C212 (1))
gr2-surface-page                    →  via-surface-page  (C212 (1))
gr2-surface-1                       →  via-surface-area  (C212 (1))
gr2-surface-area                    →  via-surface-area  (C212 (1))
gr2-on-surface                      →  via-on-surface  (C212 (1))
gr2-primary                         →  via-primary  (C212 (1))
gr2-primary-container               →  via-primary-container  (C212 (1))
gr2-secondary                       →  via-secondary  (C212 (1))
gr2-secondary-container             →  via-secondary-container  (C212 (1))
gr2-tertiary                        →  via-tertiary  (C212 (1))
gr2-tertiary-container              →  via-tertiary-container  (C212 (1))
gr2-success                         →  via-success  (C212 (1))
gr2-warning                         →  via-warning  (C212 (1))
gr2-info                            →  via-info  (C212 (1))
gr3-transparent                     →  to-transparent  (C212 (1))
gr3-current                         →  to-current  (C212 (1))
gr3-inherit                         →  to-inherit  (C212 (1))
gr3-surface-0                       →  to-surface-page  (C212 (1))
gr3-surface-page                    →  to-surface-page  (C212 (1))
gr3-surface-1                       →  to-surface-area  (C212 (1))
gr3-surface-area                    →  to-surface-area  (C212 (1))
gr3-on-surface                      →  to-on-surface  (C212 (1))
gr3-primary                         →  to-primary  (C212 (1))
gr3-primary-container               →  to-primary-container  (C212 (1))
gr3-secondary                       →  to-secondary  (C212 (1))
gr3-secondary-container             →  to-secondary-container  (C212 (1))
gr3-tertiary                        →  to-tertiary  (C212 (1))
gr3-tertiary-container              →  to-tertiary-container  (C212 (1))
gr3-success                         →  to-success  (C212 (1))
gr3-warning                         →  to-warning  (C212 (1))
gr3-info                            →  to-info  (C212 (1))
from-surface-0                      →  from-surface-page  (C212 (1))
from-surface-1                      →  from-surface-area  (C212 (1))
via-surface-0                       →  via-surface-page  (C212 (1))
via-surface-1                       →  via-surface-area  (C212 (1))
to-surface-0                        →  to-surface-page  (C212 (1))
to-surface-1                        →  to-surface-area  (C212 (1))
gr1-surface-2                       →  from-surface-area  (C212 (1))
gr2-surface-2                       →  via-surface-area  (C212 (1))
gr3-surface-2                       →  to-surface-area  (C212 (1))
from-surface-2                      →  from-surface-area  (C212 (1))
via-surface-2                       →  via-surface-area  (C212 (1))
to-surface-2                        →  to-surface-area  (C212 (1))
gr-line-2                           →  bg-gradient-to-r  (C212 (1))
gr-line-3                           →  bg-gradient-to-r  (C212 (1))
gr-radial-2                         →  gradient-glow  (C212 (1))
gr-radial-3                         →  gradient-glow  (C212 (1))
gr-conic-2                          →  代替なし  (C212 (1))
gr-conic-3                          →  代替なし  (C212 (1))
from-, via-, to-<role>-<tone> (ファミリー)  →  …-… (同じ段階)  (C212 (1))
from-, via-<hue>-<tone> (ファミリー)  →  gradient-color-… (同じ段階)  (C212 (1))
to-<hue>-<tone> (ファミリー)         →  gradient-to-… (同じ段階)  (C212 (1))
from-, via-neutral-<tone> (ファミリー)  →  gradient-color-gray  (C212 (1))
to-neutral-<tone> (ファミリー)       →  gradient-to-gray  (C212 (1))
ease-in                             →  ease-exit  (C187 (6))
ease-out                            →  ease-enter  (C187 (6))
ease-in-out                         →  ease-move  (C187 (6))
animation-from-bottom               →  代替なし  (C187 (6))
animation-from-left                 →  代替なし  (C187 (6))
animation-from-right                →  代替なし  (C187 (6))
モジュール内の全クラス： transition-delay  →  代替なし  (C187 (6))
モジュール内の全クラス： will-change       →  代替なし  (C187 (6))
sf-tab                              →  sf-tabs  (C187 (8))
sf-emoji                            →  代替なし  (C187 (8))
sf-outline                          →  代替なし  (C187 (8))
sf-hide-show                        →  代替なし  (C187 (8))
justify-start                       →  content-main-start  (C212 (2))
justify-end                         →  content-main-end  (C212 (2))
justify-center                      →  content-main-center  (C212 (2))
justify-between                     →  content-main-between  (C212 (2))
justify-around                      →  content-main-around  (C212 (2))
justify-evenly                      →  content-main-evenly  (C212 (2))
start-start                         →  content-main-start items-cross-start  (C212 (2))
start-center                        →  content-main-start items-cross-center  (C212 (2))
start-end                           →  content-main-start items-cross-end  (C212 (2))
center-start                        →  content-main-center items-cross-start  (C212 (2))
center-center                       →  content-main-center items-cross-center  (C212 (2))
center-end                          →  content-main-center items-cross-end  (C212 (2))
end-start                           →  content-main-end items-cross-start  (C212 (2))
end-center                          →  content-main-end items-cross-center  (C212 (2))
end-end                             →  content-main-end items-cross-end  (C212 (2))
sf-doc-example                      →  代替なし  (C187 (8))
sf-doc-pair                         →  代替なし  (C187 (8))
sf-doc-source                       →  代替なし  (C187 (8))
sf-doc-lead                         →  代替なし  (C187 (8))
sf-doc-code                         →  代替なし  (C187 (8))
sf-doc-checkerboard                 →  代替なし  (C187 (8))
sf-doc-stripes                      →  代替なし  (C187 (8))
editor--default                     →  sf-editor-overlay  (C170)
sf-tabs--full                       →  sf-tabs  (C96 (1))
sf-step--stage-default              →  sf-step--state-ahead  (C187 (1), C134, C101)
sf-step--stage-completed            →  sf-step--state-done  (C187 (1), C134, C101)
sf-step--stage-error                →  sf-step--state-error  (C187 (1), C134, C101)
sf-steps-separator--directional     →  代替なし  (C187 (1), C134, C101)
sf-page-number--circle              →  sf-page-number--square  (C237)
sf-menu--framed                     →  sf-menu  (C238)
sf-online-indicator--offline        →  代替なし  (C152 (5), C185 (8))
sf-avatar-group--size-1/4           →  sf-avatar-group  (C152 (6))
sf-avatar-group--size-1/3           →  sf-avatar-group  (C152 (6))
sf-avatar-group--size-1/2           →  sf-avatar-group  (C152 (6))
sf-avatar-card--portrait-9x16       →  sf-avatar-card--portrait  (C230)
print-block                         →  print-only  (C212 (6))
print-inline                        →  print-only  (C212 (6))
print-inline-block                  →  print-only  (C212 (6))
print-flex                          →  print-only  (C212 (6))
print-inline-flex                   →  print-only  (C212 (6))
print-table                         →  print-only  (C212 (6))
print-visible-none                  →  print-invisible  (C212 (6))
layout-col-auto                     →  代替なし  (C212)
grid-row-auto                       →  row-auto  (C212)
grid-row-span-1                     →  row-span-1  (C212)
grid-row-span-2                     →  row-span-2  (C212)
grid-row-span-3                     →  row-span-3  (C212)
grid-row-span-4                     →  row-span-4  (C212)
grid-row-span-5                     →  row-span-5  (C212)
grid-row-span-6                     →  row-span-6  (C212)
grid-row-span-full                  →  row-span-full  (C212)
-m-auto                             →  代替なし  (IN-4 (RG-UT-L))
-m-top-auto                         →  代替なし  (IN-4 (RG-UT-L))
-m-bottom-auto                      →  代替なし  (IN-4 (RG-UT-L))
-m-inline-start-auto                →  代替なし  (IN-4 (RG-UT-L))
-m-inline-end-auto                  →  代替なし  (IN-4 (RG-UT-L))
-m-inline-auto                      →  代替なし  (IN-4 (RG-UT-L))
-m-block-auto                       →  代替なし  (IN-4 (RG-UT-L))
bg-left                             →  bg-inline-start  (C212)
bg-left-top                         →  bg-inline-start-top  (C212)
bg-left-bottom                      →  bg-inline-start-bottom  (C212)
bg-right                            →  bg-inline-end  (C212)
bg-right-top                        →  bg-inline-end-top  (C212)
bg-right-bottom                     →  bg-inline-end-bottom  (C212)
blur                                →  blur-medium  (C212)
backdrop-blur                       →  backdrop-blur-medium  (C212)
radius-square                       →  radius-0  (C212)
radius-top-square                   →  radius-top-0  (C212)
radius-bottom-square                →  radius-bottom-0  (C212)
radius-inline-start-square          →  radius-inline-start-0  (C212)
radius-inline-end-square            →  radius-inline-end-0  (C212)
radius-top-inline-start-square      →  radius-top-inline-start-0  (C212)
radius-top-inline-end-square        →  radius-top-inline-end-0  (C212)
radius-bottom-inline-start-square   →  radius-bottom-inline-start-0  (C212)
radius-bottom-inline-end-square     →  radius-bottom-inline-end-0  (C212)
tracking-no-tracking                →  tracking-normal  (C212)
aspect-9x16                         →  aspect-3x4  (C264)
aspect-1x2                          →  aspect-3x4  (C264)
aspect-2x3                          →  aspect-3x4  (C264)
aspect-2x1                          →  aspect-16x9  (C264)
aspect-3x1                          →  aspect-21x9  (C264)
aspect-4x1                          →  aspect-21x9  (C264)
scroll-mt-* (ファミリー)             →  scroll-m-top-… (同じ段階)  (C266)
scroll-mb-* (ファミリー)             →  scroll-m-bottom-… (同じ段階)  (C266)
scroll-my-* (ファミリー)             →  scroll-m-block-… (同じ段階)  (C266)
scroll-pt-* (ファミリー)             →  scroll-p-top-… (同じ段階)  (C266)
scroll-pb-* (ファミリー)             →  scroll-p-bottom-… (同じ段階)  (C266)
scroll-pl-* (ファミリー)             →  scroll-p-inline-start-… (同じ段階)  (C266)
scroll-pr-* (ファミリー)             →  scroll-p-inline-end-… (同じ段階)  (C266)
scroll-px-* (ファミリー)             →  scroll-p-x-… (同じ段階)  (C266)
scroll-py-* (ファミリー)             →  scroll-p-y-… (同じ段階)  (C266)
pointer-event-* (ファミリー)         →  pointer-events-… (同じ段階)  (C268)
scale-1/4                           →  scale-80  (C271)
scale-1/3                           →  scale-90  (C271)
scale-1/2                           →  scale-95  (C271)
scale-1                             →  scale-100  (C271)
scale-2                             →  scale-105  (C271)
scale-3                             →  scale-110  (C271)
scale-4                             →  scale-120  (C271)
scale-x-1/4                         →  scale-x-80  (C271)
scale-x-1/3                         →  scale-x-90  (C271)
scale-x-1/2                         →  scale-x-95  (C271)
scale-x-1                           →  scale-x-100  (C271)
scale-x-2                           →  scale-x-105  (C271)
scale-x-3                           →  scale-x-110  (C271)
scale-x-4                           →  scale-x-120  (C271)
scale-y-1/4                         →  scale-y-80  (C271)
scale-y-1/3                         →  scale-y-90  (C271)
scale-y-1/2                         →  scale-y-95  (C271)
scale-y-1                           →  scale-y-100  (C271)
scale-y-2                           →  scale-y-105  (C271)
scale-y-3                           →  scale-y-110  (C271)
scale-y-4                           →  scale-y-120  (C271)
モジュール内の全クラス： transform-skew    →  代替なし  (C272)
d1                                  →  sf-display-1  (C274)
display1                            →  sf-display-1  (C274)
d2                                  →  sf-display-2  (C274)
display2                            →  sf-display-2  (C274)
d3                                  →  sf-display-3  (C274)
display3                            →  sf-display-3  (C274)
d4                                  →  sf-display-4  (C274)
display4                            →  sf-display-4  (C274)
d5                                  →  sf-display-5  (C274)
display5                            →  sf-display-5  (C274)
d6                                  →  sf-display-6  (C274)
display6                            →  sf-display-6  (C274)
text                                →  text-1  (C274)
text-medium                         →  text-1  (C274)
text-small                          →  text-1/2  (C274)
text-large                          →  text-2  (C274)
label                               →  text-1/3  (C274)
label-medium                        →  text-1/3  (C274)
label-small                         →  text-1/4  (C274)
label-large                         →  sf-label-large  (C274)
body-text                           →  text-1  (C274)
body-text-medium                    →  text-1  (C274)
body-text-small                     →  text-1/2  (C274)
body-text-large                     →  text-2  (C274)
モジュール内の全クラス： scroll-slider-color  →  代替なし  (C208 (2), (3))
モジュール内の全クラス： scroll-slider-width  →  代替なし  (C208 (2), (3))
モジュール内の全クラス： scroll-backdrop-width  →  代替なし  (C208 (2), (3))
モジュール内の全クラス： scroll-hover      →  代替なし  (C210 (5))
モジュール内の全クラス： scroll-subtle     →  代替なし  (C210 (5))
モジュール内の全クラス： scroll-backdrop-color  →  代替なし  (C210 (5))
モジュール内の全クラス： scroll-backdrop-radius  →  代替なし  (C210 (5))
モジュール内の全クラス： scroll-slider-radius  →  代替なし  (C210 (5))
scrollbar                           →  代替なし  (C210 (5))
```

## 関連する章

- 意味上の配布物（核心、ユーティリティ、スマートコンポーネント）は[Framework のレイヤー](/ja/guide/introduction/levels/#framework-のレイヤー)および[Framework の構成](/ja/guide/introduction/structure/)から成る。
- 製品パッケージ：どこに存在し、どのように作られ、どのように組み立てられるか、ライセンス — [製品のコンポーネントパッケージ](/ja/guide/introduction/structure/#製品のコンポーネントパッケージ)。
- `<html>`のテーマは[テーマ](/ja/guide/colour/themes/#テーマ)；`core.css`が提供するトークンは[デザイントークン](/ja/guide/colour/design-tokens/)。
- サイズのスケールとアダプティブなタイプグラフィック — [レスポンシブなサイズ](/ja/guide/size-and-type/adaptive-sizing/)、[共通のサイズスケール](/ja/guide/size-and-type/size-ladder/)および[タイポグラフィ](/ja/guide/size-and-type/typography/)。
- ローダーがモジュールを選択する際のクラスと条件 — [ユーティリティの命名規則](/ja/guide/utilities/naming/)、[適用条件](/ja/guide/utilities/conditions/)および[ユーティリティの読み込み](/ja/guide/utilities/loading/)。
- スマートコンポーネント、その基盤、テンプレート、イベントは[スマートコンポーネント](/ja/guide/smart-components/)（[コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/)、[マークアップとテンプレート](/ja/guide/smart-components/markup/)、[ページ上での確認](/ja/guide/smart-components/page/)）を参照してください。
- 品質検査およびAIの処理 — [Framework の検証方法](/ja/guide/standards/framework-checks/)–[AI の活用](/ja/guide/standards/ai/#ai-と連携した開発)。
