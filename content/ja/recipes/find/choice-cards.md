---
title: "カードによる選択"
description: "配送、支払い、プラン、モジュール、テンプレートなど、価格・所要時間・説明を伴う項目をカードで単一選択または複数選択します。"
---

# カードによる選択

配送、支払い、プラン、サイトのテンプレート、インストール対象のモジュールなど、価格、所要時間、補足説明を比較して選ぶ場面に適しています。価格と所要時間は名前の隣に表示し、カード全体を選択できるようにします。

## 使用例

ポンプ販売店の注文手続きです。配送方法を選択してください。合計は最後に計算されます。「注文を確定」をクリックし、支払いを選択しない場合、画面にエラーが表示され、フォーカスがその場所に移動します。

:::example {id="recipes/choice-cards/overview" label="配達と支払い" preview=sandbox log="change" log_console=true log_open=false}
:::

## 適した場面

| 条件 | 配置 |
|:---|:---|
| 説明・料金・所要時間のある選択肢が2～6個 | `layout="list"`。枠の中を横線で区切り、各行の先頭にラジオボタンを置く。配送・支払い方法に適している |
| 2～4件のプランを比較する | `layout="tile"`。右上に選択マーク、下部の区切り線の下に料金を表示 |
| 見た目で選ぶ | `layout="picture"`。画像をカード幅いっぱいに表示し、下に名前を置く。テンプレートの選択に使用 |
| 複数選択が可能 | `multiple` を指定し、カードにチェックボックスを表示 |
| 選択肢が7個以上 | 最初の6個と、カードの下に「全N件を表示」を出す |
| 説明が不要な短い選択肢 | [ラジオボタン](/ja/smart/forms/radio/)、[セグメント切り替え](/ja/smart/actions/segmented/)、[ドロップダウン](/ja/smart/navigation/dropdown/)を使用 |

## バリエーション

### 絵と絵

料金プランはタイルで比較し、それぞれの料金を区切り線の下に置きます。サイトのテンプレートはプレビュー画像を見て選びます。

:::example {id="recipes/choice-cards/variants" label="料金とテンプレート" preview=sandbox log="change" log_console=true log_open=false}
:::

### 多くの選択肢

Larena のインストール時のモジュール：9種類があり、最初の6つが見えます。「すべて9を表示」というラベルの付いたモジュールは、常に非表示になります。

:::example {id="recipes/choice-cards/variants-2" label="モジュール" preview=sandbox log="change" log_console=true log_open=false}
:::

## 状態

