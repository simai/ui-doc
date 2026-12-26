---
title: "테마"
description: "밝은 테마와 어두운 테마를 전환하고, Loader로 사용자 설정을 읽고, 프로젝트 색상과 컴포넌트 디자인을 변경하는 방법입니다."
---

# 테마

테마를 전환하면 마크업을 그대로 둔 채 색상 역할의 값이 바뀝니다. 이 페이지에서는 밝은 테마와 어두운 테마의 동작, 테마 선택 API, 프로젝트 테마 설정, 관련 계약 검사를 설명합니다.

## 테마의 동작

테마는 각 색상 역할의 값을 결정합니다. Framework는 밝은 테마와 어두운 테마를 제공합니다. 같은 마크업을 두 테마에서 사용할 수 있으며 기본 테마는 코어에서 선택합니다.

### 테마 구성

`.theme-light`와 `.theme-dark` 클래스는 각각 사용할 `color-scheme`을 지정합니다.

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

역할은 **한 번만 선언**합니다. `light-dark()`에 밝은 테마와 어두운 테마의 값을 차례로 넣습니다.

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

브라우저는 `color-scheme: light`일 때 첫 번째 값을, `dark`일 때 두 번째 값을 사용합니다. 따라서 역할을 선언할 때 양쪽 테마의 값을 함께 지정합니다.

스크롤 막대, 기본 입력란, 체크박스 같은 브라우저 컨트롤도 `color-scheme`을 따르므로 페이지 테마와 일치합니다.

### 페이지에서 테마를 선택하는 방법

코어는 화면을 처음 그리기 전에 테마를 선택하고 `<html>`에 클래스를 추가합니다.

1. `sf-theme` 쿠키에 사용자가 선택한 `light` 또는 `dark`가 저장되어 있으면 그 값을 사용합니다.
2. 저장된 선택이 없으면 기기의 `prefers-color-scheme` 설정을 따릅니다. 시스템 설정이 바뀌면 페이지에도 바로 반영됩니다.

Loader로 테마를 선택하거나 전환할 수 있습니다. 다음 예는 세 가지 호출 방법과 변경 이벤트를 구독하는 방법을 보여 줍니다.

```js
SF.Loader.setTheme('dark');    // 명시적으로 선택하고 저장
SF.Loader.setTheme('system');  // 다시 시스템 설정 따르기
SF.Loader.changeTheme();       // 밝은 테마와 어두운 테마 전환

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

`sf-theme-change` 이벤트의 `detail`에는 다음 필드가 있습니다.

| 필드 | 값 | 의미 |
|:---|:---|:---|
| `theme` | `light`, `dark` | 현재 페이지에 적용된 테마 |
| `preference` | `system`, `light`, `dark` | 사용자의 선택. `system`이면 명시적인 선택을 저장한 `sf-theme` 쿠키가 없으며 시스템 설정을 따름 |

코어는 시작할 때 초기값으로 `sf-theme-change`를 한 번 발생시킵니다. 이후 테마나 선택 설정이 바뀔 때마다 이벤트가 발생합니다. 시작 후에는 Loader의 읽기 전용 속성으로 현재 값을 확인할 수 있습니다.

```js
SF.Loader.theme;            // 'light' 또는 'dark'
SF.Loader.themePreference;  // 'system', 'light' 또는 'dark'
```

기본 테마 전환 버튼에는 `.sf-theme-button` 클래스를 사용합니다. `data-theme="system|light|dark"`에서 세 값 중 하나를 지정하면 해당 설정을 선택하는 버튼이 됩니다. Framework는 눌린 상태를 나타내는 `aria-pressed`와 `active` 클래스를 갱신합니다.

- `data-theme`가 있으면 속성값이 현재 선택(`preference`)과 일치할 때 버튼이 눌린 상태가 됩니다. 명시적으로 테마를 선택하지 않았을 때에는 `system` 버튼이 눌려 있습니다.
- `data-theme`가 없으면 버튼을 누를 때마다 밝은 테마와 어두운 테마가 전환됩니다. 현재 페이지가 어두운 테마이면 버튼이 눌린 상태입니다.

버튼을 여러 개 묶어도 각각 독립적인 토글 버튼이므로 각 버튼에 `aria-pressed`가 적용됩니다.

프로젝트에서 테마를 직접 관리하려면 `window.SF_BOOT_CONFIG = { theme: false }`로 자동 선택을 끄세요. 이때는 마크업의 `<html>`에 테마 클래스를 직접 지정해야 색상 역할이 선언됩니다. [토큰 선언 위치](/ko/guide/colour/design-tokens/#토큰-선언-위치)

### 페이지 일부에 다른 테마 적용하기

`core.css`에서 `body`의 기본 스타일은 배경에 `--sf-surface-page`, 텍스트에 `--sf-on-surface`를 사용합니다. [레이어별 내용](/ko/guide/colour/cascade-layers/#레이어별-역할)에서 자세한 내용을 확인할 수 있습니다. `<html>`에 테마 클래스가 있으면 페이지 배경을 따로 지정할 필요가 없습니다.

테마 클래스는 페이지의 일부에도 적용할 수 있습니다. 밝은 페이지에 어두운 영역을 만들면 클래스가 해당 영역의 역할 값과 텍스트 색상(`--sf-on-surface`)을 설정합니다. 텍스트에 `color-on-surface`를 별도로 지정할 필요는 없습니다. 반면 **영역의 배경은 직접 지정해야 합니다**.

```html
<section class="theme-dark bg-surface-page">
  밝은 페이지 안의 어두운 영역
