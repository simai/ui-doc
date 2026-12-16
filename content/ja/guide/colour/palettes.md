---
title: "色のプリミティブとパレット"
description: "色のプリミティブは、Frameworkのパレットに含まれる具体的な色値です。すべての色値はここに集約されます。"
---

# 色のプリミティブとパレット

色のプリミティブは、Frameworkのパレットに含まれる具体的な色値です。ブランドカラーを変更すると、それを参照する役割とコンポーネントにも新しい色が自動的に反映されます。

## パレットとトーン

**パレット** — 一つの色のトーンを、最も明るいものから最も暗いものへと分類したセット。Frameworkでは8つのパレットが用意されています。

| 系統 | パレット |
|:---|:---|
| ニュートラル | `neutral` |
| アクセント | `primary`, `secondary`, `tertiary` |
| 状態 | `info`、`success`、`warning`、`error` は[固定パレット](#固定パレットで状態を表す)の色調を参照する名前で、独立した色値を定義するものではありません。 |

独立した3つの基本色（トーンなし）がある。 `--sf-white`、`--sf-black`、`--sf-transparent`。

テーマによって変化しない16種類の色調については、[固定パレット](#固定パレット)を参照してください。

各パレットには十六のトーンがあります：**98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5**。**トーン**とは明るさです：98はほぼ白、5はほぼ黒です。100と0は白と黒を代用します。

16トーンのすべてに対して8つのパレット。サンプルにマウスを合わせてください：ヒントがプリミティブを表示します。

:::example {label="パレットとトーン"}
```html
<div class="sf-doc-ramp-grid">
    <span></span><span class="sf-doc-ramp-tone">98</span><span class="sf-doc-ramp-tone">95</span><span class="sf-doc-ramp-tone">90</span><span class="sf-doc-ramp-tone">85</span><span class="sf-doc-ramp-tone">80</span><span class="sf-doc-ramp-tone">70</span><span class="sf-doc-ramp-tone">60</span><span class="sf-doc-ramp-tone">50</span><span class="sf-doc-ramp-tone">40</span><span class="sf-doc-ramp-tone">35</span><span class="sf-doc-ramp-tone">30</span><span class="sf-doc-ramp-tone">25</span><span class="sf-doc-ramp-tone">20</span><span class="sf-doc-ramp-tone">15</span><span class="sf-doc-ramp-tone">10</span><span class="sf-doc-ramp-tone">5</span>
    <code>neutral</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-98)" title="--sf-neutral-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-95)" title="--sf-neutral-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-90)" title="--sf-neutral-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-85)" title="--sf-neutral-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-80)" title="--sf-neutral-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-70)" title="--sf-neutral-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-60)" title="--sf-neutral-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-50)" title="--sf-neutral-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-40)" title="--sf-neutral-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-35)" title="--sf-neutral-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-30)" title="--sf-neutral-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-25)" title="--sf-neutral-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-20)" title="--sf-neutral-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-15)" title="--sf-neutral-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-10)" title="--sf-neutral-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-5)" title="--sf-neutral-5"></span>
    <code>primary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-98)" title="--sf-primary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-95)" title="--sf-primary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-90)" title="--sf-primary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-85)" title="--sf-primary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-80)" title="--sf-primary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-70)" title="--sf-primary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-60)" title="--sf-primary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-50)" title="--sf-primary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-40)" title="--sf-primary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-35)" title="--sf-primary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-30)" title="--sf-primary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-25)" title="--sf-primary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-20)" title="--sf-primary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-15)" title="--sf-primary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-10)" title="--sf-primary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-5)" title="--sf-primary-5"></span>
    <code>secondary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-98)" title="--sf-secondary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-95)" title="--sf-secondary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-90)" title="--sf-secondary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-85)" title="--sf-secondary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-80)" title="--sf-secondary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-70)" title="--sf-secondary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-60)" title="--sf-secondary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-50)" title="--sf-secondary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-40)" title="--sf-secondary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-35)" title="--sf-secondary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-30)" title="--sf-secondary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-25)" title="--sf-secondary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-20)" title="--sf-secondary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-15)" title="--sf-secondary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-10)" title="--sf-secondary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-5)" title="--sf-secondary-5"></span>
    <code>tertiary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-98)" title="--sf-tertiary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-95)" title="--sf-tertiary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-90)" title="--sf-tertiary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-85)" title="--sf-tertiary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-80)" title="--sf-tertiary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-70)" title="--sf-tertiary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-60)" title="--sf-tertiary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-50)" title="--sf-tertiary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-40)" title="--sf-tertiary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-35)" title="--sf-tertiary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-30)" title="--sf-tertiary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-25)" title="--sf-tertiary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-20)" title="--sf-tertiary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-15)" title="--sf-tertiary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-10)" title="--sf-tertiary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-5)" title="--sf-tertiary-5"></span>
    <code>info</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-98)" title="--sf-info-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-95)" title="--sf-info-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-90)" title="--sf-info-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-85)" title="--sf-info-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-80)" title="--sf-info-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-70)" title="--sf-info-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-60)" title="--sf-info-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-50)" title="--sf-info-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-40)" title="--sf-info-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-35)" title="--sf-info-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-30)" title="--sf-info-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-25)" title="--sf-info-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-20)" title="--sf-info-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-15)" title="--sf-info-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-10)" title="--sf-info-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-5)" title="--sf-info-5"></span>
    <code>success</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-98)" title="--sf-success-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-95)" title="--sf-success-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-90)" title="--sf-success-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-85)" title="--sf-success-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-80)" title="--sf-success-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-70)" title="--sf-success-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-60)" title="--sf-success-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-50)" title="--sf-success-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-40)" title="--sf-success-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-35)" title="--sf-success-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-30)" title="--sf-success-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-25)" title="--sf-success-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-20)" title="--sf-success-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-15)" title="--sf-success-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-10)" title="--sf-success-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-5)" title="--sf-success-5"></span>
    <code>warning</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-98)" title="--sf-warning-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-95)" title="--sf-warning-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-90)" title="--sf-warning-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-85)" title="--sf-warning-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-80)" title="--sf-warning-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-70)" title="--sf-warning-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-60)" title="--sf-warning-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-50)" title="--sf-warning-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-40)" title="--sf-warning-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-35)" title="--sf-warning-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-30)" title="--sf-warning-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-25)" title="--sf-warning-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-20)" title="--sf-warning-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-15)" title="--sf-warning-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-10)" title="--sf-warning-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-5)" title="--sf-warning-5"></span>
    <code>error</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-98)" title="--sf-error-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-95)" title="--sf-error-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-90)" title="--sf-error-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-85)" title="--sf-error-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-80)" title="--sf-error-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-70)" title="--sf-error-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-60)" title="--sf-error-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-50)" title="--sf-error-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-40)" title="--sf-error-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-35)" title="--sf-error-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-30)" title="--sf-error-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-25)" title="--sf-error-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-20)" title="--sf-error-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-15)" title="--sf-error-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-10)" title="--sf-error-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-5)" title="--sf-error-5"></span>
</div>
```
```css
.sf-doc-ramp-grid {
  display: grid;
  grid-template-columns: minmax(4.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}
.sf-doc-ramp-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}
.sf-doc-ramp-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}
.sf-doc-ramp-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

ステップは不均一です：光の端（明るい背景、暗いテキスト）では小さな差異が必要であり、その場所ではステップ5が適用されます。中央部では色の使用頻度が低いので、ステップ10が使用されます。

パレットはHCT（トーン、サツセツ、トーン）モデルに基づいて構成されています。名前の「トーン」は、すべてのパレットで認識される明るさを同じにしています。そのため、`--sf-primary-40` と `--sf-error-40` は同じくらい明るく、「トーン40 白」の組み合わせは、どのパレットにおいても同等のコントラストを提供します。

ステータスパレットは独立した色を定義せず、それぞれ[固定パレット](#固定パレットで状態を表す)の色調の別名になっています。ブランドカラーが赤でも情報表示の色は赤くならないので、危険を示す表示と区別できます。

使用しているリリースのプリミティブ値は、配布物内の `distr/core/css/core.css` で確認できます。[変数一覧](/ja/guide/colour/all-tokens/)では役割とその他のトークンを扱い、プリミティブは再掲載していません。

## プリミティブの命名規則

```text
--sf-{palette}-{tone}                 不透明な色
--sf-{palette}-{tone}--alfa-{step}    同じ色を不透明度 {step}% で指定
--sf-{white|black}--alfa-{step}    半透明の白と黒
```

例: `--sf-primary-40`, `--sf-neutral-95`, `--sf-primary-50--alfa-12`, `--sf-black--alfa-8`.

不透明度の段階は0から1までの小数ではなく、共通のスケール上の整数のパーセント値です（[不透明度](/ja/guide/colour/transparency/)）。半透明のプリミティブは計算済みの値を持ち、ブラウザーによる計算は不要です。不透明度にはその段階に最も近い1バイトの整数を使い、12%は255分の31に相当します。Frameworkのソースでは8桁の16進表記を使います（`#0073ed1f` はprimaryのトーン50を不透明度12%にした色）。配布版の `core.css` には、同じ色が `rgba()` 形式の `rgba(0,115,237,0.12157)` として記録されています。

半透明な段階は、すべてのトーンに存在しません。何かを描くトーンのみに存在します。主にトーン **50**（明るいテーマでの塗りつぶしや状態レイヤー）とトーン **90**（暗いテーマでの状態レイヤー）です。Frameworkで何も使用されていないプリミティブは、契約 `alpha-scale` を満たしません。

## 固定パレット

企業カラー以外の8つのテーマパレットに加え、フレームワークには16の定義済みトーン（C17の決定）があります： `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray`。それぞれのトーンには、半透明度の段階（半透明ステップ）も16つ用意されています： `--sf-green-50`, `--sf-green-50--alfa-12`。企業カラーの変更によってそのトーンは変化しません。ステータスごとの色は存在しません。各ステータスは、これらのトーンのいずれかを採用します（以下「ステータス—静的パレットのトーン」）。

:::example {label="色調"}
```html
<div class="sf-doc-palette-grid">
    <span></span><span class="sf-doc-palette-tone">98</span><span class="sf-doc-palette-tone">95</span><span class="sf-doc-palette-tone">90</span><span class="sf-doc-palette-tone">85</span><span class="sf-doc-palette-tone">80</span><span class="sf-doc-palette-tone">70</span><span class="sf-doc-palette-tone">60</span><span class="sf-doc-palette-tone">50</span><span class="sf-doc-palette-tone">40</span><span class="sf-doc-palette-tone">35</span><span class="sf-doc-palette-tone">30</span><span class="sf-doc-palette-tone">25</span><span class="sf-doc-palette-tone">20</span><span class="sf-doc-palette-tone">15</span><span class="sf-doc-palette-tone">10</span><span class="sf-doc-palette-tone">5</span>
    <code>red</code><span class="sf-doc-palette-swatch" style="background: var(--sf-red-98)" title="--sf-red-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-95)" title="--sf-red-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-90)" title="--sf-red-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-85)" title="--sf-red-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-80)" title="--sf-red-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-70)" title="--sf-red-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-60)" title="--sf-red-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-50)" title="--sf-red-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-40)" title="--sf-red-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-35)" title="--sf-red-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-30)" title="--sf-red-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-25)" title="--sf-red-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-20)" title="--sf-red-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-15)" title="--sf-red-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-10)" title="--sf-red-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-5)" title="--sf-red-5"></span>
    <code>orange</code><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-98)" title="--sf-orange-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-95)" title="--sf-orange-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-90)" title="--sf-orange-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-85)" title="--sf-orange-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-80)" title="--sf-orange-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-70)" title="--sf-orange-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-60)" title="--sf-orange-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-50)" title="--sf-orange-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-40)" title="--sf-orange-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-35)" title="--sf-orange-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-30)" title="--sf-orange-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-25)" title="--sf-orange-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-20)" title="--sf-orange-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-15)" title="--sf-orange-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-10)" title="--sf-orange-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-5)" title="--sf-orange-5"></span>
    <code>amber</code><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-98)" title="--sf-amber-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-95)" title="--sf-amber-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-90)" title="--sf-amber-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-85)" title="--sf-amber-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-70)" title="--sf-amber-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-60)" title="--sf-amber-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-50)" title="--sf-amber-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-35)" title="--sf-amber-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-30)" title="--sf-amber-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-25)" title="--sf-amber-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-20)" title="--sf-amber-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-15)" title="--sf-amber-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-10)" title="--sf-amber-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-5)" title="--sf-amber-5"></span>
    <code>yellow</code><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-98)" title="--sf-yellow-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-95)" title="--sf-yellow-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-90)" title="--sf-yellow-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-85)" title="--sf-yellow-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-80)" title="--sf-yellow-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-70)" title="--sf-yellow-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-60)" title="--sf-yellow-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-50)" title="--sf-yellow-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-40)" title="--sf-yellow-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-35)" title="--sf-yellow-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-30)" title="--sf-yellow-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-25)" title="--sf-yellow-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-20)" title="--sf-yellow-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-15)" title="--sf-yellow-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-10)" title="--sf-yellow-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-5)" title="--sf-yellow-5"></span>
    <code>lime</code><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-98)" title="--sf-lime-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-95)" title="--sf-lime-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-90)" title="--sf-lime-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-85)" title="--sf-lime-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-80)" title="--sf-lime-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-70)" title="--sf-lime-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-60)" title="--sf-lime-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-50)" title="--sf-lime-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-40)" title="--sf-lime-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-35)" title="--sf-lime-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-30)" title="--sf-lime-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-25)" title="--sf-lime-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-20)" title="--sf-lime-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-15)" title="--sf-lime-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-10)" title="--sf-lime-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-5)" title="--sf-lime-5"></span>
    <code>green</code><span class="sf-doc-palette-swatch" style="background: var(--sf-green-98)" title="--sf-green-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-95)" title="--sf-green-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-90)" title="--sf-green-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-85)" title="--sf-green-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-80)" title="--sf-green-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-70)" title="--sf-green-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-60)" title="--sf-green-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-50)" title="--sf-green-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-40)" title="--sf-green-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-35)" title="--sf-green-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-30)" title="--sf-green-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-25)" title="--sf-green-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-20)" title="--sf-green-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-15)" title="--sf-green-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-10)" title="--sf-green-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-5)" title="--sf-green-5"></span>
    <code>teal</code><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-98)" title="--sf-teal-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-95)" title="--sf-teal-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-90)" title="--sf-teal-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-85)" title="--sf-teal-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-80)" title="--sf-teal-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-70)" title="--sf-teal-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-60)" title="--sf-teal-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-50)" title="--sf-teal-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-40)" title="--sf-teal-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-35)" title="--sf-teal-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-30)" title="--sf-teal-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-25)" title="--sf-teal-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-20)" title="--sf-teal-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-15)" title="--sf-teal-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-10)" title="--sf-teal-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-5)" title="--sf-teal-5"></span>
    <code>cyan</code><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-98)" title="--sf-cyan-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-95)" title="--sf-cyan-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-90)" title="--sf-cyan-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-85)" title="--sf-cyan-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-80)" title="--sf-cyan-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-70)" title="--sf-cyan-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-60)" title="--sf-cyan-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-50)" title="--sf-cyan-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-40)" title="--sf-cyan-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-35)" title="--sf-cyan-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-30)" title="--sf-cyan-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-25)" title="--sf-cyan-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-20)" title="--sf-cyan-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-15)" title="--sf-cyan-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-10)" title="--sf-cyan-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-5)" title="--sf-cyan-5"></span>
    <code>sky</code><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-98)" title="--sf-sky-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-95)" title="--sf-sky-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-90)" title="--sf-sky-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-85)" title="--sf-sky-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-80)" title="--sf-sky-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-70)" title="--sf-sky-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-60)" title="--sf-sky-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-50)" title="--sf-sky-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-40)" title="--sf-sky-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-35)" title="--sf-sky-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-30)" title="--sf-sky-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-25)" title="--sf-sky-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-20)" title="--sf-sky-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-15)" title="--sf-sky-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-10)" title="--sf-sky-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-5)" title="--sf-sky-5"></span>
    <code>blue</code><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-98)" title="--sf-blue-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-95)" title="--sf-blue-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-90)" title="--sf-blue-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-85)" title="--sf-blue-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-70)" title="--sf-blue-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-60)" title="--sf-blue-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-50)" title="--sf-blue-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-35)" title="--sf-blue-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-30)" title="--sf-blue-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-25)" title="--sf-blue-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-20)" title="--sf-blue-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-15)" title="--sf-blue-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-10)" title="--sf-blue-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-5)" title="--sf-blue-5"></span>
    <code>indigo</code><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-98)" title="--sf-indigo-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-95)" title="--sf-indigo-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-90)" title="--sf-indigo-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-85)" title="--sf-indigo-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-80)" title="--sf-indigo-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-70)" title="--sf-indigo-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-60)" title="--sf-indigo-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-50)" title="--sf-indigo-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-40)" title="--sf-indigo-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-35)" title="--sf-indigo-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-30)" title="--sf-indigo-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-25)" title="--sf-indigo-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-20)" title="--sf-indigo-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-15)" title="--sf-indigo-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-10)" title="--sf-indigo-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-5)" title="--sf-indigo-5"></span>
    <code>violet</code><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-98)" title="--sf-violet-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-95)" title="--sf-violet-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-90)" title="--sf-violet-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-85)" title="--sf-violet-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-80)" title="--sf-violet-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-70)" title="--sf-violet-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-60)" title="--sf-violet-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-50)" title="--sf-violet-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-40)" title="--sf-violet-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-35)" title="--sf-violet-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-30)" title="--sf-violet-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-25)" title="--sf-violet-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-20)" title="--sf-violet-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-15)" title="--sf-violet-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-10)" title="--sf-violet-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-5)" title="--sf-violet-5"></span>
    <code>purple</code><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-98)" title="--sf-purple-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-95)" title="--sf-purple-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-90)" title="--sf-purple-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-85)" title="--sf-purple-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-80)" title="--sf-purple-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-70)" title="--sf-purple-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-60)" title="--sf-purple-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-50)" title="--sf-purple-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-40)" title="--sf-purple-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-35)" title="--sf-purple-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-30)" title="--sf-purple-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-25)" title="--sf-purple-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-20)" title="--sf-purple-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-15)" title="--sf-purple-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-10)" title="--sf-purple-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-5)" title="--sf-purple-5"></span>
    <code>pink</code><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-98)" title="--sf-pink-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-95)" title="--sf-pink-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-90)" title="--sf-pink-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-85)" title="--sf-pink-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-80)" title="--sf-pink-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-70)" title="--sf-pink-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-60)" title="--sf-pink-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-50)" title="--sf-pink-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-40)" title="--sf-pink-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-35)" title="--sf-pink-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-30)" title="--sf-pink-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-25)" title="--sf-pink-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-20)" title="--sf-pink-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-15)" title="--sf-pink-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-10)" title="--sf-pink-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-5)" title="--sf-pink-5"></span>
    <code>brown</code><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-98)" title="--sf-brown-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-95)" title="--sf-brown-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-90)" title="--sf-brown-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-85)" title="--sf-brown-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-80)" title="--sf-brown-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-70)" title="--sf-brown-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-60)" title="--sf-brown-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-50)" title="--sf-brown-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-40)" title="--sf-brown-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-35)" title="--sf-brown-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-30)" title="--sf-brown-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-25)" title="--sf-brown-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-20)" title="--sf-brown-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-15)" title="--sf-brown-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-10)" title="--sf-brown-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-5)" title="--sf-brown-5"></span>
    <code>gray</code><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-98)" title="--sf-gray-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-95)" title="--sf-gray-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-90)" title="--sf-gray-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-85)" title="--sf-gray-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-80)" title="--sf-gray-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-70)" title="--sf-gray-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-60)" title="--sf-gray-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-50)" title="--sf-gray-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-40)" title="--sf-gray-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-35)" title="--sf-gray-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-30)" title="--sf-gray-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-25)" title="--sf-gray-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-20)" title="--sf-gray-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-15)" title="--sf-gray-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-10)" title="--sf-gray-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-5)" title="--sf-gray-5"></span>
</div>
```
```css
.sf-doc-palette-grid {
  display: grid;
  grid-template-columns: minmax(3.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}

.sf-doc-palette-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}

.sf-doc-palette-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-palette-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

### 固定パレットで状態を表す

状態の役割（`--sf-error`、`--sf-warning`、`--sf-success`、`--sf-info` と、それぞれの `-container`、`on-…`）は固定パレットの色調に対応します。たとえばプリミティブ `--sf-error-40` は `var(--sf-red-40)` を参照します。状態色と背景には、アクセントと同じトーンを使います。テキストと不透明な塗りはライトテーマでトーン40、ダークテーマで80です。背景の `-container` はトーン50に、ライトテーマでは12%、ダークテーマでは24%の不透明度を適用します。以下の行では、左の役割の色が右のトーンと一致します。テーマを切り替えて確かめてください。

:::example {label="ステータスとそのトーン"}
```html
<div class="sf-doc-status-grid">
  <span class="sf-doc-status-head">役割</span>
  <span class="sf-doc-status-head">色調</span>
  <span class="sf-doc-status-head">色の役割、トーン 40 と 80、サブレイヤー</span>

  <code>error</code>
  <code>red</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-error)" title="--sf-error"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-40)" title="--sf-red-40（ライトテーマ）"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-80)" title="--sf-red-80（ダークテーマ）"></span><span class="sf-doc-status-chip" style="background: var(--sf-error-container); color: var(--sf-on-error-container)">エラー</span></span>

  <code>warning</code>
  <code>amber</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-warning)" title="--sf-warning"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40（ライトテーマ）"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80（ダークテーマ）"></span><span class="sf-doc-status-chip" style="background: var(--sf-warning-container); color: var(--sf-on-warning-container)">警告</span></span>

  <code>success</code>
  <code>green</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-success)" title="--sf-success"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-40)" title="--sf-green-40（ライトテーマ）"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-80)" title="--sf-green-80（ダークテーマ）"></span><span class="sf-doc-status-chip" style="background: var(--sf-success-container); color: var(--sf-on-success-container)">成功</span></span>

  <code>info</code>
  <code>blue</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-info)" title="--sf-info"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40（ライトテーマ）"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80（ダークテーマ）"></span><span class="sf-doc-status-chip" style="background: var(--sf-info-container); color: var(--sf-on-info-container)">情報</span></span>