:::example {id="recipes/choice-cards/states" label="選択の状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンの幅では、行形式は横一列のまま、タイルは縦一列になります。画像カードは画像が左、名前が右の行に変わります。

## 表示密度

ストアでは標準密度、Larena のインストーラーや管理画面ではコンパクト密度を使い、余白と文字を一段小さくします。

:::example {id="recipes/choice-cards/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- グループ名は「配送方法」「支払い方法」「料金プラン」のように、何を選ぶかを示します。
- 選択肢の名前は短くし、「2,000か所以上の受取拠点、保管期間7日」のように、ほかの選択肢との違いを説明します。
- 「150円」「1～2日」などの料金と所要時間は行末に分けて表示します。無料の場合は「無料」と明記します。
- 選べない場合は「20 kgを超えるポンプには現在利用できません」のように理由を示します。
- 必須項目には「支払い方法を選んでください」と次の操作を示します。
- 展開ボタンに「全9件を表示」のように件数を含めます。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| グループ | [カードによる選択](/ja/smart/forms/input-choice/) | `label` カードの上に; `layout` — `list`, `tile`, `picture`; `multiple` いくつか、すぐに |
| カード | [カードによる選択](/ja/smart/forms/input-choice/) | 記録 `items`: `value`、 `label`、 `caption`、 `price`、 `term`、 `badge`、 `icon`、 `image`、 `disabled` |
| 補足とエラー | [カードによる選択](/ja/smart/forms/input-choice/) | `hint`、`required`、`invalid`、`error-message` |
| 全件表示 | [ボタン](/ja/smart/actions/buttons/) | カード下に `appearance="ghost"`、`scheme="on-surface"`。ページ側で最初の6個と選択済みの項目を表示 |
| 選択肢がない | [アラート](/ja/smart/feedback/alert/) | `status="warning"`理由と何をするか |
| 読み込み中 | [スケルトン](/ja/smart/feedback/skeleton/) | 実際の行と同じ高さにする |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. Tab で選択済みのカードに移動します。未選択なら先頭のカードです。矢印キーで移動して選択し、無効な項目は飛ばします。
2. `multiple` では Tab で各カードに移動し、スペースキーでチェックを切り替えます。
3. 「全9件を表示」を押すと、追加表示された先頭のカードにフォーカスが移ります。
4. 支払い方法を選ばずに「注文を確定」を押すと、グループにフォーカスが移り、エラーが説明として読み上げられます。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| グループ | 「配送方法、グループ、お支払いからの日数です」 | `label`、`hint` |
| カード | 「受取拠点、お得、150円、1～2日、選択済み」 | `label`、`badge`、`price`、`term` |
| 利用不可 | 「日本郵便、選択不可、現在ご利用いただけません…」 | `disabled`, `caption` |

## 実装のポイント

:::example {id="recipes/choice-cards/do-dont" label="実装のポイント" preview=sandbox}
:::

- **カード全体を選択できるようにします。** 小さな丸だけに操作を限定しないため、タッチでもマウスでも選びやすくなります。
- **選択中のカードは枠線と薄い背景色で示します。** 背景色を変えるだけで済ませず、選択マークも残します。
- **7件以上ある場合は段階的に表示します。** 最初は6件と「全N件を表示」に絞ると、長いカード列でほかの項目が埋もれません。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「カードによる選択」／リリース ui-1ed6b6c9a040
ルール:
1. 説明・料金・期間を伴う選択は label 付きの sf-input-choice で作ります。配送・支払いは layout="list"、料金プランやモジュールは layout="tile"、画像で選ぶテンプレートは layout="picture"。複数選択には multiple を指定します。
2. items の各項目には value、label、caption、price、term、badge、icon、image、disabled を指定できます。無効な項目には caption で理由を説明します。
3. 必須グループには required、入力エラーには invalid と error-message を指定し、グループにフォーカスを戻します。
4. 7件以上ある場合は最初の6件と選択済みの項目を表示します。その下に sf-button appearance="ghost" scheme="on-surface" の「全N件を表示」を置き、展開後は最初に追加したカードへフォーカスを移します。
5. 選択肢がない場合は sf-alert status="warning" で理由と次の操作を示します。読み込み中には行と同じサイズの sf-skeleton を表示します。
6. 補足説明のない短い選択には sf-radio、sf-segmented、sf-dropdown を使います。 -->
<sf-input-choice name="delivery" label="配送" layout="list" value="pickup" hint="お支払い日を基準にお届け日を計算します。" items='[
  {"value":"courier","label":"宅配便","caption":"ご希望の時間帯にお届けし、到着の1時間前にお電話します","price":"350円","term":"2～3日"},
  {"value":"pickup","label":"受取窓口","caption":"全国2,000か所以上、保管期間は7日間","price":"150円","term":"1～2日","badge":"お得"},
  {"value":"post","label":"日本郵便","caption":"20 kgを超えるポンプは現在取り扱っていません","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="支払い" layout="list" required error-message="支払い方法を選択してください。" items='[
  {"value":"card","label":"オンラインカード決済","caption":"JCB、Visa、Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"QR コード決済","caption":"銀行アプリでQRコードを読み取って支払い","icon":"qr_code_2"}]'></sf-input-choice>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena と Bitrix のオンラインストア | 注文:配達、支払い |
| Larena のインストーラー | サイトモジュール、モジュール |
| simai.io ポータル | 料金プランの選択 |

## 留意点

読み込み中のスケルトンはページ側で用意します。また、最初の6件に絞る処理と「全N件を表示」ボタンもページ側で実装します。

## 関連項目

- [カードによる選択](/ja/smart/forms/input-choice/) すべての設定
- [ラジオボタン](/ja/smart/forms/radio/) 説明なしの短い選択
- [設定フォーム](/ja/recipes/edit/settings-form/) 大きな形の内部を選択
