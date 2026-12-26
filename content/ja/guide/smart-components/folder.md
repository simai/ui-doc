---
title: "コンポーネントのフォルダーとマニフェスト"
description: "スマートコンポーネントの開発場所、作成者が編集する五つのファイル、ビルドによる生成物、予約名、マニフェストの記述と保存形式、契約のフィンガープリント、例と一緒に配置するファイルを説明します。"
---

# コンポーネントのフォルダーとマニフェスト

コンポーネント作成用ページ：コンポーネントを作成する場所、そのフォルダの構成、開発者が何を書くか、ビルドが自動で生成する内容、使用中の名前、完全なマニフェストの構造 `component.json`、保存方法、およびビルドがインターフェースの変更をどのように監視するか。

## コンポーネントの開発場所

レイヤーは上から下に並び、依存関係は下位のレイヤーだけに向かいます。

:::diagram {engine=mermaid title="コンポーネントのレイヤー：製品はコンポーネントセットとSIMAI Frameworkを使用し、セットはSIMAI Frameworkに依存しています。依存関係は下方向のみを確認します。"}
flowchart TB
    products["製品と参照アプリケーション"]
    partners["パートナーおよびプロジェクトのパッケージ"]
    sets["コンポーネントセット： view, chat, mail, editor, effects, chart, pro"]
    framework["SIMAI Framework — 基本ブロック"]
    products -->|利用する| sets
    products -->|利用する| framework
    partners -->|依存する| sets
    sets -->|依存する| framework
:::

製品は Larena、Bitrix のソリューション、メールとチャット、標準アプリケーションである ui-admin および ui-chat です。SIMAI Framework は Apache-2.0 ライセンスで提供されます。

- SIMAI フレームワークおよびその[コンポーネントセット](/ja/sets/)（view、chat、mail、editor、effects、chart、pro）で使用されるコンポーネントは、それらが命名しています。 `sf-`
- 製品およびそのコンポーネントセットの標準アプリケーションは提供しません。必要なコンポーネントが存在しない場合は、セットに新たに追加し、基本的なものはSIMAI Frameworkに含まれます。
- 製品のスクリーンは、製品が定義したこれらのコンポーネントの**組み合わせ**です。新しいタグではありません。再利用可能なスクリーンは、コンポーネントとしてセットに移されます。
- セットはSIMAI Frameworkに依存します。SIMAI Frameworkはそれ以上上のものに依存しません。
- パートナーまたはプロジェクトのクライアントは、自社のプレフィックスでコンポーネントパッケージをリリースできます。パッケージはSIMAI Frameworkまたはセットに依存しますが、逆は成立しません——詳細は[パートナーおよびプロジェクトのパッケージ](/ja/guide/smart-components/packages/)を参照してください。

## コンポーネントごとのフォルダー

コンポーネントは、タグ名のプレフィックスを除いた同じ名前のフォルダに存在する： `sf-button` → `button/`。標準1.4では、開発者はその中で**5つのファイル**を書くが、その他はビルドプロセスが担当する。

