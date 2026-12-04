---
title: "アバターの組み合わせ"
description: "出典付きの人物表示、グループ、2行のラベル、プロフィールなど、用途に応じたアバターを表示します。"
---

# アバターの組み合わせ

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

出典付きの人物、残り人数付きのグループ、2行のラベル付きアバター、プロフィール用アバターをテンプレートから選べます。単独のアバター、ラベル付きアバター、カードには[アバター](/ja/smart/content/avatar/)を使ってください。読み上げ用の名前と全サイズ段階に対応しています。

JavaScript を使わずにアバター、グループ、ラベル、カードを表示する方法は[クラスベースのアバター](/ja/components/content/avatars/)を参照してください。

## サンプル

:::example {id="smart-components/avatars/overview" label="人物と出典"}
:::

## マークアップ

`template` で組み合わせを選び、各テンプレートの属性で内容を設定します。

```html
<sf-avatar-group template="user" name="青木 花" source="simai.ru"></sf-avatar-group>
```

- `user` は `image-url` の画像、`name` の名前、リンクアイコン付きの `source` を表示します。
- `group` は `avatars` のアバターを並べ、`avatars-more` で追加の人数を示します。
- `label` は `avatar-url` のアバターに `label-text` と `label-second-text` の2行を添えます。
- `profile` は確認済みマーク付きのプロフィール画像を表示します。
- `default` は `image-url` のアバターを一つ表示します。`active` でオンラインの点、`check` で確認済みマークを付けられます。

これらのテンプレートは `<sf-avatar>` と同じスタイルとサイズを使います。アバターを一つだけ表示する場合は、`<sf-avatar>` を直接使えます。

## 動作

### 一つの属性でデータを渡す

値は個別の属性で渡すことも、JSON にまとめることもできます。`fields` は camelCase または snake_case のフィールド名（`imageUrl`、`label_text`、`avatars` など）、`property` はサイズ（`roundSize`、`labelSize`、`profileSize`）を受け取ります。同じ設定を両方に指定した場合は属性が優先されます。サイズ段階には `1/4`、`1/3`、`1/2`、`2`、`3` などがあります。

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/hana.jpg", "name": "佐藤花"}, {"imageUrl": "/team/ken.jpg", "name": "鈴木健"}]'
  avatars-more="5"></sf-avatar-group>
```

## アクセシビリティ

- 画像は全テンプレートで装飾扱い（`alt=""`）です。`user` の `name`、`label` の `label-text` など、画面上のテキストで人物を特定できるようにします。
- グループ内の各メンバーは画像として表示され、氏名またはイニシャルがアクセシブルな名前になります。プロフィールを開く場合は、誰のプロフィールかが分かるリンクを用意してください。
- グループのアクセシブルな名前には参加者の総数が含まれます。`avatars` が5件以上の場合、「+N」ボタンで `sf-popover` を開き、渡されたメンバーの一覧を表示できます。`avatars-more` で追加人数だけを指定した場合、「+N」はテキストです。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `fields` | 文字列 | 空 | — | 値をまとめた JSON。`imageUrl`、`avatarUrl`、`avatarSize`、`active`、`check`、`name`、`source`、`labelText`、`labelSecondText`、`avatars`、`avatarsMore` に対応し、個別の属性を優先します。 |
| `property` | 文字列 | 空 | — | `round-size`、`label-size`、`profile-size` に対応するサイズをまとめた JSON。 |
| `image-url` | 文字列 | 空 | — | default、user、profile の画像。 |
| `avatar-url` | 文字列 | 空 | — | label の画像。 |
| `avatar-size` | 文字列 | 空 | — | default と user のサイズ段階（1/4～3）。旧値 tiny、small、big、extra_big も読み取れます。 |
| `check` | 真偽値 | 無効 | — | 既定テンプレートのアバターに確認済みマークを表示します。 |
| `name` | 文字列 | 空 | — | user に表示する人物の名前。 |
| `source` | 文字列 | 空 | — | user の名前の下にリンクアイコン付きで表示する出典。 |
| `label-text` | 文字列 | 空 | — | label の1行目。 |
| `label-second-text` | 文字列 | 空 | — | label の2行目。 |
| `avatars-more` | 文字列 | 空 | — | 一覧に含まれない人数。数値は「+N」とグループ名の総人数に加算します。対応するリストがない「+N」はテキストになります。短い文字列を渡すとそのまま表示します。 |
| `round-size` | 文字列 | 空 | — | group のアバターサイズ。指定すると default にも適用します。サイズ 1 以下では 4 px、2 と 3 では 8 px 重なります。境界はプレゼンス表示と同じリングで、サイズ 1/2 以上では 2 px です（C132）。 |
| `label-size` | 文字列 | 空 | — | label のアバターサイズ。 |
| `profile-size` | 文字列 | 空 | — | profile のアバターサイズは 2 または 3。旧値 small と big も読み取れます。 |
| `active` | 真偽値 | 無効 | — | default にオンラインのマークを表示します。`check` と併用した場合は確認済みマークが優先されます。 |
| `avatars` | 配列 | `[]` | — | グループの人物一覧（C152 (6)）。各項目に画像、イニシャル（`text`）、名前、在席状態（`online`、`away`）、色名を指定できます。名前は読み上げとツールチップに使われ、イニシャルと色の基にもなります。画像はイニシャルより優先されます。4人まで表示し、残りは5番目の「+N」ボタンから全員のリストを開きます。JSON 文字列でも指定できます。 |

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
| タグ | `<sf-avatar-group>`、契約 `smart.avatar-group`、バージョン `1.5.3` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | グループとして読み上げられ、名前はコンポーネントが設定します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/avatar-group` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-avatar-group` |

## 関連項目

- [アバター](/ja/smart/content/avatar/) — 名前、状態、ラベルを持つ単独のアバター。
- [クラスベースのアバター](/ja/components/content/avatars/) — 静的なマークアップでの表示。
