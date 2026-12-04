---
title: "글꼴 스타일"
description: "텍스트를 기울이거나 em 요소 등의 기울임을 해제합니다."
---

# 글꼴 스타일

`italic`는 기울임꼴을 적용하고 `italic-none`는 직립체로 복원합니다. 의미상 강조 없이 시각적 스타일로만 기울일 때 사용하세요.

## 예제

`italic-none`는 브라우저가 `em`에 적용하는 기본 기울임을 제거합니다.

:::example {id="utilities/typography/font-style" label="italic 및 italic-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

의미상 강조에는 `<em>`를 사용하세요. 브라우저는 기울여 표시하고 스크린 리더는 강조임을 인식할 수 있습니다. 클래스는 시각적 장식에 사용하세요.

```html
<p class="italic color-on-surface-variant">그림 설명</p>
<em class="italic-none weight-bold">기울임 대신 굵게 강조</em>
```

## 제약 사항

- 기울임꼴을 제공하지 않는 글꼴은 브라우저가 직립체를 인위적으로 기울입니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [글꼴 굵기](/ko/utilities/typography/font-weight/)
- [글꼴 계열](/ko/utilities/typography/font-family/)
