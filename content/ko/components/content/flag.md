---
title: "국기"
description: "운영체제에 관계없이 동일한 이미지로 국기를 표시합니다."
profile: reference
---

# 국기

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

전화번호 필드, 국가 목록, 가격 또는 주소 옆에서 국가를 이미지로 표시합니다. 이모지 국기는 시스템 글꼴에 따라 모양이 달라지고 Windows 등 일부 시스템에서는 두 글자로 표시될 수 있습니다. 이미지 세트의 국기는 모든 환경에서 같은 모양을 유지합니다.

## 예제

:::example {id="components/flag/overview" label="국기"}
:::

## 마크업

빈 `<span class="sf-flag sf-flag--rect" data-country="ru">` 요소만으로 기본 마크업을 구성할 수 있습니다.

- `data-country`에는 ISO 3166-1 alpha-2 두 글자 국가 코드를 대소문자 구분 없이 지정합니다. 스크립트가 `<img>` 이미지를 요소 안에 삽입합니다.
- `sf-flag--rect` 또는 `sf-flag--circle` 모양 클래스에 따라 이미지 파일과 비율이 선택됩니다. 클래스를 생략하면 직사각형이 기본입니다.
- `data-alt`은 이미지의 대체 텍스트를 지정합니다. 생략하면 국기는 장식용입니다(‘접근성’ 참조).
- `data-lazy="false"`은 파일을 즉시 로드합니다. 기본 동작은 국기가 화면에 가까워질 때 로드하는 방식이므로 긴 국가 목록의 모든 파일을 한꺼번에 요청하지 않습니다.
- 요소나 상위 요소에 `data-flag-base`을 지정하면 사용자 정의 세트를 사용할 수 있습니다. Framework 세트와 동일하게 `<기본경로>/rect/<코드>.svg`, `<기본경로>/circle/<코드>.svg` 및 모양별 코드 목록이 있는 `<기본경로>/index.json`를 구성하세요. 이 속성이 없으면 Framework 런타임의 경로를 사용합니다.

## 변형

### 모양

`sf-flag--rect`, `sf-flag--circle` • [참조](#클래스)

기본 `sf-flag--rect`은 28×20 직사각형으로 필드, 목록, 표에 사용합니다. `sf-flag--circle`는 24×24 원형으로 아바타 옆처럼 모양을 맞춰야 할 때 적합합니다. 원형은 별도 그림이므로 네팔 국기의 독특한 외곽선과 싱가포르 국기의 초승달과 별이 유지됩니다. 따라서 `border-radius` 대신 클래스로 모양을 선택합니다. 지정한 모양의 파일이 없으면 스크립트가 다른 모양을 표시하고 클래스를 변경합니다.

두 모양의 세트는 각각 247개 코드를 지원합니다. 그중 37개는 MIT 라이선스의 [flag-icons](https://github.com/lipis/flag-icons)를 기반으로 세트 색상에 맞춰 만들었으며, 이 항목들의 원형 버전은 직사각형에서 잘라 만들었습니다. 저작권 고지는 컴포넌트의 `flags/index.json`에 있습니다.

:::example {id="components/flag/shapes" label="직사각형 및 원형 국기"}
:::

### 크기

공개 변수 `--sf-flag-size`로 높이를 지정하면 모양의 비율에 따라 너비가 정해집니다. 직사각형의 기본 높이는 텍스트 1/2단계의 줄 높이(20px, 휴대전화와 조밀한 영역에서는 16px), 원형은 1단계(24px, 작은 환경에서는 20px)입니다. 직접 지정할 때는 `var(--sf-text-height-1)`처럼 크기 체계의 값을 선택해 요소나 프로젝트 레이어에서 변수를 설정하세요. 이전 이름 `--sf-flag--size`도 계속 인식합니다.

:::example {id="components/flag/sizes" label="국기 크기"}
:::

## 상태

### 이미지 없음

파일을 로드하기 전이나 코드가 없을 때도 요소는 크기를 유지하고 중립 배경을 표시합니다. 이미지가 나타나도 줄이 밀리지 않습니다.

:::example {id="components/flag/state-empty" label="이미지가 없는 국기"}
:::

## 접근성

- `data-alt`을 생략하면 이미지에 `aria-hidden="true"`와 빈 `alt`가 지정되어 스크린 리더가 건너뜁니다. 국가 이름이나 코드가 옆에 있을 때 적합합니다.
- 국기가 그 자체로 국가 정보를 전달할 때만 `data-alt`에 국가 이름을 지정하세요. 예를 들어 전화 국가 번호만 나란히 표시한 경우입니다.
- 국기는 언어가 아니라 국가를 나타냅니다. 한 언어를 여러 국가에서 쓰기도 하고 한 국가 안에 여러 언어가 있기도 합니다. 국기 옆에는 국가명을 표시하세요. 언어 선택기에는 각 언어의 이름을 해당 언어로 표시하고 레이블에 `lang`을 지정하세요.
- 둥근 모서리와 얇은 테두리는 테마를 따릅니다. `--sf-outline-variant` 색상의 테두리는 흰 국기가 페이지 배경과 구분되게 합니다.

:::example {id="components/flag/accessibility" label="레이블이 있는 국기"}
:::

## JavaScript

스크립트는 페이지 로드 시점과 이후에 추가된 국기를 모두 초기화합니다. `SF.Flag` 객체는 컴포넌트 스크립트와 함께 제공되며 Loader는 페이지에서 `.sf-flag`를 찾으면 스크립트를 로드합니다. 이벤트는 발생시키지 않습니다.

- `SF.Flag.render(element)`은 국기를 다시 그립니다. 스크립트는 `data-country`나 모양의 변경을 자동 감지하지 않으므로 변경 후 `render`을 호출하세요.
- `SF.Flag.mount(element)`과 `SF.Flag.mountAll(root)`는 지연 로딩을 고려하여 국기 하나 또는 `root` 안의 모든 국기를 초기화합니다.

`SF.flag`은 같은 객체의 다른 이름입니다.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-flag` |
| 수정자 | `sf-flag--circle`, `sf-flag--rect` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-flag`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-flag-size` | 국기 높이는 크기 체계의 길이(var(--sf-icon-size-3))이며 너비는 모양 비율을 따릅니다. 기본적으로 이미지 본래 크기를 사용합니다. 직사각형(28×20)의 높이는 20, 원형은 24입니다. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | 직사각형의 모서리 반경입니다. 이 변수를 설정하지 않으면 원형은 원형을 유지합니다. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | 흰색 국기를 흰색 페이지와 구분하는 얇은 선의 색상 | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | 이미지 가장자리 안쪽에 그리는 선의 두께 | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | 파일을 불러오는 동안 국기 자리를 유지하는 배경색 | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-flag`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-flag--default-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-flag--circle`의 값은 `var(--sf-text-height-1)`입니다. | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## 관련 문서

- [국가 번호](/ko/components/forms/country-code/)