:::diagram {engine=mermaid title="コンポーネントのフォルダ 1.4: 5つのファイルは人間が書く、その他は構築によって生成されるです"}
flowchart LR
    subgraph authored["作成者が記述"]
        direction TB
        manifest["component.json — 契約"]
        examples["examples.json — 例"]
        code["index.js と js：コード"]
        words["lang — 言語別の文言"]
        text["docs.md — 説明"]
    end
    build(["ビルド"])
    subgraph generated["ビルドで生成"]
        direction TB
        rule["rule.js と aliases.json"]
        registry["smart.manifest.json と meta.mjs"]
        studio["studio.fixture.json と studio.scenario.json"]
        probe["probe.json"]
        snapshots["static — 初期表示のスナップショット"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**人間が書く:**

| ファイルの形式 | 何を保持しているか |
|:---|:---|
| `component.json` | 契約の正本はマニフェストです。ローダーの依存関係（`relations`）、旧名の別名（`aliases`）、ローダーのルール（`x-rule`）、現時点でレジストリだけが扱う情報（`x-registry`）もここに記載します。 |
| `examples.json` | 例として `{"examples": […]}`、スタディの例（`studio`）および対応ページ（`pages`） |
| `index.js` と フォルダ `js/` | 要素のコード：動作とテンプレート |
| `lang/<言語>.json` | ファイルの言語に合わせた言葉です |
| `docs.md` | 1つのテキストをドキュメント言語に変換します。 |

SIMAI Framework のサブクラスおよびトークンのスタイルが必要な場合、隣に存在するフォルダ `scss/` です。 `skeleton.html` は、スケルトンがスナップショットから導出されたものに誤りがあると述べています。今日のその例は `sf-profile-picker` です。

構築を生成します：

| ファイルの形式 | 何から | 誰が読みますか |
|:---|:---|:---|
| `rule.js` | `relations` および `x-rule` | ローダー |
| `aliases.json` | `aliases` | 期限を記載した旧名の別名 |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | レジストリ：このサイトの参照資料、スタディのカタログ、UI-VSCodeのヒント |
| `meta.mjs` | 設定とその語彙 | スタディ：属性の説明 |
| `studio.fixture.json`, `studio.scenario.json` | 例 `studio` | Studio |
| `probe.json` | 適合ページ `pages` | ブラウザでの対応確認テスト |
| `static/<テンプレート>/<例>.html`, `static/sheets.json` | ブラウザで取得された例 | 初期ビュー。[最初のフレーム](/ja/guide/smart-components/first-paint/#ビルド時のスナップショット)を参照。 |

- 生成されたファイルは現在、元のファイルの近くのフォルダに存在していますが、手で編集することはできません。構築結果の確認では、各ファイルが構築によって得られるべきファイルと一致しているかを比較し、不一致がある場合は通過しません。
- ジェネレータ — simai/ui-source: `scripts/generate-component-files.mjs` において、 `--check` は比較のみを行い、 `--write` は記録を行う。キー `--package` はパッケージのフォルダに対して実行を開始する。
- 初期ビューのスナップショットは、ビューが変更された際には1つのコマンドで再取得されます（参照：[執筆者向けルール](/ja/guide/smart-components/authors/)）。

ビルドは `layout.<名前>.html` のファイルと、マニフェストに `rules` を追加します。

コンポーネントのドキュメントページは、テキスト `docs.md` で構成され、その後に生成されたリファレンスと例が表示されます。これ以上は記述しません。 `docs.md` の隣に2つ目のテキストは存在しません。

入力ポイントのために他のファイルをインポートするだけのファイルは存在しません。

**五つのファイルにまとめる理由。** リファレンス、Studio、検証用データが契約を別々のファイルに複製すると、`component.json` と内容が食い違います。形式 1.3 のレジストリでは `sf-button` の `press` イベント、`sf-tree` のバージョン 2.0 の六つのイベント、`sf-view-table` のリスト用設定十三件が欠落し、サイトのリファレンス、Studio のカタログ、エディターの入力補完にも誤りが現れました。標準 1.4 はこれらを一つのファイルから生成します。作者が維持する契約ファイルは `sf-button` で 12 個から 5 個（1,728 行から 1,189 行）、`sf-tree` で 11 個から 5 個に減りました。

**今日のコンポーネントの位置**。SIMAI Framework のすべてのスマートコンポーネントは 1.4 形式で提供されています。各コンポーネントは、バイト単位ですべてのファイルを生成します。テンプレート・マーキング `template.html` は依然として目的です。ほとんどのコンポーネントは JavaScript でマーキングを描きます（`js/templates/`）。初期のビューはこれに依存しません。スナップショットは、実際の要素が描く内容を記録し、マーキングをテンプレートに移すコンポーネントはそのスナップショットを保持します。これは別々の処理とは見なされません。

## 予約名

設定、値、イベント、操作、データキー、または役割は、これと呼べません。

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`,
  `disconnected`, `updated`, `outside`, `data`;
- 基本インターフェースの名前（`template`、`focus`、`blur` など）で；
- `_` または `sf` で始まる名前。
- camelCase の名前がプロパティ `HTMLElement.prototype` またはその親要素と一致するもの: `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style`, `dataset` およびその他のもの。

最後の項目は経験から： `id` は DOM イdentifier を取得し、 `children` はエラーをスローするゲッター、 `role` は ARIA 属性に変換された。マニフェストのチェックは、ブラウザのプロトタイプからこのリストを取得する。

**ARIA 属性はホストに指定します。** `aria-*` と `role` はホストの属性です。基底クラスはアクセシブルネームを得るためにこれらを読み、対応するロールを担う要素に渡します。マニフェストの設定としては宣言しません。配布済みマニフェストに残っている試作時の名前（`title`、`prefix`、`blur`、`spellcheck`）は順次改名し、旧名を期限付きの別名として残します。

`state` 予約されていません：これはデータの状態用の辞書用語です。ランタイムの内部用のサービスフィールドは閉じられています（`#fields`）、外部からは基本インターフェースのみが表示されます。

## 名前の大文字と小文字

| 使用箇所 | 大文字と小文字 | 使用例 |
|:---|:---|:---|
| マニフェスト、属性、データキー、ルール | kebab-case | `has-more`, `only-active` |
| JavaScript のプロパティ | camelCase | `hasMore` |
| イベントのフィールド `detail` | 要素では camelCase、マニフェストでは kebab-case です | `inheritedValue` / `inherited-value` |

一つはもう一つから導かれるもので、作成時に一つの形式のみを作者が記述する。

## マニフェストの全体像

標準仕様のスイッチマニフェストの例 — 供与される `sf-switch`（バージョン1.3.4および8つのCSS変数）のマニフェストではありません。この例は、7つの要素、利用可能な名前のソース、各キーの動作、および1つの公開CSS変数（現在のコンポーネントでは5〜10個）を指定しています。

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "What the person sees, the inherited state included"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| フィールド | 用途 | 詳しくはどこですか？ |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | 誰ですか、家族、パッケージおよびインターフェースのバージョン | [命名と共通用語](/ja/guide/smart-components/names/)、[パートナー用およびプロジェクト用パッケージ](/ja/guide/smart-components/packages/) |
| `traits`, `implements` | 実装する接続可能な共通の特徴とインターフェース | [フォーム入力欄](/ja/guide/smart-components/forms/)、[スロット](/ja/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | インターフェース | [コンポーネントモデル](/ja/guide/smart-components/model/) |
| `form`, `validity` | コンポーネントがフォームにどのように参加するか | [フォーム入力欄](/ja/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | マークアップ、スケルトンおよびスタイル | [マークアップとテンプレート](/ja/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | Loader の接続、旧名の別名、読み込み規則、現時点でレジストリのみが持つ情報。ビルドでこれらから `rule.js`、`aliases.json`、`smart.manifest.json` を生成します。 | 上記、[名前と一般的な語彙](/ja/guide/smart-components/names/) |
| `examples`, `docs`, `lang` | 例、テキスト、文言 | 以下および[言語](/ja/guide/smart-components/language/) |
| `accessibility`, `keyboard` | 役割、名前、キー操作、要素ごとのキーボード、宣言 | [アクセシビリティ](/ja/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | ホストの見える状態およびページが再描画できるもの | [外観](/ja/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | コンポーネントが外部に及ぼす作用、ホストポート、自動接続 | [コンポーネントモデル](/ja/guide/smart-components/model/#副作用)、[サーバーから取得するデータ](/ja/guide/smart-components/data/) |

トップレベルのフィールドは閉鎖的リストです。canonical順：`id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- `keys`, `roles`, `rules` および `layouts` はビルドにのみ存在し、 `keys` は常にビルドデータであり、キーボードは `keyboard` に記録されます。
- フォルダのビュー 1.4 ではマニフェストに `relations` および `aliases` を追加します — それ以前は `rule.js` および `aliases.json` に存在していました。
- リスト外のフィールド — それが `x-` で始まらない場合、エラーです。フィールド `x-` はツールに属します（`x-studio` はホルダー上の位置を、`x-rule` および `x-registry` は構成を読みます）：これらは保存されます。ただし、作業中は検証または読み取りされません。
- `$comment` どのオブジェクトでも許容されます。

スイッチには `set-checked` 操作がありません。`checked` 設定に値を書き込むと同じ結果になります。

## マニフェストの保存形式

マニフェストは人間、スタジオ、AIが作成するため、ファイルの形式は標準で指定されています。

- UTF-8でJSON、改行はLF、BOMなし、末尾に改行を付与します。
- **新しいファイル**はcanonical形式で出力されます。2つのスペースのインデント、トップレベルのフィールドは閉じられたリストの順序で、メンバー `settings`、`values`、`events`、`actions`、`keys` および `roles` は作成者の順序で、`rules` はリストの順序で出力されます。2つのツールは、1つのマニフェストを出力する際、バイトごとに完全に一致します。
- **存在するファイル**はバイトを保持して保存されます。変更されていない部分はバイト単位でそのまま保持されます——スペース、数値の記録（例：`0.50`）、エスケープ処理も含みます。変更された部分のみを出力し、隣接する部分のインデントを付与します。編集なしで開き、保存しても、元のバイトがそのまま保持されます。
- ルールの順序は保持されます。新しいルールは作者が置いた場所に配置され、同じイベントのルールと共に並びます。ルールは `id` に基づいて一致します。
- **オブジェクトに2回登録されたキー**は拒否されます。チェックはテキストからその内容を読み取り、 `JSON.parse` は黙って最後のものを残します。

単純な「分解して印刷」は、編集なしでマニフェストの数百行を保存時に上書きします。一方、バイトの保存付きの印刷は、いずれの行も上書きしません。

## 契約のフィンガープリント

インターフェースの**ハッシュ**を生成する — カノニカルな形式 `settings`, `values`, `events`, `actions`、パラメータ付き `slots`, `traits`、および `implements` を SHA-256 でハッシュ化し、移行可能なフィールドを含む。フィールド名および型はハッシュに含まれ、デフォルト値、単語、例は含まれない。このハッシュは、 `version` の隣にレジストリ記録に記録され、作成者は記録しない。

- **構成ブロックファイル** は、アセンブリが設置する各部品に対して、そのアセンブリを構成したバージョンおよびハッシュ値を保持します。
- **ロードまたは更新時に**、ランタイムおよびスタディアは、インストールされた部品のハッシュをブロッキングファイル内のハッシュと比較します。
  - 等しい — 何をしてもできることはないです。
  - インターフェースは、メンバーごとに比較され、変更点（削除されたメンバー、追加されたメンバー、型の変更、移動可能なフィールドまたはパラメータ）はログに記録されます。
  - 複合コンポーネントが使うメンバー（バインディング、ルールの起点 `on`、ルールが読むイベントのフィールド、要求するアクション）が変更された場合、その部品は拒否されます。結果には両方のバージョンと、理由を表す `missing-setting`、`missing-event`、`carries-mismatch`、`major-mismatch` のいずれかが含まれます。
  - その他の変更は、ログに記録します。
- ルールの理由および移動可能なフィールドは、部品の設定されたイベントが宣言された時点で、ロード時に確認されます。初回イベントに限らずです。

ロールは、自らの部品の最新バージョンを指定できます: `"part": "sf-view-table@2"`。別の最新バージョンの部品は、ロード時に理由 `major-mismatch` で拒否され、その両方のバージョンが影響を受けます。バージョンが指定されていない場合、ロールはロックファイルに記録されたものを取得します。ロールが部品をどのように指定するかについては、[ビルドページ](/ja/guide/smart-components/assemblies/#ロールと接続)を参照してください。

## 例と関連ファイル

`examples.json` — 名前付きの例: 設定と期待される結果（`expect`）。1つのファイルがスタディ、ドキュメント、テストを提供します。

ビルドの例にはスクリプトがあります — ステップのリストで、各ステップは以下の3つのいずれかです：

| スクリプトステップ | 効果 |
|:---|:---|
| `{"fire": "<ロール>.<イベント>", "with": {…}}` | 部品のイベント |
| `{"set": "<設定>", "to": …}` | 親が設定を書く |
| `{"act": "<操作>", "with": {…}}` | 親がアクションを要求します |

`expect` はスクリプトの実行後のビルド値を含み、`values` — ビルドの値 — および `events` — そのスクリプトが外部に送信した動詞 — に従って並べられている。

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

コンポーネントのフォルダ内、`examples.json`の近く：

| ファイルの形式 | なぜですか？ |
|:---|:---|
| `probe.json` | 適合確認：ブラウザで標準スタンドと同じ方法でコンポーネントを検証。 `pages` から `examples.json` まで構築して生成する |
| ホストの記録された回答 | ポートを持つコンポーネントに対しては、生成されたアダプターを介してそれらを検証します。 |
| `baseline.json` | 存在する場合、知られているエラーです |

それぞれの知られているエラー `baseline.json` は、検証、例、または検証されるケースと参照（タスクまたは標準のセクション）を含み、そのエラーが解決できるものにリンクされている必要があります。参照がなければ、そのエラーは認識されません。

## 関連項目

- [検証](/ja/guide/smart-components/quality/)：フォルダーの検証項目。
- [マークアップとテンプレート](/ja/guide/smart-components/markup/)：`template.html` に記述する内容。
- [複合コンポーネント](/ja/guide/smart-components/assemblies/)：複合コンポーネントのマニフェストの各セクション。
- [Studio](/ja/guide/smart-components/studio/)：Studio によるマニフェストの読み込みと保存。
