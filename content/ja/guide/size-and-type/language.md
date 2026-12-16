---
title: "インターフェースの言語"
description: "ボタンのアクセシブルな名前、既定のラベル、メッセージなどは Framework のコンポーネントが補います。"
---

# インターフェースの言語

Framework のコンポーネントは、ボタンのアクセシブルな名前、既定のラベル、メッセージなどを補います。この節では、それらの言語をページのマークアップから決める仕組みを説明します。

## 基本ルール

コンポーネントは、自身が表示する文言を**ページの言語**から取得し、その言語に文言がなければ**英語**を使います。対象は、ボタンのアクセシブルな名前、既定のラベル、キーボード操作のヒント、メッセージなどです。

すべてのコンポーネントに適用される言語の決定ルールは1つです。

> `<html>` より内側で最も近い `lang` → `SF.language.use()` で選択した言語 → ドキュメントの `lang` → 英語。

コンポーネントは、shadow DOM の境界を越えてホスト側の要素までたどり、最も近い `lang` 属性を探します。ページ内の領域に独自の `lang` があれば、その言語を使います。なければ `SF.language.use()` で選択した言語、ドキュメントの `lang`、英語の順です。すべてのコンポーネントが同じ規則に従うため、個別の判定によって異なる言語が混在することを防げます。

```html
<html lang="ru">
  …
  <sf-tag closable text="レポート"></sf-tag>
  <!-- ロシア語では削除ボタンの名前は「削除」に相当する -->
</html>
```

`sf-tag` ではデフォルトで `kind="checkbox"` です。属性 `closable` はそのタグに削除ボタンを追加します。

ページの一部に対して言語を設定できます。

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- 入力欄と国名は英語 -->
</section>
```

## 表示文言の決定順序

コンポーネントの各単語は、以下の順序で検索し、最初に見つかったものを選ぶ：

1. コンポーネントの属性 — サブタイテルが指定された場合は、そのままで表示されます。
2. この言語用にプロジェクトが登録した語（[自分の言語と明示的な言語選択](#独自の言語と明示的な言語選択)を参照）；
3. フレームワークの言語ファイルから語を取得し、英語ではコンポーネントに内蔵された語を使用（ロシア語も言語ファイルから取得、詳細は[言語ファイルの標準](/ja/guide/size-and-type/language-file/)を参照）。
4. 地域のない言語用のステップ2–3： `pt-BR` から `pt` まで
5. 英語について手順2～3を試します。
6. キーの言葉 — プロップスは、翻訳されても、空の場所に変換されない。

そのため、プロジェクトが翻訳していない単語は、ページのランダムな言語ではなく英語で表示されます。

## 独自の言語と明示的な言語選択

コンポーネントに存在しない言語の単語は、プロジェクトが自ら追加し、Frameworkの変更を加えない。

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // ページ全体の言語を明示的に選択
SF.language.use(null);   // 明示的な選択を解除して lang 属性に従う
```

