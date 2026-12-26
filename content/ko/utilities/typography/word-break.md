---
title: "줄바꿈"
description: "줄에 들어가지 않는 긴 단어나 링크를 중간에서 나눌 수 있는지 지정합니다."
---

# 줄바꿈

단어가 블록 너비를 넘을 때 중간에서 줄을 바꿀 수 있는지 지정합니다. 좁은 단의 링크, 이메일 주소, 식별자 등 공백 없는 긴 문자열에 사용하세요.

## 예제

너비가 같은 블록에 긴 링크를 포함한 동일한 텍스트를 표시합니다.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 동작 |
|:---|:---|
| `text-break-word` | 단어 전체가 한 줄에 들어가지 않을 때만 단어 중간에서 줄바꿈 |
| `text-break-all` | 줄 끝에서 어떤 단어든 나누어 남은 공간을 채움 |
| `text-break-normal` | 단어를 나누지 않아 긴 단어는 블록 밖으로 넘침 |

Framework의 기본 스타일은 단락, 목록, 표, 인용문에서 한 줄에 들어가지 않는 긴 단어를 나눕니다. `text-break-normal`는 이 동작을 해제하고 `text-break-word`는 다른 요소에도 적용합니다.

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## 제약 사항

- `text-break-all`는 짧은 단어도 중간에서 나누어 읽기 어려울 수 있습니다. 일반 본문보다는 코드나 식별자에 사용하세요.
- 이 클래스는 하이픈을 넣지 않습니다. 음절 단위로 나누려면 `hyphens` 속성과 `lang` 속성이 필요합니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 줄바꿈](/ko/utilities/typography/text-wrap/)
- [공백 처리](/ko/utilities/typography/white-space/)
