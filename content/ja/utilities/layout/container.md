---
title: "コンテナー"
description: "画面幅のブレークポイントに応じてコンテンツの最大幅と左右のパディングを設定します。"
---

# コンテナー

`container` は利用可能な幅いっぱいに要素を広げ、現在のブレークポイントの最大幅と左右のパディングを適用します。ページの本文、ヘッダー、フッターに使うと、広い画面でコンテンツが広がりすぎず、狭い画面でも内容が端に接しません。

## 使用例

### コンテナーと中央揃え

破線は利用可能な幅、淡い色はパディングを含むコンテナー、濃い色はコンテンツです。プレビューの幅を変えると、ブレークポイントごとに最大幅とパディングが変わります。コンテナー自体は自動で中央に揃いません。`m-inline-auto` がない場合は行頭に配置されます。

:::example {id="utilities/layout/container" label="container と m-inline-auto"}
:::

### 指定した画面幅からコンテナーを有効にする

画面幅の接頭辞を付けると、その幅以上でクラスが有効になります。プレビューの幅を変えてみてください。`md` 未満ではコンテナーのパディングも最大幅も適用されず、`md` 以上でコンテナーになります。

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); 幅 sm 以上： width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); 幅 md 以上： width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); 幅 lg 以上： width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); 幅 xl 以上： width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); 幅 xxl 以上： width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:container`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-container-gutter` | テーマで指定 |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-breakpoint-sm` | `幅 sm 以上： var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); 幅 lg 以上： var(--sf-c2)` |
| `--sf-breakpoint-md` | `幅 md 以上： var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-breakpoint-lg` | `幅 lg 以上： var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d0)` |
| `--sf-breakpoint-xl` | `幅 xl 以上： var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `幅 xxl 以上： var(--sf-i0)` |
| `--sf-container-breakout-page` | テーマで指定 |

## 使い方

### コンテナーのサイズ段階

`container` の幅は常に `width: 100%` で、親要素の幅を超えません。最大幅とパディングは現在のブレークポイントに従います。

| 画面幅 | 最大幅 | 行頭と行末のパディング |
|:---|:---|:---|
| `sm` 未満 | なし | `--sf-space-1` |
| `sm` 以上 | `--sf-breakpoint-sm` | `--sf-space-2` |
| `md` 以上 | `--sf-breakpoint-md` | `--sf-space-3` |
| `lg` 以上 | `--sf-breakpoint-lg` | `--sf-space-4` |
| `xl` 以上 | `--sf-breakpoint-xl` | `--sf-space-5` |
| `xxl` 以上 | `--sf-breakpoint-xxl` | `--sf-space-6` |

ブラウザーの標準文字サイズでは、各段階の最大幅は、その段階の開始幅と同じかそれ以上です。そのため、ブレークポイントをまたいだ直後はコンテナーがまだ全幅を占め、画面が最大幅を超えるとそこで広がりが止まります。

### 中央揃え

コンテナーには外側のマージンが設定されません。中央に揃えるには `m-inline-auto` を追加します。

```html
<main class="container m-inline-auto">
  <!-- ページのコンテンツ -->
</main>
```

### 画面幅の接頭辞を付けたコンテナー

`sm:container` ～ `xxl:container` は指定した画面幅以上でコンテナーを有効にし、その幅に対応する最大幅とパディングを固定します。以降のブレークポイントでは自動で次の段階に進みません。例えば幅 `xl` でも `md:container` の最大幅は `--sf-breakpoint-md` です。全画面ギャラリーなど、狭い画面ではブロックを端から端まで表示したい場合に使います。

```html
<section class="md:container m-inline-auto">
  <!-- md 未満では端から端まで表示 -->
</section>
```

### 独自の余白

サイト全体のコンテナーのパディングを変更するには、プロジェクトのテーマまたは共通の祖先要素で `--sf-container-gutter` を設定します。画面幅の接頭辞を持つものも含め、すべてのコンテナーがこの値を参照するため、ヘッダー、本文、フッターの端がそろいます。変数を省略すると上表の段階に従います。

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

この変数に一つの値を設定すると、すべての画面幅に適用されます。画面幅に応じて余白を広げるには、テーマでブレークポイントごとに設定するか、変数を省略します。

### 入れ子のコンテナー

外側のコンテナーにすでに余白があり、内側のブロックや全幅の帯で余白を重ねたくない場合は、内側のコンテナーに `container-flush` を指定します。この要素のパディングだけが取り除かれ、さらに内側のコンテナーのパディングは維持されます。

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- ページのほかの要素と開始位置をそろえたコンテンツ -->
    </div>
  </section>
</main>
```

### 別の最大幅を指定する

広い画面で別の最大幅を使うには、祖先要素に [`max-container-{1–8}`](/ja/utilities/layout/max-container/) を指定します。

## 制限

- コンテナーのパディングは論理方向で指定されるため、右から左に書く場合も行頭と行末に適用されます。
- `container` は `max-width` とパディングを設定します。同じ要素に幅やパディングのクラスを追加すると、これらの値が上書きされることがあります。
- コンテナーのサイズ段階は親要素の幅ではなくビューポートの幅で決まります。ページ内でブロックに割り当てられた幅に応じて表示を変えるには、[コンテナークエリー](/ja/utilities/layout/query-container/)を使います。

## 関連項目

- [コンテナーの最大サイズ](/ja/utilities/layout/max-container/)
- [コンテナークエリー](/ja/utilities/layout/query-container/)
- [マージン](/ja/utilities/indents/margin/)
