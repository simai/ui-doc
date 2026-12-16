---
title: "프로젝트에 연결하기"
description: "프로젝트에 프레임워크 배포본을 배치하고 페이지에 연결한 뒤 올바른 릴리스가 로드되는지 확인합니다."
---

# 프로젝트에 연결하기

페이지 템플릿에 스타일시트와 스크립트를 추가하고 Core가 실행되기 전에 전역 설정을 지정합니다. 아래에서 로드 순서, 주요 설정, 프로젝트 고유의 컴포넌트를 두는 위치를 확인하세요.

## 프로젝트 연결

### 배포본의 디렉터리 구조

`distr/`에는 다음 다섯 가지 주요 디렉터리가 있습니다.

```text
distr/
├── core/       코어: core.css, core.js와 그 구성 파일, 스마트 컴포넌트의
│               공통 기반 smart-base.js, 글꼴, 계약 파일
├── utility/    유틸리티 모듈: 모듈과 분기점별 디렉터리
├── component/  일반 컴포넌트: 컴포넌트별 디렉터리
├── rule/       로딩 규칙 레지스트리(rule.json)
└── smart/      스마트 컴포넌트: 각 디렉터리에 js/<이름>.js 스크립트와
                smart.manifest.json 매니페스트가 있음
```

전체 배포본에서 스타일시트와 스크립트는 읽기 쉬운 파일과 축소본을 함께 제공합니다. 예를 들어 `core/css/core.css` 옆에 `core/css/core.min.css`, `core/js/core.js` 옆에 `core/js/core.min.js`가 있습니다. 모듈도 같은 규칙을 따릅니다([축소된 파일](/ko/guide/connection/loader/#축소된-파일)). 아래에서 `core.css`와 `core.js`는 두 형태를 모두 가리킵니다.

자체 호스팅용 배포본은 `simai/ui` 저장소에서 릴리스의 전체 커밋 해시로 가져와 [릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)의 체크섬과 대조합니다. CDN에서는 같은 릴리스의 npm 패키지 `@simai-studio/ui`를 사용합니다. 패키지에는 코어 전체가 들어 있고 유틸리티, 일반 컴포넌트, 스마트 컴포넌트 모듈은 축소본만 들어 있습니다([npm 패키지](/ko/guide/connection/delivery/#npm-패키지)).

빌드된 제품 패키지도 `distr/smart/`처럼 컴포넌트마다 디렉터리가 하나씩 있으며 로딩 규칙 파일 `rule.js`가 있습니다([컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)).

디렉터리는 **통째로 복사**하세요. 로더가 이 구조를 기준으로 파일 주소를 계산하므로 필요한 것처럼 보이는 파일 몇 개만 골라서는 작동하지 않습니다.

### 로드 순서

페이지에 다음 세 가지를 순서대로 추가하세요.

1. 코어 스타일시트 `core.min.css`
2. 코어가 실행되기 전에 읽을 전역 설정
3. 코어 스크립트 `core.min.js`

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

코어는 시작할 때 설정을 읽습니다. `core.js` 실행 후에 `sfPath`를 설정하면 코어가 이미 다른 주소를 선택한 상태입니다.

`core.css`는 별도로 연결해야 합니다. `core.js`는 이 파일을 로드하지 않습니다. 빠뜨리면 유틸리티와 컴포넌트 모듈은 로드되어도 토큰과 기본 스타일이 적용되지 않습니다.

`core.css`는 `sf.base` 레이어에서 `body`의 배경(`--sf-surface-page`), 글자색(`--sf-on-surface`), 기본 글꼴, 글자 크기, 줄 높이를 설정합니다([캐스케이드 레이어](/ko/guide/colour/cascade-layers/)). 프로젝트에서 다른 배경이나 글자색이 필요할 때만 자체 레이어에 `body` 스타일을 지정하세요.

나머지 프레임워크 CSS와 JavaScript는 로더가 연결합니다.

SIMAI Framework는 UTF-8 인코딩 페이지(`<meta charset="utf-8">`)만 지원합니다. windows-1251 같은 다른 인코딩은 지원하지 않습니다.

### 전역 설정

| 설정 | 용도 | 기본값 |
|:---|:---|:---|
| `window.sfPath` | 배포본의 `distr/` 주소 | 코어 스크립트(`core/js/core.js` 또는 `core.min.js`)를 로드한 `distr/` 디렉터리. 코어가 자체 주소를 확인할 수 없으면 CDN의 `simai/ui` 저장소에서 고정되지 않은 `main` 브랜치를 사용하고 콘솔에 경고를 표시합니다. |
| `window.sfSmartPath` | 스마트 컴포넌트를 `distr/smart/` 외부에서 제공할 때 `smart/`를 포함하는 상위 디렉터리의 주소 | `sfPath`와 같으며 컴포넌트는 `<sfPath>/smart/`에서 가져옵니다. |
| `window.SF_BOOT_CONFIG` | 시작 설정. `preloader`, `theme`(자동 테마 선택을 끄는 `false`만 허용, [테마 선택](/ko/guide/colour/themes/#페이지에서-테마를-선택하는-방법)), `icons`, `smart`, `packages`([컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)), `minified`([축소된 파일](/ko/guide/connection/loader/#축소된-파일)), `spinner`(이전 페이지 스피너 모양 설정. 현재 스피너 모양은 하나입니다. [스피너](/ko/components/feedback/spinner/#마크업)), `cacheVersion`, `pluginListVersion`을 지정합니다. | 빈 객체 |
| `window.SF_PRELOADED` | [미리 로드할 모듈 목록](/ko/guide/connection/loader/#운영-빌드용-사전-로딩-계획) | 없음 |
| `window.SF_SMART_TEMPLATE_PATH` | 프로젝트에서 제공하는 스마트 컴포넌트의 [외부 템플릿 디렉터리](#프로젝트-고유의-컴포넌트) | `/local/smart/templates` |

경로와 캐시를 설정할 때는 다음 사항을 확인하세요.

**대부분의 프로젝트는 `sfSmartPath`를 생략합니다.** 로더는 `<sfPath>/smart/`에서 스마트 컴포넌트를 찾으며 `ui` 배포본도 이 위치에 파일을 둡니다. 다른 위치에서 파일을 제공할 때만 이 변수를 설정하세요. 빈 값은 생략한 것으로 처리합니다. 패키지에 들어 있는 컴포넌트의 주소는 패키지 선언에서 지정합니다([컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)).

**코어 구성 파일은 `core.js`를 로드한 위치에서 가져옵니다.** 작은 진입 스크립트인 `core.js`는 규칙, 로더, 스마트 컴포넌트 기반을 자신과 같은 디렉터리에서 추가로 불러옵니다. `core.min.js`는 축소본을, `core.js`는 읽기 쉬운 파일을 선택합니다. 반면 로더는 유틸리티와 컴포넌트 모듈을 `sfPath`에서 가져옵니다. 서로 다른 배포본을 가리키면 한 페이지에 프레임워크 두 버전이 섞입니다. 두 주소 모두 같은 `distr/`를 가리키도록 하세요.

**자체 호스팅 시에는 릴리스 식별자를 캐시 버전으로 사용하세요.** `cacheVersion`과 `pluginListVersion`에는 비어 있지 않은 문자열을 지정할 수 있습니다. 로더가 이 문자열을 `localStorage`의 값과 그대로 비교합니다([캐시와 URL 버전](/ko/guide/connection/loader/#캐시와-url-버전)). 프로젝트에 복사한 배포본에는 두 값 모두 `ui-87018fb0417e` 같은 릴리스 식별자를 넣으세요. 릴리스를 바꿀 때 두 값도 함께 바꾸면 로더가 저장된 모듈 목록을 지우고 모듈 주소에 새 `sf_v` 매개변수를 붙입니다.

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath`는 생략할 수 있습니다.** 이 경우 코어가 자신의 스크립트 주소에서 배포본의 디렉터리를 구합니다. 예를 들어 `…/distr/core/js/core.js`에서 `…/distr/`를 얻습니다. npm 패키지 주소에서 코어를 로드한 페이지는 같은 버전의 패키지에서, 자체 호스팅 페이지는 같은 복사본에서 모듈을 가져옵니다. 문서 예시에서는 모듈 위치와 고정된 버전을 쉽게 확인하도록 `sfPath`를 명시합니다. 코어를 프로젝트 번들에 넣거나 파일 이름을 바꿔 배포본의 `distr/core/js/` 밖에 두는 경우에도 경로를 지정해야 합니다.

`sfPath`가 없고 코어가 자체 주소를 확인할 수 없으면 CDN의 `simai/ui` 저장소 `main` 브랜치로 전환하고 콘솔에 다음과 같이 시작하는 경고를 표시합니다.

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

`main`은 특정 릴리스를 고정하지 않습니다. 또한 `simai/ui` 저장소가 너무 커서 jsDelivr가 GitHub에서 일부 파일을 제공하지 못합니다. 이 경고가 나타나면 `sfPath`를 자체 복사본의 `distr/` 또는 정확한 버전이 들어간 npm 패키지의 CDN 주소로 설정하세요([CDN과 자체 호스팅](#cdn과-자체-호스팅)). iframe 예시에도 같은 규칙이 적용됩니다. 각 문서에는 자체 `sfPath`가 있습니다.

상대 경로인 `sfPath`는 `<base>` 태그를 반영한 문서의 기본 URL을 기준으로 해석합니다. 스크립트 URL은 이 계산에 사용하지 않습니다.

### CDN과 자체 호스팅

| 방식 | 적합한 용도 |
|:---|:---|
| CDN에서 릴리스 버전을 지정한 npm 패키지 `@simai-studio/ui` 사용 | 처음 사용해 보기, 프로토타입, 문서 |
| 프로젝트에 전체 배포본 복사 | 자체 캐시를 운영하고 외부 CDN 의존성을 줄여야 하는 운영 프로젝트 |

자체 호스팅용 복사본은 한 릴리스의 전체 `distr/`를 프로젝트의 공개 디렉터리에 둔 것입니다. 예를 들면 `public/assets/simai-framework/ui/distr/`입니다. 여기에 다른 릴리스의 파일을 섞거나 파일을 직접 수정하지 마세요.

`simai/ui` 저장소에서 릴리스의 전체 커밋 해시로 아카이브를 만들고 [릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)의 `runtime_sources.core.archive_sha256` 값과 체크섬을 대조한 뒤 공개 디렉터리에 압축을 푸세요. 릴리스 기록은 저장소의 `main` 브랜치에 있습니다. 이 문서 사이트의 [`/ai/framework-lock.json`](/ai/framework-lock.json)에서도 `runtime.ui.sha256` 필드로 같은 체크섬을 확인할 수 있습니다.

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# simai-ui/contracts/releases/ui-87018fb0417e.lock.json의 runtime_sources.core.archive_sha256 및
# 이 사이트 /ai/framework-lock.json의 runtime.ui.sha256 값과 비교합니다.
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

이제 배포본이 `public/assets/simai-framework/ui/distr/`에 있습니다.

CDN에 연결할 때는 npm 패키지 `@simai-studio/ui`의 버전을 아래 세 주소에 모두 동일하게 지정하세요.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

`5.20261213.2224`은 릴리스 `ui-87018fb0417e`의 npm 패키지 버전입니다. 다른 릴리스의 버전을 확인하고 커밋에서 버전을 계산하는 방법은 [npm 패키지](/ko/guide/connection/delivery/#npm-패키지)를 참고하세요. unpkg도 `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` 형식의 주소로 같은 파일을 제공합니다. 완성된 페이지는 빠른 시작의 [Core로 페이지 만들기](/ko/guide/introduction/quick-start/#core로-페이지-만들기)에서 확인하세요.

npm 패키지는 유틸리티, 일반 컴포넌트, 스마트 컴포넌트 모듈의 축소본만 제공하며 `.gz` 파일은 제공하지 않습니다. CDN에서 코어는 어느 형태로 연결해도 됩니다. 디버그 모드(`?sf-debug`, `data-sf-debug`, `minified: false`)도 작동합니다. 모듈의 읽기 쉬운 파일이 없으면 로더가 축소본을 사용합니다. 디버깅용 모듈 파일이 필요하면 전체 배포본을 자체 호스팅하세요([축소된 파일](/ko/guide/connection/loader/#축소된-파일)). 제품 패키지는 제품 배포본에 포함되며 [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)로 선언합니다.

정적 사이트에서는 이 태그들을 HTML에, 웹 애플리케이션에서는 공통 페이지 템플릿에 넣습니다. 별도의 서버 측 래퍼는 필요하지 않습니다.

자체 호스팅 서버에서는 로더가 모듈 주소에 버전을 붙이므로 배포 파일을 오래 캐시할 수 있습니다([캐시와 URL 버전](/ko/guide/connection/loader/#캐시와-url-버전)). 어떤 배포본을 로드할지 정하는 HTML 문서에는 긴 캐시 기간을 설정하지 마세요.

### 연결 확인

1. 개발자 도구의 Network 탭에서 모든 프레임워크 파일이 고정된 주소에서 로드되고 `404` 응답이 없는지 확인합니다.
2. Console 탭에서 로딩 오류와 고정되지 않은 `main` 브랜치 경고가 없는지 확인합니다. CDN을 사용하면 모든 프레임워크 주소에 동일한 `@simai-studio/ui` 버전이 표시되어야 합니다.
3. `window.SF?.Loader`가 로더 객체를 반환하는지 확인합니다.
4. 주요 페이지를 모바일과 데스크톱 너비에서 열고 밝은 테마와 어두운 테마를 모두 확인합니다.
5. 프로젝트의 다른 의존성과 함께 릴리스 식별자와 연결한 각 패키지의 빌드 명세서를 기록합니다.

## 프로젝트 고유의 컴포넌트

프레임워크 위에 프로젝트 고유의 컴포넌트를 만들 수 있습니다. **프레임워크는 기반을 제공하고, 프로젝트는 자체 파일을 관리합니다.**

로더는 프레임워크와 선언된 패키지의 규칙을 읽고, 배포본과 패키지 디렉터리 안에서만 파일을 찾습니다([컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)). 프로젝트에서 만든 독립 컴포넌트는 로더가 자동으로 찾지 않습니다. 프로젝트 파일은 `distr/` 밖에 두세요([소스와 빌드된 파일](/ko/guide/connection/delivery/#소스와-빌드된-파일)).

다음 방식으로 프로젝트 컴포넌트를 구현할 수 있습니다.

- **사용자 정의 스마트 컴포넌트.** 프로젝트 스크립트에서 `await SF.ready`로 기다린 뒤 `SF.loadSmartBase()`를 호출합니다. `SF.smart.SfBaseElement`를 상속한 클래스를 만들고 `ProjectGreeting.define('project-greeting')`처럼 자체 태그로 등록합니다. 스크립트는 프로젝트에서 직접 로드하세요. 프레임워크가 향후 추가할 컴포넌트와 충돌하지 않도록 `sf-` 대신 프로젝트 고유의 접두사를 사용합니다. `SF.whenDefined()`와 `SF.create()`는 패키지 규칙에 없는 이름에 `sf-`를 붙이므로([컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)) 자체 태그는 `customElements.whenDefined('project-greeting')`로 기다립니다. 로더가 태그를 인식해 자동으로 로드하게 하려면 [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)로 구성하세요.
- **기존 스마트 컴포넌트의 외부 템플릿.** 동작은 유지하면서 표시만 바꾸려면 프로젝트 디렉터리에 템플릿을 두고 `window.SF_SMART_TEMPLATE_PATH`에 그 위치를 지정하세요. 그러면 `<sf-button template="compact">`가 `<디렉터리>/button/compact/index.js`를 로드합니다. 템플릿은 프로젝트가 신뢰하는 코드여야 합니다.
- **프레임워크 클래스를 사용하는 일반 컴포넌트.** 유틸리티와 컴포넌트 클래스로 마크업을 작성하면 로더가 해당 모듈을 로드합니다.

스마트 컴포넌트와 템플릿을 만드는 방법은 [컴포넌트 디렉터리](/ko/guide/smart-components/folder/), [컴포넌트 개발 위치](/ko/guide/smart-components/folder/#컴포넌트-개발-위치), [마크업과 템플릿](/ko/guide/smart-components/markup/)에서 확인하세요.
