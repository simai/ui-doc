---
title: "텍스트 장식"
description: "영문 등 대소문자가 있는 텍스트를 대문자나 소문자로 표시하거나 각 단어의 첫 글자를 대문자로 표시합니다."
---

# 텍스트 장식

마크업에 입력한 텍스트는 그대로 두고 화면의 대소문자 표기만 바꿉니다. 디자인상 대문자로 표시하는 레이블, 버튼, 섹션 제목 등에 사용하세요.

## 예제

예제 위의 레이블은 적용한 클래스입니다.

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

마크업에는 일반 대소문자로 입력하고 클래스에서 대문자로 표시하세요. 텍스트를 복사하거나 스크린 리더로 읽을 때 원래 표기를 유지할 수 있습니다. `normalcase`는 클래스나 부모에게서 받은 대소문자 변환을 해제합니다.

```html
<p class="uppercase tracking-wide text-1/2">섹션</p>
<h2 class="uppercase">제목 <span class="normalcase">iOS</span></h2>
```

대문자는 조밀하게 보이므로 짧은 레이블에는 `tracking-wide`로 글자 간격을 더하세요.

## 제약 사항

- `capitalize`는 전치사를 포함한 각 단어의 첫 글자를 대문자로 바꾸지만 나머지 글자를 소문자로 바꾸지는 않습니다.
- 변환 규칙은 언어에 따라 달라집니다. 브라우저가 올바른 규칙을 사용하도록 문서나 블록에 `lang`를 지정하세요.
- 긴 대문자 텍스트는 읽기 어려우므로 레이블과 짧은 제목에 사용하세요.

## 관련 문서

- [자간](/ko/utilities/typography/letter-spacing/)
- [작은 대문자](/ko/utilities/typography/font-variant/)
