---
title: "배포본과 릴리스"
description: "SIMAI Framework의 소스에서 배포본이 만들어지는 과정과 프로젝트에 사용할 릴리스, 커밋, npm 패키지 버전을 확인하는 방법입니다."
---

# 배포본과 릴리스

프로젝트는 한 릴리스에서 빌드한 파일을 불러옵니다. 이 페이지에서는 소스와 배포본의 관계, 릴리스 기록을 읽는 방법, npm 패키지로 배포본을 사용하는 방법, 프로젝트에서 릴리스를 고정해야 하는 이유를 설명합니다.

## 소스와 빌드된 파일

프레임워크의 소스는 `ui-source` 저장소에서 관리합니다. `ui-builder`는 정확히 지정한 소스 리비전으로 배포본을 빌드합니다. [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)도 같은 빌더를 사용합니다. 이때 제품의 컴포넌트 디렉터리와 고정한 프레임워크 소스 리비전을 함께 사용합니다.

| 저장소 | 내용 | 파일의 루트 디렉터리 |
|:---|:---|:---|
| `ui` (Framework) | 코어, 토큰, 유틸리티, 일반 컴포넌트, 스마트 컴포넌트, 로더, 로딩 규칙 | `distr/` |

`ui`는 **빌드 과정에서 생성되는 저장소**입니다. 수정할 때는 소스를 고치고 배포본을 다시 빌드하세요. 프로젝트에 복사한 `distr/` 안의 파일을 직접 고치면 다음 업데이트에서 변경 사항이 경고 없이 사라집니다.

