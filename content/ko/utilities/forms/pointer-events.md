---
title: "포인터 이벤트"
description: "요소가 마우스와 터치 입력을 아래 요소로 통과시키거나 다시 입력에 반응하게 합니다."
---

# 포인터 이벤트

`pointer-events-none`와 `pointer-events-auto` 클래스는 `pointer-events` 속성을 정합니다. 클릭, 포인터 올리기, 터치를 아래 요소로 통과시키거나 직접 받습니다. 버튼이나 링크 위를 덮는 장식 레이어에 사용하세요.

## 예제

두 버튼 위에 각각 반투명 레이어가 있습니다. 포인터를 올려 보세요. `pointer-events-none` 레이어는 포인터가 버튼에 닿게 하고 `pointer-events-auto` 레이어는 입력을 가로챕니다.

:::example {id="utilities/forms/pointer-events" label="버튼 위의 레이어"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

링크와 버튼 위에 얹는 그라데이션, 반사광, 테두리 등의 장식 레이어는 포인터 입력을 통과시키도록 설정하세요.

```html
<div class="relative">
  <a href="/catalog/">카탈로그</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none`는 상속됩니다. 이 블록 안에서 특정 요소만 포인터 입력을 받게 하려면 해당 요소에 `pointer-events-auto`를 적용하세요.

클래스 이름은 CSS 속성 이름을 따릅니다. `pointer-events-*`를 사용하세요. 기존 이름인 `pointer-event-none`와 `pointer-event-auto`는 2027-01-01까지 동작합니다.

## 제약 사항

- 이 클래스는 요소를 비활성화하지 않습니다. Tab 키로 이동하고 Enter 키로 작동할 수 있습니다. 버튼은 `disabled` 속성을, 블록은 `inert`를 사용하세요.
- `pointer-events-none`가 적용된 요소에는 `hover:` 클래스나 `cursor-*` 커서 모양도 적용되지 않습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [커서 모양](/ko/utilities/interactivity/cursor/)
- [터치 동작](/ko/utilities/interactivity/touch-action/)
- [투명도](/ko/utilities/filters/opacity/)
