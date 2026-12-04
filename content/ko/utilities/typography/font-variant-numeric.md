---
title: "숫자 글리프"
description: "고정폭 숫자, 분수, 빗금 있는 0 등 글꼴이 제공하는 숫자 모양을 적용합니다."
---

# 숫자 글리프

`num-*` 클래스는 숫자용 OpenType 기능을 켭니다. 표와 카운터에서 자릿수를 맞추려면 `num-tabular`를 사용하세요. 나머지 옵션은 분수, 서수, 코드 표기 등에 사용합니다.

## 예제

### 글리프 종류

각 예제 위에 클래스를 표시했습니다. 글꼴이 해당 기능을 지원하는 경우에만 모양이 달라집니다.

:::example {id="utilities/typography/font-variant-numeric" label="숫자 형태"}
:::

### 가변폭 및 고정폭 숫자

`num-tabular`는 모든 숫자의 너비가 같아 열 안에서 자릿수가 맞습니다.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional 및 num-tabular"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 활성화하는 기능 |
|:---|:---|
| `num-tabular` | 고정폭 숫자: 표, 가격, 타이머 |
| `num-proportional` | 글자마다 너비가 다른 숫자: 본문 |
| `num-lining` | 대문자 높이의 숫자 |
| `num-oldstyle` | 소문자처럼 오르내림이 있는 숫자 |
| `num-slashed-zero` | 영문 O와 구분되는 빗금 있는 0 |
| `num-ordinal` | 영어 서수의 접미사를 위첨자로 표시(1st) |
| `num-diagonal` | 사선형 분수 |
| `num-stacked-fractions` | 가로 분수선이 있는 분수 |
| `num-normal` | 특수 숫자 모양 해제 |

```html
<td class="text-end num-tabular">1 204,50</td>
```

## 제약 사항

- 각 클래스가 `font-variant-numeric` 전체를 지정하므로 동시에 적용하면 캐스케이드에서 우선하는 값만 남습니다. 고정폭 숫자와 빗금 있는 0처럼 여러 기능을 함께 적용하려면 별도 클래스를 정의하세요.

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- 글꼴이 해당 기능을 제공할 때만 모양이 바뀝니다. 지원하지 않으면 일반 숫자가 표시됩니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [글꼴 계열](/ko/utilities/typography/font-family/)
- [텍스트 정렬](/ko/utilities/typography/text-align/)
