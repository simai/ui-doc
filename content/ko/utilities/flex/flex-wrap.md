---
title: "플렉스 줄바꿈"
description: "항목이 컨테이너에 모두 들어가지 않을 때 다음 줄로 넘길 수 있게 합니다."
---

# 플렉스 줄바꿈

`flex-wrap`, `flex-wrap-reverse`, `flex-nowrap` 클래스는 `flex-wrap`를 설정해 항목을 한 줄에 유지할지 다음 줄로 넘길지 정합니다. 개수를 미리 알 수 없는 태그, 버튼, 카드 그룹에는 `flex-wrap`를 사용하세요.

## 예제

### 줄바꿈과 한 줄 배치

좁은 컨테이너에 같은 너비의 항목 일곱 개를 놓았습니다. 예제 위에는 컨테이너 클래스가 표시됩니다. 줄바꿈이 없으면 항목이 컨테이너 밖으로 넘치며 스크롤할 수 있습니다.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 적용됩니다. 뷰포트 너비를 바꿔 보세요. 좁은 화면에서는 줄바꿈하고 `md`부터 한 줄에 놓입니다.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:flex-wrap`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `flex-nowrap`는 항목을 한 줄에 배치하는 기본값입니다. 항목은 줄어들고 더 줄일 수 없으면 컨테이너 밖으로 넘칩니다.
- `flex-wrap`는 새 줄을 첫 줄 아래에 놓습니다.
- `flex-wrap-reverse`는 새 줄을 첫 줄 위에 놓습니다.

### 태그 모음

```html
<ul class="flex flex-wrap gap-1">
  <li>디자인</li>
  <li>개발</li>
  <li>문서</li>
</ul>
```

항목과 줄 사이 간격은 [`gap-*`](/ko/utilities/grid-and-flexbox-utilities/gap/) 클래스, 컨테이너 안의 줄 정렬은 [`content-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-content/)로 지정합니다.

## 제약 사항

- 줄 정렬 클래스 `content-cross-*`를 쓰려면 줄바꿈을 허용해야 합니다. 한 줄뿐이면 나눠 정렬할 줄이 없습니다.
- `flex-wrap-reverse`는 화면에 보이는 순서만 바꿉니다. 키보드 포커스와 스크린 리더는 마크업 순서를 따릅니다.

## 관련 문서

- [플렉스 배치 방향](/ko/utilities/flex/flex-direction/)
- [플렉스 기준 크기](/ko/utilities/flex/flex-basis/)
- [항목 사이 간격](/ko/utilities/grid-and-flexbox-utilities/gap/)