- `SF.language.register(component, code, words)` は 1つのコンポーネントの単語を追加します。 `registerAll(code, byComponent)` は複数の単語を一度に追加します。既に登録されている単語を補完し、 `words = null` はこの言語用にそれらを削除します。キーは、コンポーネントの言語ファイルと同じで、ハイフンで区切られます: `show-more-text`, `pages-label`（詳細は [コンポーネントとキー](/ja/guide/size-and-type/language-file/#コンポーネントとキー) を参照）。
- `SF.language.use(code)` を呼ぶと、ページを再読み込みせずにスマートコンポーネントが再描画されます。選択した言語は `<html>` の `lang` 属性にも設定され、ブラウザー、支援技術、`:lang()` のスタイルがコンポーネントと同じ言語を認識します。初回表示にはマークアップの `lang` が使われます。明示した言語は書式にも適用されます。たとえば `sf-input-date` のカレンダーが月や曜日を `Intl` で表示するときは、指定した地域も使います（`use('ar-EG')`）。地域によって数字の字形も変わります。ブラウザーの `Intl` データでは、年を `ar` では西洋数字、`ar-EG` ではアラビア・インド数字で表示します。地域を省いた指定（`use('ru')`、`lang="ru"`）では、`Intl` が言語に応じて地域を補います。`ru` は `ru-RU`、`en` は `en-US` の書式になります。コンポーネントに `locale` 属性を設定すると、その指定が優先されます。
- `SF.language.use(null)` 明確な選択を削除します：`<html>` はマークアップから `lang` を取得し、言語は再び最も近い属性 `lang` を決定します。コンポーネントは再描画されます。
- `SF.language.current(node)` はノードで有効な言語を地域込みで返します（例：`ru-ru`、引数を省くとドキュメントの言語）。`known(component)` は対象コンポーネントにプロジェクトが文言を登録した言語、`components()` は文言が登録されたコンポーネントを返します。`onChange(listener)` は言語と登録文言の変更を購読し、購読を解除する関数を返します。
- `SF.language.forget()` すべての登録済み単語を削除し、言語の明示的な選択を解除します。

プロジェクトの要素に対しては、同じルールを使用します： `SF.pageLanguage(node)` はノードのリージョンを除いた言語を返します（`ru`）、 `SF.pageText(dictionary, key, node, component?)` はその言語の辞書から単語を取得します。辞書は `{ en: { key: '…' }, ru: { key: '…' } }` の構造になっています。ノードの言語に該当する単語が存在しない場合、 `pageText` はリージョンを除いた言語を、その後 `en` を、存在しない場合はキーそのものを返します。 `SF.language`、 `pageText` で登録された単語は、ノードのタグ名で検索されます。4番目の引数 `component` は明示的な名前を指定します。

ページ上の言語スイッチは、言語を `SF.language.use()` で選択し、その言語を `lang` ドキュメントに設定します。また、自身で `dir` を設定します。言語は文章の方向を決定しません。

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // 文言、書式、ドキュメントの lang
  document.documentElement.dir = direction;   // 書字方向
}

