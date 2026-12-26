---
title: "색상 프리미티브와 팔레트"
description: "SIMAI Framework의 색상 팔레트와 명도 단계, 반투명 프리미티브를 읽고 브랜드 색상을 바꿀 때 대비를 확인하는 방법입니다."
---

# 색상 프리미티브와 팔레트

색상 프리미티브는 Framework 팔레트의 실제 색상값입니다. 모든 색상 역할은 여기에서 값을 가져옵니다. 브랜드 색상을 변경할 때 프리미티브를 바꾸면 역할과 컴포넌트에 새 값이 반영됩니다.

## 팔레트와 톤

**팔레트**는 한 색상을 가장 밝은 톤부터 가장 어두운 톤까지 배열한 집합입니다. Framework에는 여덟 가지 이름의 팔레트가 있습니다.

| 그룹 | 팔레트 |
|:---|:---|
| 중립색 | `neutral` |
| 강조색 | `primary`, `secondary`, `tertiary` |
| 상태색 | `info`, `success`, `warning`, `error`. 각각 [고정 팔레트의 색상](#고정-팔레트와-상태색)에 연결됩니다. |

톤 구분이 없는 기본색은 `--sf-white`, `--sf-black`, `--sf-transparent` 세 가지입니다.

테마에 따라 달라지지 않는 16가지 색상은 [고정 팔레트](#고정-팔레트)에 설명되어 있습니다.

각 팔레트에는 **98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5**의 16개 톤이 있습니다. **톤**은 지각 명도를 나타냅니다. 98은 흰색에 가깝고 5는 검정에 가깝습니다. 톤 100과 0에 해당하는 자리에는 흰색과 검정을 사용합니다.

다음 예는 여덟 개 팔레트의 16개 톤을 보여 줍니다. 색상 견본에 포인터를 올리면 프리미티브 이름이 표시됩니다.

:::example {label="팔레트와 톤"}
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

단계 간격은 일정하지 않습니다. 밝은 배경과 어두운 텍스트에는 작은 차이도 중요하므로 양 끝에서는 주로 5단위로 나눕니다. 상대적으로 덜 쓰이는 중간 톤은 10단위로 나눕니다.

팔레트는 HCT(색상각, 채도, 톤) 모델을 사용합니다. 팔레트가 달라도 같은 톤 번호는 같은 지각 명도를 나타냅니다. 따라서 `--sf-primary-40`과 `--sf-error-40`은 비슷한 밝기로 보이고, 흰색 위에 톤 40을 놓았을 때 대비도 비슷합니다.

각 상태 팔레트는 [고정 팔레트 색상의 별칭](#고정-팔레트와-상태색)입니다. 브랜드 색상이 빨강으로 바뀌어도 정보 안내가 위험을 나타내는 빨강으로 바뀌지 않습니다.

특정 릴리스의 프리미티브 값은 배포본의 `distr/core/css/core.css`에서 확인하세요. [전체 토큰 목록](/ko/guide/colour/all-tokens/)에는 역할과 나머지 토큰이 수록되며 프리미티브는 별도로 다룹니다.

## 프리미티브 이름 규칙

```text
--sf-{palette}-{tone}                불투명 색상
--sf-{palette}-{tone}--alfa-{step}   같은 색상을 불투명도 {step}%로 적용
--sf-{white|black}--alfa-{step}      반투명 흰색 또는 검정
```

예를 들어 `--sf-primary-40`, `--sf-neutral-95`, `--sf-primary-50--alfa-12`, `--sf-black--alfa-8`이 있습니다.

불투명도 단계는 [공통 척도](/ko/guide/colour/transparency/)의 백분율 정수입니다. 0과 1 사이의 소수를 토큰 이름에 쓰지 않습니다. 반투명 프리미티브는 미리 계산한 값을 제공하므로 브라우저에서 별도로 계산할 필요가 없습니다. 불투명도를 가장 가까운 바이트 값으로 반올림하면 12%는 255분의 31입니다. 소스의 8자리 HEX 값 `#0073ed1f`는 기본 팔레트 톤 50의 불투명도 12%를 뜻합니다. 배포본의 `core.css`에서는 같은 색이 `rgba(0,115,237,0.12157)`로 표현됩니다.

반투명 단계는 실제로 사용되는 톤에만 있습니다. 주로 **50**(밝은 테마의 채움과 상태 레이어)과 **90**(어두운 테마의 상태 레이어)을 사용합니다. Framework 어디에서도 사용하지 않는 반투명 프리미티브는 `alpha-scale` 계약 검사를 통과하지 못합니다.

## 고정 팔레트

여덟 가지 테마 팔레트 이름 외에 16개의 고정 색상이 있습니다(결정 C17). `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray`입니다. 각 색상에는 16개 톤과 반투명 단계가 있습니다. 예를 들어 `--sf-green-50`과 `--sf-green-50--alfa-12`입니다. 브랜드 색상을 변경해도 이 값들은 유지됩니다. 각 상태색은 이 고정 색상 중 하나를 사용합니다.

:::example {label="고정 색상"}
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

### 고정 팔레트와 상태색

상태 역할(`--sf-error`, `--sf-warning`, `--sf-success`, `--sf-info` 및 각각의 `-container`, `on-…`)은 고정 색상을 바탕으로 합니다. 예를 들어 `--sf-error-40`은 `var(--sf-red-40)`을 참조합니다. 강조색과 마찬가지로 텍스트와 불투명 채움은 밝은 테마에서 톤 40, 어두운 테마에서 톤 80을 사용합니다. `-container` 바탕은 톤 50을 밝은 테마에서 12%, 어두운 테마에서 24%의 불투명도로 사용합니다. 아래 표에서 테마를 바꿔 역할과 해당 색상의 견본을 비교해 보세요.

:::example {label="상태별 색상"}
```html
<div class="sf-doc-status-grid">
  <span class="sf-doc-status-head">역할</span>
  <span class="sf-doc-status-head">색상</span>
  <span class="sf-doc-status-head">역할, 톤 40과 80, 바탕</span>

  <code>error</code>
  <code>red</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-error)" title="--sf-error"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-40)" title="--sf-red-40, 밝은 테마"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-80)" title="--sf-red-80, 어두운 테마"></span><span class="sf-doc-status-chip" style="background: var(--sf-error-container); color: var(--sf-on-error-container)">오류</span></span>

  <code>warning</code>
  <code>amber</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-warning)" title="--sf-warning"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40, 밝은 테마"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80, 어두운 테마"></span><span class="sf-doc-status-chip" style="background: var(--sf-warning-container); color: var(--sf-on-warning-container)">주의</span></span>

  <code>success</code>
  <code>green</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-success)" title="--sf-success"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-40)" title="--sf-green-40, 밝은 테마"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-80)" title="--sf-green-80, 어두운 테마"></span><span class="sf-doc-status-chip" style="background: var(--sf-success-container); color: var(--sf-on-success-container)">성공</span></span>

  <code>info</code>
  <code>blue</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-info)" title="--sf-info"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40, 밝은 테마"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80, 어두운 테마"></span><span class="sf-doc-status-chip" style="background: var(--sf-info-container); color: var(--sf-on-info-container)">정보</span></span>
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

각 행의 첫 번째 견본은 역할 자체이고, 두 번째와 세 번째 견본은 각각 톤 40과 80입니다. 밝은 테마에서는 첫 번째가 두 번째와, 어두운 테마에서는 세 번째와 일치합니다. 정보 상태는 `blue`를 사용합니다.

UI 스타일에 프리미티브를 직접 쓰는 대신 컴포넌트에 색상 이름을 지정할 수 있습니다. `sf-hue-{name}` 클래스는 모든 고정 색상과 `primary`, `secondary`, `tertiary`를 지원합니다. 이 클래스는 두 테마에 맞게 `--sf-hue`, `--sf-on-hue`, `--sf-hue-container`(및 `-hover`, `-active`), `--sf-on-hue-container`, `--sf-on-hue-container-graphic`, `--sf-hue-outline`을 설정합니다. [아바타](/ko/smart/content/avatar/)의 이니셜이 그 예입니다. 테마를 바꾸면 다음 예제의 각 배경이 알맞은 톤으로 바뀝니다.

:::example {label="색상별 역할"}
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

## 테마에 따라 바뀌지 않는 프리미티브

`--sf-primary-40`은 밝은 테마와 어두운 테마에서 같은 색입니다. 테마를 반영하는 것은 [색상 역할](/ko/guide/colour/colour-roles/)입니다. 기본 강조색 역할은 밝은 테마에서 톤 40을, 어두운 테마에서 톤 80을 선택합니다.

UI 스타일에 프리미티브를 직접 지정하면 테마 전환에 대응하기 어렵습니다. 예를 들어 `--sf-primary-40`으로 칠한 요소는 어두운 테마에서도 거의 검은 배경 위에 짙은 파랑으로 남습니다.

## 톤과 투명도, 색상 역할

역할의 색상은 다음 세 곳에서 가져옵니다.

- 각 팔레트의 **16개 톤**과 흰색, 검정은 텍스트, 선, 불투명 채움에 사용합니다.
- **11단계 [투명도 척도](/ko/guide/colour/transparency/)**에는 상태(4, 8, 12), 채움(12~32), 선(48, 64, 80)의 세 계열이 있습니다. 호버, 선택, 누름, 바탕, 선에 사용합니다.
- **[고정 팔레트의 색상](#고정-팔레트)**은 테마와 무관하게 유지해야 할 색에 사용합니다.

별도 톤을 더할 필요는 없습니다. 중립 팔레트는 테마의 색조를 따르며, 순수한 회색에는 `gray`, 따뜻하고 차분한 색에는 `brown`을 사용할 수 있습니다.

### 역할별 톤

| 역할 | 밝은 테마 | 어두운 테마 |
|:---|:---|:---|
| 페이지 `--sf-surface-page` | 흰색 | `neutral-5` |
| 보조 영역 `--sf-surface-area` | `neutral-98` | `neutral-10` |
| 카드, 떠오른 표면, 팝업, 중첩 팝업 | 흰색. 그림자로 구분 | 각각 `neutral-15`, `neutral-20`, `neutral-25`, `neutral-30` |
| 반전 표면 `--sf-surface-inverse` | `neutral-20` | `neutral-90` |
| 본문 텍스트 `--sf-on-surface` | `neutral-10` | `neutral-90` |
| 보조 텍스트 `--sf-on-surface-variant` | `neutral-40` | `neutral-60`. 떠오른 표면과 팝업은 70, 중첩 팝업은 80 |
| 강조색과 상태색의 텍스트·채움 | 톤 40 | 톤 80 |
| 강조색 호버 및 누름 | 톤 35, 30 | 톤 85, 90 |
| 강조색 위의 텍스트 `--sf-on-primary` | 흰색 | `primary-20` |
| 강조색 바탕 `--sf-primary-container` | `primary-50`, 12% | `primary-50`, 24% |
| 강조색 바탕 위의 텍스트 `--sf-on-primary-container` | `primary-10` | `primary-90` |
| 호버, 선택, 누름 | `neutral-50`, 4%, 8%, 12% | `neutral-90`, 4%, 8%, 12% |
| 경계선 `--sf-outline` | `neutral-50`, 80% | `neutral-90`, 48% |
| 옅은 경계선 `--sf-outline-variant` | `neutral-50`, 24% | `neutral-90`, 24% |

기본 배경 위 본문 텍스트의 대비는 밝은 테마에서 17.2:1, 어두운 테마에서 14.7:1입니다. 강조색 텍스트는 각각 약 6.5:1과 11:1입니다.

### 반투명 바탕과 상태

바탕과 호버, 선택, 누름에는 별도 톤을 만들지 않고 반투명 색상을 사용합니다. 흰색 위에 `neutral-50`을 불투명도 4%, 8%, 12%, 16%, 20%로 적용하면 명도는 각각 98, 96, 94, 92, 91입니다. 어두운 테마의 페이지 위에 `neutral-90`을 8%, 12%, 16%, 20%로 적용하면 각각 13, 17, 21, 25입니다.

반투명 레이어에는 아래 표면의 색이 비칩니다. 같은 레이어를 흰 카드나 어두운 패널, 유색 헤더 위에 놓아도 각각의 바탕을 기준으로 한 단계 차이가 보입니다.

### 불투명 색상이 필요한 곳

- **텍스트**에는 불투명 톤을 사용합니다. 비활성 요소의 `--sf-on-surface-disabled`만 반투명 텍스트를 사용하며 이 요소에는 텍스트 대비 요건이 적용되지 않습니다.
- **요소 아래로 콘텐츠가 움직이는 곳**에서는 반투명 레이어 밑에 불투명한 표면색 `--sf-surface-place`를 놓습니다. 고정된 표 열, 아바타나 배지 주위의 링, 이미지 위의 요소가 그 예입니다. 불투명 표면이 자신의 색을 선언하면 배지, 아바타, 체크박스, 스위치, 슬라이더가 이를 참조합니다. [표면색으로 틈 만들기](/ko/guide/colour/surfaces/#표면색으로-틈-만들기)

## 팔레트 교체

[브랜드 색상 입력란](/ko/smart/forms/color/#브랜드-색)에 색상 하나를 입력하면 테마 팔레트를 생성할 수 있습니다. `change` 이벤트의 `detail.css`로 반환된 CSS 규칙을 프로젝트 스타일시트에 추가하세요. 계산 방법은 [한 색상으로 팔레트 생성하기](#한-색상으로-팔레트-생성하기)에 설명되어 있습니다.

직접 설정하려면 프로젝트 레이어에서 팔레트 톤을 재정의하세요. [Framework 값 재정의](/ko/guide/colour/cascade-layers/#framework-값-재정의) 역할은 `var()`로 프리미티브를 참조하므로 두 테마가 새 값을 자동으로 사용합니다.

```css
@layer project {
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }
}
```

예제에는 교체할 톤 중 두 개만 표시했습니다.

`primary` 역할에서 참조하는 프리미티브는 다음과 같습니다. 모두 `core.css`에 있습니다. 컴포넌트는 역할을 통해 값을 받으므로 팔레트를 교체하면 모든 컴포넌트에 반영됩니다.

| 종류 | 프리미티브 |
|:---|:---|
| 톤 | `--sf-primary-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| 반투명 단계: 톤 50 | `--sf-primary-50--alfa-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32` |
| 반투명 단계: 톤 90 | `--sf-primary-90--alfa-4`, `-8`, `-12`, `-24` |

`info` 역할은 다음과 같이 더 적은 단계를 사용합니다.

| 종류 | 프리미티브 |
|:---|:---|
| 톤 | `--sf-info-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| 반투명 단계: 톤 50 | `--sf-info-50--alfa-12`, `-16`, `-20`, `-24`, `-28`, `-32` |

`info`에는 `--sf-info-50--alfa-4`, `-8` 및 톤 90의 반투명 단계가 없습니다.

나머지 톤(`-5`, `-15`, `-25`, `-70`, `-95`, `-98`)은 선언되지만 역할에서 참조하지 않습니다. 팔레트 전체에 일관성을 주려면 이 톤들도 교체할 수 있습니다.

### 한 색상으로 팔레트 생성하기

Framework 팔레트는 Google의 `material-color-utilities`에서 사용하는 HCT 모델을 기반으로 합니다. 팔레트의 색상각(`hue`)과 채도(`chroma`)를 정한 뒤 명도에 해당하는 16개 톤을 98에서 5까지 생성합니다. 테마 생성기와 `SF.ThemePalette`는 기본색에서 얻은 색상각과 채도를 다음과 같이 사용합니다.

| 팔레트 | 색상각 | 채도 |
|:---|:---|:---|
| `primary` | 기본색의 색상각 | 기본색의 채도 |
| `secondary` | 기본색의 색상각 | 20 |
| `tertiary` | 기본색의 색상각 + 60 | 40 |
| `neutral` | 기본색의 색상각 | 5 |
| `error` | 25 | 85 |
| `warning` | 60 | 60 |
| `success` | 145 | 65 |
| `info` | 265.1 | 58.6 |

상태 팔레트 `error`, `warning`, `success`, `info`는 고정 색상 `red`, `amber`, `green`, `blue`에서 값을 얻습니다. 선택한 브랜드 색상이 바꾸는 팔레트는 `primary`, `secondary`, `tertiary`, `neutral`입니다. `blue`와 `info`는 `#005bbe`의 HCT 색상각 265.1과 채도 약 58.5를 기준으로 합니다. 채도를 58.6으로 올리면 톤 40이 정확히 `#005bbe`가 됩니다. 정보 색상은 브랜드와 무관하게 파랑으로 유지됩니다. 반면 생성기가 같은 HEX 값을 `primary`로 읽으면 채도를 85로 올립니다. 따라서 두 팔레트의 톤 40은 같아도 나머지 톤은 다를 수 있습니다.

생성기는 Framework 색상 `#005bbe`를 색상각 265, 채도 85로 해석합니다. 이 값으로 배포본과 같은 프리미티브가 생성됩니다. 짙거나 옅은 브랜드 색상처럼 해당 명도와 색상각에서 이미 최대한 선명한 색이라면 팔레트 채도를 최소 85로 설정합니다. 그 밖에는 입력 색상 자체의 채도를 사용합니다. 생성기의 세부 설정이나 `themeFromHct({hue, chroma})`로 두 값을 직접 지정할 수도 있습니다.

생성기는 톤뿐 아니라 코어가 해당 톤에서 파생하는 반투명 단계(`--sf-<palette>-<tone>--alfa-<step>`)도 출력합니다. 단계 목록은 `SF.ThemePalette.THEME_ALPHA`에 있습니다. 따라서 `*-container` 채움, 호버, 선택 배경 모두 새 색상을 따릅니다. Framework 기본색을 입력하면 배포본의 반투명 단계까지 재현됩니다.

### 팔레트 직접 만들기

HCT를 지원하는 다른 도구를 사용해도 됩니다. 예를 들어 `@material/material-color-utilities`의 `TonalPalette.fromHueAndChroma(hue, chroma).tone(40)`은 톤 40을 돌려줍니다. 다음 순서로 팔레트를 구성하세요.

1. 브랜드 색상의 색상각(hue)과 채도(chroma)를 구합니다.
2. 이 값으로 톤 98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5를 생성합니다. HCT에서 톤은 프리미티브 이름에 쓰이는 명도입니다.
3. 역할이 사용하는 각 반투명 단계에 대해 HEX 색상 뒤에 불투명도 바이트를 붙입니다. 단계에 255를 곱하고 100으로 나눈 뒤 반올림해 16진수로 표기합니다. 톤 50이 `#0073ed`라면 12%는 `#0073ed1f`(31은 16진수로 `1f`), 4%는 `#0073ed0a`입니다.
4. 다음 절의 역할 조합을 사용해 대비를 검사합니다.

### 새 팔레트의 대비

역할이 참조하는 톤 번호는 바뀌지 않습니다. 새 팔레트도 기본 팔레트와 같은 조합에서 대비 기준을 충족해야 합니다. 다음은 강조색 `primary`의 예입니다.

| 조합 | 테마 | 최소 대비 |
|:---|:---|:---|
| 톤 40(`--sf-primary`) 위의 흰색(`--sf-on-primary`) | 밝음 | 4.5:1 |
| 흰색(`--sf-surface-page`) 위의 톤 40 강조 텍스트 | 밝음 | 4.5:1 |
| 톤 80(`--sf-primary`) 위의 톤 20(`--sf-on-primary`) | 어두움 | 4.5:1 |
| `--sf-neutral-5`(`--sf-surface-page`) 위의 톤 80 강조 텍스트 | 어두움 | 4.5:1 |
| 흰색 위의 톤 50(포커스 링, 유색 경계선) | 밝음 | 3:1 |

기본 배포본에서 이 조합에 사용하는 값은 다음과 같습니다.

| 프리미티브 | 값 |
|:---|:---|
| `--sf-white` (밝은 테마 표면) | `#ffffff` |
| `--sf-neutral-5` (어두운 테마 표면) | `#0f1115` |
| `--sf-primary-20` | `#002f67` |
| `--sf-primary-40` | `#005bbe` |
| `--sf-primary-50` | `#0073ed` |
| `--sf-primary-80` | `#acc7ff` |

기본 팔레트에서는 흰색과 톤 40의 대비가 약 6.5:1, 톤 20과 80은 약 7.7:1, 톤 80과 `--sf-neutral-5`는 약 11:1입니다. 기준에 미달하면 팔레트의 톤 40을 더 어둡게 하거나 톤 80을 더 밝게 조정합니다. [대비 기준](/ko/guide/colour/contrast/)을 참고하세요.

`control-boundary`, `elevation-text` 등 대비 계약은 Framework 소스에 포함된 테스트입니다. 배포본을 사용하는 프로젝트에서는 WCAG 대비 측정 도구로 같은 색상 조합을 검사하세요.

### 교체 시 주의할 점

- 해당 팔레트의 역할이 참조하는 **모든 톤과 반투명 단계**를 재정의하세요. 일부만 바꾸면 기존 색이 남습니다.
- 톤을 하나씩 눈대중으로 고르는 대신 HCT로 전체 팔레트를 생성하는 편이 좋습니다.
- 각 팔레트는 독립적입니다. `--sf-info-*`는 고정 팔레트의 톤을 참조하므로 `primary`를 변경해도 `info`는 그대로입니다. `secondary`와 `tertiary`도 개별적으로 변경할 수 있습니다. 정보 안내에 브랜드 색을 사용하려면 `info` 팔레트도 명시적으로 재정의하세요.

## 관련 문서

- [색상 역할](/ko/guide/colour/colour-roles/) — 프리미티브를 참조하는 역할
- [투명도](/ko/guide/colour/transparency/) — 불투명도 단계
- [대비](/ko/guide/colour/contrast/) — 대비 기준
- [프로젝트 테마 만들기](/ko/guide/colour/themes/#프로젝트-테마-만들기) — 프로젝트 CSS에서 역할과 프리미티브 설정