프로젝트에는 빌더를 설치할 필요가 없습니다. 빌드된 CSS, JavaScript, 글꼴, JSON 파일을 정적 웹 서버나 CDN에서 제공하면 됩니다. 전체 배포본에서 각 모듈의 스타일시트와 스크립트는 로더가 기본으로 사용하는 축소본(`<이름>.min.css`, `<이름>.min.js`)과 디버깅용으로 읽기 쉬운 버전을 함께 제공합니다([축소된 파일](/ko/guide/connection/loader/#축소된-파일)). 미리 압축한 파일을 제공하는 서버를 위해 `ui` 저장소에는 각 파일 옆에 gzip 복사본(`.gz`)도 있습니다. [npm 패키지](#npm-패키지)에서는 `.gz` 복사본과 디버깅용 모듈 파일을 제외해 용량을 줄입니다.

## 릴리스와 릴리스 기록

스마트 컴포넌트는 일반 컴포넌트의 CSS 클래스로 화면을 구성하며 Core의 기본 클래스를 사용합니다([컴포넌트 디렉터리와 매니페스트](/ko/guide/smart-components/folder/)). 따라서 전체 배포본을 하나의 **릴리스**로 묶어 검증하고 배포합니다. 프로젝트에서 릴리스를 하나 고정하면 Core와 스마트 컴포넌트가 함께 고정됩니다.

릴리스 하나는 `ui` 저장소의 빌드 커밋 하나에 대응합니다. 릴리스 식별자에는 해당 커밋 해시의 처음 12자리가 들어갑니다.

| 항목 | 릴리스 `ui-87018fb0417e`의 값 |
|:---|:---|
| 릴리스 식별자 | `ui-87018fb0417e` |
| `ui`의 전체 커밋 해시(자체 호스팅용 복사본과 프로젝트 릴리스 고정에 사용) | `87018fb0417e44798c45131c1a679827e6b441eb` |
| npm 패키지 `@simai-studio/ui`의 버전(CDN 주소에 사용) | `5.20261213.2224` |
| `ui-source` 소스 커밋(패키지의 `framework.lock.json`에 사용) | `39688984276b8cce34ef32fbf382f658c6909503` |
| `ui-builder` 빌더 커밋 | `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
| 릴리스 기록 | `ui` 저장소의 `contracts/releases/ui-87018fb0417e.lock.json`. 커밋 `27bb15097d45e54650b6782e134a3e1c380eafb2`에서 추가되었습니다. |
| 이 릴리스용으로 빌드한 제품 패키지 `pro` | 소스는 `simai/ui-pro`의 커밋 `cfaab360bb397013e3eadec139b60b9d9b9f14e4`입니다([제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)). |

**릴리스 식별자는 Git 태그로 사용할 수 없습니다.** 릴리스에는 태그를 붙이지 않으므로 릴리스 기록의 `tag` 값은 `null`이고 `simai/ui@ui-87018fb0417e` 같은 참조는 존재하지 않습니다. 자체 호스팅용 파일을 가져올 때는 전체 커밋 해시를, CDN 주소에는 해당 릴리스의 [npm 패키지](#npm-패키지) 버전을 사용하세요.

각 릴리스의 **릴리스 기록**은 `ui/contracts/releases/`의 `ui-<리비전>.lock.json`에 있습니다. 적용되는 스키마는 `contracts/schema/framework-release-lock.v2.schema.json`입니다. 이 기록에는 릴리스 리비전, 배포본의 각 부분(`distr`와 `distr/smart`)을 마지막으로 기록한 커밋, 소스와 빌더의 리비전, 아카이브 체크섬이 들어 있습니다. 이 값으로 서버의 파일이 실제로 검증을 거친 릴리스와 일치하는지 확인할 수 있습니다.

**릴리스 기록은 빌드 커밋 다음에 별도 커밋으로 추가됩니다.** 빌드 커밋에는 아직 `contracts/releases/ui-<리비전>.lock.json`이 없습니다. 기록은 `ui` 저장소의 현재 `main` 브랜치에서 읽으세요. 이전 릴리스의 기록도 같은 곳에 있습니다.

**릴리스 순서 확인.** 기록에 날짜가 없고 해시만으로는 순서를 알 수 없습니다. 다음 명령은 기록 파일을 추가한 커밋을 최신순으로 표시합니다.

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

릴리스 기록에서 필요한 값은 다음 필드에 있습니다.

| 필드 | 내용 |
|:---|:---|
| `compatibility_id` | 릴리스 식별자 `ui-<리비전>` |
| `runtime_sources.core.commit` | `ui`의 전체 커밋 해시. 자체 호스팅용 복사본을 가져올 때 사용하며, 이 커밋의 시각으로 npm 패키지 버전을 정합니다. |
| `runtime_sources.core.tag` | `null`. 릴리스에 Git 태그가 없습니다. |
| `runtime_sources.core.runtime_tree` | 해당 커밋의 `distr/` 디렉터리에 해당하는 Git 트리 식별자 |
| `runtime_sources.core.archive_sha256` | `git archive --format=tar <커밋> distr`로 생성한 아카이브의 SHA-256 |
| `runtime_sources.smart` | `distr/smart/`에 해당하는 같은 정보 |
| `build_inputs.source.commit` | 릴리스를 빌드한 `ui-source`의 전체 커밋 해시. 제품 패키지의 `framework.lock.json`에서 이 값을 고정합니다([제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)). |
| `build_inputs.builder.commit` | 릴리스를 빌드한 `ui-builder`의 커밋 |

**릴리스 파일 가져오기.** `simai/ui` 저장소에서 릴리스의 전체 커밋 해시로 `distr/`를 가져온 뒤 릴리스 기록과 대조하세요.

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# runtime_sources.core.archive_sha256 값과 일치해야 합니다.
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# runtime_sources.core.runtime_tree 값과 일치해야 합니다.
```

`VERSION` 파일의 번호는 변경 목록을 읽을 때 참고할 수 있습니다. 호환 여부는 가장 큰 버전 번호를 찾는 대신 릴리스 식별자로 확인하세요.

**제품 패키지 빌드**에는 패키지 파일의 체크섬과 빌드 및 검증에 사용한 프레임워크 릴리스를 담은 명세서가 함께 제공됩니다. 패키지를 빌드할 때는 해당 릴리스를 만든 프레임워크 소스 리비전을 사용하세요([제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)).

## npm 패키지

각 릴리스는 [`@simai-studio/ui` npm 패키지](https://www.npmjs.com/package/@simai-studio/ui)로 배포됩니다. jsDelivr와 unpkg에서는 버전이 포함된 주소로 이 패키지의 파일을 불러올 수 있습니다.

| CDN | 릴리스 `ui-87018fb0417e`의 `distr/` 주소 |
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

이 디렉터리 주소를 `window.sfPath`에 지정합니다. 코어 스타일시트는 그 아래의 `core/css/core.css`, 스크립트는 `core/js/core.js`에 있습니다([로드 순서](/ko/guide/connection/project-setup/#로드-순서)).

**패키지 버전.** 버전은 릴리스 커밋의 UTC 날짜와 시각으로 정해지며 형식은 `5.<연도><월><일>.<시><분>`입니다. 마지막 부분에서 맨 앞의 0은 생략합니다. 예를 들어 09:05 UTC는 `905`, 15:59 UTC는 `1559`가 됩니다. 릴리스를 식별하는 값은 커밋이며 버전은 npm에서 해당 릴리스를 찾는 주소입니다. 버전에 대응하는 릴리스는 패키지의 `package.json`에 있는 `simai` 필드에서 확인하세요.

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**패키지 구성.** npm 패키지의 `distr/`에는 코어(`distr/core/`)의 일반 파일과 축소본이 모두 들어 있습니다. 유틸리티, 일반 컴포넌트, 스마트 컴포넌트 모듈에는 축소본(`<이름>.min.css`, `<이름>.min.js`)만 들어 있으며, 패키지에는 `.gz` 복사본도 없습니다. 로더는 기본적으로 축소본을 사용합니다. 디버그 모드에서도 일반 모듈 파일이 없으면 축소본을 불러오므로 페이지는 동일하게 작동합니다. 디버깅용 일반 모듈 파일은 `ui` 저장소의 전체 배포본에서 받을 수 있습니다([축소된 파일](/ko/guide/connection/loader/#축소된-파일)). `distr/` 옆의 `package-manifest.json`에는 릴리스, 커밋, 버전과 함께 각 파일의 SHA-256이 `integrity` 속성에 사용할 수 있는 `sha256-…` 형식으로 들어 있습니다.

**CDN 주소를 요청하기 전에 npm에 그 버전이 있는지 확인하세요.** jsDelivr는 `404` 응답을 캐시하므로 패키지를 나중에 배포해도 그 주소에서 파일을 바로 받을 수 없을 수 있습니다. 먼저 `npm view @simai-studio/ui versions`로 배포된 버전을 확인하세요.

자체 호스팅 시에는 `simai/ui` 저장소에서 릴리스의 전체 커밋 해시를 지정해 전체 `distr/`를 가져오세요. 이 배포본에는 디버깅용 파일과 `.gz` 복사본도 있습니다([CDN과 자체 호스팅](/ko/guide/connection/project-setup/#cdn과-자체-호스팅)).

## 릴리스에 맞는 제품 패키지 찾기

SIMAI Pro 패키지는 특정 프레임워크 릴리스용으로 빌드합니다. 호환되는 조합은 [패키지 목록](https://github.com/simai/ui-pro/releases/download/package-index/releases.json)에서 확인하세요. `by_framework`에는 각 릴리스에 맞는 패키지가 최신순으로 표시됩니다. `packages`에는 빌드의 선후를 비교할 수 있도록 각 패키지에 `1.20261030.1242` 같은 버전이 표시됩니다. 프로젝트에서는 `pro-<12>` 코드로 패키지를 고정하세요.

## main과 latest 대신 릴리스 고정하기

`main` 브랜치와 `latest` 주소가 가리키는 내용은 언제든지 바뀔 수 있습니다. 프로젝트가 `main`을 참조하면 어느 날 별다른 표시 없이, 프로젝트용으로 배포하거나 해당 페이지와 함께 검증한 적이 없는 빌드를 불러올 수 있습니다.

운영 프로젝트에서는 항상 릴리스에 맞춰 프레임워크 주소를 고정하세요. 자체 호스팅에는 전체 커밋 해시를, CDN에는 정확한 npm 패키지 버전을 사용합니다. npm의 `latest` 태그로는 프로젝트 릴리스를 고정할 수 없습니다. 제품 패키지도 사용한다면 패키지 빌드 명세서에 같은 프레임워크 릴리스가 명시되어 있어야 합니다.
