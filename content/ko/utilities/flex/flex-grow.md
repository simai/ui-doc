---
title: "플렉스 항목 확장"
description: "플렉스 항목이 컨테이너의 남은 공간을 차지하도록 허용하거나 막습니다."
---

# 플렉스 항목 확장

`grow` 및 `grow-none` 클래스는 `flex-grow`를 지정해 플렉스 항목이 주축의 남은 공간을 채울 수 있는지 결정합니다. 한 항목이 이웃 항목을 배치한 뒤 남는 공간을 모두 채워야 한다면 `grow`를 사용하세요.

## 예제

### grow와 grow-none

예제 위에는 클래스를 적용한 항목이 표시됩니다.

:::example {id="utilities/flex/flex-grow" label="grow 및 grow-none"}
:::

### 화면 너비

화면 너비 접두사가 붙으면 지정한 너비부터 적용됩니다. 뷰포트 너비를 조절하면 `md`부터 가운데 항목이 늘어납니다.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:grow`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `grow`는 항목이 남은 공간을 차지하게 합니다. 여러 항목에 `grow`가 있으면 각 항목의 콘텐츠 너비를 유지하면서 남은 공간을 똑같이 나눕니다.
- `grow-none`는 항목의 크기를 유지하는 기본값입니다. 다른 화면 너비에서 지정한 `grow`를 해제할 때 사용하세요.

### 한 줄의 입력 필드와 버튼

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="검색">
  <button type="button">찾기</button>
</div>
```

콘텐츠에 관계없이 너비를 똑같이 나누려면 [`flex-1`](/ko/utilities/flex/flexibility/)를 사용하세요. 확장과 기준 크기 0을 함께 설정합니다.

## 제약 사항

- 플렉스 컨테이너의 직계 자식에만 적용됩니다.
- `grow`는 최대 너비를 제한하지 않습니다. 필요한 크기보다 늘어나지 않도록 `max-w-*`를 추가하세요.

## 관련 문서

- [플렉스 속성 조합](/ko/utilities/flex/flexibility/)
- [플렉스 항목 축소](/ko/utilities/flex/flex-shrink/)
- [플렉스 기준 크기](/ko/utilities/flex/flex-basis/)