</div>
```
```css
.sf-doc-status-grid {
  display: grid;
  grid-template-columns: max-content max-content minmax(0, 1fr);
  gap: var(--sf-space-1\/2) var(--sf-space-1);
  align-items: center;
}

.sf-doc-status-head,
.sf-doc-status-note {
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-status-note {
  display: block;
  max-inline-size: var(--sf-e4);
}

.sf-doc-status-tones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sf-space-1\/4);
}

.sf-doc-status-swatch {
  inline-size: var(--sf-space-3);
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}

.sf-doc-status-chip {
  margin-inline-start: var(--sf-space-1\/2);
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
}
```
:::

1行目のサンプルは役割、2つ目と3つ目は40と80トーン：ライトテーマでは役割は2つ目と一致し、ダークテーマでは3つ目と一致します。情報は `blue` から取得します。

インターフェイスのスタイルにプリミティブは存在しません。色が必要なコンポーネントには、トーン名をもつ名前を付与します。クラス `sf-hue-{名前}` は、静的トーン（および `primary`、`secondary`、`tertiary`）を要素に割り当て、その要素に `--sf-hue`、`--sf-on-hue`、`--sf-hue-container` の役割（ `-hover` および `-active`、`--sf-on-hue-container`、`--sf-on-hue-container-graphic`、`--sf-hue-outline`）を付与します。明暗のテーマに応じて、たとえばアバターの初期文字 [ここ](/ja/smart/content/avatar/) がこのように色付けされます。テーマを切り替えます：以下のパネルは自動的にトーンを変更します。

:::example {label="色の役割"}
```html
<div class="sf-doc-hue-grid">
    <span class="sf-hue-red sf-doc-hue-chip">red</span>
    <span class="sf-hue-orange sf-doc-hue-chip">orange</span>
    <span class="sf-hue-amber sf-doc-hue-chip">amber</span>
    <span class="sf-hue-yellow sf-doc-hue-chip">yellow</span>
    <span class="sf-hue-lime sf-doc-hue-chip">lime</span>
    <span class="sf-hue-green sf-doc-hue-chip">green</span>
    <span class="sf-hue-teal sf-doc-hue-chip">teal</span>
    <span class="sf-hue-cyan sf-doc-hue-chip">cyan</span>
    <span class="sf-hue-sky sf-doc-hue-chip">sky</span>
    <span class="sf-hue-blue sf-doc-hue-chip">blue</span>
    <span class="sf-hue-indigo sf-doc-hue-chip">indigo</span>
    <span class="sf-hue-violet sf-doc-hue-chip">violet</span>
    <span class="sf-hue-purple sf-doc-hue-chip">purple</span>
    <span class="sf-hue-pink sf-doc-hue-chip">pink</span>
    <span class="sf-hue-brown sf-doc-hue-chip">brown</span>
    <span class="sf-hue-gray sf-doc-hue-chip">gray</span>
