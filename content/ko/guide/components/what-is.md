---
title: "컴포넌트란"
description: "컴포넌트는 테마에 맞는 인터페이스 요소를 여러 페이지에서 같은 구조로 재사용할 수 있게 합니다."
---

# 컴포넌트란

이 페이지에서는 컴포넌트가 페이지에 로드되는 과정과 마크업, 스타일, 소스 파일의 구조를 살펴봅니다.

## 컴포넌트의 역할

**컴포넌트**는 정해진 HTML 구조와 스타일을 갖춘 재사용 가능한 인터페이스 요소입니다. 버튼, 입력란, 체크박스, 알림, 탭이 대표적인 예입니다. 페이지마다 같은 요소를 처음부터 만들 필요 없이, 테마에 맞는 모양과 구성 요소를 그대로 사용할 수 있습니다.

컴포넌트는 앞에서 살펴본 Framework의 여러 기능을 함께 사용합니다.

- **토큰**은 색상, 크기, 모서리 반경, 그림자, 전환 시간을 제공합니다. [토큰, 색상과 테마](/ko/guide/colour/)와 [크기, 간격, 텍스트와 형태](/ko/guide/size-and-type/)를 참고하세요.
- **유틸리티**는 컴포넌트 안의 요소를 배치합니다. [컴포넌트의 배치는 마크업에서 정하기](/ko/guide/utilities/layout/#컴포넌트의-배치는-마크업에서-정하기)에서 예를 볼 수 있습니다.
- **컴포넌트 자체 CSS**는 각 부분에 토큰을 연결하고 변형과 상태별 스타일을 정의합니다.
- **JavaScript**는 필요한 곳에만 쓰입니다. 레이블과 입력란을 연결하거나 입력 마스크를 적용하고, 폼을 초기화한 뒤 표시 상태를 되돌리는 작업이 그 예입니다.

컴포넌트는 페이지와 같은 토큰을 참조하므로 테마나 언어가 바뀌면 함께 바뀝니다.

| 계층 | 제공하는 기능 | 예 |
|:---|:---|:---|
| 유틸리티 | 하나의 속성 | `gap-2`, `flex`, `shadow-raised` |
| 컴포넌트 | 요소 전체의 구조와 모양 | `.sf-button`, `.sf-input` |
| 스마트 컴포넌트 | 같은 클래스에 동작, 상태, 이벤트를 추가 | `<sf-button>` |

기본 컴포넌트는 데이터를 보관하거나 처리 방식을 결정하지 않습니다. 입력값은 HTML의 `<input>`이 보관하고, 폼 제출은 브라우저가 처리하며, 서버 요청은 프로젝트 코드가 담당합니다.

**함께 보기** · [컴포넌트 내부 배치](/ko/guide/utilities/layout/#컴포넌트의-배치는-마크업에서-정하기) · [스마트 컴포넌트의 동작](/ko/guide/smart-components/)

## 컴포넌트 불러오기

마크업에 **루트 클래스**를 넣으면 [Loader](/ko/guide/connection/loader/)가 페이지를 살펴보고 해당 컴포넌트의 CSS와 JavaScript를 불러옵니다. 파일을 일일이 연결할 필요가 없습니다. 어떤 클래스를 찾을지는 컴포넌트별 규칙으로 정합니다. 예를 들어 Loader는 `class` 속성에서 `sf-button`을 발견하면 버튼을, `sf-input`을 발견하면 입력란을 불러옵니다.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">변경 사항 저장</span>
</button>
```

나중에 서버 응답으로 마크업이 추가되어도 Loader가 처리합니다. 기본 컴포넌트의 JavaScript는 페이지에 있던 요소와 새로 추가된 요소를 찾아 각각 한 번씩만 초기화합니다. 예를 들어 입력란은 컨트롤에 ID를 지정하고 그 ID로 레이블과 도움말을 연결합니다. [폼 입력란](/ko/guide/components/form-fields/)을 참고하세요.

**함께 보기** · [Loader의 동작](/ko/guide/connection/loader/) · [유틸리티를 불러오는 방법](/ko/guide/utilities/loading/)

## 루트, 부분, 수정자와 상태

모든 컴포넌트는 같은 명명 규칙을 사용합니다. 클래스 이름을 보면 루트인지, 내부 요소인지, 변형이나 상태를 지정하는지 알 수 있습니다.

| 구분 | 표기 | 예 |
|:---|:---|:---|
| 루트 | `sf-<component>` | `sf-button`, `sf-input`, `sf-checkbox` |
| 부분 | `sf-<component>-<part>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| 수정자 | `sf-<component>--<value>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| 크기 수정자 | `sf-<component>--size-<step>` | `sf-button--size-1`, `sf-input--size-1/2` |
| 상태 | 접두사 없는 짧은 클래스 또는 HTML 요소의 상태 | `error`, `active`, `loading`, `disabled`, `:disabled` |
| 공통 클래스 | 컴포넌트 전용 접두사 없음 | `sf-icon`, `radius-rounded` |

Loader는 루트 클래스를 찾습니다. 각 부분의 클래스는 루트 이름에 하이픈 하나를 붙여 만듭니다. 예를 들어 `sf-input-label`, `sf-input-text`, `sf-input-field`, `sf-input-hint-text-wrap`은 모두 입력란의 일부입니다. 수정자는 루트 이름과 값 사이에 하이픈 두 개를 써서 변형을 선택합니다. 오류나 누름 상태는 어디서나 같은 의미이므로 별도의 짧은 단어로 표시합니다.

다음은 입력란 전체의 마크업입니다.

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">업무용 이메일</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="name@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">알림을 보낼 때만 사용합니다.</span>
</label>
```

루트 `sf-input`에는 크기와 모양을 지정하는 수정자가 하나씩 있습니다. 레이블, 텍스트, 입력 영역, 도움말은 각각 자체 클래스를 사용합니다. 아이콘은 공통 클래스 `sf-icon`을 쓰고, `flex`, `flex-col`, `items-cross-center`, `transition`은 유틸리티에서 가져옵니다.

**마크업에 쓰인 유틸리티도 컴포넌트 구조의 일부입니다.** 행과 열의 방향, 정렬 같은 배치는 유틸리티가 담당하므로 컴포넌트 CSS에 중복해서 작성하지 않습니다. 예제를 복사할 때는 내부 요소의 유틸리티 클래스까지 함께 복사하세요.

각 컴포넌트의 부분과 수정자 목록은 컴포넌트 레퍼런스(`/en/components/…`)에서 해당 페이지의 공개 클래스 항목을 확인하세요.

**함께 보기** · [유틸리티의 정의](/ko/guide/utilities/what-is/#정의) · [공통 컴포넌트 설정](/ko/guide/components/settings/#컴포넌트의-공통-설정) · [상태](/ko/guide/components/states/)

## 컴포넌트의 내부 구조

컴포넌트가 변형과 상태에 따라 모양을 바꾸는 데 사용하는 변수, 스타일을 적용하는 순서, 소스 파일의 위치를 살펴봅니다.

### 컴포넌트 변수

각 부분은 색상이나 여백을 CSS 규칙에 직접 지정하는 대신 **자체 변수**에서 읽습니다. 변형과 상태는 그 변수의 값을 바꿉니다.

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

변수 이름에는 해당 부분의 이름이 들어갑니다. 예를 들어 `--sf-button--background-color`, `--sf-input-field--border-color`, `--sf-checkbox-box--border-color`가 있습니다. 변수의 값은 색상 역할 토큰(`--sf-primary`, `--sf-outline`, `--sf-surface-page`)이나 불투명도 또는 크기 척도의 한 단계에서 가져옵니다. 따라서 변형, 상태, 테마가 같은 CSS 속성을 따로 선언할 필요가 없습니다.

변수는 두 종류입니다.

- **공개 변수**로 색상, 테두리, 모서리 반경, 여백을 조정할 수 있습니다. `--sf-badge-color`, `--sf-button-radius`처럼 블록 이름 뒤에 하이픈을 하나 씁니다. 공개 변수의 이름을 변경하거나 없앨 때는 변경 기록에 미리 알립니다. Framework에서 값을 지정하지 않으므로 컴포넌트 자체나 조상 요소에 값을 설정할 수 있습니다. 이 값은 기본 모양에 적용됩니다. 마우스 오버, 포커스, 비활성, 오류 상태는 그 위에 표시됩니다.
- **내부 변수**는 `--sf-button--background-color`처럼 블록 이름 뒤에 하이픈을 두 개 씁니다. 수정자가 값을 지정하고 각 부분이 그 값을 읽습니다. 내부 변수의 이름과 구조는 릴리스마다 달라질 수 있으므로 프로젝트에서 직접 설정하지 마세요.

```css
/* 요금제 카드 안의 버튼 모서리를 더 둥글게 표시합니다. */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

컴포넌트 레퍼런스의 변수 항목에서 공개 변수는 설정 부분에, 내부 변수는 내부 구조 부분에 정리되어 있습니다. 공개 변수를 제공하는 컴포넌트도 있고 제공하지 않는 컴포넌트도 있습니다. 프로젝트 전체의 모양을 바꾸려면 공통 토큰을, 스마트 컴포넌트의 내부 구성을 바꾸려면 템플릿을 사용하세요. [디자인 변경](/ko/guide/colour/themes/#디자인-변경)을 참고하세요.

### 캐스케이드 레이어

Framework는 `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states` 순서로 레이어를 배치합니다. 배경, 테두리 색상, 텍스트 색상은 유틸리티보다 앞선 `sf.paint`에 있어 색상 유틸리티로 바꿀 수 있습니다. 크기와 모양은 유틸리티 뒤의 `sf.components`에서 정합니다. 마우스 오버, 포커스, 누름, 비활성 상태는 마지막 레이어인 `sf.states`에서 처리하므로 변형의 선택자 명시도가 더 높아도 상태를 구분할 수 있습니다. [캐스케이드 레이어](/ko/guide/colour/cascade-layers/)에서 전체 순서를 확인하세요.

### 컴포넌트 소스 디렉터리

Framework 소스를 읽거나 새 컴포넌트를 작성할 때는 `src/component/<name>/`에서 다음 파일을 찾을 수 있습니다.

| 파일 또는 디렉터리 | 용도 |
|:---|:---|
| `index.js` | 스타일과 스크립트를 불러오는 진입점 |
| `rule.js` | Loader가 컴포넌트를 불러올 기준 클래스 |
| `scss/` | 스타일 파일. `index.scss`가 `_css__…` 파일과 선택적인 `_var__…` 파일을 불러옵니다. |
| `js/` | 동작에 필요한 경우 사용하는 스크립트 |
| `json/<root>.utility.json` | 내부 요소에 적용할 배치 유틸리티 목록(선택 사항). 예: `buttons/json/button.utility.json` |
| `docs/docs.md` | 개발자를 위한 마크업, 공개 설정, 상태 설명(선택 사항) |

배포용 `ui`는 이 소스에서 빌드하므로 변경할 때는 소스 파일을 수정하세요. [소스와 빌드된 파일](/ko/guide/connection/delivery/#소스와-빌드된-파일)을 참고하세요.

**함께 보기** · [캐스케이드 레이어](/ko/guide/colour/cascade-layers/) · [소스와 빌드된 파일](/ko/guide/connection/delivery/#소스와-빌드된-파일)
