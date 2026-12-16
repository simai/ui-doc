---
title: "프레임워크의 구조"
description: "프레임워크 소스가 어떻게 배포본이 되고 프로젝트가 특정 버전을 고정해 사용하는지 알아봅니다."
---

# 프레임워크의 구조

프레임워크는 소스 저장소, 빌드된 배포본, 릴리스, 제품별 컴포넌트 패키지, 로더, 문서로 이루어집니다. 각각 무엇을 담고 있으며 서로 어떻게 연결되는지 살펴봅니다.

## 소스와 배포본

프레임워크 개발은 소스 저장소에서 이루어지고 프로젝트에서는 빌드된 배포본을 사용합니다.

| 저장소 | 용도 | 변경할 위치 |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Core, 로더, 유틸리티, 컴포넌트, 스마트 컴포넌트, 호스트 포트, 계약, 테스트의 소스 | 프레임워크 코드 수정 |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | [`sf-build`](#sf-build로-패키지-빌드하기)로 소스에서 배포본과 패키지를 재현 가능하게 빌드 | 빌드 도구 수정 |
| [`simai/ui`](https://github.com/simai/ui) | `distr/` 아래에 Core, 로더, 유틸리티, 컴포넌트, 스마트 컴포넌트, 로드 규칙을 담은 배포본 | 소스에서 자동 생성 |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | 같은 릴리스를 CDN용으로 배포. Core 전체와 압축 모듈 포함. [npm 패키지](/ko/guide/connection/delivery/#npm-패키지) 참조 | `ui`에서 게시 |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | 공개 문서 | 문서 수정 |

`ui` 배포본에는 페이지에 필요한 모든 파일이 있습니다. **Core**(`distr/core`)에는 기본 스타일, 토큰, 테마, 로더, 공통 스마트 컴포넌트 기반(`core/js/smart-base.js`)이 들어 있습니다. 페이지의 모든 스마트 컴포넌트가 같은 기반을 공유합니다. 나머지는 유틸리티(`distr/utility`), 컴포넌트(`distr/component`), 로드 규칙(`distr/rule`), 스마트 컴포넌트(`distr/smart`)입니다. 스마트 컴포넌트에는 Core가 필요합니다.

`ui`는 소스에서 빌드하세요. 배포본을 직접 수정하면 다음 빌드에서 덮어씁니다.

각 `ui` 릴리스는 npm 패키지 `@simai-studio/ui`로도 배포됩니다. 버전은 릴리스 커밋의 타임스탬프에서 파생되며 해당 커밋은 릴리스에 기록됩니다. [npm 패키지](/ko/guide/connection/delivery/#npm-패키지)

제품 전용 스마트 컴포넌트는 각 제품이 관리하고 배포합니다. [제품별 컴포넌트 패키지](#제품별-컴포넌트-패키지)

## 릴리스

**릴리스**는 Core, 유틸리티, 컴포넌트와 스마트 컴포넌트를 함께 검증한 `ui` 빌드입니다. ID는 `ui-<revision>` 형식이며 revision은 `ui` 빌드 커밋의 처음 12자입니다. 릴리스 기록은 `contracts/releases/ui-<revision>.lock.json`입니다. 릴리스 ID와 Git 태그는 별개입니다. URL과 프로젝트의 고정 버전에는 릴리스 기록의 전체 커밋을 사용합니다. [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)

릴리스 전체를 고정하세요. `main` 브랜치와 `latest`는 예고 없이 바뀔 수 있습니다. [배포](/ko/guide/connection/delivery/), [릴리스 고정](/ko/guide/connection/versions/), [프로젝트 업데이트](/ko/guide/connection/updating/#프로젝트-업데이트-절차)

## 제품별 컴포넌트 패키지

**각 컴포넌트는 유지·관리하는 프로젝트에 속합니다.** 프레임워크에는 범용 컴포넌트가 들어갑니다. 공개 저장소 `simai/ui-pro`(SIMAI Pro)는 여러 SIMAI 제품이 공유하는 관리 화면 및 채팅용 고급 스마트 컴포넌트를 관리합니다. 제품은 이를 빌드된 **제품 패키지**로 받습니다. `pro`에는 관리용 `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, 채팅용 `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, 이메일 편집용 `sf-mail-*`, `sf-content-editor`가 포함됩니다. 자세한 내용은 스마트 컴포넌트 참조 문서를 확인하세요. 변경 확인용 `sf-confirm-change`는 프레임워크가 제공합니다.

패키지 소스는 `simai/ui-pro`의 `components`에 있습니다. PolyForm Small Business 1.0.0 또는 PolyForm Noncommercial 1.0.0 라이선스를 선택하거나 SIMAI에 상용 라이선스를 요청할 수 있습니다. Larena 안에서는 Larena 라이선스가 적용됩니다. 패키지는 [`simai.component-package` 표준](/ko/guide/standards/map/#컴포넌트-패키지-simai-component-package)과 문서화된 확장 지점만 사용합니다([설계 원칙](/ko/guide/introduction/principles/) 8항). 표준 1.1.1판이 고정한 매니페스트 스키마는 2.5.0이며 이전 1.0.0판은 2.2.0을 고정했습니다. 요구 사항은 같습니다.

패키지의 이전 이름은 `larena`였습니다. 2027년 1월 1일까지 로더는 `SF_BOOT_CONFIG.packages.larena`를 동일한 기본 경로와 규칙을 쓰는 `pro` 선언으로 처리하고 각 사용을 `SF.deprecations`에 기록합니다. 같은 빌드는 `simai/larena-ui`의 `larena-<12>` 릴리스에도 기존 이름으로 제공됩니다.

제품 패키지는 다음과 같이 구성합니다.

- **소스 위치.** 제품 UI 저장소의 루트나 하위 디렉터리에 프레임워크 소스와 같은 구조를 만듭니다. 각 컴포넌트의 `src/smart/<folder>/`에는 진입점 `index.js`, 로드 규칙 `rule.js`, 매니페스트 `smart.manifest.json`, 템플릿과 스타일이 있습니다. [컴포넌트 디렉터리](/ko/guide/smart-components/folder/#컴포넌트-디렉터리)를 참고하세요. 테스트는 `tests/`에 둡니다. 패키지 폴더에서 빌드에 포함되는 디렉터리는 `src/`, `tests/`, `docs/`입니다. 컴포넌트 하나를 갖춘 전체 패키지 예시는 다음과 같습니다.

  ```text
  acme-ui/
    framework.lock.json              패키지에서 사용하는 프레임워크 리비전
    sf-build.config.json             빌드 설정
    src/smart/acme-counter/
      index.js                       컴포넌트 클래스
      rule.js                        로드 규칙
      smart.manifest.json            매니페스트
      js/templates/default.js        기본 템플릿
      js/templates/default.css       템플릿 스타일
    tests/acme-counter.test.mjs      패키지 테스트
  ```

  각 파일의 용도는 [컴포넌트 폴더 안내](/ko/guide/smart-components/folder/#컴포넌트-디렉터리), 매니페스트 요구 사항은 [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/)를 참고하세요.
- **가져오기와 스타일.** 내장 컴포넌트와 마찬가지로 상대 경로로 프레임워크를 가져옵니다. 기반 클래스는 `smart-base`의 기본 내보내기이며, 다른 내보내기에는 이름을 지정합니다.

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  `import {SfBaseElement} from '../../core/js/smart-base'`처럼 이름으로 기반 클래스를 가져오면 빌드는 끝나도 클래스가 정의되지 않아 요소가 등록되지 않습니다. 빌더는 패키지를 프레임워크 소스에 겹쳐 상대 경로를 해석합니다. 컴포넌트는 실행 시 [공통 스마트 컴포넌트 기반](/ko/guide/connection/loader/#스마트-컴포넌트-공통-기반)에서 `lit`와 그 지시자, `smart-base`, `page-language`, `position`, `control-spacing`을 공급받습니다. 다른 가져오기는 컴포넌트 파일로 번들링합니다.

  스타일은 템플릿 옆 `js/templates/default.css`에 두고 템플릿에서 `import './default.css'`로 가져옵니다. 로드 규칙에 `css: true`를 선언하면 빌드가 `<folder>/css/<folder>.css`를 생성합니다. 프레임워크의 [캐스케이드 레이어](/ko/guide/colour/cascade-layers/)에 따라 외형은 `@layer sf.components`, 상태는 `@layer sf.states`에 작성하세요.
- **프레임워크 리비전.** 패키지 루트의 `framework.lock.json`은 기반 클래스, 보조 모듈, 필드 렌더러를 제공하는 소스 리비전을 정확히 고정합니다. 패키지는 프레임워크 파일 옆에 파일을 추가할 수 있지만 기존 파일을 대체할 수는 없습니다.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "4b03a636dfc51e23d0976e230eca0d18730b031c"
    }
  }
  ```

  위와 동일한 `schema` 문자열을 사용합니다. `source.repository`는 `simai/ui-source`, `source.revision`은 프레임워크 릴리스를 빌드한 전체 소스 커밋입니다. [릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)의 `build_inputs.source.commit`에서 확인하세요. 예제는 `ui-22467e65a6a9`의 소스 리비전을 사용합니다. 선택 필드 `package`를 작성하면 빌드의 패키지 이름과 일치해야 합니다. 빌더가 읽는 필드는 이것이 전부입니다.
- **컴포넌트 규칙.** `src/smart/<folder>/rule.js`에 `cl-<folder>` 규칙을 하나만 정의합니다. 정규식, 함수, `package` 필드 없이 일반 데이터로 작성합니다.

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  `relation`에는 렌더링에 사용하는 모든 프레임워크 요소의 규칙을 나열합니다. 스마트 컴포넌트(`<sf-icon>`의 `cl-icons`)와 템플릿의 클래스 기반 컴포넌트(`sf-button`의 `buttons`, `sf-icon` 클래스의 `icons`)를 모두 포함합니다. 릴리스의 `distr/rule/rule.json`에 있는 `name`을 사용하세요. 의존성을 빠뜨리면 다른 요소가 해당 스타일을 요청할 때만 로드됩니다. 빈 페이지에 패키지 버튼만 두면 스타일이 없는 버튼이 보일 수 있습니다.

  `sf-build package`와 `sf-build verify package`는 누락된 의존성에 대해 경고하고 추가할 규칙을 알려 줍니다. 템플릿 태그, `createElement` 또는 `SF.create`로 만든 요소, `component: {type: …}` 같은 선언을 확인합니다. `SF.Loader.ensureSmartElementLoaded`로 명시적으로 불러온 요소에는 경고하지 않습니다. 경고가 있어도 빌드는 계속됩니다.

  빌더는 개별 규칙을 하나의 [패키지 규칙 파일](/ko/guide/connection/loader/#컴포넌트-패키지)로 통합합니다.
- **요소 이름.** 새 태그는 `shop-catalog`처럼 소유자 이름을 접두사로 사용합니다. 로더는 패키지 규칙에 선언한 태그를 인식합니다. `sf-` 이름 공간 밖의 태그는 패키지 규칙에서만 선언할 수 있습니다. 프레임워크에서 패키지로 이동한 컴포넌트는 [컴포넌트 패키지 표준](/ko/guide/standards/map/#컴포넌트-패키지-simai-component-package)에 따라 원래 이름을 유지합니다. `pro`의 예는 `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`입니다. 폴더에도 소유자 접두사를 포함한 전체 이름(예: `acme-counter`)을 사용하면 규칙 이름(`cl-acme-counter`)이 프레임워크 규칙과 겹치지 않습니다.
- **테스트.** 패키지 소유자는 사용 전에 고정한 리비전과 빌드한 패키지에서 패키지 테스트와 브라우저 검사를 실행합니다. `sf-build`가 이를 실행하지는 않습니다. `--workspace`, `--keep-workspace`로 작업 공간을 보존하세요([sf-build로 패키지 빌드](#sf-build로-패키지-빌드하기)). `wave-1/overlay`에는 프레임워크 소스와 패키지의 `src/`, `tests/`, `docs/`가 겹쳐 있으므로 프레임워크 테스트와 같은 경로를 쓸 수 있습니다. Node.js 기본 테스트 러너용 파일을 `tests/*.test.mjs`에 작성합니다. 두 테스트 모음이 `tests/`를 공유하므로 `node --test tests/acme-*.test.mjs`처럼 접두사로 패키지 테스트를 선택합니다. 같은 위치에서 `node scripts/sf-contract.mjs build`를 실행하면 매니페스트 전체를 스키마와 대조합니다. 종료 코드 0은 통과를 뜻하며 필요한 의존성은 빌드 중 설치됩니다. 최소한의 패키지 테스트 예시는 다음과 같습니다.

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter가 태그를 선언한다', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```

- **빌드.** `ui-builder`의 [sf-build 도구](#sf-build로-패키지-빌드하기)는 패키지를 고정한 프레임워크 소스 위에 두 번 빌드합니다. 두 결과는 바이트 단위로 일치해야 합니다. 결과물 `smart/`에는 `rule.js`와 컴포넌트별 `<folder>/js/<folder>.js`가 들어갑니다. 스타일이 있는 경우 `<folder>/css/<folder>.css`도 들어갑니다. 로더는 기본적으로 압축한 `.min.js`, `.min.css`를 사용합니다. 변경은 소스에 반영한 뒤 다시 빌드하세요.
- **배포.** 제품은 빌드한 `smart/`를 빌드에 사용한 프레임워크 릴리스와 함께 제공합니다. 결과물은 별도 빌드 저장소 없이 Git 외부에서 배포합니다. `pro`는 Larena 배포본이나 소스 저장소 `simai/ui-pro`의 [미리 빌드된 패키지 릴리스](#미리-빌드된-pro-패키지)에서 받습니다. 빌드 명세서에 필요한 프레임워크 릴리스가 기록됩니다. 페이지에 `SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}`를 선언하면 로더가 `<base>/rule.js`에서 [규칙 파일](/ko/guide/connection/loader/#컴포넌트-패키지)을 가져옵니다. 배포 시 `smart/`는 명세서의 `package_source.revision`이 들어간 경로에 두고 그 경로를 `SF_BOOT_CONFIG`를 출력하는 페이지 설정이나 템플릿에 기록합니다. 그래야 경로와 명세서가 일치합니다.
- **패키지 빌드 명세서.** 모든 패키지 빌드에 명세서가 포함됩니다. 아래와 같이 프로젝트가 이를 사용해 패키지를 고정합니다.
- **라이선스.** 패키지의 컴포넌트에는 제품 라이선스가 적용됩니다. 프레임워크(`ui`)는 Apache 2.0을 사용합니다. [설계 원칙](/ko/guide/introduction/principles/)

**패키지 빌드 명세서** `package-receipt.json`은 `schema_id`에 형식 `simai.framework.product-package-receipt`를 기록하고 `schema_version`에 주 버전을 기록합니다. 사용한 입력과 도구, 빌드 결과를 확인할 수 있습니다.

| 필드 | 내용 |
|:---|:---|
| `package` | 패키지 이름 |
| `loader` | 페이지 구성: `SF_BOOT_CONFIG.packages.<name>.base`, `smart` 디렉터리, `smart/rule.js` 규칙 파일 |
| `package_source` | 저장소, 리비전, 패키지 디렉터리 경로, 해당 디렉터리의 Git 트리 |
| `licence` | 빌드 시점의 패키지 디렉터리 `package.json`에서 가져온 `{ref}` 객체. `license`는 SPDX 식별자, `LicenseRef-…` 또는 SPDX 표현식입니다. `pro`의 값은 `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`입니다. `package.json`이나 `license`가 없거나 값이 `UNLICENSED`이면 명세서를 발급하지 않습니다. |
| `framework` | 프레임워크 소스 리비전과 해당 `ui-<revision>` 릴리스. 일치하는 릴리스가 없으면 `null` |
| `builder` | 빌더 리비전과 작업 트리의 변경 유무 |
| `node` | 빌드에 사용한 Node.js 버전 |
| `output` | 파일 수, 파일 목록 체크섬(`manifest_sha256`), `package-<name>.tar` 이름과 체크섬(`archive_sha256`) |
| `required_files` | 규칙 파일, 각 컴포넌트 스크립트, 규칙에서 선언한 스타일시트의 SHA-256과 크기 |
| `inventory` | 컴포넌트와 규칙 수, 태그별 규칙·폴더·JS/CSS 제공 여부·의존성 |
| `package_reference` | 프레임워크 릴리스의 패키지 참조와 비교한 결과 `{path, release, status}`. 상태는 `agrees`, `absent`, `no-release`, `not-checked` 중 하나입니다. 새 패키지는 해당 릴리스에 참조가 없어 보통 `absent` 경고가 발생합니다. |
| `files` | 패키지 내 모든 파일의 SHA-256과 크기 |
| `claims` | `production_ready: false`. 이 명세서는 운영 배포 준비 여부를 보증하지 않습니다. |

[`sf-build package`](#sf-build로-패키지-빌드하기) 한 번으로 패키지를 두 차례 빌드하고 명세서를 발급합니다. 결과는 `smart/`, `package-receipt.json`, 바이트 단위로 재현 가능한 `package-<name>.tar`입니다.

명세서를 사용할 때 다음 사항을 확인하세요.

- 검증을 통과하고 두 빌드가 바이트 단위로 일치해야 명세서가 발급됩니다.
- `--ui`를 지정하면 빌더는 모든 의존성이 패키지나 릴리스의 규칙으로 해석되는지, 태그 충돌이 없는지, `distr/core/contracts/packages/<name>.package.json`의 릴리스 참조와 패키지 규칙이 일치하는지 확인합니다. 참조가 없으면 경고합니다.
- [프레임워크 릴리스와 패키지를 함께 고정](/ko/guide/connection/versions/)합니다. `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` 또는 `output.archive_sha256`, `required_files`의 체크섬을 기록하고 실제 제공하는 파일과 비교하세요.
- 업데이트할 때는 게시된 프레임워크 릴리스를 선택하고 그 소스 리비전을 패키지의 `framework.lock.json`에 고정합니다. 패키지 테스트를 실행한 뒤 재빌드하여 새 명세서를 받습니다.

호스트 포트와 테스트 모음, 필드 렌더러, 구성 편집기의 공통 부분은 프레임워크에 남습니다. 제품 컴포넌트는 [프레임워크 공개 포트](/ko/guide/smart-components/data/#포트)를 통해 애플리케이션 데이터에 접근합니다. 애플리케이션이 호스트를 구현하고 [포트 계약 및 테스트 모음](/ko/guide/standards/ports/)으로 검증합니다.

### `sf-build`로 패키지 빌드하기

**`sf-build`**는 프레임워크와 컴포넌트 패키지를 빌드합니다. `ui-builder` 저장소에는 CLI(`bin/sf-build.js`)와 Node.js API(`libs/api.js`)가 있습니다. CLI가 인수를 해석한 뒤 API를 호출하므로 두 인터페이스의 결과는 같습니다.

**접근 권한.** `ui-builder`, `ui-source`, 배포본 `ui`는 Apache 2.0으로 공개됩니다. 패키지 빌드에는 두 소스 저장소의 작업 복사본이 필요합니다(아래 요구 사항 참조). `simai/ui-source`에는 릴리스 `ui-82fc0ba882ba`부터 소스 리비전이 공개되어 있습니다. 이전 릴리스를 대상으로 빌드하려면 프레임워크 팀을 통해 비공개 소스 기록 보관소에 접근해야 합니다.

`sf-build`는 패키지 구조, 규칙, 재현성과 명세서를 검증합니다. [컴포넌트 패키지 표준](/ko/guide/standards/map/#컴포넌트-패키지-simai-component-package)의 `manifest-conforms` 요건에 따라 패키지 테스트는 컴포넌트 매니페스트를 스키마 2.5.0과 대조해야 합니다.

**명령**

| 명령 | 동작 | `--out`의 결과 |
|:---|:---|:---|
| `sf-build package` | `framework.lock.json`에 고정한 리비전으로 두 번 빌드하고 결과를 비교한 뒤 명세서 발급 | `smart/…`, `package-receipt.json`, `package-<name>.tar` |
| `sf-build framework` | `ui-source` 작업 복사본에서 Core, 컴포넌트, 유틸리티, 스마트 컴포넌트를 두 번 빌드해 비교 | `core/`, `component/`, `utility/`, `smart/`, `build-report.json` |
| `sf-build verify package`, `sf-build verify framework` | 두 번 빌드한 결과 비교 | 없음. 두 결과를 보존하려면 `--workspace` 사용 |
| `sf-build receipt --report <report.json>` | 검증된 패키지 빌드 보고서로 명세서 발급 | `--out` 사용 시 `sf-build package`와 동일 |

전체 옵션은 `sf-build --help`를 실행해 확인합니다. 자주 쓰는 옵션은 `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace`, `--json`입니다.

**설정 파일: `sf-build.config.json`**

`sf-build.config.json`을 패키지 디렉터리 옆이나 저장소 루트에 둡니다. 형식 이름은 `simai.sf-build.config`, 스키마는 `ui-builder`의 `schemas/sf-build.config.v1.schema.json`입니다. 다음 예제는 `resources/ui`의 `acme` 패키지를 빌드합니다.

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| 필드 | 필수 여부 | 용도 |
|:---|:---|:---|
| `schema` | 필수 | 위에 표시된 버전별 `simai.sf-build.config` 형식 이름. [이름과 버전](/ko/guide/standards/map/#이름과-버전) 참조 |
| `package.name` | 필수 | `SF_BOOT_CONFIG.packages`의 키이자 규칙 파일에 등록하는 이름. 영문 소문자로 시작하고 ASCII 소문자, 숫자, 하이픈만 사용합니다. |
| `package.kind` | 필수 | 패키지 종류. 컴포넌트 패키지는 `components`입니다. |
| `package.path` | 선택 | `framework.lock.json`과 `src/smart/<folder>/`가 들어 있는 폴더. 기본값은 설정 파일의 폴더입니다. |
| `package.revision` | 선택 | 빌드할 패키지 저장소 커밋. 기본값은 `HEAD`이며 커밋된 파일만 읽습니다. |
| `package.repository` | 선택 | 명세서에 기록할 저장소 ID(예: `simai/acme`). 기본값은 `origin` 원격의 GitHub 저장소입니다. |
| `framework.source` | 선택 | 패키지의 `framework.lock.json`에 고정한 리비전을 포함하는 `ui-source` 작업 복사본 |
| `framework.ui` | 선택 | `ui` 작업 복사본. 빌더는 고정한 소스 리비전에 해당하는 릴리스를 찾아 패키지를 검증합니다. 현재 `main` 브랜치처럼 [릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)이 있는 체크아웃을 사용하세요. |
| `out` | 선택 | 출력 디렉터리 |
| `workspace` | 선택 | 실행할 때마다 새로 만드는 디렉터리. `ui-builder`, 패키지 저장소, `ui-source` 밖에 있어야 하며 기본값은 임시 디렉터리입니다. |

설정 규칙은 다음과 같습니다.

- 알 수 없는 필드는 스키마가 거부합니다.
- 상대 경로는 설정 파일이 있는 디렉터리를 기준으로 해석합니다.
- CLI와 API 인수가 환경 변수(`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`)보다 우선하고 환경 변수가 파일 설정보다 우선합니다. 빌드 서버는 설정 파일을 고치지 않고 자체 체크아웃을 사용할 수 있습니다.
- `--config`가 없으면 `package`와 `verify package` 명령은 현재 디렉터리에 있는 `sf-build.config.json`을 사용합니다.

**출력 디렉터리: `--out`**

`--out` 옵션 또는 설정 파일의 `out`으로 출력 폴더를 선택합니다. 패키지 빌드 결과에는 다음이 포함됩니다.

- `smart/`: `smart/<folder>/js/<folder>.js`와 `smart/<folder>/css/<folder>.css` 등 컴포넌트 파일 및 `smart/rule.js` 규칙 파일. [`SF_BOOT_CONFIG.packages.<name>.base`](/ko/guide/connection/loader/#컴포넌트-패키지)를 이 디렉터리로 설정합니다.
- `package-receipt.json`: [패키지 빌드 명세서](#제품별-컴포넌트-패키지).
- `package-<name>.tar`: 동일한 빌드를 담은 재현 가능한 아카이브.

출력 디렉터리에는 다음 규칙이 적용됩니다.

- 빌더는 결과를 인접한 임시 디렉터리에 먼저 생성하고 명세서와 대조한 후 `--out`으로 이동합니다.
- 비어 있지 않은 `--out`을 교체하려면 `--replace-out`과 `sf-build`가 생성한 파일(`package-receipt.json` 또는 `build-report.json`)이 필요합니다. 다른 도구가 만든 디렉터리는 보존합니다.
- 출력 디렉터리 안에 빌더, 패키지 디렉터리, `ui-source` 작업 복사본이 들어갈 수 없으며 출력 디렉터리도 빌드 작업 공간 안에 둘 수 없습니다.
- `--workspace`는 새 디렉터리여야 하며 `ui-builder`, 패키지 저장소 전체, `ui-source` 밖에 둡니다. 소스 옆 `build/`처럼 패키지 저장소 안의 경로를 지정하면 종료 코드 `2`(`USAGE`)와 오류 메시지 `workspace root must be outside the builder, the package repository and ui-source`가 반환됩니다.
- `sf-build package`에는 `--out` 또는 `--workspace`가 필요합니다. `--out`이 없으면 빌드와 명세서는 작업 공간에 남습니다.
- `--out`을 지정해 성공하면 임시 작업 공간을 정리합니다. 실패하면 진단할 수 있도록 보존합니다.

**JSON 출력**

`--json`을 지정하면 CLI는 표준 출력에 하나의 `simai.sf-build.result` JSON 문서를 기록하고 Node.js API는 같은 객체를 반환합니다. 옵션을 생략하면 표준 오류로 진행 상황을 출력하고 마지막에 짧게 요약합니다.

| 필드 | 호출자가 확인할 내용 |
|:---|:---|
| `status` | `PASS` 또는 `FAIL`. 성공 여부는 이 필드로 판단합니다. |
| `exit_code` | 종료 코드(아래 참조). |
| `error` | 성공 시 `null`. 실패 시 원인을 설명하는 `{code, message}`. |
| `out.runtime` | `<out>/smart`의 경로. `SF_BOOT_CONFIG.packages.<name>.base`로 제공합니다. |
| `out.receipt` | 프로젝트에서 고정할 `<out>/package-receipt.json` 경로. |
| `out.archive` | `package-<name>.tar` 경로. |
| `output.manifest_sha256`, `output.archive_sha256` | 명세서와 일치하는 파일 목록 및 아카이브 체크섬. |
| `framework.release` | 고정된 리비전으로 빌드한 프레임워크 릴리스. 찾지 못하면 `null`. |
| `package_reference` | 프레임워크 릴리스의 [패키지 참조](/ko/guide/connection/loader/#컴포넌트-패키지)와 비교한 결과. |
| `warnings` | 빌드를 중단하지 않는 경고. |

**종료 코드**

| 코드 | 결과 | `error.code` |
|:---|:---|:---|
| `0` | 두 빌드가 일치하며 명세서와 출력 파일이 생성됨 | — |
| `1` | 빌드 실패 또는 두 빌드의 결과 불일치 | `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` | 인수, 구성 또는 출력 디렉터리가 잘못됨 | `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` | 패키지가 프레임워크 릴리스와 달라 명세서 발급이 거부됨 | `RECEIPT_REFUSED` |
| `4` | 지원하지 않는 환경 | `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**Node API**

`<ui-builder>/libs/api.js`는 `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig`, `validateConfig`, `EXIT_CODES`, `RESULT_SCHEMA`, `SfBuildError`를 내보냅니다. CLI 옵션은 API에서 `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace`, `keepWorkspace`와 같은 camelCase 이름을 씁니다. 추가 옵션은 `config`, `cwd`(상대 경로 기준), `env`, `onProgress(message)`입니다. 다음은 제품의 Node.js 빌드 스크립트(`build-ui.mjs`, ES 모듈)에서 패키지를 빌드하는 예입니다.

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

빌드 오류, 명세서 발급 거부, 잘못된 인수처럼 예상 가능한 실패에서는 예외를 던지지 않고 `status: "FAIL"`인 객체를 반환합니다. 호출 쪽 스크립트에서 `status`를 확인하세요.

**제품 빌드에서 sf-build 호출하기**

다음 두 방법을 사용할 수 있습니다.

- 빌드 스크립트에서 `sf-build.config.json`이 있는 디렉터리로 이동해 `node <ui-builder>/bin/sf-build.js package --replace-out --json`을 실행하고 표준 출력에서 JSON 결과를 읽습니다.
- Node.js에서는 위와 같이 `buildPackage`를 호출합니다.

성공하면 명세서에 지정된 프레임워크 릴리스와 함께 `out.runtime`을 `SF_BOOT_CONFIG.packages.<name>.base`로 제공하고 `out.receipt`를 그 릴리스와 함께 고정합니다. [릴리스 고정](/ko/guide/connection/versions/)

**빌드 요구 사항**

- `ui-builder` Git 체크아웃에서 `yarn install --frozen-lockfile`로 의존성을 설치하고 `sf-build`를 실행합니다. 빌더는 모든 보고서에 자신의 커밋을 기록합니다. `.git`가 없는 사본은 `BUILDER_NOT_A_CHECKOUT`으로 실패합니다.
- 빌더를 고정합니다. 릴리스 기록의 `build_inputs.builder.commit`에는 프레임워크 빌드 도구 리비전이 있습니다. 해당 릴리스용 패키지를 빌드할 때 같은 커밋이나 이후 커밋을 사용합니다. 패키지 명세서의 `builder`에 실제 커밋이 기록됩니다. [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)
- Node.js 20.19.0 이상과 `git`을 설치합니다.
- `package`와 `receipt` 명령에는 명세서를 작성할 `python3`이 필요합니다.
- 패키지의 `framework.lock.json`에 고정한 리비전을 포함하는 `ui-source` 체크아웃을 제공합니다. `--ui-source`, `SF_BUILD_UI_SOURCE` 또는 `framework.source`를 지정하세요.
- 두 빌드 과정 모두 빌더에 고정된 의존성을 다시 설치하므로 Yarn 캐시나 네트워크 접속이 필요합니다.

#### 테마 패키지

`sf-build`는 컴포넌트 외에 테마도 패키지로 빌드합니다. 프레임워크의 색상 계산 방식으로 사이트나 제품의 색상을 생성합니다. 테마 패키지에는 두 파일이 들어갑니다.

- `framework.lock.json`은 컴포넌트 패키지와 마찬가지로 테마 규칙을 제공하는 `ui-source` 리비전을 고정합니다.
- `theme.json`은 `{"schema": "simai.framework.theme-source", "schema_version": 1}`을 선언하고 `color`(`#rgb` 또는 `#rrggbb`)나 `hue`와 `chroma` 쌍을 지정합니다. 선택 필드에는 `selector`(기본값 `:root`)와 `palettes`가 있습니다. `palettes`로 `primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success`, `info`에 원하는 `{hue, chroma}` 값을 제공합니다.

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

빌더는 고정 리비전의 `src/core/js/theme-palette.js`를 사용합니다. [브랜드 색상 필드](/ko/smart/forms/color/#코드-내의-주제)와 같은 계산을 두 번 실행해 바이트 단위로 비교합니다. `--out` 디렉터리에 다음 파일이 생성됩니다.

| 파일 | 내용 |
|:---|:---|
| `theme/theme.css` | `selector` 범위에서 테마 변수를 정의하는 규칙 |
| `theme/theme.json` | 모든 팔레트와 색조를 포함하는 전체 테마 |
| `theme-receipt.json` | 빌드 입력과 파일 해시를 기록한 `simai.framework.theme-receipt` |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

`--kind theme` 또는 `sf-build.config.json`의 `package.kind: "theme"`으로 패키지 종류를 선택합니다. `theme/theme.css`는 `core.css` 다음에 불러옵니다.

#### 미리 빌드된 `pro` 패키지

각 `pro` 빌드는 [simai/ui-pro 릴리스](https://github.com/simai/ui-pro/releases)로 제공됩니다. 릴리스 이름은 `pro-` 뒤에 패키지 커밋의 처음 12자를 붙입니다. 릴리스에는 `package-pro.tar`와 그 SHA-256 체크섬 파일 `package-pro.tar.sha256`, 호환되는 프레임워크 릴리스를 기록한 `package-receipt.json`이 있습니다. 명세서의 `framework.release`가 프로젝트 릴리스와 같은 패키지를 다음과 같이 내려받습니다.

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

`gh`가 없으면 `https://github.com/simai/ui-pro/releases/download/<release>/<file>`에서 같은 파일을 받습니다. 압축을 풀기 전에 체크섬을 확인하세요. 아카이브에는 `smart/`가 있습니다. 해당 URL을 `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}`로 선언합니다. 체크섬이 다르면 압축을 풀지 않습니다.

같은 조건에서 `sf-build package`로 빌드를 재현할 수 있습니다. 아카이브가 게시된 파일과 바이트 단위로 일치하고 SHA-256도 같아야 합니다. 필요한 공개 저장소는 `simai/ui-builder`(설치와 사용법은 [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product) 참조), 패키지의 `components/framework.lock.json`에 지정한 리비전의 `simai/ui-source`(이 릴리스는 `4b03a636dfc51e23d0976e230eca0d18730b031c`), 패키지 소스인 `simai/ui-pro`입니다. 예제는 `ui-22467e65a6a9`를 재현합니다. `<ui-builder>`, `<ui-source>`, `<ui>`를 체크아웃 경로로 바꾸세요. `<ui>`는 현재 `main` 브랜치를 사용합니다.

1. **빌드.** `simai/ui-pro`의 `components` 디렉터리를 사용합니다. 빌드 명세서의 `package_source.revision`은 빌드할 디렉터리를 마지막으로 수정한 커밋입니다. [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)

   패키지 명세서에 지정된 빌더 커밋을 체크아웃합니다. 프레임워크 릴리스에 쓰인 빌더보다 최신일 수 있습니다. 이 패키지에는 `git -C <ui-builder> checkout 58fc73027f3b40a9f6fcc82f67e89542e4f1fb05`를 실행합니다.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **명세서 검증.** 종료 코드 `0`과 `status: "PASS"`를 확인합니다. `build/pro/package-receipt.json`에서 `framework.release`가 `ui-22467e65a6a9`이고 `package_source.revision`이 1단계의 커밋이며 `package_reference.status`가 `agrees`인지 확인합니다.
3. **패키지 불러오기.** `build/pro/smart`를 `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`처럼 패키지 커밋이 들어간 공개 경로에 두고 `core.js`보다 먼저 경로를 선언합니다.

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   이 빌드의 명세서에서 `output.manifest_sha256`를 복사해 프로젝트 잠금 파일에 넣습니다. [버전](/ko/guide/connection/versions/)

## 로더

**로더**는 Core의 `core.js`에 포함된 모듈이며 초기화 후 `SF.Loader`로 접근합니다. 주요 동작은 다음과 같습니다.

- 배포본의 로드 규칙에 따라 유틸리티와 컴포넌트 클래스, 스마트 컴포넌트 태그를 찾습니다.
- 필요한 모듈을 기본적으로 압축된 파일로 가져옵니다. `sf-button` 클래스는 버튼 컴포넌트를, `<sf-button>` 태그는 스마트 버튼과 의존성, 공통 스마트 컴포넌트 기반을 불러옵니다.
- 서버 응답 이후 추가된 요소를 포함해 페이지의 새 요소를 감지하고 필요한 모듈을 불러옵니다.

`core.js`를 불러오기 전에 `window.sfPath`를 배포본의 `distr/` 경로로 설정합니다. 생략하면 Core 스크립트 URL에서 경로를 구합니다. 스마트 컴포넌트는 `<sfPath>/smart/`에서 불러옵니다. `window.SF_BOOT_CONFIG`로 로드를 설정하고 [제품별 컴포넌트 패키지](#제품별-컴포넌트-패키지)를 선언합니다. 옵션과 기본값은 [전역 설정](/ko/guide/connection/project-setup/#전역-설정), 모듈 검색과 로드는 [로더 동작](/ko/guide/connection/loader/), 패키지 선언은 [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)를 참고하세요.

## 문서

**문서 사이트**(`ui-doc`)는 이 가이드와 유틸리티, 컴포넌트, 스마트 컴포넌트의 세 가지 참조 문서로 이루어져 있습니다. 가이드가 사용법을 설명하고 참조 문서가 클래스, 설정, 이벤트의 정확한 이름을 제공합니다. 문서는 특정 배포 릴리스와 연결되고 실제 코드와 대조해 검증됩니다. AI 도구를 위해 기계 판독용 `ai.json` 색인과 Markdown 형식의 페이지도 제공합니다.