</div>
```
```css
.sf-doc-hue-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sf-space-1\/2);
}

.sf-doc-hue-chip {
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
  background: var(--sf-hue-container);
  color: var(--sf-on-hue-container);
}
```
:::

## テーマによらないプリミティブ

プリミティブ — ただの色です。 `--sf-primary-40` シンプルな色で、明るいテーマと暗いテーマにおいては同じです。テーマは、役割（[色の役割](/ja/guide/colour/colour-roles/)）にのみ考慮されます。その役割が、明るいテーマでは40トーン、暗いテーマでは80トーンをメインアクセントとして定義します。

したがって、インターフェイスのスタイルにおけるプリミティブはほとんど間違いです：色で `--sf-primary-40` を塗った要素は、暗いテーマではほぼ黒い背景に対して暗い青に見えるでしょう。

## トーン、不透明度、役割

色の役割は3つのソースから色を取得します：

- 各パレットの**16段階のトーン**と白・黒は、テキスト、線、不透明な塗りに使います。
- **十一段の透過性 [プロージャ](/ja/guide/colour/transparency/)** 3つのファミリーに分類：状態 4, 8, 12；塗りつぶし 12–32；ストライプ 48, 64, 80 — ホバー、選択、クリック、パレットおよびライン用
- **トーン [静的パレット](#固定パレット)** — タイムの影響を受けない色のためのもの。

フレームワークは他のトーンを追加しません：中立的なパレットはテーマのトーンから色を取得します。`gray` は純粋なグレー、`brown` は温かみのあるぼやけた色です。

### 役割ごとのトーン

| 役割 | 明るいテーマ | ダークテーマ |
|:---|:---|:---|
| ページ `--sf-surface-page` | 白 | `neutral-5` |
| 領域 `--sf-surface-area` | `neutral-98` | `neutral-10` |
| カード、上げられた、ポップアップ、ネスト | 白、場所は陰を区別します | `neutral-15`, `neutral-20`, `neutral-25`, `neutral-30` |
| 逆表面 `--sf-surface-inverse` | `neutral-20` | `neutral-90` |
| メインのテキスト `--sf-on-surface` | `neutral-10` | `neutral-90` |
| 補足テキスト `--sf-on-surface-variant` | `neutral-40` | `neutral-60`; フロートして表示される場合 — 70、ネストされた場合 — 80 |
| 強調とステータス：テキストとフルフィルメント | トーン 40 | トーン 80 |
| アクセントへのホバーとクリック | トーン 35 と 30 | トーン 85 および 90 |
| 強調されたテキスト `--sf-on-primary` | 白 | `primary-20` |
| アカセントの背景 `--sf-primary-container` | `primary-50` 12％のとき | `primary-50` 24％のとき |
| ハイライトの背景テキスト `--sf-on-primary-container` | `primary-10` | `primary-90` |
| ナビゲーション、選択、クリック | `neutral-50` 4％、8％、12％のとき | `neutral-90` 4％、8％、12％のとき |
| 線 `--sf-outline` | `neutral-50` 80％のとき | `neutral-90` 48％のとき |
| 細い線 `--sf-outline-variant` | `neutral-50` 24％のとき | `neutral-90` 24％のとき |

標準の背景と本文のコントラスト比は、ライトテーマで17.2:1、ダークテーマで14.7:1です。アクセント色のテキストでは、それぞれ約6.5:1と11:1になります。

### 半透明の背景と操作状態

コントロールの背景、ホバー、選択、押下の各状態には、個別のトーンを割り当てず、半透明色を重ねます。白い背景に `neutral-50` を4、8、12、16、20%の不透明度で重ねると、明度は順に98、96、94、92、91になります。ダークテーマのページに `neutral-90` を8、12、16、20%で重ねると、明度は13、17、21、25になります。

半透明なレイヤーは、配置されている場所に合わせて調整されます。白いカード上では、その場所の色に合わせて「1段階暗め」に、暗いパネル上ではその場所の色に合わせて「1段階暗め」に、カラーヘッド上ではその場所の色に合わせて「1段階暗め」になります。同じレイヤーはどこでも動作します。

### 不透明な色を使う場面

- **テキスト** はのみ連続したトーンを取得します。唯一の半透明な色は、アクセスできない要素に限られます。 `--sf-on-surface-disabled`：これらの要素に対しては、コントラストの要件は適用されません。
- **要素の背後でコンテンツが移動する場合**（表の固定列、アバターやバッジの周囲のリング、画像に重ねる要素など）は、配置先の不透明な背景 `--sf-surface-place` の上に半透明のレイヤーを置きます。新しいトーンを追加する必要はありません。各サーフェスが自分の背景色を定義し、バッジ、アバター、チェックボックス、スイッチ、スライダーがそれを参照します。詳しくは[切り抜きの下に見える背景](/ja/guide/colour/surfaces/#切り抜きの下に見える背景)を参照してください。

## パレットの変更

ブランドカラーを変えるには、[ブランドカラー入力欄](/ja/smart/forms/color/#ブランドカラー)を使うと簡単です。1色からテーマのパレットを生成し、CSSルールを1つ返します（`change` イベントの `detail.css`）。このルールをプロジェクトのCSSに追加してください。生成の仕組みは[1色からパレットを生成する仕組み](#1色からパレットを生成する仕組み)を参照してください。

パレットは手動でも設定できます。プロジェクトのレイヤーでパレットのトーンを上書きしてください（[スタイルを上書きする方法](/ja/guide/colour/cascade-layers/#スタイルを上書きする方法)）。役割は `var()` を通してプリミティブを参照するため、新しい値は両方のテーマに自動的に反映されます。

```css
@layer project {
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }
}
```

例は簡略化されている：2つのトーンがすべての置き換え対象を示しています。

パレットの役割 `primary` は、そのプリミティブ（すべて `core.css` において；プリミティブのコンポーネントは直接読み取らないため、各コンポーネントにまで達する）を読み取る。

| 対象 | プリミティブ |
|:---|:---|
| トーン | `--sf-primary-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| 半透明なトーンの段階 50 | `--sf-primary-50--alfa-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32` |
| 90トーンの半透明段階 | `--sf-primary-90--alfa-4`, `-8`, `-12`, `-24` |

