---
title: "작은 대문자"
description: "영문 소문자를 작은 대문자 모양으로 표시합니다."
---

# 작은 대문자

`small-caps` 클래스는 소문자를 소문자 높이의 대문자 모양으로 표시합니다. 본문의 영문 약어, 책의 레이블이나 제목에 사용하세요. `small-caps-none`는 작은 대문자 표시를 해제합니다.

## 예제

`small-caps-none`는 작은 대문자를 적용한 텍스트 안에서 일반 소문자를 복원합니다.

:::example {id="utilities/typography/font-variant" label="small-caps 및 small-caps-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

```html
<p>문서 승인: <span class="small-caps">abc</span> 및 Finance.</p>
```

글꼴이 작은 대문자를 제공하지 않으면 브라우저가 대문자를 축소합니다. 이때 획이 주변 텍스트보다 가늘 수 있습니다.

## 제약 사항

- `small-caps-none`는 작은 대문자와 함께 커닝(`font-feature-settings: "kern" off`)도 끕니다. 이 클래스의 글자 쌍에는 간격 보정이 적용되지 않습니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 장식](/ko/utilities/text-formatting/text-formatting-text/)
- [숫자 글리프](/ko/utilities/typography/font-variant-numeric/)
