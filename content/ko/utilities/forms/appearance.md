---
title: "기본 스타일 제거"
description: "브라우저의 기본 폼 스타일을 제거해 클래스에서 직접 모양을 지정할 수 있게 합니다."
---

# 기본 스타일 제거

`appearance-none` 클래스는 `appearance: none`를 설정해 브라우저 기본 모양을 제거합니다. 목록의 화살표, 검색 필드의 기본 테두리, 체크박스의 체크 표시가 사라집니다. Framework 클래스로 요소의 모양을 전부 구현할 때 사용하세요.

## 예제

왼쪽은 브라우저 기본 컨트롤이고 오른쪽은 `appearance-none`와 사용자 정의 테두리를 적용한 컨트롤입니다. 체크박스는 체크 표시도 사라지므로 직접 표시해야 합니다.

:::example {id="utilities/forms/appearance" label="폼 컨트롤에 적용한 appearance-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

기본 스타일을 제거하면 컨트롤이 일반 블록처럼 보입니다. 테두리, 여백, 배경, 글자색을 클래스로 지정하세요.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>서울</option>
  <option>부산</option>
</select>
```

화살표가 없는 목록에는 필드 오른쪽 아이콘처럼 펼칠 수 있음을 나타내는 표시를 추가하세요. 체크박스와 라디오 버튼에는 선택, 포커스, 비활성 상태 스타일이 필요합니다.

## 제약 사항

- 클래스는 하나뿐이며 브라우저 기본 모양을 복원하는 대응 클래스나 화면 너비 및 상태 접두사는 없습니다.
- 기본 스타일을 제거하면 체크 표시, 점, 화살표도 사라집니다. 이를 대체하지 않으면 무엇을 선택했는지 알 수 없습니다.
- `appearance-none`가 적용된 요소에는 [`accent-*`](/ko/utilities/forms/accent-color/)로 지정한 선택 표시 색상이 적용되지 않습니다.

## 관련 문서

- [강조 색상](/ko/utilities/forms/accent-color/)
- [입력 필드](/ko/components/forms/inputs/)
