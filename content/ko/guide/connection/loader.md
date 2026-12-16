---
title: "로더의 작동 방식"
description: "로더가 페이지의 클래스와 태그를 읽어 필요한 모듈을 선택하는 과정과 의존성, 캐시, 이벤트, 컴포넌트 패키지 사용법을 설명합니다."
---

# 로더의 작동 방식

로더는 페이지에서 프레임워크의 클래스와 태그를 찾아 필요한 모듈만 불러옵니다. 어떤 파일이 언제 준비되는지는 로딩 규칙, 의존성, 캐시, 이벤트, 페이지에 선언된 패키지에 따라 달라집니다.

## 모듈 선택 방식

한 페이지에서 사용하는 기능은 프레임워크의 일부에 불과합니다. 로더는 브라우저에 렌더링된 마크업을 읽고 프레임워크 클래스와 태그를 식별한 뒤 해당 CSS와 JavaScript를 로드합니다.

페이지 작성자는 **마크업에 필요한 클래스와 태그를 작성**하면 됩니다. 나중에 [페이지에 추가한 마크업](#페이지-변경-감지)에서도 로더가 필요한 파일을 찾습니다.

## 로딩 규칙

소스 저장소에서 각 모듈의 `rule.js`는 마크업에서 해당 모듈을 식별하는 방법을 정의합니다. 빌드하면 규칙들이 `SF.RuleLoader` 레지스트리에 모입니다. 배포본에서 규칙은 `distr/rule/`에 있습니다. [컴포넌트 패키지](#컴포넌트-패키지)는 자체 규칙 파일을 제공합니다.

규칙은 다음 세 종류입니다.

**유틸리티.** 정규식으로 클래스 이름을 검사합니다. 규칙 키는 모듈과 분기점을 나타냅니다.

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

위 식은 일부를 생략한 예입니다. 클래스 `gap-2`가 식에 일치하면 로더는 `gap/default`를 불러옵니다.

**클래스 기반 컴포넌트.** 마크업을 검사할 정규식과 필요한 파일 유형을 지정합니다.

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**스마트 컴포넌트.** 규칙에 태그와 의존성을 지정합니다.

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

스마트 컴포넌트의 내부 규칙 이름에는 `cl-` 접두사가 붙지만 배포 디렉터리에는 붙지 않습니다. 예를 들어 `cl-input-date`는 `smart/input-date/`에 대응합니다. 프로젝트의 마크업과 코드에는 `<sf-input-date>` 태그를 사용하세요.

릴리스의 전체 레지스트리 `distr/rule/rule.json`에서 각 규칙의 이름, 태그, 종류와 의존성을 확인할 수 있습니다. 코어의 `distr/core/js/core-rules.js`에도 같은 규칙이 들어 있습니다.

## 유틸리티 모듈과 분기점

유틸리티는 `gap`, `display`, `font-size`처럼 용도별로 묶이며 각 모듈은 `default`, `sm`, `md`, `lg`, `xl`, `xxl` 분기점용 파일을 따로 제공합니다. 일부 모듈에는 `hover`, `focus`, `focus-visible`, `active` 상태용 파일도 있습니다. `gap-2`만 쓰면 `utility/gap/default/`만 로드합니다. `md:` 조건을 붙인 클래스가 있으면 `utility/gap/md/`도 로드합니다([유틸리티 조건](/ko/guide/utilities/conditions/)).

`width-ext`, `background-size-ext` 같은 확장 모듈에는 드물게 쓰이는 값이 들어 있습니다. 페이지에서 해당 값을 사용할 때만 불러옵니다.

로더는 모듈의 이름과 종류로 파일 주소를 구성합니다.

| 모듈 | 주소 |
|:---|:---|
| 유틸리티 `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| 컴포넌트 `buttons` | `<sfPath>/component/buttons/css/buttons.min.css`와 `…/js/buttons.min.js` |
| 스마트 컴포넌트 `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| `shop` 패키지의 스마트 컴포넌트 `cl-catalog` | `<base>/catalog/js/catalog.min.js`. `<base>`는 [패키지 디렉터리](#컴포넌트-패키지)입니다. |

표는 기본 설정에서 요청하는 축소본 주소입니다. 디버그 모드에서는 같은 경로에서 `.min`을 뺀 파일을 요청합니다([축소된 파일](#축소된-파일)).

기본적으로 스마트 컴포넌트는 의존성으로 로드하는 클래스 기반 컴포넌트의 스타일을 사용하므로 별도의 스타일시트를 로드하지 않습니다.

## 의존성

`relation` 필드에는 해당 컴포넌트가 필요로 하는 모듈을 나열합니다. 예를 들어 `<sf-input-date>`에는 클래스 기반 달력, 스마트 입력 필드, 버튼, 아이콘 버튼, 아이콘이 필요합니다. 로더가 이들을 먼저 불러와 준비될 때까지 기다리므로 페이지에는 날짜 입력 태그만 작성하면 됩니다.

여러 컴포넌트가 같은 모듈을 필요로 해도 한 페이지에서 한 번만 로드합니다.

**지연 로딩.** 필터 편집기, 날짜 선택기, 특정 셀 유형의 편집기는 사용자가 상호작용해야 나타나거나 페이지에서 전혀 쓰이지 않을 수 있습니다. 이런 의존성에는 `lazy: true`를 지정합니다. 다음은 `pro` 패키지의 `sf-table` 규칙 일부입니다.

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

컴포넌트와 페이지의 첫 화면은 지연 의존성을 기다리지 않습니다. 로더는 `sf-loader-ready` 이후 브라우저가 유휴 상태일 때 이를 몇 개씩 불러옵니다. 단, 요소가 마크업에 나타나거나 코드가 `SF.Loader.ensurePlugin('cl-input-date')`로 요청하면 바로 불러옵니다. 요소를 만든 직후 그 API를 사용하려면 먼저 `customElements.whenDefined('sf-input-date')`를 기다리세요.

## 페이지 시작 과정

1. **코어 초기화.** `core.js`는 `sf-theme` 쿠키 또는 시스템 설정으로 테마를 골라 `<html>`에 클래스를 적용하고, `dir`이 없으면 추가합니다. 스타일이 적용되기 전 마크업이 잠깐 보이지 않도록 준비될 때까지 `body`를 숨깁니다.
2. **규칙과 로더 로드.** 코어가 레지스트리와 로더를 추가로 불러옵니다.
3. **캐시 사용.** 이전에 방문한 페이지이고 `cacheVersion`과 `pluginListVersion`이 설정되어 있으면 마크업 분석 전에 [저장된 목록](#캐시와-url-버전)의 모듈부터 불러옵니다.
4. **마크업 분석.** 문서가 로드되면 DOM에서 스마트 컴포넌트 태그, 아이콘, 속성, 클래스를 찾아 규칙과 대조합니다. `script`, `style`, `head`, `meta`, `link`와 `data-sf-observer="ignore"`가 붙은 요소는 내용까지 건너뜁니다. 인라인 SVG는 검사합니다. `<svg>`, `<g>`, 도형에 붙은 `svg-*`, `fill-*`, `stroke-*` 클래스도 해당 모듈을 로드합니다.
5. **모듈 로드.** 발견한 모듈과 의존성을 병렬로 로드합니다. 컨테이너, flex, grid, 간격, 크기 등 레이아웃 모듈이 우선입니다. 첫 스마트 요소가 대기열에 들어가면 코어는 [스마트 컴포넌트 공통 기반](#스마트-컴포넌트-공통-기반)도 요청합니다.
6. **첫 화면 표시.** 첫 묶음이 로드되고 요청한 공통 기반까지 준비되면 로더가 `sf-loader-ready` 이벤트를 보내고 `body`가 표시됩니다.
7. **지연 의존성 로드.** `sf-loader-ready` 이후 나머지 [지연 의존성](#의존성)을 불러옵니다.

로드 시간이 300ms를 넘으면 진행 표시기가 나타납니다. 끄려면 `SF_BOOT_CONFIG = {preloader: {enabled: false}}`를 설정하세요.

## 페이지 변경 감지

첫 분석이 끝난 뒤에도 로더는 `MutationObserver`로 새 노드와 클래스 및 속성 변경을 감지합니다. 약 100ms 동안 모인 변경을 한꺼번에 분석하므로 큰 HTML 조각을 삽입해도 노드마다 분석을 새로 시작하지 않습니다.

AJAX 응답, 클라이언트 템플릿, 스크립트로 추가한 마크업도 처음부터 있던 마크업과 같은 방식으로 모듈을 로드합니다.

외부 위젯이나 코드 편집기처럼 로더가 검사할 필요가 없는 영역에는 `data-sf-observer="ignore"`를 지정하세요.

Hotwire Turbo를 사용하는 페이지에서는 페이지 이동 시 로더가 상태를 초기화하고 새 페이지를 분석합니다.

## 캐시와 URL 버전

로더는 다음과 같이 모듈 목록, 버전 표시, 누락된 파일을 관리합니다.

**페이지의 모듈 목록.** 로딩 후 해당 페이지에 필요한 모듈 목록을 `localStorage`에 저장합니다. 목록과 누락 파일 기록을 새로고침 후에도 유지하려면 `cacheVersion`과 `pluginListVersion`을 모두 설정하세요. 하나라도 없으면 시작 시 저장된 기록을 비웁니다. 키는 페이지 주소로 만듭니다. 끝부분이 식별자인 주소는 마지막 경로 조각을 빼므로 같은 유형의 상세 페이지들이 목록을 공유합니다. 재방문 시 저장된 모듈부터 즉시 로드하고 마크업도 다시 분석해 빠진 모듈을 추가합니다.

**파일 URL의 버전.** `cacheVersion` 또는 `pluginListVersion`을 지정하면 각 파일 URL에 `sf_v=<버전>`이 붙습니다. 값을 바꾸면 URL이 바뀌어 브라우저와 CDN이 기존 캐시 파일을 재사용하지 않습니다. 로더도 저장된 목록을 지웁니다.

**값 선택.** 비어 있지 않은 문자열을 사용합니다. 로더는 저장된 값과 문자열 그대로 비교합니다. 자체 호스팅 배포본에는 두 값 모두 `ui-87018fb0417e` 같은 릴리스 식별자를 넣고 릴리스와 함께 변경하세요([전역 설정](/ko/guide/connection/project-setup/#전역-설정)).

**누락된 파일.** JavaScript 모듈 파일을 찾을 수 없으면 로더가 기록하고 같은 요청을 반복하지 않습니다. CSS 로드가 실패하면 미완료 항목을 제거하고 다음 페이지 로드 시 다시 시도합니다.

저장된 목록을 초기화하려면 페이지를 `?loader_clear=Y`로 여세요. 캐시 기록에는 형식별 접두사가 붙습니다. 다른 형식의 기록은 건너뛰고 캐시를 다시 구성합니다.

## 운영 빌드용 사전 로딩 계획

동적으로 모듈을 찾는 방식에서는 첫 화면을 표시하기 전에 마크업을 분석해야 합니다. 자체 빌드 과정이 있는 프로젝트는 초기 모듈을 미리 계산해 직접 연결할 수 있습니다. `ui` 배포본의 `scripts/plan-framework-assets.py`는 최종 HTML과 로더가 사용하는 규칙 레지스트리를 읽고 첫 화면에 필요한 파일 목록을 만듭니다.

코어가 실행되기 전에 `window.SF_PRELOADED`로 미리 연결한 모듈을 알려 주면 로더는 다음과 같이 동작합니다.

- 지정된 모듈을 이미 로드한 것으로 처리합니다.
- `body`를 숨기지 않고 바로 준비 완료를 알립니다.
- `localStorage`에서 모듈 목록을 가져오지 않습니다.
- 이후 페이지에 추가되는 마크업은 계속 분석하고 필요한 모듈을 불러옵니다.

빌드 과정이 없는 프로젝트에서는 따로 설정할 필요가 없습니다. `SF_PRELOADED`를 생략하면 기본 동적 분석을 사용합니다.

## 축소된 파일

로더는 기본적으로 `<이름>.min.js`와 `<이름>.min.css`를 요청합니다. 페이지의 코어는 축소본(`core/css/core.min.css`, `core/js/core.min.js`)과 일반 파일(`core/css/core.css`, `core/js/core.js`) 중 선택할 수 있습니다. 코어 진입 스크립트가 축소본이면 나머지 코어 구성 파일도 축소본을 사용합니다. 모듈의 축소본이 없으면 일반 파일로 한 번 다시 시도합니다.

디버깅용으로 읽기 쉬운 모듈을 요청하려면 다음 중 하나를 사용하세요.

- `core.js` 이전에 `window.SF_BOOT_CONFIG = {minified: false}`를 지정합니다.
- 페이지 URL에 `?sf-debug`를 추가합니다.
- `<html>`에 `data-sf-debug`를 추가합니다.

이 옵션은 로더가 요청하는 모듈에 적용됩니다. 코어 자체의 구성 파일 형식은 진입 스크립트가 결정합니다. `core.js`는 일반 파일을, `core.min.js`는 축소본을 로드합니다. 페이지에 이미 어느 한 형태가 연결되어 있으면 중복 로드하지 않습니다.

일반 모듈 파일은 `ui` 저장소의 전체 배포본에 들어 있습니다. CDN의 [npm 패키지](/ko/guide/connection/delivery/#npm-패키지)는 코어만 두 가지 형태로 제공하고 유틸리티, 일반 컴포넌트, 스마트 컴포넌트 모듈은 축소본만 제공합니다. 요청한 일반 CSS나 JavaScript가 없으면 로더가 축소본으로 한 번 다시 시도합니다. 따라서 npm 패키지에서도 디버그 모드와 스마트 요소 등록은 작동하지만 모듈은 여전히 축소되어 있습니다. 일반 모듈을 살펴보려면 전체 배포본을 자체 호스팅하세요.

## 스마트 컴포넌트 공통 기반

페이지의 스마트 컴포넌트는 `core/js/smart-base.js` 또는 `smart-base.min.js`를 공유합니다. 이 파일에는 Lit, 스마트 요소 기본 클래스, 페이지 언어 처리, 위치 지정, 컨트롤 간격 처리가 들어 있습니다. 첫 스마트 요소가 대기열에 들어가면 코어가 자체 진입 스크립트와 같은 디렉터리에서 같은 형식의 기반 파일을 가져옵니다. `core.min.js`에는 `smart-base.min.js`, `core.js`에는 `smart-base.js`가 대응합니다. 스마트 요소가 없는 페이지에서는 자동으로 로드하지 않습니다.

스마트 컴포넌트 모듈 자체에는 공통 기반이 포함되지 않습니다. 모듈은 `SF.runtimeModule(id)`로 기반을 기다렸다가 요소를 등록합니다. 모듈 스크립트가 로드됐어도 태그는 아직 등록되지 않았을 수 있으므로 `SF.whenDefined(name)`이나 `customElements.whenDefined(name)`로 기다리세요. 기반이 준비되면 `window`에서 `sf-runtime-ready` 이벤트가 발생합니다.

로더 없이 스크립트를 직접 연결할 때는 `core.js` 다음에 `smart-base.js`를 두세요. Core도 사용하지 않으면 스마트 컴포넌트 모듈보다 앞에 둡니다.

## 아이콘

페이지는 큰 Material Symbols 글꼴 중 수십 개의 글리프만 사용하는 경우가 많습니다. 로더는 `.sf-icon`과 `<sf-icon>`을 찾아 아이콘 서비스에 필요한 글리프만 요청합니다. 새 아이콘이 생기면 글리프를 추가한 글꼴을 요청합니다. `outlined`, `rounded`, `sharp`는 각각 별도로 처리합니다.

새 글꼴을 모두 받은 다음에 교체하므로 기존 아이콘은 계속 표시됩니다. 새로 필요한 아이콘만 기다립니다. 예를 들어 테마 버튼이 `light_mode`에서 `dark_mode`로 바뀌면 새 글리프가 도착할 때까지 아이콘 이름이 일반 텍스트로 보이지 않도록 숨깁니다.

서비스를 이용할 수 없으면 배포본의 `<sfPath>/component/icons/fonts/`에서 전체 글꼴을 가져오고 스타일별로 진단 메시지를 한 번 출력합니다. `@latest` 주소는 사용하지 않습니다. 대체 글꼴을 위한 마크업 변경이나 필수 설정은 없습니다. 기능 사용 여부, 기본 스타일, 서비스 주소를 변경하려면 `SF_BOOT_CONFIG.icons`를 사용하세요.

각 요청은 그때까지 발견한 글리프를 모두 포함한 글꼴 하나를 반환합니다. 데이터를 받은 뒤에야 나타나는 아이콘까지 첫 요청에 넣으려면 미리 `SF_BOOT_CONFIG.icons.preload`에 이름이나 `{icon, weight, filled, grade, opticalSize, type}` 항목을 지정하세요. 실행 중에 알게 되는 아이콘은 같은 형식으로 `SF.Loader.preloadIcons([...])`에 전달합니다. 글꼴을 기다리는 동안 루트에는 `data-sf-icons="subset-pending"`이 붙으며 대기 중인 아이콘을 그리지 않습니다. 자세한 내용은 [아이콘](/ko/components/content/icons/#javascript)을 참고하세요.

## 로더 이벤트

| 이벤트 | 대상 | 발생 시점 |
|:---|:---|:---|
| `sf-loader-init` | `window` | 로더가 생성되어 `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage`를 사용할 수 있습니다. 같은 시점에 `SF.ready`가 완료됩니다. 나중에 등록한 이벤트 처리기는 호출되지 않으므로 `SF.ready`를 기다리세요. |
| `sf-loader-ready` | `window` | 첫 모듈 묶음이 로드되었습니다. 한 번만 발생하므로 뒤늦게 등록한 처리기는 호출되지 않습니다. |
| `sf-runtime-ready` | `window` | 스마트 컴포넌트 스크립트가 빌드 대상으로 삼은 [공통 실행 환경](#스마트-컴포넌트-공통-기반)이 준비되었습니다. |
| `sf-smart-base-ready` | `window` | 기본 클래스가 준비되어 `SF.smart`를 사용할 수 있습니다. 페이지당 한 번 발생합니다. 이미 준비된 경우까지 처리하려면 `await SF.loadSmartBase()`를 사용하세요. |
| `sf-theme-change` | `window` | 테마 또는 테마 설정이 바뀌었습니다. `detail: {theme, preference}`를 전달하며 로더가 시작 시 첫 테마를 선택할 때도 발생합니다([테마 선택](/ko/guide/colour/themes/#페이지에서-테마를-선택하는-방법)). |
| `component:ready` | `document` | 클래스 기반 컴포넌트가 등록되었습니다. `detail.name`은 `Inputs` 같은 레지스트리 이름이며, 이미 해당 `SF.<이름>` 객체가 할당된 시점입니다. |

**각 API를 사용할 수 있는 시점.** 코어는 여러 단계로 로드됩니다. 준비되기 전에 호출하면 값이 `undefined`이거나 `TypeError`가 발생할 수 있습니다.

| API | 사용 가능 시점 | 기다리는 방법 |
|:---|:---|:---|
| `SF.Composition`, `SF.Position`, `SF.Mask`, [`SF.RegionNavigation` ](/ko/guide/layouts/building/region-navigation/), [`SF.Effects`](/ko/guide/layouts/building/background-effects/), [`SF.Preferences`](/ko/guide/smart-components/view-preferences/), [`SF.notify`와 `SF.notifications`](/ko/guide/functions/actions/notify/), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready`, 처음에는 비어 있는 `SF.RuleLoader` | `core.js` 실행 직후 | 즉시 사용 가능 |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | 로더의 비동기 로드 완료 후 함께 제공 | `await SF.ready` |
| `SF.Loader.theme`(현재 테마 `light` 또는 `dark`), `SF.Loader.themePreference`(사용자 설정 `system`, `light`, `dark`) | 속성은 로더와 함께 생기고 로더가 첫 테마를 선택하면 값이 채워집니다. | 시작 시 처음 발생하는 `sf-theme-change` |
| `SF.smart`(`SfBaseElement`, `html`, `nothing`, 도우미) | 첫 스마트 요소를 로드하거나 `await SF.loadSmartBase()`가 완료된 후. 스마트 요소가 없으면 명시적으로 불러와야 합니다. | `sf-loader-init` 후 `await SF.loadSmartBase()` |
| `SF.Input`, `SF.Toast`, `SF.Tabs` 등 클래스 기반 컴포넌트 객체 | 로더가 해당 마크업을 발견해 컴포넌트를 로드한 후. 마크업이 없으면 객체도 없습니다. | `sf-loader-init` 후 `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`를 사용하세요. 이미 로드됐다면 즉시 실행하고, 아니면 등록 후 `SF.<이름>`이 할당될 때 실행합니다. 레지스트리 이름(`Inputs`, `Modal`)과 객체 이름(`SF.Input`)은 다를 수 있습니다. |
| 페이지의 스마트 요소 | 모듈이 로드되고 태그가 등록된 후 | 새 요소는 `await SF.createAsync('input-date')`를 사용합니다. 마크업에 있는 요소는 `await SF.whenDefined('sf-input-date')` 후 `await element.whenRendered()`를 기다리세요([요소 정의 기다리기](/ko/guide/smart-components/page/#요소-정의-기다리기)). |

다음 예시는 로더와 공통 기반을 기다립니다. `sf-loader-init` 이전과 이후에 모두 사용할 수 있습니다.

```js
const SF = await window.SF.ready;   // 로더가 준비된 window.SF
await SF.loadSmartBase();           // 이제 SF.smart를 사용할 수 있습니다.
```

**`SF.ready`는 로더의 준비 상태를 나타냅니다.** `core.js`가 실행된 직후, 다음 스크립트가 실행되기 전부터 `window.SF`에 있습니다.

- `await SF.ready`, `SF.ready.then(fn)`, `Promise.resolve(SF.ready)`는 로더가 `sf-loader-init`을 보낼 때 `window.SF` 값으로 완료됩니다. 나중에 호출하면 이미 완료된 Promise를 받습니다. 거부되지 않습니다.
- `SF.ready(fn)`은 로더가 준비되고 문서 분석이 끝나면 `fn`을 실행합니다. 두 조건이 이미 충족됐다면 동기적으로 호출합니다.
- 페이지마다 `SF.ready`는 하나입니다. 두 번째 코어 스크립트나 컴포넌트 번들이 기존 값을 교체하지 않습니다.
- `core.js`보다 앞에 있는 스크립트에서는 아직 `SF.ready`에 접근할 수 없습니다. 함수를 `SF_ON_READY` 대기열에 넣으세요. 준비되면 `window.SF`를 인수로 호출합니다.

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

요소를 기다릴 때는 다음 사항을 확인하세요.

- `SF.whenDefined()`는 모듈을 로드하지 않습니다. 요소가 이미 마크업에 있거나 다른 경로로 로드되어 태그가 정의돼야 Promise가 완료됩니다. 페이지에 없는 요소는 `SF.createAsync()`로 생성하세요. 요소 생성, 모듈 로드, 태그 등록 대기를 함께 처리합니다.
- `SF.create()`, `SF.createAsync()`, `SF.whenDefined()`에서 짧은 이름은 프레임워크 요소를 나타냅니다. `'button'`은 `sf-button`입니다. 패키지 규칙에 명시한 전체 이름(`shop-catalog`)은 그대로 유지합니다([컴포넌트 패키지](#컴포넌트-패키지)).
- 패키지 규칙이 도착하기 전에도 `SF.whenDefined('shop-catalog')`를 사용할 수 있습니다. 이 경우 `shop-catalog`와 `sf-shop-catalog` 모두를 기다리며 먼저 정의되는 쪽에서 완료됩니다. 하이픈이 없는 이름은 항상 프레임워크 이름입니다.
- `core.js` 직후 `SF.RuleLoader.registerPackage()`를 호출해야 하는 스크립트도 먼저 `await SF.ready`를 기다리세요.

## 컴포넌트 패키지

**컴포넌트 패키지**는 자체 디렉터리와 로딩 규칙을 가지며 프레임워크와 같은 로더를 사용하는 스마트 컴포넌트 모음입니다. 패키지 컴포넌트와 그 규칙은 `ui` 배포본에 포함되지 않습니다. 제품은 [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)를 고유 이름으로 선언합니다.

제품 패키지 `pro`에는 `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, 대화용 `sf-chat-*`, 메일 편집기용 `sf-mail-*`, `sf-content-editor` 등 17개 요소가 있습니다. 이들은 코어 규칙이나 `ui`에 없으므로 사용하는 페이지에서 [`pro` 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)를 선언하세요. [미리 빌드된 패키지](/ko/guide/introduction/structure/#미리-빌드된-pro-패키지)는 `simai/ui-pro` 저장소의 릴리스에서 제공합니다. 아래에서는 가상의 `shop` 패키지로 같은 과정을 설명합니다.

로더는 2027-01-01까지 이전 선언 이름 `packages.larena`를 `pro`로 처리하고 `SF.deprecations`에 기록합니다([제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)).

패키지는 [`simai.component-package` 표준](/ko/guide/standards/map/#컴포넌트-패키지-simai-component-package)을 따르며 [`sf-build`로 빌드](/ko/guide/introduction/structure/#sf-build로-패키지-빌드하기)합니다. 패키지 선언과 규칙 파일을 통해 프레임워크 파일이나 코드를 고치지 않고 로더에 컴포넌트를 추가할 수 있습니다([원칙](/ko/guide/introduction/principles/) 8번). 표준 1.1.1은 프레임워크와 같은 2.5.0 스키마로 패키지 컴포넌트 매니페스트를 검증합니다. 이전 표준 1.0.0은 스키마 2.2.0을 지정했습니다. 요구 사항은 동일합니다.

**패키지 선언.** `core.js` 실행 전에 `window.SF_BOOT_CONFIG.packages`에서 각 패키지의 디렉터리를 지정하세요. 다음 예시는 프레임워크와 `shop` 패키지를 자체 호스팅합니다.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

선언하면 다음과 같이 동작합니다.

- 로더가 첫 마크업 분석 전에 `<base>/rule.js`를 불러옵니다. 페이지에서 규칙 파일을 따로 연결할 필요가 없습니다.
- `<shop-catalog>` 같은 패키지 요소를 일반 스마트 요소처럼 작성하면 로더가 패키지 디렉터리에서 파일을 가져옵니다.
- 패키지 컴포넌트도 `SfBaseElement`를 상속하므로 페이지의 언어를 따릅니다. `SF.language.use()`를 호출하면 프레임워크 컴포넌트와 함께 다시 렌더링됩니다.

**태그 접두사.** 패키지 요소는 `shop-catalog`처럼 소유자의 접두사를 사용합니다([패키지 표준](/ko/guide/standards/map/#컴포넌트-패키지-simai-component-package)). 로더는 패키지 규칙에 명시된 태그를 로드합니다. 패키지 규칙만 `sf-`로 시작하지 않는 태그를 등록할 수 있습니다. 접두사 설정은 별도로 두지 않고 규칙에 전체 태그를 지정합니다. `SF.create('shop-catalog')`는 전체 이름을 유지하고 `SF.create('button')`은 프레임워크의 `sf-button`을 가리킵니다. 프레임워크에서 패키지로 옮긴 컴포넌트는 기존 이름을 유지합니다. `pro`의 `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`가 그 예입니다.

패키지 선언에는 다음 필드를 사용합니다.

| 필드 | 용도 |
|:---|:---|
| 이름(`packages`의 키) | 소문자 영문자로 시작하고 소문자 영문자, 숫자, 하이픈을 사용할 수 있습니다. 이 이름으로 패키지 규칙을 저장합니다. |
| `base` | `distr/smart/`와 같은 구조의 패키지 디렉터리. 컴포넌트 파일은 `<base>/<디렉터리>/js/<디렉터리>.js`와 `<base>/<디렉터리>/css/<디렉터리>.css`에 둡니다. |
| `rule` | 규칙 파일 URL. 생략하면 `<base>/rule.js`를 사용합니다. |

**규칙 파일.** 일반 스크립트에서 `SF.RuleLoader.registerPackage`를 한 번 호출합니다.

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

[프레임워크 스마트 컴포넌트의 규칙](#로딩-규칙)과 같은 형식입니다. 로더는 규칙에 패키지 이름을 연결해 컴포넌트 파일을 패키지 디렉터리에서 가져옵니다. 각 의존성은 자체 위치에서 로드합니다. 예를 들어 패키지 규칙이 `cl-icons`에 의존하면 아이콘은 프레임워크 배포본의 `distr/smart/`에서 가져옵니다.

`registerPackage`의 두 번째 인수에 `{rules, base}` 형식으로 디렉터리를 지정할 수도 있습니다. 규칙 파일과 페이지 선언 양쪽에 `base`가 있으면 페이지 선언이 우선합니다. 페이지를 배포하는 프로젝트가 실제 파일 위치를 결정하기 때문입니다.

페이지 시작 후에도 `registerPackage`를 호출할 수 있습니다. 로더가 페이지를 다시 검사하므로 규칙보다 먼저 마크업에 들어 있던 요소도 로드됩니다.

**패키지를 로드할 수 없는 경우.** 로더는 프레임워크의 스마트 컴포넌트 디렉터리에서 대체 파일을 찾지 않습니다. 다음 경우에는 규칙당 한 번, 로드하지 못한 태그와 이유를 콘솔에 경고로 표시합니다.

- 규칙이 페이지에 선언되지 않은 패키지를 참조합니다.
- 패키지에 `base` 디렉터리가 없습니다.
- 규칙 파일을 로드하지 못했거나 파일이 아무 규칙도 등록하지 않았습니다.

**누락 파일.** 패키지의 누락 파일 기록은 `shop::cl-catalog`처럼 패키지 이름을 포함합니다. 따라서 패키지의 `404` 응답이 같은 이름의 프레임워크 파일을 숨기지 않으며 그 반대도 마찬가지입니다([캐시와 URL 버전](#캐시와-url-버전)).

**언어.** 패키지와 프레임워크 컴포넌트는 같은 페이지 언어를 사용합니다. `SF.language.use()`로 양쪽 언어를 함께 변경합니다([인터페이스 언어](/ko/guide/size-and-type/language/)).

**패키지 참조 파일.** 프레임워크 릴리스는 `distr/core/contracts/packages/<이름>.package.json`에 기계 판독용 참조 파일을 제공할 수 있습니다. 이 파일에는 패키지 요소, 규칙, 디렉터리와 각 요소가 요구하는 프레임워크 의존성이 기록됩니다. 컴포넌트 파일은 별도로 제공됩니다. 참조 파일이 있으면 패키지 빌드 명세서를 생성할 때 패키지 규칙과 대조합니다. 일치하지 않으면 명세서를 생성할 수 없습니다([제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)).

패키지를 연결할 때 다음 규칙을 따르세요.

- `core.js` 이전에 `SF_BOOT_CONFIG.packages`에 패키지를 선언합니다.
- 빌드 명세서가 페이지의 [프레임워크 릴리스](/ko/guide/connection/versions/)를 명시한 패키지 빌드를 사용합니다.
- 패키지 소스 커밋을 포함한 별도 경로(예: `/assets/pro/<패키지-커밋>/smart`)로 각 빌드를 제공하는 것이 좋습니다. 문서 예시에서도 이 방식을 사용합니다. 패키지 파일과 코어에는 동일한 [버전 표시](#캐시와-url-버전)가 붙으므로 경로를 바꾸면 패키지 빌드의 주소도 바뀝니다.
- 패키지 파일은 `distr/smart/` 밖에 두세요. 로더는 선언된 패키지 디렉터리에서 찾습니다.