パレットの役割 `info` は段階を少なく読みます

| 対象 | プリミティブ |
|:---|:---|
| トーン | `--sf-info-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| 半透明なトーンの段階 50 | `--sf-info-50--alfa-12`, `-16`, `-20`, `-24`, `-28`, `-32` |

段階 `--sf-info-50--alfa-4`、`-8` および 90 のトーンの半透明段階 `info` は存在しません。

その他のパレットのトーン（`-5`, `-15`, `-25`, `-70`, `-95`, `-98`）は宣言されていますが、役割は読み取られません；完全性のためにそれらを置き換えることができます。

### 1色からパレットを生成する仕組み

Framework のパレットは HCT（Google `material-color-utilities`）の色モデルに基づいて構成されています。パレットにはトーン（`hue`）と飽和度（`chroma`）があります。その16のトーンは、98から5までの明るさをもつものです。テーマと機能のコンストラクター（`SF.ThemePalette`）は、メインカラーのトーンと飽和度をもとに、ルールに基づいてパレットを構築します。

| パレット | 色相 | 彩度 |
|:---|:---|:---|
| `primary` | 色の役割 | 色の満たし度 |
| `secondary` | 色の役割 | 20 |
| `tertiary` | 色の役割 + 60 | 40 |
| `neutral` | 色の役割 | 5 |
| `error` | 25 | 85 |
| `warning` | 60 | 60 |
| `success` | 145 | 65 |
| `info` | 265.1 | 58.6 |

ステータスパレット — `error`、`warning`、`success` および `info` — ステータスパレット（`red`、`amber`、`green`、`blue`）のトーン。その数値は一定です。選択された色は、僅かに `primary`、`secondary`、`tertiary` および `neutral` を動かします。トーンとサツセツは `blue`、それに伴い `info` — HCT における色の固有値 `#005bbe`：トーン 265.1 およびサツセツ 58.5 は、上方向に丸められて 58.6 に。このとき、パレットのトーン 40 は正確に `#005bbe` になります。したがって、どの企業色であっても「情報」は青色に保たれます。これは、カラーギャンレーターによる色の読み取りとは異なります（以下参照）： `primary` のサツセツは `#005bbe` から 85 に引き上げられ、他のトーン `primary` および `info` ではずれが生じ、しかし両者のトーン 40 は `#005bbe` に一致します。

