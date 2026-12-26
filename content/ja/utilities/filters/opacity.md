---
title: "不透明度"
description: "内容を含む要素全体の不透明度を指定します。"
---

# 不透明度

クラス `opacity-*` は要素全体（背景、テキスト、境界、および子要素）の透過性を設定します。ぼやけた要素やマウスオーバー時に表示される要素に使用してください。

## 使用例

### スケール

段階の番号 — 不透明さの十の位： `opacity-3` — 30%, `opacity-full` — 100%

:::example {id="utilities/filters/opacity" label="透明性の段階"}
:::

### ホバー時

カーソルをボタンに合わせますと、ボタンは不透明になります。

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:opacity-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## 使い方

### スケール

| クラス | トークン | 不透明性 |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### 要素と色の不透明度

`opacity-*` はすべてのコンテンツを一括して透過的にします。テキストも含みます。背景だけを半透明にしたい場合は、背景の半透明なロール（`bg-*-state-*`、`bg-*-container`）を使用し、テキストは透過性を持たせずに残してください。これにより、テキストのコントラストが保たれます。

```html
<button class="opacity-6 hover:opacity-full transition" type="button">詳細</button>
```

## 制限

- 透過的な要素でも、 `opacity-0` はスペースを確保し、クリックやフォーカスを受け取り、スクリーンリーダーで読み上げられます。要素がクリックを受け取らないようにするには、[`pointer-events-none`](/ja/utilities/forms/pointer-events/) を追加します。完全に非表示にするには、フローからその要素を削除し、アクセシビリティツリーからも削除します。
- 半透明な要素のテキストはコントラストが失われる: ライトとダークテーマで確認してください。
- `1` 未満の値を指定すると、その要素に新しい重ね合わせコンテキストが作られます。

## 関連項目

- [要素の不透明度](/ja/utilities/filters/filter-opacity/)
- [不透明度](/ja/guide/colour/transparency/)
- [色の合成](/ja/utilities/filters/mix-blend-mode/)
