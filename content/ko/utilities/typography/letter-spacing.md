---
title: "자간"
description: "텍스트의 글자 사이 간격을 좁히거나 넓힙니다."
---

# 자간

`tracking-*` 클래스는 자간을 지정합니다. 짧은 영문 대문자 레이블에는 자간을 조금 넓히고, 기본 간격이 넓어 보이는 큰 제목에는 좁은 자간을 사용하세요.

## 예제

예제 위의 레이블은 적용한 클래스입니다.

:::example {id="utilities/typography/letter-spacing" label="자간 척도"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## 사용 방법

단위가 `em`이므로 글꼴 크기가 커지면 자간도 커집니다.

```html
<p class="uppercase tracking-wider text-1/2">섹션</p>
<h1 class="text-12 tracking-tight">큰 제목</h1>
```

`tracking-no-tracking`는 자간을 0으로 지정합니다. 부모로부터 상속된 자간을 해제할 때 사용할 수 있습니다.

## 제약 사항

- 긴 본문에서 자간을 지나치게 넓히면 단어를 한눈에 읽기 어렵습니다. 넓은 자간은 짧은 레이블에 사용하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 장식](/ko/utilities/text-formatting/text-formatting-text/)
- [텍스트 크기](/ko/utilities/typography/text-size/)