Frameworkの色 `#005bbe` の色相は265、彩度は85です。このルールで配布版と同じプリミティブが得られます。暗い色や明るいブランドカラーのように、ある明度・色相で可能な彩度の上限に達している場合、パレットの彩度は少なくとも85にします。それ以外は元の色の彩度を使います。生成ツールの「詳細設定」または `themeFromHct({hue, chroma})` で、色相と彩度を数値で指定することもできます。

トーンとその半透明ステップを生成するジェネレータは、コアがトーン（`--sf-<パレット>-<トーン>--alfa-<段階>`；リスト — `SF.ThemePalette.THEME_ALPHA`）から出力します。テーマはトーンと半透明ステップ、そして塗りつぶし `*-container`、ホバーおよび選択の背景は新しい色に従います。フレームワークは色を返し、各半透明ステップを供給します。

### パレットの生成方法

パレットはHCTモデルを扱う別のツールで構築できます。たとえば、パッケージ `@material/material-color-utilities` のクラス `TonalPalette`（`TonalPalette.fromHueAndChroma(hue, chroma).tone(40)` は40のトーンを提供）を使って、次の順序で構成できます。

1. ブランドカラーのトーン（hue）と彩度（chroma）を取得します。
2. それらから十六つのトーンを取得します：98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5。HCT のトーンは、プリミティブの名前と同じ明るさです。
3. 各半透明な段階に対して、役割が読み取るたびに、トーンの16進数値の後に透過度のバイトを追加してください：`round(段階 × 255 / 100)` を16進数で。たとえば、トーン50 `#0073ed` で12％では `#0073ed1f`（31 = `1f`）、4％では `#0073ed0a`。
4. 役割（パア）のコントラストを確認してください。