switchLanguage('ar', 'rtl');
```

Framework は選択した言語を記憶しません。テーマ（`sf-theme`）とは異なり、言語選択を Cookie やブラウザーのストレージに保存する処理はありません。プロジェクト側で選択を保存し、`core.js` の読み込み前にインラインスクリプトで復元します。`<html>` に `lang` と `dir` を設定すれば、最初からその言語で描画されます。

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

切り替え時も同じ形式で `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))` と保存します。復元後に `SF.language.use()` が必要なのは、カレンダーや数値の書式で地域指定を維持したい場合だけです。`SF.language` は `core.js` の実行直後から使えます。

属性で指定したラベルは辞書より優先されます（[表示文言の決定順序](#表示文言の決定順序)の手順1）。言語を切り替えるときは、ページ側で `aria-label` などの属性を新しい言語に合わせて設定し直してください。

### 言語切り替えの例

サイト用の言語切り替えにはスマートコンポーネント[言語選択](/ja/smart/navigation/language/)（`sf-language`）があります。言語コード付きのボタンとメニュー、各言語の自称、言語ごとのリンク、未翻訳ページの表示、選択の記憶に対応します。`SF.language.use()` を呼び出し、右から左に書く言語では `dir` も設定します。以下では、その仕組みを手作りの切り替えで示します。

この例では日本語、英語、アラビア語を切り替えられます。ページ側でページ送りとタグの文言を登録し、アラビア語では `dir="rtl"` を設定します。辞書にない文言は英語で表示されます。下段には現在の言語と、支援技術に伝わるタグ削除ボタンの名前を表示します。

:::example {id="guide/language-switch" label="日本語"}
:::

注目すべき点は、以下の通りです。

- **`SF.language`, `SF.pageLanguage` そして `SF.pageText` は `core.js` から来ます** かつ、その実行直後に存在し、スマートエレメントのないページでも同様に存在します（詳細は[各 `SF.*` の利用タイミング](/ja/guide/connection/loader/#loader-のイベント)を参照）。最初の描画後に単語の登録も可能です。コンポーネントは自動で再描画されます。
- **言語の変更はすべてのスマート要素の再描画に反映されます。** `SF.smart.SfBaseElement` を使うプロジェクト独自のコンポーネントも、基底クラスが `SF.language.onChange` を購読します。
- **コンポーネントは `lang` の属性を監視します。** `use()` は `lang` を `<html>` に設定し、ページまたはその部分のロード後に `lang` の変更は、内部のコンポーネントを再描画します。ページの部分は、独自の `lang` により明示的な選択を上回ります。 `SF.pageLanguage()` および `SF.pageText()` は明示的な選択を考慮します。
- **文章の方向性は言語によって決まらない:** `dir` は別途設定されます（参照：[先頭と末尾の代わりに左と右](/ja/guide/size-and-type/directions/#左右の代わりに行頭と行末を使う)）。
- **辞書のキーと属性名は異なる場合があります。** `sf-tag` の削除ボタンのラベルは属性では `close-label`、辞書では `remove` です。存在しないキーを登録しても表示は変わらず、コンポーネントは[表示文言の決定順序](#表示文言の決定順序)に従います。

**コンポーネントの辞書キー**。語はタグ名で登録されます。[モーダルウィンドウ（クラスベース）](/ja/components/overlays-media/modal/) は `sf-modal` と同じ辞書から語を取得します。 `<sf-modal>`: 1つの登録で両方を対応させます。

| コンポーネント | キー | 英語の文言（`en`） | ロシア語の文言（`ru`、日本語訳） |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | メッセージを閉じます |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | パンくずリスト |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | 省略されたパンくずを表示 |
| `sf-drawer` | `close-label` | Close drawer | パネルを閉じます |
| `sf-drawer` | `handle-label` | Resize the panel | パネルの高さを変更します |
| `sf-drawer` | `back-label` | Back | 戻る |
| `sf-file-preview` | `aria-label` | File | ファイルの形式 |
| `sf-file-preview` | `error-text` | Not uploaded | 読み込めませんでした |
| `sf-file-preview` | `retry-text` | Retry | 再試行 |
| `sf-file-preview` | `delete-text` | Delete | 削除 |
| `sf-file-preview` | `viewer-previous` | Previous file | 前のファイル |
| `sf-file-preview` | `viewer-next` | Next file | 次のファイル |
| `sf-modal` | `close` | Close | 閉じる |
| `sf-modal` | `loading` | Loading… | ロード中… |
| `sf-modal` | `minimize` | Minimize | 折りたたむ |
| `sf-modal` | `title` | Dialog | ウィンドウ |
| `sf-pagination` | `aria-label` | Result pages | 結果ページ |
| `sf-pagination` | `next-label` | Next page | 次のページ |
| `sf-pagination` | `pages-label` | Pages: | ページ: |
| `sf-pagination` | `previous-label` | Previous page | 前のページ |
| `sf-pagination` | `show-more-text` | Show more | さらに表示 |
| `sf-pagination` | `total-label` | Total: | 合計: |
| `sf-spinner` | `label` | Loading… | ロード中… |
| `sf-tag` | `remove` | Remove | 削除 |
| `sf-toast` | `close-label` | Close message | メッセージを閉じます |

表に含まれるのは語彙の一部です。コンポーネントのすべてのキーは、その英語の言語ファイルに記載されています `lang/en.json`。部分 `runtime`（[コンポーネントとキー](/ja/guide/size-and-type/language-file/#コンポーネントとキー) を参照）。

例は、タグおよびページネーションにアラビス語を追加します。

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## プロジェクト側で実装する範囲

フレームワークはコンポーネントの固有語のみを翻訳します。プロジェクトは以下の点について責任を持ちます：

- データ：記録、セクション、選択項目の名称
- 数値と日付のフォーマット — それらはすでにフォーマット済みで渡されます。例外は、値を自ら表示するコンポーネントです。カレンダー `sf-input-date` はマスク `format`（ラテン文字を使用、たとえば `DD.MM.YYYY`）で日付を表示し、月名と曜日名はページの言語に従って `Intl` から取得します。
- プロジェクト内の自らのテキストで複数形を用いる。

## 新しいコンポーネントを作る際のルール

- コンポーネントは `pageText` から言葉を取得します；英語の言葉は `en` の記録に存在します。
- 署名属性は常に辞書よりも重要です。単語の読み方は `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)` です。プロパティのデフォルト値から単語を取得しないでください：値 `'Remove'` が指定された場合、「属性が未指定」と「英語の単語が指定された」とを区別できず、ロシア語ページでは英語の単語が表示されます。このプロパティのデフォルト値は空文字です。
- コンポーネントはブラウザの言語を読み取りません：ページが言語を指定しなかった場合、英語で表示します。
- コンポーネント内の日付および数値のフォーマット言語は、同じルールとともに地域（`ru-RU`）を用いて、明示的な選択（`SF.language.use()`）を考慮します。

## 関連項目

- [テキストの方向](/ja/guide/size-and-type/directions/)：書字方向の指定。
- [言語ファイルの仕様](/ja/guide/size-and-type/language-file/)：独自言語の文言を収めるファイルの形式。
- [スマートコンポーネント](/ja/smart/)：各コンポーネントの言語設定と動作。
