---
title: "リンク"
description: "本文のリンクにコアが適用する色と、周囲の文字色を使う方法、下線の設定を説明します。"
---

# リンク

コアはテキスト内のリンクをリンクとして塗装し、マウスオーバー、クリック、または訪問後に色を変更します。クラス `link-*` は周辺テキストの色を取得し、アンダーラインのスタイルを設定します。

## 使用例

### 既定の色

クラスを持たないリンクとクラスを持つリンク `link-…` は、リンクとしての役割を果たします。マウスを合わせてクリックしてください。状態を確認できます。

:::example {id="utilities/links/links-formatting" label="クラスのないリンクとクラス link-… を持つリンク"}
:::

### 周囲の文字色

各サンプルの横にクラスがあります。マウスを合わせてください： `link-inherit` は非アクティブ時のみテキストの色を取得します。 `link-inherit-link` はマウスを合わせたときにも取得します。

:::example {id="utilities/links/links-inherit" label="link-inherit および link-inherit-link"}
:::

### 下線のスタイル

アンダーラインは `underline` または `hover:underline` のクラスを含み、線の種類は `link-dotted` および `link-dashed` です。

:::example {id="utilities/links/links-underline" label="link-dotted と link-dashed"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | 同じ状態で、マウスオーバー時も | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` 静止時およびマウスオーバー時 | — |

各クラスは、その自身のリンクおよびその存在する要素内のリンクに作用します。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

## 使い方

### 既定の色

コアは、リンクの役割により3種類のリンクを描画します。

- 属性を持たないリンク `class`;
- クラス名に `link-` があるリンク、たとえば `link-dotted`;
- そのクラスを持つ要素と同じレベルにあるリンク。

| 状態 | テキストと下線の色 |
| :--- | :--- |
| 安静な状態で | `--sf-link` |
| フォーカス | `--sf-link-hover` |
| クリック | `--sf-link-active` |
| 訪問済み | `--sf-link-visited` |

ライトテーマとダークテーマで各ロールに設定される値は [Link のロール](/ja/guide/colour/colour-roles/#補助的な役割)を参照してください。このようなリンクでは、下線と文字の間隔は `--sf-a3` です。

`sf-button` ボタンを除くすべてのリンクに、コアがホバー時、押下時、訪問済みの色を適用します。ほかのクラスを付けたリンクの通常時の色は、そのコンポーネントが指定します。

リンクの色用ユーティリティ（`color-on-surface` およびその他の `color-*`）は、レイヤーを上から適用するため、基本的なレイヤーの後にユーティリティレイヤーが来ます（[カスケードレイヤー](/ja/guide/colour/cascade-layers/) を参照）。このリンクはマウスオーバー時に色が変化しませんので、マウスオーバー時の別の特徴、たとえば下線を付与してください。

3番目のルールは、連続するリンクに対して同じ色を適用します。たとえば、`<a class="link-dotted" href="/a">最初</a> · <a class="font-bold" href="/b">二つ目</a>` という行では、2番目のリンクが色を受け継ぎます。その理由は、その前にクラス `link-` を持つリンクがあるからです。

クラス `disabled` の要素内のリンクは、周辺のテキストの色を採用し、通常のカーソルを表示します。

### 周囲の文字色

色付きブロック内のリンクは、アラート内で色付きの背景に表示される際、周辺のテキストと同じ色でなければなりません。

- `link-inherit` はテキストの色を通常状態で取得します。マウスオーバーまたはクリック時にリンクは `--sf-link-hover` および `--sf-link-active` で塗りつぶされ、それがインタラクティブであることを示します。
- `link-inherit-link` テキストの色は、非アクティブ時、マウスオーバー時、クリック時においてそれぞれ設定されます。リンクにはアンダーラインの付与を別に残してください。

```html
<p class="color-error">保存できませんでした。<a href="/help" class="link-inherit">詳細</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">条件</a>
</div>
```

### 下線

デフォルトのリンクはアンダーラインがつけられていません。アンダーラインは、[テキストフォーマットのクラス](/ja/utilities/text-formatting/text-decoration/)を使用します： `underline` — いつでも、 `hover:underline` — ポインターを合わせたとき。ラインはリンクの色を取得し、状態の変化とともにその色を変更します。

`link-dotted` および `link-dashed` は線の種類だけを変更するため、`underline` または `hover:underline` がなければ表示されません。

```html
<a href="/docs" class="underline link-dotted">ドキュメント</a>
<a href="/faq" class="hover:underline link-dashed">質問</a>
```

`link-underline-none` リンクおよびブロック内のリンクにおける下線を、ポーカーおよびマウスオーバー時にも削除します。

## 制限

- リンクに `underline` または `hover:underline` を付けると、クラス指定のあるリンクとして扱われます。既定のリンク色を保つには `link-…` のクラス（例えば `link-dotted`）も指定してください。`link-*` には実線の下線を引くクラスがありません。記事本文のリンクに実線を引くには、プロジェクトの CSS でクラスのないリンクに指定します。
- アクセスされたリンクが `link-inherit` または `link-inherit-link` の場合、閑散時は `--sf-link-visited` に色付けされ、テキストの色とは異なります。
- クラス `link-*` はコアレイヤーの基本レイヤーに存在します。ユーティリティ、コンポーネント、またはプロジェクトのCSSが指定したアンダーラインは上書きされません。 `link-underline-none` は同様のリンクで `underline` を解除しません。
- これらのクラスでは画面幅や状態の接頭辞を使えません。
- アンダーラインはテキスト内のリンクの典型的な特徴です。アンダーラインがなければ、リンクは色でテキストと区別される必要があります。

## 関連項目

- [文字装飾](/ja/utilities/text-formatting/text-decoration/)
- [装飾線のスタイル](/ja/utilities/text-formatting/text-decoration-style/)
- [リンク](/ja/guide/colour/colour-roles/#補助的な役割)
- [リンク](/ja/components/navigation/link/)