### 新しいパレットのコントラスト

色の役割はパレットから同じトーンを採用するため、新しいトーンはデフォルトのパレットのトーンと同じペアを保持しなければなりません。アクセントパレット（例：`primary`）の場合：

| 組み合わせ | テーマ | 基準値 |
|:---|:---|:---|
| 白（`--sf-on-primary`）トーン40（`--sf-primary`） | ライトテーマ | 4,5 : 1 |
| トーン40（アクセントテキスト）に白（`--sf-surface-page`） | ライトテーマ | 4,5 : 1 |
| トーン 20（`--sf-on-primary`）にトーン 80（`--sf-primary`） | ダークテーマ | 4,5 : 1 |
| トーン 80（アクセントテキスト）に `--sf-neutral-5`（`--sf-surface-page`） | ダークテーマ | 4,5 : 1 |
| トーン 50（フォーカスリング、色付き境界線）を白上に | ライトテーマ | 3 : 1 |

標準の配布版では、これらの組み合わせに次の値が割り当てられます。

| プリミティブ | 値 |
|:---|:---|
| `--sf-white`（明るいテーマのサーフェス） | `#ffffff` |
| `--sf-neutral-5`（暗いテーマのサーフェス） | `#0f1115` |
| `--sf-primary-20` | `#002f67` |
| `--sf-primary-40` | `#005bbe` |
| `--sf-primary-50` | `#0073ed` |
| `--sf-primary-80` | `#acc7ff` |

