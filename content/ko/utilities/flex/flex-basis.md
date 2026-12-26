---
title: "플렉스 기준 크기"
description: "남은 공간을 나누거나 항목을 줄이기 전의 플렉스 항목 크기를 지정합니다."
---

# 플렉스 기준 크기

`basis-*` 클래스는 주축 방향의 초기 크기인 `flex-basis`를 컨테이너의 분수, 백분율 또는 키워드로 지정합니다. 한 행의 항목이 정해진 비율로 너비를 나눌 때 사용하세요.

## 예제

### 분수

분수의 기준은 컨테이너 너비입니다. 예제 위에는 각 행의 항목에 적용한 클래스가 표시됩니다.

:::example {id="utilities/flex/flex-basis" label="2분의 1, 3분의 1, 4분의 1, 12분의 1 단위"}
:::

### 백분율

`basis-1` … `basis-100`는 컨테이너 너비에 대한 백분율을 1% 단위로 지정합니다.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0, px

`grow`를 적용하면 두 요소가 남은 공간을 차지합니다. `basis-auto`에서는 각 텍스트의 너비에서 시작해 긴 텍스트가 더 넓게 남습니다. `basis-0`에서는 0에서 시작해 공간을 똑같이 나눕니다.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 및 basis-px"}
:::

### 화면 너비

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 좁은 화면에서는 한 행에 하나, `md`부터는 두 개가 배치됩니다. 두 번째 예제는 `lg`부터 네 개가 배치됩니다. 뷰포트 너비를 바꿔 보세요.

:::example {id="utilities/flex/flex-basis-responsive" label="화면 너비별 기준 크기"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:basis-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `basis-1/2` … `basis-11/12` 분수는 너비를 2, 3, 4, 6, 12등분하는 열 레이아웃에 사용합니다.
- 필요한 분수가 척도에 없으면 백분율 `basis-1` … `basis-100`를 사용하세요.
- `basis-auto`는 `width` 또는 콘텐츠로부터 크기를 가져옵니다.
- `basis-0`와 `grow`를 함께 사용하면 콘텐츠 길이와 관계없이 남은 공간을 똑같이 나눕니다. [`flex-1`](/ko/utilities/flex/flexibility/)도 같은 방식으로 동작합니다.
- `basis-full`와 `basis-1/1`는 컨테이너 너비 전체를 차지합니다. 줄바꿈이 허용된 컨테이너에서는 항목 하나가 한 줄을 차지합니다.

### 줄바꿈하는 열

기준 크기는 `flex-wrap`와 함께 사용합니다. `basis-full`를 적용하면 한 줄에 하나씩 배치하고, 너비 접두사를 추가하면 여러 개를 배치할 수 있습니다.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">카드</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">카드</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">카드</div>
</div>
```

## 제약 사항

- 기준 크기는 최종 크기가 아닙니다. 공간이 부족하고 `flex-shrink`가 축소를 허용하면 항목은 작아지며, `flex-grow`가 확장을 허용하면 커집니다. 각 항목의 분수 너비 합에 `gap`까지 더하면 컨테이너보다 넓어지므로 `basis-1/2`와 간격을 함께 적용하면 항목이 줄어듭니다.
- `flex-col` 플렉스 컨테이너에서는 기준 크기가 너비가 아니라 높이에 적용됩니다.
- `basis-0`를 적용해도 가장 긴 단어나 이미지 등 최소 콘텐츠 너비보다 작아지지는 않습니다.

## 관련 문서

- [플렉스 속성 조합](/ko/utilities/flex/flexibility/)
- [플렉스 항목 확장](/ko/utilities/flex/flex-grow/)
- [플렉스 항목 축소](/ko/utilities/flex/flex-shrink/)
- [플렉스 줄바꿈](/ko/utilities/flex/flex-wrap/)
