---
title: "AI 활용"
description: "Framework의 기계 판독용 자료, 자료 간 우선순위, AI 도우미가 프로젝트에 Framework를 적용하거나 Framework 자체를 수정할 때 따르는 규칙을 설명합니다."
---

# AI 활용

이 문서에서는 AI 도우미가 Framework 자료를 찾고, 프로젝트에 적용할 릴리스를 확인하고, 변경 결과를 검증하는 방법을 설명합니다.

## AI 활용

Framework의 각 규칙에는 기계가 읽을 수 있는 출처가 있으므로, 프로젝트에 Framework를 적용할 때 소스 코드 전체를 읽을 필요는 없습니다. AI 도우미는 프로젝트에 고정된 릴리스의 표준, 매니페스트, 변경 기록을 근거로 작업할 수 있습니다.

### 기계 판독용 자료

| 자료 | 위치 | 확인할 수 있는 내용 |
|:---|:---|:---|
| 문서 색인 | 문서 사이트 루트의 `/ai.json` | AI First 1.0 형식의 색인. 게시된 모든 페이지와 규범 문서의 주소, 언어, SHA-256 해시를 제공합니다. |
| 문서 페이지 | 각 페이지 폴더의 `ai.md`와 `ai.json` | 본문과 예제 코드. JavaScript도 포함됩니다. |
| 문서의 대상 릴리스 | `/ai/framework-lock.json` | 문서 사이트가 설명하는 릴리스 ID(`runtime.pair_id`), 배포본의 리비전과 해시입니다. 이 파일은 문서 사이트의 잠금 파일입니다. `runtime.boot`의 `core.css`, `core.js`, `smart-base.js`는 사람이 읽을 수 있는 파일이며, 운영 페이지는 같은 디렉터리의 [축소된 파일](/ko/guide/connection/loader/#축소된-파일)을 로드합니다. `package_projections.<name>.receipt`에는 패키지 확인서의 `schema`와 `framework_source`만 담기므로 전체 `package-receipt.json`의 형식과 구별해야 합니다. [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)를 참고하세요. |
| 표준 | `/ai/standards/<id>/<version>/` | 표준 파일, Standard Contract 스키마, 매니페스트·포트·조각 설명자·효과 매니페스트 스키마, Composition Recipe 키트가 있습니다. 각 파일은 발행된 버전 아래에 있습니다. 예: `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json`, `/ai/standards/effect-schema/1.3.0/effect.schema.json`. |
| 포트 | `ui`의 `distr/core/contracts/ports/<port>/<version>/`, 문서 사이트의 `/ai/ports/<port>/<version>/` | 포트 선언과 적합성 테스트 모음입니다. 발행된 전체 버전은 배포본에서 확인할 수 있습니다. |
| 컴포넌트 매니페스트 | 컴포넌트 폴더의 `smart.manifest.json`. `ui`에서는 `distr/smart/<folder>/`, 제품 패키지 소스에서는 `src/smart/<folder>/`입니다. 문서 사이트에서는 컴포넌트 매니페스트를 게시하지 않습니다. 릴리스 파일 주소의 예는 `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/smart/<folder>/smart.manifest.json`입니다. `pro` 패키지는 확인서에 적힌 커밋의 `simai/ui-pro`에서 `components/src/smart/<folder>/smart.manifest.json`을 읽습니다. | 컴포넌트의 계약과 `ai_guidance` 항목입니다. |
| 패키지 명세 | `ui`의 `distr/core/contracts/packages/<name>.package.json` | 패키지가 제공하는 요소와 각 요소가 Framework에 요구하는 사항입니다. |
| 변경 기록 | 공개 저장소 `simai/ui-source`의 `contracts/changes/journal.json`([변경 기록](/ko/guide/connection/change-lifecycle/#변경-기록)) | 이전 이름과 새 이름, 제거 시점, 교체 방법입니다. |
| 로딩 규칙 | `ui`의 `distr/core/js/core-rules.js`와 `distr/rule/` | 태그에 대응하는 폴더를 찾을 수 있습니다. `cl-<folder>` 규칙의 `tags`에 태그가 나열됩니다. 예를 들어 `cl-buttons`의 `sf-button`은 `distr/smart/buttons/`에 있습니다. |
| 업그레이드 보고서 | 릴리스의 소스 커밋으로 체크아웃한 `simai/ui-source`에서 `node scripts/sf-upgrade.mjs <project> --json` 실행([sf-upgrade 도구](/ko/guide/connection/updating/#sf-upgrade-도구)) | 프로젝트에서 이전 이름을 사용하는 위치와 필요한 조치입니다. |

문서 사이트의 `/ai/framework-lock.json`과 프로젝트의 잠금 파일([릴리스 고정](/ko/guide/connection/versions/))은 서로 다른 파일입니다. 프로젝트의 릴리스는 프로젝트 잠금 파일에서 확인합니다. AI는 이를 `/ai/framework-lock.json`의 `runtime.pair_id` 필드(예: `ui-87018fb0417e`)와 대조합니다. 릴리스가 다르면 사이트 문서는 다른 릴리스를 설명하므로, AI는 문서를 그대로 적용하지 않고 그 차이를 알립니다.

컴포넌트 매니페스트의 `ai_guidance`에는 다음 항목이 있습니다.

- `use_when` — 이 컴포넌트를 선택할 조건
- `do_not` — 피해야 할 사용 방식
- `required_reads` — 적용 전 읽어야 할 자료
- `minimal_example` — 실제로 작동하는 최소 마크업
- `owner_commands` — 관리자가 변경을 검증할 때 실행하는 명령

자세한 설명은 [스마트 컴포넌트의 AI용 자료](/ko/guide/smart-components/ai/)를 참고하세요.

문서 사이트와 AI용 파일은 같은 소스에서 `composer docs:build`로 함께 생성합니다. `composer docs:ai:check`는 텍스트와 해시를 다시 계산하며, 파일이 누락되거나 달라졌으면 실패합니다. 내보내기 과정에서는 Recipe 키트의 각 파일과 전체 지문도 고정된 규범 키트와 대조합니다. 문장 하나하나가 실제 동작을 정확히 설명하는지는 별도로 검토해야 합니다. 동작이 바뀌면 관련 문서의 내용도 다시 읽으세요.

### 문서 주소

문서의 고정 공개 주소는 [ui.simai.io](https://ui.simai.io/)입니다. [AI용 색인](https://ui.simai.io/ai.json)은 루트에 있고, 릴리스 파일은 `https://ui.simai.io/ai/framework-lock.json`에 있습니다. 개별 페이지의 본문은 해당 폴더의 `ai.md`로 읽을 수 있습니다. 예를 들어 이 페이지의 주소는 `https://ui.simai.io/ko/guide/standards/ai/ai.md`입니다.

사이트가 설명하는 릴리스는 `/ai/framework-lock.json`에 명시되어 있습니다. 도우미가 이 주소를 알 수 있도록 작업 지시나 아래의 프로젝트 지침 파일에 적어 두세요. 로컬 환경에 빌드한 사이트 사본은 외부 시스템에서 읽을 수 없습니다.

### 색인의 구조

`/ai.json`은 AI First 1.0 문서입니다(`"format": "ai-first"`, `"formatVersion": "1.0"`, `"document": "manifest"`). 문서 리소스를 설명하고, 항목을 100개씩 나눈 `/ai/catalogs/01.json`, `/ai/catalogs/02.json` 등의 카탈로그와 릴리스 파일(`frameworkLock`)을 가리킵니다. 각 참조에는 SHA-256 해시가 있습니다. 카탈로그의 한 항목은 하나의 자료를 설명합니다.

| 필드 | 내용 |
|:---|:---|
| `id` | 고유한 고정 식별자. 예: `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge`는 페이지 또는 규범 파일, `contract`는 포트입니다. |
| `title`, `description`, `language` | 제목, 설명, 언어 |
| `revision` | 콘텐츠의 SHA-256 해시 |
| `source`, `representations` | 파일의 위치와 제공 형식. 각 형식에는 `href`, `mediaType`, `sha256`이 있습니다. |
| `htmlPage` | 이 자료에 해당하는 사이트 페이지 |

각 페이지 폴더에는 Markdown 본문(`ai.md`)과 JSON 설명(`ai.json`)이 있습니다. Markdown에는 JavaScript를 비롯한 예제 코드가 들어 있어 페이지 HTML을 보고 코드 탭의 내용을 추측할 필요가 없습니다. Composition Recipe로 페이지를 구성하려면 색인에서 `urn:simai:framework:composition-recipe:specification`을 찾으세요. 이 항목은 전체 알고리즘 명세를 가리키며, 같은 곳에 스키마, 제약 조건, 검증용 예제가 있습니다. [명세 위치](/ko/guide/layouts/reference/specification/)를 참고하세요.

### 자료 간 우선순위

자료의 설명이 서로 다를 때는 다음 순서를 따릅니다.

1. **프로젝트에 고정한 릴리스의 배포 파일.** 릴리스 커밋의 `simai/ui` 저장소에서 `distr/`와 `contracts/`를 확인합니다. 제품 패키지라면 확인서에 적힌 빌드를 확인합니다. 자료가 충돌하면 실제 배포 파일의 바이트가 기준입니다. Framework 관리자가 관리하는 원본은 `ui-source`이며, 이 소스로 배포본을 재현할 수 있습니다. [릴리스 재현성](/ko/guide/standards/framework-checks/#릴리스-재현성)을 참고하세요.
2. **해당 릴리스의 기계 판독용 계약.** 컴포넌트 매니페스트, 표준 파일, 포트, 변경 기록입니다.
3. **참조 문서.** 해당 컴포넌트, 유틸리티 또는 토큰의 페이지입니다.
4. **가이드.** 이 문서나 표준 해설 페이지가 해당합니다.
5. **예제와 Playground.** 동작을 설명하는 사례로 활용합니다.

최신 브랜치, 다른 프로젝트, 이전 버전에서의 경험만으로 현재 릴리스의 동작을 판단하지 마세요. 불일치가 발견되면 프로젝트의 릴리스, 자료의 설명, 실제 배포본의 동작을 [simai/ui-source의 Issues](https://github.com/simai/ui-source/issues)에 기록하세요.

### 프로젝트에서 Framework를 사용할 때

AI 도우미가 SIMAI Framework 기반 프로젝트의 코드를 작성할 때 따를 규칙입니다.

- 프로젝트에 고정된 릴리스와 연결된 제품 패키지의 확인서를 찾고 해당 버전의 문서와 매니페스트를 사용합니다.
- 프로젝트에서 선언한 패키지의 컴포넌트만 사용합니다. [컴포넌트 패키지](/ko/guide/connection/loader/)를 참고하세요.
- 마크업을 쓰기 전에 참조 문서를 읽습니다. 스마트 컴포넌트는 `ai_guidance.required_reads`를 확인하고 `minimal_example`에서 시작합니다.
- 존재하는 클래스, 토큰, 속성, 값, 이벤트만 사용하고 각 선택의 출처를 밝힙니다. 다른 라이브러리의 관례로 이름을 추측하지 않습니다.
- 새 마크업에는 정식 이름을 씁니다. 예를 들어 `appearance`, `status`, `kind`, `size`, `scheme`을 사용합니다. 값과 유틸리티는 `placement="inline-start"`, `m-inline-start-2`처럼 `inline-start`와 `inline-end`를 쓰고, 속성 이름은 `icon-start`처럼 `start`와 `end`를 씁니다. 이전 이름은 새 마크업에 사용하지 않습니다.
- 색상은 토큰과 역할로, 방향은 논리적 방향으로, 크기는 공통 척도의 단계로 지정합니다.
- 프로젝트의 데이터, 권한, 의사 결정은 프로젝트에서 관리합니다. 생성된 `ui` 코드와 빌드된 패키지를 프로젝트에 복사하지 않습니다.
- 새 릴리스로 업그레이드할 때는 변경 기록을 따릅니다. 먼저 `node scripts/sf-upgrade.mjs <project> --apply`로 자동 치환한 뒤, 수동 작업은 각 변경 기록의 설명과 예제를 따라 처리합니다.
- 고정된 릴리스를 브라우저에 로드해 콘솔, 키보드, 포커스, 두 테마, 모바일 너비, 빈 상태와 오류 상태를 확인합니다.

다음은 프로젝트 릴리스와 근거를 명시한 작업 지시의 예입니다.

```text
프로젝트 잠금 파일에 지정된 SIMAI Framework 릴리스로 작업 도구 모음을 만들어 주세요.
이 릴리스의 참조 문서와 매니페스트에 나오는 클래스와 컴포넌트만 사용하세요.
각 선택의 출처를 밝히고, 문서에 없는 매개변수나 이벤트를 만들지 마세요.
모바일 너비, 키보드 조작, 두 테마, 콘솔 오류를 확인하세요.
```

이 지시는 릴리스를 지정하고, 사용할 자료와 확인할 동작을 명시합니다. 그래야 도우미가 다른 버전을 기준으로 삼거나 존재하지 않는 매개변수를 제안하는 일을 막을 수 있습니다.

**도우미용 지침 파일.** 같은 지시를 매번 반복하지 않으려면 프로젝트 루트에 도우미가 읽는 파일(`AGENTS.md`, `CLAUDE.md` 등)을 두세요.

```markdown
# 이 프로젝트의 SIMAI Framework

- Framework 릴리스는 프로젝트 잠금 파일(simai-framework.lock.json)에서 확인한다.
- 문서 주소는 https://ui.simai.io/ 이며 AI용 색인은 /ai.json에 있다.
  /ai/framework-lock.json의 runtime.pair_id가 프로젝트 릴리스와 다르면 먼저 알린다.
- 작업 규칙은 https://ui.simai.io/ko/guide/standards/ai/ai.md 및
  https://ui.simai.io/ko/guide/smart-components/ai/ai.md 에서 확인한다.
- 실제로 존재하는 클래스, 토큰, 속성과 이벤트만 사용하고, 각 선택의 근거가 되는 페이지나 매니페스트를 명시한다.
- 릴리스 업데이트는 node scripts/sf-upgrade.mjs와 변경 기록을 따른다.
- 브라우저에서 콘솔, 키보드 조작, 두 테마와 모바일 너비를 확인한 후 완료를 보고한다.
```

잠금 파일 이름과 경로는 프로젝트에 맞게 바꾸세요.

### Framework 자체를 수정할 때

Framework에서 발생한 오류는 여러 프로젝트에 동시에 영향을 주므로 다음 규칙을 적용합니다.

- **계약을 먼저 수정합니다.** 매니페스트, 스키마, 토큰, 표준 또는 변경 기록을 먼저 갱신하고 구현을 맞춥니다.
- **새 규칙에는 테스트를 추가합니다.** 계약 테스트는 구현 규칙을 확인하고 브라우저 검사는 실제 결과를 측정합니다.
- **소스에서 수정합니다.** `ui`와 패키지 배포 파일은 빌드에서 생성합니다.
- **이전 이름은 유예 기간을 둡니다.** 호환성을 유지하고 변경 기록에 정책에 따른 제거 날짜를 명시합니다.
- **실제 치수를 측정합니다.** 데스크톱과 모바일 너비에서 렌더링된 결과를 확인합니다.
- **같은 배포본에서 문서를 갱신합니다.** [문서 검증](/ko/guide/standards/framework-checks/#문서-검증)을 참고하세요.
- **배포할 후보를 검사합니다.** 릴리스 전에 빌드가 끝난 후보 버전으로 검증 절차와 브라우저 검사를 실행합니다.
- **생략한 검사는 이유를 기록합니다.** 실행하지 못한 검사를 통과한 것으로 기록하지 않습니다.
- **표준 수정 사항은 새 버전으로 발행합니다.** 기존 표준 파일을 보존하고 새 버전에 변경 사유를 기록합니다. 이전 버전은 이력에 남습니다.
- 공개 이름은 SIMAI Framework이며 기술적 접두사는 `sf`입니다.

스마트 컴포넌트에 적용되는 [작업 규칙](/ko/guide/smart-components/ai/#작업-규칙)도 참고하세요.

### 피해야 할 작업

- 생성된 배포 파일을 직접 수정하는 일
- 한 프로젝트의 테스트 성공만으로 전체 호환성을 단정하는 일
- 브라우저를 확인하지 않고 준비가 끝났다고 보고하는 일
- `main`이나 최신 브랜치를 릴리스라고 부르는 일
- 아직 적용하지 않는 요구 사항을 표준에 추가하거나 특정 구현의 세부 사항을 표준으로 규정하는 일
- 생략했거나 잘못 실행한 검사를 성공으로 기록하는 일

### 결과 보고

작업 보고서에는 결과를 다시 확인할 수 있는 근거를 담습니다.

- 수정한 내용, 파일, 리비전
- 실행한 검사와 결과, 검사 대상 후보 빌드 또는 릴리스
- 브라우저에서 측정한 치수, 포커스, 명암비와 측정 당시 화면 너비
- 변경 기록과 문서에 추가한 항목
- 생략한 항목과 사유
- 남은 문제와 이를 결정할 담당자

근거는 작업 보고와 별도로 검토합니다. [배포된 릴리스가 보장하는 것](/ko/guide/standards/framework-checks/#배포된-릴리스가-보장하는-것)을 참고하세요.

### 함께 보기

- [AI용 자료](/ko/guide/smart-components/ai/) — 매니페스트의 `ai_guidance` 항목입니다.
- [작업 규칙](/ko/guide/smart-components/ai/#작업-규칙) — 스마트 컴포넌트에서의 AI 작업 규칙입니다.
- [프로젝트 업데이트 절차](/ko/guide/connection/updating/#프로젝트-업데이트-절차) — 변경 기록을 이용한 업데이트입니다.
- [Framework 자체 검증](/ko/guide/standards/framework-checks/), [프로젝트에서 Framework 사용 방식 검증하기](/ko/guide/standards/project-checks/) — Framework 및 프로젝트 검사입니다.

## 관련 장

- 릴리스 고정과 업데이트, 변경 기록은 [릴리스 버전 고정하기](/ko/guide/connection/versions/)부터 [프로젝트 업데이트 절차](/ko/guide/connection/updating/#프로젝트-업데이트-절차)까지를 참고하세요.
- 토큰, 색상의 역할과 명암비는 [디자인 토큰](/ko/guide/colour/design-tokens/), [색상 역할](/ko/guide/colour/colour-roles/), [명암비](/ko/guide/colour/contrast/)에서 설명합니다.
- [배경](/ko/guide/colour/surfaces/)은 페이지, 영역, 카드, 팝업, 반전 표면 등 위치에 맞춰 선택합니다. 그 위에는 반투명 레이어만 올리고 선택 상태에는 `--sf-primary-container`를 사용합니다. 표면별 그림자는 [표면과 그림자](/ko/guide/colour/elevation/)를 참고하세요.
- 공통 크기 척도와 포커스, 쓰기 방향, 언어는 [공통 크기 척도](/ko/guide/size-and-type/size-ladder/), [포커스](/ko/guide/size-and-type/focus/)부터 [인터페이스 언어](/ko/guide/size-and-type/language/)까지를 참고하세요. 치수 규격은 [기하 규격과 검증](/ko/guide/size-and-type/geometry/#기하-규격과-검증)에서 설명합니다.
- Composition Recipe와 컴포지션은 [레이아웃과 컴포지션](/ko/guide/layouts/)에서 설명합니다.
- 스마트 컴포넌트의 매니페스트와 검사, AI 작업 규칙은 [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/), [검증](/ko/guide/smart-components/quality/), [AI용 자료](/ko/guide/smart-components/ai/#작업-규칙)에서 확인할 수 있습니다.
