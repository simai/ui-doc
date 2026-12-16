---
title: "アンカーへの配置"
description: "SF.Position を使ってボタンや入力欄の近くにパネルを配置します。表示する側と位置合わせを指定でき、画面の端では反転または内側への移動を行います。"
---

# アンカーへの配置

ドロップダウンメニュー、メニュー、日付パネル、ヒントは、それぞれのボタンに同じように展開されます。必要な側面に配置され、ウィンドウの端に回転し、画面内に収まることを保証します。 `SF.Position` は、自らのプロジェクトパネルにも同様のルールを適用します。パネルはアンカーに沿って配置され、スクロールやサイズ変更に応じてその後ろに続いていきます。

## 呼び出し

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // 現在の位置を再計算
anchored.side;             // パネルが表示された側
anchored.stop();           // パネルの位置追従を終了
```

| 設定 | 動作 |
|:---|:---|
| `side` | アンカーの側面： `block-end`（デフォルトで下側）、 `block-start`、 `inline-start`、 `inline-end`。右から左へ書かれた文では、側面が反転します。 |
| `align` | アンカーに沿った揃え方： `start`（デフォルト）、`center`、`end`。 |
| `offset` | アンカーまでの距離：ピクセル数またはCSS長さ（変数も含む。デフォルトは `var(--sf-space-1\/4)`）。 |
| `alignmentOffset` | アンカーの辺に沿ったオフセット。 |
| `padding` | ウィンドウの端から離れる間隔（デフォルトで `var(--sf-space-1\/2)`）。 |
| `flip`, `shift` | 表示されない場合、逆側に回し、ウィンドウ内に収める。両方有効です。 |
| `matchWidth` | アンカーの幅に応じたパネルの幅。 |
| `fitHeight` | ウィンドウ内の残りスペースに合わせて高さを制限します（有効）。 |
| `autoUpdate` | スクロールとサイズの監視（有効）. |
| `topLayer` | ページの上層にパネルを表示します。パネルがバインドされている（有効）場合です。 |
| `onPosition({side, placement, x, y})` | 各計算の後に呼び出されます。 |

`anchor` は `{update(), stop(), side}` を返します。パネルがバインドされている間は、現在の側面の `data-sf-side` を設定します。`stop()` はバインドが記述したスタイルを返し、パネルを上層のレイヤーから削除します。

その他のメンバー： `resolveLength(value, context)` — CSSの長さ（ピクセル単位）。 `logicalSide` および `physicalPlacement` — ロジカル側とスクリーン側の間の変換。 `anchorReference`、 `referenceRect` および `liftToTopLayer` — `anchor` を構成する要素。

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

パネルは「アンカー」ボタンに1回だけ結合されています。フレームをスクロールすると、パネルはボタンと共に移動します。ウィンドウの下端では上部に、右端では内側にずれ込みます。パネル内には、最後の計算で選択された側面が表示されます。サンプルコードはJavaScriptタブで確認できます。1回の呼び出し `SF.Position.anchor`。

:::example {id="guide/functions/position" label="アンカーへの配置" preview=sandbox log_console=true}
:::

## 個別のケース

- 自分の矩形を持たないアンカーは、たとえば `display: contents` `sf-button` のようなスマート要素です。その要素は、描かれるものによって測定されます。
- `anchor` は、アンカーが要素でない場合や、パネルが HTML 要素でない場合に `TypeError` を送出します。未定義の辺または位置合わせを指定すると、位置計算（`update()`）が `TypeError` で拒否されます。
- パネルのスタイルで指定された高さと幅の制限は保持されます：配置はウィンドウに合わせてのみその値を小さくできます。

## 関連項目

- [ウィンドウとパネル](/ja/guide/smart-components/layers/)：最前面のレイヤーとパネルの重なり順。
- [ポップオーバー](/ja/smart/overlays/popover/)：アンカーに配置できる既製のパネル。