既定のパレットでは、トーン40上の白は約6.5:1、トーン80上のトーン20は約7.7:1、`--sf-neutral-5` 上のトーン80は約11:1です。条件を満たさない場合は、役割の割り当てを保ったままパレットのトーンを調整します。たとえばトーン40を暗くするか、トーン80を明るくします。基準値は[コントラスト](/ja/guide/colour/contrast/)を参照してください。

コントラストのコンtrakts（`control-boundary`, `elevation-text` など）は、Frameworkのソースコードのテストであり、配布には含まれません。プロジェクトのパレットは、WCAGに従った任意のコントラスト測定器で、同じペアに対して検証されます。

### 変更時のルール

- すべてのこのパレットが依存するトーンおよび半透明ステップを**再定義**してください。そうでなければ、一部のロールは元の色を維持します。
- 個々のトーンを手作業で選ぶより、HCTモデルでパレット全体を生成することを推奨します。
- パレットは独立しています。`info` は静的パレットのトーンとそのプリミティブ（`--sf-info-*` はそのトーンを指します）をもつものであり、`primary` から派生したものではありません。`primary` の変更はこれに影響を与えません。`secondary` および `tertiary` についても同様です。情報色がブランド色に従う必要がある場合は、パレット `info` を再定義してください。

## 関連項目

- [色の役割](/ja/guide/colour/colour-roles/) — プリミティブを参照する役割
- [不透明度](/ja/guide/colour/transparency/) — 不透明度のスケール
- [コントラスト](/ja/guide/colour/contrast/) — コントラストの基準値
- [プロジェクト独自のテーマ](/ja/guide/colour/themes/#プロジェクト独自のテーマ) — プロジェクトのCSSで使用する役割とプリミティブ
