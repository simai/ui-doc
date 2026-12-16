---
title: "カーソルの形"
description: "要素の上で表示するマウスポインターを、手、禁止、待機、ドラッグ、サイズ変更などの形に切り替えます。"
---

# カーソルの形

クラス `cursor-*` はプロパティ `cursor` を定義します — 要素上のマウスのポインタの種類です。要素がそのタグが示すように振る舞わない場合に使用します。たとえば、クリック可能、ドラッグ可能、サイズ変更可能、または一時的に非表示の状態です。

## 使用例

### 操作と状態

タイルにマウスを合わせます: カーソルはそのタイルのクラスの外観をとります。

:::example {id="utilities/interactivity/cursor" label="操作・状態のカーソル"}
:::

### サイズ変更

境界および角をドラッグするためのカーソル、列と行のセパレータにも使用。

:::example {id="utilities/interactivity/cursor-resize" label="サイズ変更カーソル"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `cursor-{値}` | `cursor: {値}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{値}-resize` | `cursor: {値}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 適用する場面 |
| :--- | :--- |
| `cursor-pointer` | リンクでもボタンでもない、クリックに反応する要素 |
| `cursor-not-allowed` | 現在はこの操作が利用できません |
| `cursor-wait`, `cursor-progress` | ロード中です。 `progress` インターフェイスは正常に動作します |
| `cursor-grab`, `cursor-grabbing` | 要素はドラッグできます。2つ目はドラッグ中には表示されます |
| `cursor-move` | 要素は任意の方向に移動します |
| `cursor-text` | テキストはハイライトしたり編集したりできます。 |
| `cursor-help` | 要素にはヒントがあります |
| `cursor-zoom-in`, `cursor-zoom-out` | クリックで画像の拡大または縮小が行われます |
| `cursor-col-resize`, `cursor-row-resize` | カラムまたは行の区切り |
| `cursor-{辺}-resize` | 引っ張る境界または角： `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw`, `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">カードを開く</div>
<img src="photo.jpg" alt="商品の写真" class="cursor-zoom-in">
```

`href` およびアクセス可能なボタンにカーソルを合わせることで、Frameworkの基本レイヤーを設定します。クラス `cursor-*` を持つボタンは、そのクラスからスタイルを取得します。

## 制限

- カーソルはマウスおよびスタイラスにのみ存在します。タッチスクリーン上でセンサーはクラスを表示しません。カーソルを介してすべての要素に必要な意味を伝えることは避けてください。
- `cursor-not-allowed` を禁止しない: 要素には `disabled` または何もしない処理を実装するイベントハンドラーが必要です。
- [`pointer-event-none`](/ja/utilities/forms/pointer-events/) を指定した要素では、その要素に指定したカーソルは表示されません。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [ポインターイベント](/ja/utilities/forms/pointer-events/)
- [テキスト選択](/ja/utilities/interactivity/user-select/)
- [サイズ変更](/ja/utilities/forms/resize/)