</section>
```

배경이 없으면 채움형 입력란, 코드 블록, 토널 버튼처럼 반투명한 요소를 통해 밝은 페이지가 비칩니다. 그러면 어두운 테마의 밝은 텍스트가 밝은 배경 위에 표시되어 읽기 어렵습니다.

단일 요소를 두 테마에서 모두 어둡게 보이도록 만들 때는 요소 전체의 테마를 전환하기 전에 반전 색상 쌍 `--sf-surface-inverse` / `--sf-on-surface-inverse` 또는 값이 고정된 `-fixed` 역할을 검토하세요.

### 프로젝트 테마 만들기

[브랜드 색상 입력란](/ko/smart/forms/color/#브랜드-색)은 브랜드 색 하나로 팔레트의 톤과 반투명 단계를 만들고, 프로젝트 레이어에 넣을 CSS 규칙을 제공합니다. 프로젝트 테마는 `core.css` 다음에 불러오는 프로젝트 CSS에서 프리미티브나 역할을 재정의해 구성합니다. [Framework 값 재정의](/ko/guide/colour/cascade-layers/#framework-값-재정의)를 참고하세요. 다음 세 가지 방법 모두 빌드된 코어 파일을 수정할 필요가 없습니다.

```css
@layer project {
  /* 자체 팔레트: 프리미티브를 참조하는 역할에 자동으로 반영됩니다. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* 두 테마의 역할을 함께 설정합니다. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* 한 테마에만 적용합니다. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

재정의 위치는 다음 기준으로 선택하세요.

- **프리미티브는 `:root`에 선언합니다.** `var()`가 해석된 뒤 `light-dark()`가 테마에 맞는 값을 선택하므로 새 톤이 두 테마 모두에 반영됩니다.
- **역할은 테마 클래스에 선언합니다.** 역할은 테마 클래스가 있는 요소에서 선언되며, 페이지 내부에 다른 테마를 적용하면 그곳에서 다시 선언됩니다. `:root`에서만 재정의한 역할은 이 내부 영역까지 전달되지 않습니다.
- 표면, 그림자, 경계선도 같은 방법으로 조정합니다. 개별 컴포넌트 대신 해당 역할(`--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay`, `--sf-outline`)을 재정의하세요.

### 테마 추가하기

Framework에는 밝은 테마와 어두운 테마가 있습니다. 차분한 테마, 고대비 테마, 특정 색조의 테마가 더 필요하다면 새 클래스에서 `color-scheme`을 정한 다음 그 클래스에 맞는 프리미티브나 역할을 재정의하세요.

### 관련 문서

- [토큰 선언 위치](/ko/guide/colour/design-tokens/#토큰-선언-위치) — 역할을 선언하는 위치
- [Framework 값 재정의](/ko/guide/colour/cascade-layers/#framework-값-재정의) — 프로젝트 CSS의 우선순위
- [팔레트 교체](/ko/guide/colour/palettes/#팔레트-교체) — 브랜드 색상의 톤 변경
- [검사](#검사) — `theme-owner` 계약
- [디자인 변경](#디자인-변경) — 컴포넌트의 모양을 바꾸는 방법
- [테마 전환 버튼](/ko/components/tools/theme/) — 카탈로그의 `.sf-theme-button` 버튼

## 컴포넌트와 유틸리티에서 테마 사용하기

토큰, 색상, 테마는 Framework의 모든 단계에서 공통으로 사용됩니다. 유틸리티, 컴포넌트, 스마트 컴포넌트가 같은 역할을 참조하므로 테마가 바뀔 때 개별 스타일을 수정할 필요가 없습니다.

### Framework의 단계와 역할

**유틸리티**는 역할을 CSS 클래스에 연결합니다. [색상](/ko/guide/utilities/values/#색상)을 참고하세요. `color-primary`는 `color: var(--sf-primary)`를 적용하고, `bg-surface-container`는 컨테이너 배경을, `border-outline`은 컨트롤 테두리를, `hover:bg-primary`는 호버 상태를 지정합니다. 클래스 안에 고정 색상을 저장하지 않기 때문에 테마가 바뀌면 클래스가 적용하는 색도 바뀝니다. 전체 목록은 유틸리티 참조 문서에 있습니다.

**컴포넌트**는 자체 토큰으로 역할을 참조합니다. [컴포넌트 구성](/ko/guide/components/what-is/#컴포넌트의-내부-구조)과 [컴포넌트의 공통 설정](/ko/guide/components/settings/#컴포넌트의-공통-설정)을 참고하세요. `scheme`은 역할 계열을, `status`는 상태 색상 계열을, `appearance`는 진한 채움, 컨테이너, 윤곽선 등 계열 안의 표현 방식을 선택합니다. 같은 표현을 여러 색상 계열에 적용할 수 있으며, 테마가 바뀌면 컴포넌트에도 새 색이 반영됩니다.

**스마트 컴포넌트**는 같은 컴포넌트 클래스와 토큰으로 화면을 그립니다. 별도의 스타일 체계가 필요하지 않습니다. [스마트 컴포넌트](/ko/guide/smart-components/)

**캐스케이드 레이어**는 어떤 규칙이 우선하는지 결정합니다. 컴포넌트는 유틸리티보다, 상태는 재정의보다 우선하며, 레이어 밖의 프로젝트 스타일이 가장 우선합니다. [캐스케이드 레이어](/ko/guide/colour/cascade-layers/)

### 전체 구조

```text
팔레트 (프리미티브, :root)
   └─ 역할 (테마 클래스, light-dark)
        ├─ 컴포넌트 토큰 → 컴포넌트 및 스마트 컴포넌트
        └─ 색상, 배경, 테두리, 높이 유틸리티
```

변경 범위에 따라 다음 대상을 수정하세요.

- 브랜드를 변경하려면 팔레트를 수정합니다.
- 디자인 규칙을 변경하려면 역할을 수정합니다.
- 특정 스마트 컴포넌트의 구조를 바꾸려면 [마크업과 템플릿](/ko/guide/smart-components/markup/)에 설명된 템플릿을 수정합니다.

이러한 변경에는 컴포넌트 자체를 수정하거나 내부 변수를 지정할 필요가 없습니다. [디자인 변경](#디자인-변경)

### 관련 문서

- [색상](/ko/guide/utilities/values/#색상) — 색상 유틸리티
- [컴포넌트 구성](/ko/guide/components/what-is/#컴포넌트의-내부-구조) 및 [공통 설정](/ko/guide/components/settings/#컴포넌트의-공통-설정) — 컴포넌트와 설정
- [스마트 컴포넌트](/ko/guide/smart-components/) — 스마트 컴포넌트와 템플릿

## 검사

Framework 소스의 계약 검사는 색상 시스템이 지켜야 할 규칙을 확인합니다. 프로젝트에서 디자인을 변경할 때도 다음 기준을 따르세요.

| 계약 | 검사 내용 |
|:---|:---|
| `token-derivation` | 수치는 색상 프리미티브와 크기 척도에만 직접 선언되는지 확인 |
| `declared-tokens` | 빌드된 스타일에서 참조하는 모든 토큰이 선언되어 있는지 확인 |
| `core-layer-order` | 캐스케이드 레이어 순서가 맨 앞에 한 번만 선언되는지 확인 |
| `alpha-scale` | 척도에 있는 투명도 단계만 사용하는지, 각 프리미티브가 사용되는지, 이름과 불투명도가 일치하는지 확인 |
| `control-boundary`, `border-roles` | 컨트롤 경계선에 대비 3:1의 `--sf-outline`을 사용하는지, 비활성 경계선의 대비가 활성 경계선보다 낮은지 확인 |
| `disable-role` | 비활성 상태 역할의 값 확인 |
| `muted-role` | 읽어야 하는 콘텐츠에 대비가 약한 역할을 사용하지 않는지 확인 |
| `icon-colour-roles` | 아이콘이 세 가지 역할 중 하나를 사용하는지, 색상 규칙이 레이어 안에 있는지 확인 |
| `elevation-shadow`, `elevation-text` | 높이에 맞는 표면과 그림자가 짝을 이루는지, 모든 단계에서 보조 텍스트가 대비 기준을 충족하는지 확인 |
| `theme-owner` | 테마 선택과 저장, `sf-theme-change` 이벤트 확인 |

### 관련 문서

- [Framework 공통 품질 원칙](/ko/guide/standards/quality-principles/) 및 [Framework 자체 검사](/ko/guide/standards/framework-checks/) — 검사와 표준
- [대비](/ko/guide/colour/contrast/) — 대비 기준
- [공통 척도](/ko/guide/colour/transparency/#공통-척도) — 투명도 척도

## 디자인 변경

프로젝트에서는 세 가지 단계 중 변경 범위에 맞는 단계를 선택해 Framework의 모양을 바꿀 수 있습니다. 각 단계에서 수정할 수 있는 항목은 다음과 같습니다.

### 세 가지 변경 단계

| 단계 | 변경 범위 | 방법 | 참고 |
|:---|:---|:---|:---|
| 공유 토큰 | 모든 컴포넌트의 외형 | 모서리 반경, 색상 역할, 팔레트 프리미티브, 크기 척도, 타이포그래피를 정의하는 공통 토큰 | [색상 프리미티브와 팔레트](/ko/guide/colour/palettes/), [색상 역할](/ko/guide/colour/colour-roles/), [프로젝트 테마 만들기](#프로젝트-테마-만들기), [크기 척도](/ko/guide/size-and-type/size-ladder/), [타이포그래피](/ko/guide/size-and-type/typography/), [모서리 반경](/ko/guide/size-and-type/borders-and-radii/#모서리-반경) |
| 컴포넌트 공개 변수 | 특정 컴포넌트의 색상, 테두리, 모서리, 안쪽 여백 | 블록 이름 뒤에 하이픈 하나가 오는 공개 변수(`--sf-button-radius`). 이름은 안정적으로 유지됨 | [컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 및 각 컴포넌트 페이지의 변수 설정 항목 |
| 스마트 컴포넌트 템플릿 | 특정 스마트 컴포넌트의 구조와 외형 | 프로젝트의 외부 템플릿을 사용하고 컴포넌트 동작은 유지 | [마크업과 템플릿](/ko/guide/smart-components/markup/) |
| 컴포넌트 내부 변수 | 프로젝트에서 변경하지 않음 | `--sf-button--…`는 컴포넌트의 내부 구현에 사용 | [컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) |

### 공유 토큰

모든 컴포넌트가 같은 공유 토큰을 사용하므로 값을 바꾸면 인터페이스 전체에 반영됩니다. 다음 예는 프로젝트 레이어에서 모서리를 덜 둥글게 만들고 글꼴을 바꿉니다. [Framework 값 재정의](/ko/guide/colour/cascade-layers/#framework-값-재정의)

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

반경은 크기 척도의 단계에서 가져옵니다. 브랜드 색도 [팔레트 교체](/ko/guide/colour/palettes/#팔레트-교체)를 통해 톤을 변경하거나 [프로젝트 테마](#프로젝트-테마-만들기)의 클래스에서 역할을 재정의해 바꿉니다.

### 스마트 컴포넌트 템플릿

공유 토큰만으로 원하는 구조를 만들 수 없다면 프로젝트의 외부 템플릿을 연결하세요. 컴포넌트의 동작, 이벤트, 상태는 유지되며 마크업과 스타일만 바뀝니다.

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/assets/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

템플릿 파일은 `/assets/project/smart-templates/button/compact/index.js`, 스타일은 같은 디렉터리의 `index.css`에 둡니다. 모듈 계약은 [기본 템플릿과 마크업](/ko/guide/smart-components/markup/#기본-템플릿이-컴포넌트의-마크업입니다)에 설명되어 있습니다.

### 적용 규칙

- 전체 디자인은 공유 토큰으로 변경하고 값은 크기 척도나 팔레트에서 가져오세요.
- 스마트 컴포넌트의 구조를 크게 바꿀 때는 컴포넌트 소스를 수정하지 않고 [외부 템플릿](/ko/guide/smart-components/markup/)을 사용하세요.
- 컴포넌트 하나의 모양을 바꾸려면 해당 컴포넌트가 제공하는 공개 변수(`--sf-button-radius`, `--sf-badge-color` 등)를 사용하세요.
- 블록 뒤에 하이픈이 두 개인 내부 변수(`--sf-button--…`, `--sf-input-field--…` 등)는 프로젝트에서 설정하지 마세요. 이름과 구조가 공개 계약에 포함되지 않아 변경될 수 있습니다. [전체 변수 목록](/ko/guide/colour/all-tokens/)에 있는 `--sf-focus--width`, `--sf-radius--ui` 같은 테마 토큰은 하이픈이 두 개여도 프로젝트에서 설정할 수 있습니다.
- 빌드된 배포 파일을 수정하거나 선택자 명시도를 높여 컴포넌트 규칙을 덮어쓰지 마세요.
- 필요한 변형이 여러 프로젝트에 공통으로 쓰인다면 Framework에서 제공할 기능으로 검토하세요. [프로젝트 컴포넌트와 유틸리티 선택](/ko/guide/components/examples-and-project/#프로젝트-컴포넌트와-유틸리티-선택)

### 관련 문서

- [Framework 값 재정의](/ko/guide/colour/cascade-layers/#framework-값-재정의) — 프로젝트 레이어
- [팔레트 교체](/ko/guide/colour/palettes/#팔레트-교체) 및 [프로젝트 테마 만들기](#프로젝트-테마-만들기) — 프로젝트의 팔레트와 테마
- [크기 척도](/ko/guide/size-and-type/size-ladder/), [타이포그래피](/ko/guide/size-and-type/typography/), [모서리 반경](/ko/guide/size-and-type/borders-and-radii/#모서리-반경) — 크기, 글꼴, 둥근 모서리
- [마크업과 템플릿](/ko/guide/smart-components/markup/) — 스마트 컴포넌트 템플릿
