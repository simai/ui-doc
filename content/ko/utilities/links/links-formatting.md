---
title: "링크"
description: "코어가 본문 링크에 색을 적용하는 방식과 링크에 주변 텍스트 색상이나 밑줄을 적용하는 방법을 설명합니다."
---

# 링크

코어는 본문 링크에 링크 색상 역할을 적용하며, 포인터를 올리거나 누르거나 방문한 뒤에는 상태에 따라 색을 바꿉니다. `link-*` 클래스로 주변 텍스트 색상을 적용하거나 밑줄 스타일을 지정할 수 있습니다.

## 예제

### 기본 색상

클래스가 없는 링크와 `link-…` 클래스가 있는 링크에는 링크 색상 역할이 적용됩니다. 포인터를 올리거나 눌러 상태별 색상을 확인하세요.

:::example {id="utilities/links/links-formatting" label="클래스가 있는 링크와 없는 링크 link-…"}
:::

### 주변 텍스트 색상

각 예제 아래에 적용한 클래스를 표시했습니다. 포인터를 올려 보세요. `link-inherit`는 기본 상태에서만, `link-inherit-link`는 포인터를 올렸을 때도 주변 텍스트의 색을 사용합니다.

:::example {id="utilities/links/links-inherit" label="link-inherit 및 link-inherit-link"}
:::

### 밑줄 스타일

밑줄은 `underline` 또는 `hover:underline`로 표시하고, 선 모양은 `link-dotted` 및 `link-dashed`로 지정합니다.

:::example {id="utilities/links/links-underline" label="link-dotted 및 link-dashed"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | 기본 상태와 포인터를 올렸을 때 동일 | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | 기본 상태 및 포인터를 올렸을 때 `text-decoration-line: none` | — |

각 클래스는 링크에 직접 적용하거나 부모 요소에 적용해 안쪽 링크에도 사용할 수 있습니다.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

## 사용 방법

### 기본 색상

코어는 다음 세 종류의 링크에 링크 색상 역할을 적용합니다.

- `class` 속성이 없는 링크
- 이름에 `link-`가 포함된 클래스가 있는 링크(예: `link-dotted`)
- 같은 계층에서 해당 클래스가 있는 요소 바로 뒤에 오는 링크

| 상태 | 글자색 및 밑줄 색상 |
| :--- | :--- |
| 기본 상태 | `--sf-link` |
| 포인터를 올렸을 때 | `--sf-link-hover` |
| 눌렀을 때 | `--sf-link-active` |
| 방문한 링크 | `--sf-link-visited` |

밝은 테마와 어두운 테마의 역할 값은 [Link](/ko/guide/colour/colour-roles/#보조-색상-역할)에서 확인하세요. 이 링크들의 밑줄과 글자 사이 간격은 `--sf-a3`입니다.

코어는 `sf-button` 버튼을 제외한 모든 링크에 포인터를 올렸을 때, 눌렀을 때, 방문했을 때의 색상을 적용합니다. 다른 클래스가 있는 링크의 기본 색상은 해당 컴포넌트에서 지정합니다.

링크에 직접 적용한 색상 유틸리티(`color-on-surface` 등 `color-*`)는 상태 색상보다 우선합니다. 유틸리티 레이어가 코어의 기본 레이어 뒤에 오기 때문입니다([캐스케이드 레이어](/ko/guide/colour/cascade-layers/) 참고). 포인터를 올려도 색상이 바뀌지 않으므로 밑줄 같은 표시를 추가하세요.

세 번째 규칙 덕분에 연속된 링크의 색상이 일치합니다. `<a class="link-dotted" href="/a">첫 번째</a> · <a class="font-bold" href="/b">두 번째</a>`에서 두 번째 링크의 클래스 자체는 색상을 지정하지 않지만 바로 앞에 `link-` 클래스가 있는 링크가 있으므로 링크 색상이 적용됩니다.

`disabled` 클래스가 있는 요소 안의 링크는 주변 텍스트 색상과 기본 커서를 사용합니다.

### 주변 텍스트 색상

알림이나 색이 있는 배경의 설명처럼 색상 블록 안에 있는 링크는 주변 텍스트와 색상을 맞춰야 합니다.

- `link-inherit`는 기본 상태에서 주변 글자색을 사용합니다. 포인터를 올리거나 누르면 `--sf-link-hover` 및 `--sf-link-active` 색상으로 바뀌어 조작할 수 있음을 알려 줍니다.
- `link-inherit-link`는 기본 상태, 포인터를 올린 상태, 누른 상태 모두 주변 글자색을 사용합니다. 링크임을 알아볼 수 있도록 밑줄을 남겨 두세요.

```html
<p class="color-error">저장하지 못했습니다. <a href="/help" class="link-inherit">자세히 보기</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">조건</a>
</div>
```

### 밑줄

링크에는 기본적으로 밑줄이 없습니다. [텍스트 장식](/ko/utilities/text-formatting/text-decoration/) 클래스 중 `underline`는 항상, `hover:underline`는 포인터를 올렸을 때 밑줄을 표시합니다. 밑줄은 링크 색상을 따르므로 상태에 따라 함께 바뀝니다.

`link-dotted`와 `link-dashed`는 선 모양만 바꿉니다. `underline` 또는 `hover:underline`로 밑줄을 표시해야 효과가 보입니다.

```html
<a href="/docs" class="underline link-dotted">문서</a>
<a href="/faq" class="hover:underline link-dashed">질문</a>
```

`link-underline-none`는 링크나 블록 내부 링크에서 기본 상태와 포인터를 올린 상태의 밑줄을 제거합니다.

## 제약 사항

- `underline` 또는 `hover:underline`를 추가하면 링크에 클래스가 생깁니다. 링크 색상을 유지하려면 `link-dotted`처럼 `link-…` 클래스도 함께 사용하세요. `link-*` 클래스에는 실선 밑줄 옵션이 없습니다. 본문에서 클래스가 없는 링크에 실선 밑줄을 표시하려면 프로젝트 CSS에 지정하세요.
- 방문한 링크에 `link-inherit` 또는 `link-inherit-link`가 있으면 기본 상태에서 주변 글자색 대신 `--sf-link-visited` 색상이 적용됩니다.
- `link-*` 클래스는 코어의 기본 레이어에 있으므로 유틸리티, 컴포넌트, 프로젝트 CSS가 지정한 밑줄보다 우선하지 않습니다. 같은 링크에 `underline`가 있으면 `link-underline-none`로 제거할 수 없습니다.
- 화면 너비 및 상태 접두사를 지원하지 않습니다.
- 본문의 밑줄은 링크임을 알려 주는 익숙한 표시입니다. 밑줄이 없다면 주변 텍스트와 색상으로 구분하세요.

## 관련 문서

- [텍스트 장식](/ko/utilities/text-formatting/text-decoration/)
- [텍스트 장식선 스타일](/ko/utilities/text-formatting/text-decoration-style/)
- [Link](/ko/guide/colour/colour-roles/#보조-색상-역할)
- [링크](/ko/components/navigation/link/)
