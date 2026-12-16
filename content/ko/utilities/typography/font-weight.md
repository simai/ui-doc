---
title: "글꼴 굵기"
description: "글꼴 굵기를 100~900 척도나 부모 대비 상대값으로 지정합니다."
---

# 글꼴 굵기

`weight-1` … `weight-9`는 100~900 단계, `regular`와 `bold`는 보통과 굵게, `lighter`와 `bolder`는 부모보다 한 단계 가늘거나 굵게 지정합니다. 제목, 강조, 레이블에 사용하세요.

## 예제

### 흐림 단계

예제 위에는 적용한 클래스를 표시했습니다. 글꼴이 해당 굵기를 제공할 때 차이가 보입니다.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### 이름 있는 굵기와 상대 굵기

`bolder` 및 `lighter`는 부모를 기준으로 굵기를 바꿉니다.

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### 화면 너비 및 포인터 상태

뷰포트 너비를 바꾸면 `md`부터 첫 예제가 굵어집니다. 두 번째 예제에는 포인터를 올려 보세요.

:::example {id="utilities/typography/font-weight-conditions" label="md: 및 hover:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 `sm:`, `md:`, `lg:`, `xl:`, `xxl:` 및 `hover:` 상태를 지원합니다. 예: `sm:weight-regular`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## 사용 방법

| 클래스 | 두께 |
|:---|:---|
| `weight-3` | 300, 가늘게: 큰 숫자와 제목 |
| `weight-4`, `regular` | 400, 보통: 본문 |
| `weight-5` | 500, 중간: 레이블, 버튼 |
| `weight-6` | 600, 세미볼드: 소제목 |
| `weight-7`, `bold` | 700, 굵게: 제목, 강조 |

```html
<h2 class="weight-6">소제목</h2>
<p>합계: <span class="weight-7">124,000원</span></p>
```

같은 역할에는 인터페이스 전체에서 같은 굵기를 사용하세요. 굵기와 크기가 함께 정보의 위계를 만듭니다.

## 제약 사항

- 브라우저는 글꼴에서 제공하는 굵기만 표시합니다. 중간 단계가 없으면 가장 가까운 굵기가 적용됩니다.
- `hover:`는 굵기와 함께 텍스트 너비도 바꿀 수 있으므로 이웃 요소가 밀릴 수 있습니다.

## 관련 문서

- [타이포그래피](/ko/guide/size-and-type/typography/)
- [텍스트 크기](/ko/utilities/typography/text-size/)
