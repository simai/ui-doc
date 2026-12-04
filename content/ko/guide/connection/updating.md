---
title: "프로젝트 업데이트"
description: "변경 기록과 sf-upgrade로 이전 이름을 찾고, 프레임워크와 제품 패키지를 함께 새 릴리스로 업데이트하는 방법입니다."
---

# 프로젝트 업데이트

새 릴리스로 전환할 때는 변경 기록을 기준으로 프로젝트를 수정합니다. 도구가 자동으로 치환할 수 있는 부분을 먼저 처리하고, 나머지는 항목별 지침에 따라 검토하세요.

## 프로젝트 업데이트 절차

프레임워크 릴리스를 바꿀 때 연결한 제품 패키지도 함께 업데이트합니다. 아래에서는 전환 순서와 `sf-upgrade` 사용법을 설명하고 AI를 활용할 때 필요한 자료를 정리합니다.

### 진행 순서

1. 프로젝트에서 현재 사용하는 릴리스를 확인합니다. 확인 방법은 아래에 나옵니다.
2. 대상 릴리스를 선택해 식별자와 전체 커밋 해시를 기록합니다. CDN을 사용한다면 해당 릴리스의 `@simai-studio/ui` 버전도 기록하고 CDN에 요청하기 전에 npm에 배포되었는지 확인하세요([npm 패키지](/ko/guide/connection/delivery/#npm-패키지)). 제품 패키지를 사용한다면 빌드 명세서에 같은 프레임워크 릴리스가 적힌 빌드를 준비합니다.
3. [`sf-upgrade` 도구](#sf-upgrade-도구)를 프로젝트 소스에 실행하고 발견된 항목을 모두 수정합니다. `--apply`로 수정한 소스는 대상 릴리스용이므로 변경 사항과 새 배포본을 함께 배포하세요.
4. 테스트 환경에서 배포본 전체를 교체합니다. 자체 호스팅은 `distr/` 디렉터리를 통째로 교체하고, CDN을 사용하면 세 주소의 패키지 버전을 모두 바꿉니다.
5. 모바일과 데스크톱 너비, 밝은 테마와 어두운 테마에서 주요 페이지를 확인합니다. 개발자 도구의 Network와 Console을 확인하고, 변경이 적용된 페이지에서 `SF.deprecations.list()`를 확인합니다.
6. 새 릴리스 식별자, 전체 커밋 해시, CDN을 사용할 경우 npm 버전, 각 패키지의 빌드 명세서를 기록합니다.
7. 테스트를 마친 파일을 그대로 운영 환경에 배포합니다.

**현재 릴리스 확인.** 배포본 자체에는 릴리스 식별자가 없어 페이지에서 바로 확인할 수 없습니다. 다음 방법을 사용하세요.

- 프로젝트에 [잠금 파일](/ko/guide/connection/versions/)이 있다면 여기에 기록된 릴리스를 확인합니다.
- CDN 주소에는 npm 패키지 버전이 들어 있습니다. `npm view @simai-studio/ui@<버전> simai`를 실행하면 릴리스와 커밋을 확인할 수 있습니다. `ui` 저장소의 `contracts/releases/`에 있는 각 릴리스 기록에는 `runtime_sources.core.commit` 필드에 해당 커밋이 들어 있습니다.
- 기록 없이 자체 호스팅 중이라면 사용 중인 `distr/`와 `ui` 릴리스 커밋의 같은 디렉터리를 비교하세요. 전체 내용이 일치하는 릴리스가 현재 릴리스입니다. 다음 예에서 `diff` 결과가 비어 있으면 일치합니다.

  ```bash
  mkdir -p /tmp/release
  git -C simai-ui archive <릴리스-커밋> distr | tar -x -C /tmp/release
  diff -r /tmp/release/distr public/assets/simai-framework/ui/distr
  ```

롤백할 때도 이전 프레임워크 릴리스와 해당 제품 패키지 빌드를 함께 복원합니다. 서로 다른 릴리스의 파일을 섞지 마세요.

### sf-upgrade 도구

`ui-source` 저장소의 `scripts/sf-upgrade.mjs`는 변경 기록을 읽고 프로젝트 소스에서 이전 이름을 찾습니다. HTML, PHP와 Blade, Twig, Vue, JavaScript와 TypeScript, CSS와 SCSS, Markdown, JSON을 검사합니다. 도구와 변경 기록은 공개 저장소 [`simai/ui-source`](https://github.com/simai/ui-source)에 있으며 `ui` 배포본에서는 제공하지 않습니다. 빌드에 사용한 소스 커밋은 [릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)의 `build_inputs.source.commit`에서 확인하세요.

도구와 변경 기록은 **대상 릴리스**의 소스에서 가져오세요. `ui-source`에서 `git checkout <build_inputs.source.commit>`을 실행합니다. 더 최신인 기록에는 대상 릴리스에 없는 새 이름이 포함될 수 있습니다. 이를 사용해 `--apply`를 실행하면 해당 릴리스가 인식할 수 없는 이름으로 바뀝니다. 릴리스 `ui-da57c86bfa12`의 소스 커밋은 `a3c7589a8d328ec67a2e7293aa83067c07e32c4a`입니다.

Node.js만 필요하며 별도로 의존성을 설치할 필요는 없습니다.

```bash
node scripts/sf-upgrade.mjs ../my-product                      # 보고서만 출력
node scripts/sf-upgrade.mjs ../my-product --apply              # 자동 치환 적용
node scripts/sf-upgrade.mjs ../my-product --json               # AI 및 스크립트용 보고서
node scripts/sf-upgrade.mjs ../my-product --since 2026-10-01   # 지정한 날짜부터 사용 중단된 항목만 포함
node scripts/sf-upgrade.mjs ../my-product --journal ./journal.json   # 다른 변경 기록 파일 사용
```

| 매개변수 | 설명 |
|:---|:---|
| `<프로젝트 디렉터리>` | 필수입니다. 이 디렉터리와 하위 디렉터리를 검사합니다. |
| `--apply` | 자동 치환을 실행하고 파일에 결과를 씁니다. |
| `--json` | 보고서를 JSON 문서 하나로 출력합니다. `--apply`와 함께 쓰면 `applied: true`가 포함됩니다. |
| `--since YYYY-MM-DD` | `deprecated_on`이 지정한 날짜이거나 그 이후인 항목만 사용합니다. |
| `--journal <경로>` | 지정한 변경 기록 파일을 사용합니다. 기본값은 도구 저장소의 `contracts/changes/journal.json`입니다. |

옵션을 조합할 수 있습니다. 예를 들어 `--apply --json`은 자동 치환을 적용하고 보고서를 출력합니다.

`--json` 보고서는 JSON 객체 하나입니다.

```json
{
  "summary": {"project": "/abs/my-product", "files": 214, "findings": 3,
              "mechanical": 2, "applied": false, "manual": 1},
  "findings": [
    {"file": "templates/cart.html", "line": 12, "record": "attribute-type-to-appearance",
     "stage": "compat", "from": "type", "to": "appearance", "mechanical": true}
  ],
  "manual": [
    {"id": "…", "summary": "…", "manual": "…", "examples": {"before": "…", "after": "…"},
     "places": ["templates/cart.html:40 …"]}
  ]
}
```

| 필드 | 내용 |
|:---|:---|
| `summary` | 프로젝트 디렉터리, 검사한 파일 수, 전체 발견 건수, 자동 치환 건수, 치환 적용 여부(`applied`), 수동 수정이 필요한 항목 수(`manual`)를 담습니다. |
| `findings` | 각 일치 항목의 프로젝트 상대 경로, 줄 번호, 변경 기록 항목과 단계, 이전 이름, 표준 이름(대체 이름이 없으면 `to`가 `null`), 자동 치환 가능 여부입니다. `--apply`로 치환한 항목도 목록에 남으며 `summary.applied`는 `true`가 됩니다. |
| `manual` | 수동 수정 항목별로 `id`, `summary`, 지침(`manual`), 예시(`examples`), 일치한 위치(`places`, 형식은 `파일:줄 이름`)를 제공합니다. |

발견 항목이 없거나 `--apply`로 모두 치환하고 수동 작업도 남지 않으면 종료 코드는 `0`입니다. 보고 모드에서 항목을 찾았거나 `--apply` 후 수동 작업이 남으면 `1`입니다. 프로젝트 디렉터리를 생략하면 `2`입니다.

검사에서 `node_modules`, `vendor`, `.git`, `dist`, `build`, `build_production`, `storage`, `.artifacts`를 건너뜁니다. **`distr`는 검사 대상입니다.** 검사 경로 안에 배포본이 있으면(예: `public/assets/simai-framework/ui/distr/`) 도구가 프레임워크 내부의 이전 이름까지 찾고 `--apply`가 배포 파일도 바꿉니다. 프로젝트 소스 디렉터리를 지정하거나 배포본을 검사 대상 밖에 두세요.

- 보고 모드에서는 각 항목의 파일, 줄, 이전 이름, 표준 이름과 변경 기록 항목을 출력합니다. 발견 항목이 남으면 코드 1로 종료하므로 프로젝트 검사에 사용할 수 있습니다.
- `--apply`는 속성, 값, 이벤트, 클래스, 토큰, 유틸리티를 자동 치환합니다. 태그에 표준 속성이 이미 있으면 이전 속성을 제거합니다. 실행 중에도 표준 속성이 우선합니다.
- 검사 확장자는 `.html`, `.htm`, `.php`(`.blade.php` 포함), `.twig`, `.vue`, `.js`, `.mjs`, `.ts`, `.jsx`, `.tsx`, `.css`, `.scss`, `.md`, `.json`입니다. 이들 파일에서 작은따옴표, 큰따옴표, 백틱으로 감싼 이전 이벤트 이름을 치환합니다. 예를 들어 JavaScript, Vue, Blade의 `addEventListener('sf-range-slider-change', …)`는 `addEventListener('change', …)`가 됩니다.
- 이름 종류에 따라 검색 위치가 달라집니다. 컴포넌트 속성은 해당 컴포넌트의 여는 태그에서, 속성값은 모든 `<sf-…>` 여는 태그에서, 이벤트 이름은 각 줄의 따옴표 문자열에서 찾습니다. 클래스와 토큰은 어디서나 단어 단위로 찾습니다. JSON과 Markdown의 `"type"` 키 등도 일치할 수 있으므로 `--apply` 전에 결과를 검토하세요.
- 나머지 항목은 수동 작업 목록에 넣고 해당 기록의 지침과 예시를 함께 표시합니다.
- **도구는 수동 작업 항목에 한해서만 `manual` 지침을 출력합니다.** 자동 치환 항목에도 `manual` 필드가 있다면 변경 기록을 직접 읽고 동작에 미치는 영향을 확인하세요([자동 치환 항목](#자동-치환-항목)).
- `--since`로 특정 날짜 이후(당일 포함)에 사용 중단된 항목만 확인할 수 있습니다. 릴리스 기록에는 날짜가 없습니다. 현재 릴리스나 마지막 업데이트 시점을 모르면 옵션을 생략해 전체 변경 기록을 검사하세요.
- 이미 삭제된 이름의 항목도 읽으므로 여러 릴리스를 건너뛴 프로젝트도 업데이트할 수 있습니다.
- 패키지의 컴포넌트를 사용하려면 페이지에서 [패키지를 선언](/ko/guide/connection/loader/#컴포넌트-패키지)해야 합니다. 컴포넌트가 패키지로 이동한 항목(`to`가 `SF_BOOT_CONFIG.packages.<이름>`)에서는 태그 사용 여부와 프로젝트 안의 선언을 확인합니다. 인식하는 형식은 `packages: {<이름>: …}`, `packages.<이름> = …`, `SF.RuleLoader.registerPackage('<이름>', …)`입니다. 태그가 있고 선언이 없으면 도구가 수동 작업으로 보고하고 필요한 패키지를 알려 줍니다. 예를 들어 `component-larena-package-move`는 `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`를 `ui`에서 제품 패키지 `pro`(소스 `simai/ui-pro`)로 옮겼습니다. 사용하려면 페이지에서 `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}`처럼 선언하고 페이지의 프레임워크 릴리스를 명시한 패키지 빌드를 로드하세요. 경로 규칙은 [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)에서 확인하세요. Larena를 사용하지 않는 프로젝트도 `simai/ui-pro` 릴리스에서 [미리 빌드된 패키지](/ko/guide/introduction/structure/#미리-빌드된-pro-패키지)를 받을 수 있습니다.

수동 수정 후에는 발견 항목이 없어질 때까지 다시 검사하세요. 방금 수정한 속성에 이전 값이 남아 있는 경우처럼 수동 수정 이후에 새 자동 치환 항목이 나타나기도 합니다.

다음 세 조건을 모두 충족하면 업데이트가 끝난 것입니다.

1. `sf-upgrade`가 발견 항목을 보고하지 않습니다.
2. 프로젝트 자체 검사를 통과합니다.
3. 영향을 받는 각 페이지에서 `SF.deprecations.list()` 결과가 비어 있습니다.

### AI로 업데이트하기

변경 기록에는 AI가 이름 사이의 관계를 추측하지 않고 수정하는 데 필요한 정보가 들어 있습니다. 다음 세 가지를 제공하세요.

1. 일치 항목과 수동 작업이 포함된 `sf-upgrade --json` 보고서
2. 보고서가 가리키는 변경 기록 항목
3. 제품 자체 검사

AI로 업데이트할 때 다음 규칙을 따르세요.

- 먼저 `--apply`로 자동 치환한 뒤 각 수동 항목에 대해 해당 지침과 예시를 적용합니다.
- 변경 기록에 명시된 이름 대응 관계만 사용합니다.
- 직접 업데이트할 때와 같은 [세 가지 완료 조건](#sf-upgrade-도구)을 확인합니다.

일반 지침은 [AI 활용](/ko/guide/standards/ai/#ai-활용-1)을 참고하세요.

## 변경 기록 항목 적용 예시

변경 기록에는 자동으로 처리할 수 있는 항목과 개발자가 직접 수정해야 하는 항목이 있습니다. 다음 예시는 기록의 내용을 프로젝트 소스에 적용하는 과정을 보여 줍니다.

### 자동 치환 항목

[변경 기록](/ko/guide/connection/change-lifecycle/#변경-기록)의 `attribute-type-to-appearance` 항목은 `rewrite`가 `rename-attribute`입니다. `sf-button`의 속성 이름을 `type`에서 `appearance`로 바꿉니다.

프로젝트 템플릿에 다음 마크업이 있다고 가정합니다.

```html
<sf-button type="outline" text="취소"></sf-button>
```

1. **페이지 동작 확인.** 호환 단계에서는 컴포넌트가 `type`을 `appearance`로 읽기 때문에 버튼은 계속 작동합니다. `SF.deprecations.list()`에는 컴포넌트 `sf-button`, 이전 이름 `type`, 표준 이름 `appearance`가 나옵니다.
2. **보고서 확인.** `node scripts/sf-upgrade.mjs ../my-product`를 실행합니다. 보고서가 파일과 줄 번호, `type`에서 `appearance`로의 변경, 자동 치환 항목 `attribute-type-to-appearance`를 표시합니다.
3. **치환.** `--apply`를 적용하면 마크업이 다음과 같이 바뀝니다.

   ```html
   <sf-button appearance="outline" text="취소"></sf-button>
   ```

   두 속성이 이미 함께 있으면 `type`을 지우고 `appearance`를 유지합니다.
4. **검증.** `sf-upgrade`를 다시 실행해 발견 항목이 없는지 확인합니다. 페이지에서도 `SF.deprecations.list()`가 빈 목록을 반환해야 합니다.

사람이 직접 수정하거나 AI를 활용할 때 모두 기록의 `to` 필드에서 새 이름을 가져오세요.

**한 항목에 여러 이름이 포함될 수 있습니다.** `event-change-aliases`는 `sf-button-group`의 `sf-button-group-change`, `sf-datepicker`의 `sf-datepicker-change`와 `sf-change`, `sf-dropdown`의 `sf-dropdown:change`, `sf-range-slider`의 `sf-range-slider-change`와 `onSliderChange`를 모두 `change`에 대응시킵니다. `sf-button-group`의 `select()`와 `clear()` 메서드도 이전 이벤트와 마찬가지로 `change`를 보냅니다. 호환 단계에서는 이전 이벤트와 `change`를 함께 보내 기존 리스너도 계속 작동합니다. 단, `sf-datepicker`의 이전 `sf-change` 이벤트는 `detail`에 컴포넌트 데이터 전체를 담습니다. `change`의 데이터는 [페이지에서 스마트 컴포넌트 사용하기](/ko/guide/smart-components/page/)에서 확인하세요.

**자동 치환으로 동작이 바뀔 수도 있습니다.** `event-change-aliases`는 `sf-range-slider`의 `sf-range-slider-change` 등 이전 이벤트 이름을 자동으로 `change`로 바꿉니다. 해당 기록의 `manual` 필드에 따르면, 이전 이벤트는 코드에서 값을 설정해도 발생하지만 `change`는 사용자 조작 시에만 발생합니다. 프로그램에서 값을 설정한 뒤에도 처리기를 실행해야 한다면 치환 후 코드에서 직접 호출하세요([change 이벤트](/ko/guide/smart-components/page/#change-이벤트)).

[`sf-upgrade --apply`](#sf-upgrade-도구)는 이 경고를 출력하지 않으므로 적용한 각 항목의 `manual` 필드를 변경 기록에서 직접 읽으세요.

### 수동 수정 항목

`rewrite`가 `manual`이면 프로젝트 작성자의 판단 없이 이전 이름을 표준 이름 하나로 치환할 수 없습니다.

1. **보고서 확인.** `sf-upgrade`가 이전 이름이 있는 위치를 찾습니다. `--apply`를 사용해도 직접 고치지 않고 `manual` 지침과 `examples` 예시를 수동 작업 목록에 표시합니다.
2. **수정.** 개발자나 AI가 `manual` 지침에 따라 각 위치를 수정합니다.
3. **검증.** [세 가지 완료 조건](#sf-upgrade-도구)을 모두 확인합니다.

`sf-upgrade`는 동작 변경(`kind: behaviour`)이나 JavaScript 프로퍼티 이름 변경(`kind: property`)을 찾지 않습니다. 해당 항목의 `manual`에는 확인할 내용과 수정 방법이 있습니다. 개발자나 AI가 `from`과 `to`를 기준으로 적용 위치를 찾고 프로젝트 검사로 결과를 확인하세요.

## 새 태그 이름

릴리스 `ui-da57c86bfa12`(`@simai-studio/ui` 5.20261128.1600)부터 일부 스마트 컴포넌트 태그는 종류를 먼저, 세부 유형을 뒤에 씁니다. 예를 들어 `sf-datepicker`의 새 이름은 `sf-input-date`입니다. 2027-01-01까지는 로더가 이전 태그를 별칭으로 등록하므로 기존 마크업도 작동합니다. 사용 가능한 이전 이름은 `SF.tags.list()`로 확인하세요([JavaScript API](/ko/guide/connection/js-api/)). 문서 예시에는 이전 태그를 쓰는 경우가 있으며, 새 태그는 각 참조 페이지에서 확인할 수 있습니다.

| 이전 태그 | 새 태그 |
|:---|:---|
| `sf-avatars` | `sf-avatar-group` |
| `sf-close` | `sf-button-close` |
| `sf-copy-button` | `sf-button-copy` |
| `sf-icon-button` | `sf-button-icon` |
| `sf-change-confirm` | `sf-confirm-change` |
| `sf-inline-editor` | `sf-editor-inline` |
| `sf-composition-overlay` | `sf-editor-overlay` |
| `sf-download-file` | `sf-file-download` |
| `sf-page-header` | `sf-header-page` |
| `sf-site-header` | `sf-header-site` |
| `sf-code-input` | `sf-input-code` |
| `sf-color` | `sf-input-color` |
| `sf-country-code` | `sf-input-country` |
| `sf-datepicker` | `sf-input-date` |
| `sf-image-field` | `sf-input-image` |
| `sf-lookup` | `sf-input-lookup` |
| `sf-quantity` | `sf-input-quantity` |
| `sf-rich-text` | `sf-input-rich` |
| `sf-textarea` | `sf-input-textarea` |
| `sf-context-menu` | `sf-menu-context` |
| `sf-range-slider` | `sf-slider-range` |

`pro` 패키지의 컴포넌트에도 같은 명명 규칙을 적용합니다.

| 이전 태그 | 새 태그 |
|:---|:---|
| `sf-thread-list` | `sf-chat-threads` |
| `sf-content-editor` | `sf-editor-content` |
| `sf-property-view` | `sf-view-properties` |
| `sf-table` | `sf-view-table` |
| `sf-data-view` | `sf-view` |

`sf-change-confirm`은 이름 변경과 함께 `pro` 패키지에서 SIMAI Framework 배포본으로 이동했습니다([변경 확인](/ko/smart/actions/confirm-change/)).

## 새 그림자 이름

그림자 시스템에서는 번호 대신 그림자가 쓰이는 위치(페이지, 들린 요소, 팝업, 모달)로 이름을 짓습니다([표면과 그림자](/ko/guide/colour/elevation/)). 2027-01-01까지는 이전 이름을 사용할 수 있습니다. 각 이름은 해당 위치의 새 그림자를 표시하므로 페이지는 계속 작동하지만 예전 단계와 그림자가 다른 경우 시각적으로 달라집니다. 관련 항목은 `token-c20-shadow-places`, `utility-c20-shadow-places`, `utility-c20-elevation-former`, `utility-c20-coloured-shadows`입니다.

이름 변경은 `sf-upgrade`로 자동 치환할 수 있습니다. 아래의 높이 클래스와 색상 그림자는 직접 수정해야 합니다.

그림자 클래스:

| 이전 클래스 | 새 클래스 |
|:---|:---|
| `shadow-0` | `shadow-flat` |
| `shadow-1` | `shadow-raised` |
| `shadow-2`, `shadow-3` | `shadow-overlay` |
| `shadow-4`, `shadow-5` | `shadow-modal` |
| `drop-shadow-0` | `drop-shadow-flat` |
| `drop-shadow-1` | `drop-shadow-raised` |
| `drop-shadow-2`, `drop-shadow-3` | `drop-shadow-overlay` |
| `drop-shadow-4`, `drop-shadow-5` | `drop-shadow-modal` |

`hover:` 접두사에도 같은 규칙을 적용합니다. 예를 들어 `hover:shadow-1`은 `hover:shadow-raised`로 바뀝니다.

`elevation-0`부터 `elevation-5`까지도 2027-01-01까지 지원하는 이전 이름입니다. 각각 해당 위치의 배경 클래스와 그림자 클래스 두 개로 바뀝니다. `sf-upgrade`는 항목을 찾아 주지만 한 클래스를 두 개로 자동 치환하지는 않습니다.

| 이전 클래스 | 새 코드 |
|:---|:---|
| `elevation-0` | `bg-surface-page shadow-flat` |
| `elevation-1` | `bg-surface-card shadow-raised` |
| `elevation-2`, `elevation-3` | `bg-surface-popup shadow-overlay` |
| `elevation-4`, `elevation-5` | `bg-surface-popup-nested shadow-modal` |

그림자 변수:

| 이전 변수 | 새 변수 |
|:---|:---|
| `--sf-ui-shadow-top` | `--sf-shadow-flat` |
| `--sf-ui-shadow-1`, `--sf-elevation-1--shadow`, `--sf-shadow-card` | `--sf-shadow-raised` |
| `--sf-ui-shadow-2`, `--sf-ui-shadow-3`, `--sf-elevation-2--shadow`, `--sf-elevation-3--shadow`, `--sf-shadow-popup`, `--sf-shadow-popup-nested` | `--sf-shadow-overlay` |
| `--sf-ui-shadow-4`, `--sf-ui-shadow-5`, `--sf-elevation-4--shadow`, `--sf-elevation-5--shadow` | `--sf-shadow-modal` |
| `--sf-shadow--color-fill`, `--sf-shadow--color-outline` | `--sf-shadow-key-color` |
| `--sf-shadow--color-shading`, `--sf-shadow--color-shade` | `--sf-shadow-ambient-color` |
| `--sf-elevation-1--surface` | `--sf-surface-card` |
| `--sf-elevation-2--surface`, `--sf-elevation-3--surface` | `--sf-surface-popup` |
| `--sf-elevation-4--surface`, `--sf-elevation-5--surface` | `--sf-surface-popup-nested` |
| `--sf-on-elevation-1--variant` | `--sf-on-surface-card-variant` |
| `--sf-on-elevation-2--variant`, `--sf-on-elevation-3--variant` | `--sf-on-surface-popup-variant` |
| `--sf-on-elevation-4--variant`, `--sf-on-elevation-5--variant` | `--sf-on-surface-popup-nested-variant` |

다음 항목은 대체 이름 없이 제거됩니다.

- `--sf-shadow--rim`은 모든 그림자의 마지막 레이어이며 항상 비활성 상태입니다. 2027-01-01까지 값 `0 0 0 0 transparent`를 유지합니다.
- 색상 그림자 `shadow-{색상}`, `hover:shadow-{색상}`, `active:shadow-{색상}`, `drop-shadow-{색상}`, `hover:drop-shadow-{색상}`: 이 날짜까지는 요소의 그림자를 해당 색으로 표시합니다. 새 그림자 시스템에서는 그림자에 색을 지정하지 않습니다([요소의 그림자 색상](/ko/utilities/shadows/element-color/)).
- 클래스 이름에 `shadow`나 `drop-shadow`라는 문자열만 포함돼도 그림자를 부여하던 코어 규칙이 제거됩니다. 그림자는 그림자 클래스가 그립니다.

모달과 드로어 뒤 배경은 `--sf-scrim-color`를 사용하며 투명도 척도의 검정 64에 해당합니다. `--sf-scrim-opacity`의 기본값은 `1`입니다. 기존 페이지에서 이 값을 낮게 설정했다면 배경은 계속 더 투명하게 표시됩니다.

## 이전 변수 이름

코어에서 이름을 바꾸거나 제거하는 변수입니다. 이전 이름은 세 번째 열의 날짜까지 유효합니다. 새 코드에는 두 번째 열의 이름을 사용하세요. 표는 릴리스 변경 기록에서 `node scripts/build-token-reference.mjs`로 생성했습니다.

| 이전 이름 | 새 이름 | 지원 기한 | 변경 기록 항목 |
| :--- | :--- | :--- | :--- |
| `--sf-text--size-1/7` | 대체 없음 | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-text--size-1/6` | 대체 없음 | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-text--size-1/5` | 대체 없음 | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/7` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/6` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/5` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-heading--font-family` | `--sf-heading--family` | 2026-12-01 | `token-heading-font-unused` |
| `--sf-heading--font-weight` | `--sf-heading--weight` | 2026-12-01 | `token-heading-font-unused` |
| `--sf-heading--font-style` | 대체 없음 | 2026-12-01 | `token-heading-font-unused` |
| `--sf-button-loading-stripe` | 대체 없음 | 2026-12-01 | `token-button-loading-stripe` |
| `--sf-icon-button-loading-stripe` | 대체 없음 | 2026-12-01 | `token-button-loading-stripe` |
| `--sf-disable` | `--sf-surface-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-1--shadow` | `--sf-shadow-raised` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-1--surface` | `--sf-surface-card` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-3--shadow` | `--sf-shadow-overlay` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-3--surface` | `--sf-surface-popup` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-4--shadow` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-4--surface` | `--sf-surface-popup-nested` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-active` | `--sf-error-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-hover` | `--sf-error-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-overlay` | `--sf-error-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-select` | `--sf-error-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-disable` | `--sf-on-surface-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-1--variant` | `--sf-on-surface-card-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-3--variant` | `--sf-on-surface-popup-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-4--variant` | `--sf-on-surface-popup-nested-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-surface-container--variant` | `--sf-on-surface-container-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-disable` | `--sf-outline-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-error` | `--sf-error-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-info` | `--sf-info-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-primary` | `--sf-primary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-secondary` | `--sf-secondary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-success` | `--sf-success-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-tertiary` | `--sf-tertiary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-warning` | `--sf-warning-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-active` | `--sf-primary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-hover` | `--sf-primary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-overlay` | `--sf-primary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-select` | `--sf-primary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-active` | `--sf-secondary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-hover` | `--sf-secondary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-overlay` | `--sf-secondary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-select` | `--sf-secondary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-active` | `--sf-success-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-hover` | `--sf-success-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-overlay` | `--sf-success-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-select` | `--sf-success-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-0` | `--sf-surface-page` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-1` | `--sf-surface-area` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-overlay` | `--sf-surface-veil` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-active` | `--sf-surface-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-hover` | `--sf-surface-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-overlay` | `--sf-surface-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-select` | `--sf-surface-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-active` | `--sf-tertiary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-hover` | `--sf-tertiary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-overlay` | `--sf-tertiary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-select` | `--sf-tertiary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-active` | `--sf-warning-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-hover` | `--sf-warning-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-overlay` | `--sf-warning-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-select` | `--sf-warning-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-alert-bar-danger-background` | `--sf-alert-bar-error-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-info-background` | `--sf-alert-bar-info-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-list-background` | `--sf-alert-bar-list-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-warning-background` | `--sf-alert-bar-warning-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-card-background` | `--sf-card-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-code-background` | `--sf-code-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-contents-background` | `--sf-contents-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-figure-background` | `--sf-figure-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-kbd-background` | `--sf-kbd-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-list-attention-background` | `--sf-list-attention-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-pager-card-background` | `--sf-pager-card-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-procedure-marker-background` | `--sf-procedure-marker-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-progress-run-background` | `--sf-progress-run-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-progress-run-output-background` | `--sf-progress-run-output-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-search-background` | `--sf-search-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-site-header-background` | `--sf-site-header-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-tile-metric-background` | `--sf-tile-metric-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-tile-metric-hover-background` | `--sf-tile-metric-hover-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-wizard-background` | `--sf-wizard-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-workspace-drawer-background` | `--sf-workspace-drawer-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-shadow-card` | `--sf-shadow-raised` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow-popup` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow-popup-nested` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-2--shadow` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-5--shadow` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-2--surface` | `--sf-surface-popup` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-5--surface` | `--sf-surface-popup-nested` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-on-elevation-2--variant` | `--sf-on-surface-popup-variant` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-on-elevation-5--variant` | `--sf-on-surface-popup-nested-variant` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-1` | `--sf-shadow-raised` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-2` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-3` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-4` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-5` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-top` | `--sf-shadow-flat` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-fill` | `--sf-shadow-key-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-outline` | `--sf-shadow-key-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-shading` | `--sf-shadow-ambient-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-shade` | `--sf-shadow-ambient-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--rim` | 대체 없음 | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-tone-rose-50--alfa-12` | `--sf-pink-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-16` | `--sf-pink-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-20` | `--sf-pink-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-24` | `--sf-pink-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-28` | `--sf-pink-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-32` | `--sf-pink-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-30` | `--sf-pink-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50` | `--sf-pink-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-60` | `--sf-pink-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-85` | `--sf-pink-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-12` | `--sf-amber-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-16` | `--sf-amber-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-20` | `--sf-amber-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-24` | `--sf-amber-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-28` | `--sf-amber-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-32` | `--sf-amber-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-30` | `--sf-amber-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-60` | `--sf-amber-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-85` | `--sf-amber-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-12` | `--sf-lime-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-16` | `--sf-lime-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-20` | `--sf-lime-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-24` | `--sf-lime-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-28` | `--sf-lime-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-32` | `--sf-lime-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-30` | `--sf-lime-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50` | `--sf-lime-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-60` | `--sf-lime-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-85` | `--sf-lime-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-12` | `--sf-green-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-16` | `--sf-green-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-20` | `--sf-green-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-24` | `--sf-green-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-28` | `--sf-green-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-32` | `--sf-green-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-30` | `--sf-green-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-85` | `--sf-green-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-12` | `--sf-teal-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-16` | `--sf-teal-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-20` | `--sf-teal-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-24` | `--sf-teal-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-28` | `--sf-teal-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-32` | `--sf-teal-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-30` | `--sf-teal-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50` | `--sf-teal-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-60` | `--sf-teal-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-85` | `--sf-teal-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-12` | `--sf-sky-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-16` | `--sf-sky-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-20` | `--sf-sky-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-24` | `--sf-sky-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-28` | `--sf-sky-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-32` | `--sf-sky-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-30` | `--sf-sky-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-85` | `--sf-sky-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-50--alfa-20` | `--sf-indigo-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-50--alfa-32` | `--sf-indigo-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-30` | `--sf-indigo-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-85` | `--sf-indigo-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-12` | `--sf-purple-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-16` | `--sf-purple-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-20` | `--sf-purple-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-24` | `--sf-purple-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-28` | `--sf-purple-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-32` | `--sf-purple-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-30` | `--sf-purple-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-85` | `--sf-purple-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-rose-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-amber-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-amber-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-lime-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-lime-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-green-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-green-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-teal-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-teal-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-sky-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-sky-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-indigo-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-indigo-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-violet-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-violet-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-surface-muted` | `--sf-on-surface-disabled` | 2027-01-01 | `token-c43-muted-is-disabled` |
| `--sf-download-file-background-color` | `--sf-file-download-background-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-border-color` | `--sf-file-download-border-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-radius` | `--sf-file-download-radius` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-padding` | `--sf-file-download-padding` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-gap` | `--sf-file-download-gap` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-icon-size` | `--sf-file-download-icon-size` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-icon-color` | `--sf-file-download-icon-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-spinner-track-color` | `--sf-spinner-track-color` | 2027-01-01 | `token-spinner-track-carries-alpha` |
| `--sf-change-confirm-radius` | `--sf-confirm-change-radius` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-inset` | `--sf-confirm-change-inset` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-gap` | `--sf-confirm-change-gap` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-before-background-color` | `--sf-confirm-change-before-background-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-after-background-color` | `--sf-confirm-change-after-background-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-after-color` | `--sf-confirm-change-after-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-font-weight-light` | `--sf-weight--light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-regular` | `--sf-weight--regular` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-medium` | `--sf-weight--medium` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-bold` | `--sf-weight--bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-1` | `--sf-weight--thin` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-2` | `--sf-weight--extra-light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-3` | `--sf-weight--light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-4` | `--sf-weight--regular` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-5` | `--sf-weight--medium` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-6` | `--sf-weight--semi-bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-7` | `--sf-weight--bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-8` | `--sf-weight--extra-bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-9` | `--sf-weight--black` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-focus-outline-width` | `--sf-focus--width` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-ui-blur-small` | `blur(var(--sf-blur-small))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-medium` | `blur(var(--sf-blur-medium))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-large` | `blur(var(--sf-blur-large))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-surface-overlay` | `blur(var(--sf-surface-overlay--blur))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ring--alfa` | `--sf-ring--alpha` | 2027-01-01 | `token-ring-alpha-spelling` |
| `--sf-avatar-offline-background-color` | 대체 없음 | 2027-01-01 | `token-avatar-offline-variables-retired` |
| `--sf-avatar-offline-overlay` | 대체 없음 | 2027-01-01 | `token-avatar-offline-variables-retired` |
| `--sf-text--measure` | `--sf-measure-80` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-text--measure-wide` | `--sf-measure-96` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-text--measure-narrow` | `--sf-measure-52` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-progress-ring--value` | `--sf-progress-ring-value` | 2027-01-01 | `token-progress-ring-value-public` |
| `the brand to navigation space is the row's --sf-site-header-gap` | `--sf-site-header-brand-gap (default: the row's gap)` | 2027-01-01 | `token-header-site-brand-gap` |
| `the text only by size` | `--sf-progress-scale-font-size, --sf-progress-scale-line-height` | 2027-01-01 | `token-progress-scale-text` |

## 이전 클래스 이름

릴리스에서 제거하는 클래스입니다. 이전 클래스는 2027-01-01까지 기존 모양을 유지하며 로더는 페이지에서 각 이름이 처음 사용될 때 `SF.deprecations`에 기록합니다. 각 줄은 이전 이름, 화살표 뒤의 새 마크업, 괄호 안의 결정 번호 순서입니다. ‘대체 없음’은 해당 기능이 유틸리티에서 빠졌다는 뜻입니다. 대안은 각 유틸리티 페이지에서 확인하세요. `md:`, `hover:` 등의 조건을 붙여도 치환 규칙은 같습니다. 유틸리티 및 컴포넌트 페이지에서는 이전 이름을 설명하지 않습니다. 이 목록은 릴리스의 이전 클래스 표에서 `node scripts/build-retired-class-reference.mjs`로 생성했습니다.

```text
table-sm                            →  data-sf-density="compact"  (C185 (2))
table-small                         →  data-sf-density="compact"  (C185 (2))
wrap-none                           →  text-nowrap  (C186 (8))
text-break-word                     →  text-break  (C186 (8))
text-break-all                      →  text-break  (C186 (8))
t-ellipsis                          →  truncate  (C186 (8))
t-clip                              →  truncate  (C186 (8))
max-w-prose                         →  measure  (C212 (3))
regular                             →  weight-regular  (C212 (3))
weight-4                            →  weight-regular  (C212 (3))
weight-5                            →  weight-medium  (C212 (3))
bold                                →  weight-bold  (C212 (3))
weight-7                            →  weight-bold  (C212 (3))
weight-1                            →  weight-regular  (C212 (3))
weight-2                            →  weight-regular  (C212 (3))
weight-3                            →  weight-regular  (C212 (3))
lighter                             →  weight-regular  (C212 (3))
weight-6                            →  weight-medium  (C212 (3))
weight-8                            →  weight-bold  (C212 (3))
weight-9                            →  weight-bold  (C212 (3))
bolder                              →  weight-bold  (C212 (3))
line-tight                          →  line-N  (C212 (3))
line-snug                           →  line-N  (C212 (3))
line-normal                         →  line-N  (C212 (3))
line-relaxed                        →  line-N  (C212 (3))
line-loose                          →  line-N  (C212 (3))
line-none                           →  line-N  (C212 (3))
모듈의 모든 클래스: margin-ext        →  대체 없음  (C187 (2))
모듈의 모든 클래스: padding-ext       →  대체 없음  (C187 (2))
모듈의 모든 클래스: scroll-margin-ext  →  대체 없음  (C187 (2))
모듈의 모든 클래스: scroll-padding-ext  →  대체 없음  (C187 (2))
모듈의 모든 클래스: background-size-ext  →  대체 없음  (C187 (2))
모듈의 모든 클래스: transform-translate-ext  →  대체 없음  (C187 (2))
w-1/1                               →  w-full  (C212 (4))
w-10/12                             →  w-5/6  (C212 (4))
w-2/12                              →  w-1/6  (C212 (4))
w-2/4                               →  w-1/2  (C212 (4))
w-2/6                               →  w-1/3  (C212 (4))
w-3/12                              →  w-1/4  (C212 (4))
w-3/6                               →  w-1/2  (C212 (4))
w-4/12                              →  w-1/3  (C212 (4))
w-4/6                               →  w-2/3  (C212 (4))
w-6/12                              →  w-1/2  (C212 (4))
w-8/12                              →  w-2/3  (C212 (4))
w-9/12                              →  w-3/4  (C212 (4))
basis-1/1                           →  basis-full  (C212 (4))
basis-10/12                         →  basis-5/6  (C212 (4))
basis-2/12                          →  basis-1/6  (C212 (4))
basis-2/4                           →  basis-1/2  (C212 (4))
basis-2/6                           →  basis-1/3  (C212 (4))
basis-3/12                          →  basis-1/4  (C212 (4))
basis-3/6                           →  basis-1/2  (C212 (4))
basis-4/12                          →  basis-1/3  (C212 (4))
basis-4/6                           →  basis-2/3  (C212 (4))
basis-6/12                          →  basis-1/2  (C212 (4))
basis-8/12                          →  basis-2/3  (C212 (4))
basis-9/12                          →  basis-3/4  (C212 (4))
h-2/4                               →  h-1/2  (C212 (4))
h-2/6                               →  h-1/3  (C212 (4))
h-3/6                               →  h-1/2  (C212 (4))
h-4/6                               →  h-2/3  (C212 (4))
h-screen-2/4                        →  h-screen-1/2  (C212 (4))
top-10/12                           →  top-5/6  (C212 (4))
top-2/12                            →  top-1/6  (C212 (4))
top-2/4                             →  top-1/2  (C212 (4))
top-2/6                             →  top-1/3  (C212 (4))
top-3/12                            →  top-1/4  (C212 (4))
top-3/6                             →  top-1/2  (C212 (4))
top-4/12                            →  top-1/3  (C212 (4))
top-4/6                             →  top-2/3  (C212 (4))
top-6/12                            →  top-1/2  (C212 (4))
top-8/12                            →  top-2/3  (C212 (4))
top-9/12                            →  top-3/4  (C212 (4))
bottom-10/12                        →  bottom-5/6  (C212 (4))
bottom-2/12                         →  bottom-1/6  (C212 (4))
bottom-2/4                          →  bottom-1/2  (C212 (4))
bottom-2/6                          →  bottom-1/3  (C212 (4))
bottom-3/12                         →  bottom-1/4  (C212 (4))
bottom-3/6                          →  bottom-1/2  (C212 (4))
bottom-4/12                         →  bottom-1/3  (C212 (4))
bottom-4/6                          →  bottom-2/3  (C212 (4))
bottom-6/12                         →  bottom-1/2  (C212 (4))
bottom-8/12                         →  bottom-2/3  (C212 (4))
bottom-9/12                         →  bottom-3/4  (C212 (4))
inline-start-10/12                  →  inline-start-5/6  (C212 (4))
inline-start-2/12                   →  inline-start-1/6  (C212 (4))
inline-start-2/4                    →  inline-start-1/2  (C212 (4))
inline-start-2/6                    →  inline-start-1/3  (C212 (4))
inline-start-3/12                   →  inline-start-1/4  (C212 (4))
inline-start-3/6                    →  inline-start-1/2  (C212 (4))
inline-start-4/12                   →  inline-start-1/3  (C212 (4))
inline-start-4/6                    →  inline-start-2/3  (C212 (4))
inline-start-6/12                   →  inline-start-1/2  (C212 (4))
inline-start-8/12                   →  inline-start-2/3  (C212 (4))
inline-start-9/12                   →  inline-start-3/4  (C212 (4))
inline-end-10/12                    →  inline-end-5/6  (C212 (4))
inline-end-2/12                     →  inline-end-1/6  (C212 (4))
inline-end-2/4                      →  inline-end-1/2  (C212 (4))
inline-end-2/6                      →  inline-end-1/3  (C212 (4))
inline-end-3/12                     →  inline-end-1/4  (C212 (4))
inline-end-3/6                      →  inline-end-1/2  (C212 (4))
inline-end-4/12                     →  inline-end-1/3  (C212 (4))
inline-end-4/6                      →  inline-end-2/3  (C212 (4))
inline-end-6/12                     →  inline-end-1/2  (C212 (4))
inline-end-8/12                     →  inline-end-2/3  (C212 (4))
inline-end-9/12                     →  inline-end-3/4  (C212 (4))
g-0                                 →  gap-0  (C212 (4))
g-1                                 →  gap-1  (C212 (4))
g-1/2                               →  gap-1/2  (C212 (4))
g-1/3                               →  gap-1/3  (C212 (4))
g-1/4                               →  gap-1/4  (C212 (4))
g-2                                 →  gap-2  (C212 (4))
g-3                                 →  gap-3  (C212 (4))
g-4                                 →  gap-4  (C212 (4))
g-5                                 →  gap-5  (C212 (4))
g-6                                 →  gap-6  (C212 (4))
g-7                                 →  gap-7  (C212 (4))
g-8                                 →  gap-8  (C212 (4))
g-x-0                               →  gap-x-0  (C212 (4))
g-x-1                               →  gap-x-1  (C212 (4))
g-x-1/2                             →  gap-x-1/2  (C212 (4))
g-x-1/3                             →  gap-x-1/3  (C212 (4))
g-x-1/4                             →  gap-x-1/4  (C212 (4))
g-x-2                               →  gap-x-2  (C212 (4))
g-x-3                               →  gap-x-3  (C212 (4))
g-x-4                               →  gap-x-4  (C212 (4))
g-x-5                               →  gap-x-5  (C212 (4))
g-x-6                               →  gap-x-6  (C212 (4))
g-x-7                               →  gap-x-7  (C212 (4))
g-x-8                               →  gap-x-8  (C212 (4))
g-y-0                               →  gap-y-0  (C212 (4))
g-y-1                               →  gap-y-1  (C212 (4))
g-y-1/2                             →  gap-y-1/2  (C212 (4))
g-y-1/3                             →  gap-y-1/3  (C212 (4))
g-y-1/4                             →  gap-y-1/4  (C212 (4))
g-y-2                               →  gap-y-2  (C212 (4))
g-y-3                               →  gap-y-3  (C212 (4))
g-y-4                               →  gap-y-4  (C212 (4))
g-y-5                               →  gap-y-5  (C212 (4))
g-y-6                               →  gap-y-6  (C212 (4))
g-y-7                               →  gap-y-7  (C212 (4))
g-y-8                               →  gap-y-8  (C212 (4))
w-20                                →  w-1/5  (C212 (4))
w-25                                →  w-1/4  (C212 (4))
w-40                                →  w-2/5  (C212 (4))
w-50                                →  w-1/2  (C212 (4))
w-60                                →  w-3/5  (C212 (4))
w-75                                →  w-3/4  (C212 (4))
w-80                                →  w-4/5  (C212 (4))
basis-20                            →  basis-1/5  (C212 (4))
basis-25                            →  basis-1/4  (C212 (4))
basis-40                            →  basis-2/5  (C212 (4))
basis-50                            →  basis-1/2  (C212 (4))
basis-60                            →  basis-3/5  (C212 (4))
basis-75                            →  basis-3/4  (C212 (4))
basis-80                            →  basis-4/5  (C212 (4))
basis-100                           →  basis-full  (C212 (4))
h-content-min                       →  h-min  (C212 (4))
h-content-max                       →  h-max  (C212 (4))
col-gap-* (계열)               →  gap-x-… (같은 단계)  (C212 (4))
row-gap-* (계열)               →  gap-y-… (같은 단계)  (C212 (4))
w-1                                 →  w-1/12  (C212 (4))
w-2                                 →  w-1/12  (C212 (4))
w-3                                 →  w-1/12  (C212 (4))
w-4                                 →  w-1/12  (C212 (4))
w-5                                 →  w-1/12  (C212 (4))
w-6                                 →  w-1/12  (C212 (4))
w-7                                 →  w-1/12  (C212 (4))
w-8                                 →  w-1/12  (C212 (4))
w-9                                 →  w-1/12  (C212 (4))
w-10                                →  w-1/12  (C212 (4))
w-11                                →  w-1/12  (C212 (4))
w-12                                →  w-1/12  (C212 (4))
w-13                                →  w-1/6  (C212 (4))
w-14                                →  w-1/6  (C212 (4))
w-15                                →  w-1/6  (C212 (4))
w-16                                →  w-1/6  (C212 (4))
w-17                                →  w-1/6  (C212 (4))
w-18                                →  w-1/6  (C212 (4))
w-19                                →  w-1/5  (C212 (4))
w-21                                →  w-1/5  (C212 (4))
w-22                                →  w-1/5  (C212 (4))
w-23                                →  w-1/4  (C212 (4))
w-24                                →  w-1/4  (C212 (4))
w-26                                →  w-1/4  (C212 (4))
w-27                                →  w-1/4  (C212 (4))
w-28                                →  w-1/4  (C212 (4))
w-29                                →  w-1/4  (C212 (4))
w-30                                →  w-1/3  (C212 (4))
w-31                                →  w-1/3  (C212 (4))
w-32                                →  w-1/3  (C212 (4))
w-33                                →  w-1/3  (C212 (4))
w-34                                →  w-1/3  (C212 (4))
w-35                                →  w-1/3  (C212 (4))
w-36                                →  w-1/3  (C212 (4))
w-37                                →  w-2/5  (C212 (4))
w-38                                →  w-2/5  (C212 (4))
w-39                                →  w-2/5  (C212 (4))
w-41                                →  w-5/12  (C212 (4))
w-42                                →  w-5/12  (C212 (4))
w-43                                →  w-5/12  (C212 (4))
w-44                                →  w-5/12  (C212 (4))
w-45                                →  w-5/12  (C212 (4))
w-46                                →  w-1/2  (C212 (4))
w-47                                →  w-1/2  (C212 (4))
w-48                                →  w-1/2  (C212 (4))
w-49                                →  w-1/2  (C212 (4))
w-51                                →  w-1/2  (C212 (4))
w-52                                →  w-1/2  (C212 (4))
w-53                                →  w-1/2  (C212 (4))
w-54                                →  w-1/2  (C212 (4))
w-55                                →  w-7/12  (C212 (4))
w-56                                →  w-7/12  (C212 (4))
w-57                                →  w-7/12  (C212 (4))
w-58                                →  w-7/12  (C212 (4))
w-59                                →  w-7/12  (C212 (4))
w-61                                →  w-3/5  (C212 (4))
w-62                                →  w-3/5  (C212 (4))
w-63                                →  w-3/5  (C212 (4))
w-64                                →  w-2/3  (C212 (4))
w-65                                →  w-2/3  (C212 (4))
w-66                                →  w-2/3  (C212 (4))
w-67                                →  w-2/3  (C212 (4))
w-68                                →  w-2/3  (C212 (4))
w-69                                →  w-2/3  (C212 (4))
w-70                                →  w-2/3  (C212 (4))
w-71                                →  w-3/4  (C212 (4))
w-72                                →  w-3/4  (C212 (4))
w-73                                →  w-3/4  (C212 (4))
w-74                                →  w-3/4  (C212 (4))
w-76                                →  w-3/4  (C212 (4))
w-77                                →  w-3/4  (C212 (4))
w-78                                →  w-4/5  (C212 (4))
w-79                                →  w-4/5  (C212 (4))
w-81                                →  w-4/5  (C212 (4))
w-82                                →  w-5/6  (C212 (4))
w-83                                →  w-5/6  (C212 (4))
w-84                                →  w-5/6  (C212 (4))
w-85                                →  w-5/6  (C212 (4))
w-86                                →  w-5/6  (C212 (4))
w-87                                →  w-5/6  (C212 (4))
w-88                                →  w-11/12  (C212 (4))
w-89                                →  w-11/12  (C212 (4))
w-90                                →  w-11/12  (C212 (4))
w-91                                →  w-11/12  (C212 (4))
w-92                                →  w-11/12  (C212 (4))
w-93                                →  w-11/12  (C212 (4))
w-94                                →  w-11/12  (C212 (4))
w-95                                →  w-11/12  (C212 (4))
w-96                                →  w-full  (C212 (4))
w-97                                →  w-full  (C212 (4))
w-98                                →  w-full  (C212 (4))
w-99                                →  w-full  (C212 (4))
space-x-reverse                     →  대체 없음  (C212 (4))
space-y-reverse                     →  대체 없음  (C212 (4))
basis-1                             →  basis-1/12  (C212 (4))
basis-2                             →  basis-1/12  (C212 (4))
basis-3                             →  basis-1/12  (C212 (4))
basis-4                             →  basis-1/12  (C212 (4))
basis-5                             →  basis-1/12  (C212 (4))
basis-6                             →  basis-1/12  (C212 (4))
basis-7                             →  basis-1/12  (C212 (4))
basis-8                             →  basis-1/12  (C212 (4))
basis-9                             →  basis-1/12  (C212 (4))
basis-10                            →  basis-1/12  (C212 (4))
basis-11                            →  basis-1/12  (C212 (4))
basis-12                            →  basis-1/12  (C212 (4))
basis-13                            →  basis-1/6  (C212 (4))
basis-14                            →  basis-1/6  (C212 (4))
basis-15                            →  basis-1/6  (C212 (4))
basis-16                            →  basis-1/6  (C212 (4))
basis-17                            →  basis-1/6  (C212 (4))
basis-18                            →  basis-1/6  (C212 (4))
basis-19                            →  basis-1/5  (C212 (4))
basis-21                            →  basis-1/5  (C212 (4))
basis-22                            →  basis-1/5  (C212 (4))
basis-23                            →  basis-1/4  (C212 (4))
basis-24                            →  basis-1/4  (C212 (4))
basis-26                            →  basis-1/4  (C212 (4))
basis-27                            →  basis-1/4  (C212 (4))
basis-28                            →  basis-1/4  (C212 (4))
basis-29                            →  basis-1/4  (C212 (4))
basis-30                            →  basis-1/3  (C212 (4))
basis-31                            →  basis-1/3  (C212 (4))
basis-32                            →  basis-1/3  (C212 (4))
basis-33                            →  basis-1/3  (C212 (4))
basis-34                            →  basis-1/3  (C212 (4))
basis-35                            →  basis-1/3  (C212 (4))
basis-36                            →  basis-1/3  (C212 (4))
basis-37                            →  basis-2/5  (C212 (4))
basis-38                            →  basis-2/5  (C212 (4))
basis-39                            →  basis-2/5  (C212 (4))
basis-41                            →  basis-5/12  (C212 (4))
basis-42                            →  basis-5/12  (C212 (4))
basis-43                            →  basis-5/12  (C212 (4))
basis-44                            →  basis-5/12  (C212 (4))
basis-45                            →  basis-5/12  (C212 (4))
basis-46                            →  basis-1/2  (C212 (4))
basis-47                            →  basis-1/2  (C212 (4))
basis-48                            →  basis-1/2  (C212 (4))
basis-49                            →  basis-1/2  (C212 (4))
basis-51                            →  basis-1/2  (C212 (4))
basis-52                            →  basis-1/2  (C212 (4))
basis-53                            →  basis-1/2  (C212 (4))
basis-54                            →  basis-1/2  (C212 (4))
basis-55                            →  basis-7/12  (C212 (4))
basis-56                            →  basis-7/12  (C212 (4))
basis-57                            →  basis-7/12  (C212 (4))
basis-58                            →  basis-7/12  (C212 (4))
basis-59                            →  basis-7/12  (C212 (4))
basis-61                            →  basis-3/5  (C212 (4))
basis-62                            →  basis-3/5  (C212 (4))
basis-63                            →  basis-3/5  (C212 (4))
basis-64                            →  basis-2/3  (C212 (4))
basis-65                            →  basis-2/3  (C212 (4))
basis-66                            →  basis-2/3  (C212 (4))
basis-67                            →  basis-2/3  (C212 (4))
basis-68                            →  basis-2/3  (C212 (4))
basis-69                            →  basis-2/3  (C212 (4))
basis-70                            →  basis-2/3  (C212 (4))
basis-71                            →  basis-3/4  (C212 (4))
basis-72                            →  basis-3/4  (C212 (4))
basis-73                            →  basis-3/4  (C212 (4))
basis-74                            →  basis-3/4  (C212 (4))
basis-76                            →  basis-3/4  (C212 (4))
basis-77                            →  basis-3/4  (C212 (4))
basis-78                            →  basis-4/5  (C212 (4))
basis-79                            →  basis-4/5  (C212 (4))
basis-81                            →  basis-4/5  (C212 (4))
basis-82                            →  basis-5/6  (C212 (4))
basis-83                            →  basis-5/6  (C212 (4))
basis-84                            →  basis-5/6  (C212 (4))
basis-85                            →  basis-5/6  (C212 (4))
basis-86                            →  basis-5/6  (C212 (4))
basis-87                            →  basis-5/6  (C212 (4))
basis-88                            →  basis-11/12  (C212 (4))
basis-89                            →  basis-11/12  (C212 (4))
basis-90                            →  basis-11/12  (C212 (4))
basis-91                            →  basis-11/12  (C212 (4))
basis-92                            →  basis-11/12  (C212 (4))
basis-93                            →  basis-11/12  (C212 (4))
basis-94                            →  basis-11/12  (C212 (4))
basis-95                            →  basis-11/12  (C212 (4))
basis-96                            →  basis-full  (C212 (4))
basis-97                            →  basis-full  (C212 (4))
basis-98                            →  basis-full  (C212 (4))
basis-99                            →  basis-full  (C212 (4))
space-x-* (계열)               →  gap-x-… (같은 단계)  (C212 (4))
space-y-* (계열)               →  gap-y-… (같은 단계)  (C212 (4))
m-, p-, scroll-m-, scroll-p- <a0-i9> (계열)  →  …-… (같은 단계)  (C212 (4))
-scroll-m-, -scroll-p- <a0-i9> (계열)  →  대체 없음  (C212 (4))
ring-3                              →  ring-2  (C187 (3))
ring-4                              →  ring-2  (C187 (3))
모듈의 모든 클래스: ring-opacity      →  대체 없음  (C187 (3))
divider-* (계열)               →  divide-… (같은 단계)  (C187 (4))
모듈의 모든 클래스: divider-opacity   →  divide-outline-variant  (C187 (4))
bg-disable                          →  bg-surface-disabled  (C212 (5))
bg-error-transparent-overlay        →  bg-error-container-strong  (C212 (5))
bg-error-transparent-select         →  bg-error-state-select  (C212 (5))
bg-primary-transparent-overlay      →  bg-primary-container-strong  (C212 (5))
bg-primary-transparent-select       →  bg-primary-state-select  (C212 (5))
bg-secondary-transparent-overlay    →  bg-secondary-container-strong  (C212 (5))
bg-secondary-transparent-select     →  bg-secondary-state-select  (C212 (5))
bg-success-transparent-overlay      →  bg-success-container-strong  (C212 (5))
bg-success-transparent-select       →  bg-success-state-select  (C212 (5))
bg-surface-0                        →  bg-surface-page  (C212 (5))
bg-surface-1                        →  bg-surface-area  (C212 (5))
bg-surface-transparent-overlay      →  bg-surface-container-strong  (C212 (5))
bg-surface-transparent-select       →  bg-surface-state-select  (C212 (5))
bg-tertiary-transparent-overlay     →  bg-tertiary-container-strong  (C212 (5))
bg-tertiary-transparent-select      →  bg-tertiary-state-select  (C212 (5))
bg-warning-transparent-overlay      →  bg-warning-container-strong  (C212 (5))
bg-warning-transparent-select       →  bg-warning-state-select  (C212 (5))
border-error-transparent-overlay    →  border-error-container-strong  (C212 (5))
border-primary-transparent-overlay  →  border-primary-container-strong  (C212 (5))
border-secondary-transparent-overlay  →  border-secondary-container-strong  (C212 (5))
border-success-transparent-overlay  →  border-success-container-strong  (C212 (5))
border-surface-0                    →  border-surface-page  (C212 (5))
border-surface-1                    →  border-surface-area  (C212 (5))
border-surface-overlay              →  border-surface-veil  (C212 (5))
border-surface-transparent-overlay  →  border-surface-container-strong  (C212 (5))
border-tertiary-transparent-overlay  →  border-tertiary-container-strong  (C212 (5))
border-warning-transparent-overlay  →  border-warning-container-strong  (C212 (5))
color-on-disable                    →  color-on-surface-disabled  (C212 (5))
drop-shadow-error-transparent-overlay  →  drop-shadow-error-container-strong  (C212 (5))
drop-shadow-error-transparent-select  →  drop-shadow-error-state-select  (C212 (5))
drop-shadow-primary-transparent-overlay  →  drop-shadow-primary-container-strong  (C212 (5))
drop-shadow-primary-transparent-select  →  drop-shadow-primary-state-select  (C212 (5))
drop-shadow-secondary-transparent-overlay  →  drop-shadow-secondary-container-strong  (C212 (5))
drop-shadow-secondary-transparent-select  →  drop-shadow-secondary-state-select  (C212 (5))
drop-shadow-success-transparent-overlay  →  drop-shadow-success-container-strong  (C212 (5))
drop-shadow-success-transparent-select  →  drop-shadow-success-state-select  (C212 (5))
drop-shadow-surface-0               →  drop-shadow-surface-page  (C212 (5))
drop-shadow-surface-1               →  drop-shadow-surface-area  (C212 (5))
drop-shadow-tertiary-transparent-overlay  →  drop-shadow-tertiary-container-strong  (C212 (5))
drop-shadow-tertiary-transparent-select  →  drop-shadow-tertiary-state-select  (C212 (5))
drop-shadow-warning-transparent-overlay  →  drop-shadow-warning-container-strong  (C212 (5))
drop-shadow-warning-transparent-select  →  drop-shadow-warning-state-select  (C212 (5))
fill-disable                        →  fill-surface-disabled  (C212 (5))
fill-error-transparent-overlay      →  fill-error-container-strong  (C212 (5))
fill-error-transparent-select       →  fill-error-state-select  (C212 (5))
fill-primary-transparent-overlay    →  fill-primary-container-strong  (C212 (5))
fill-primary-transparent-select     →  fill-primary-state-select  (C212 (5))
fill-secondary-transparent-overlay  →  fill-secondary-container-strong  (C212 (5))
fill-secondary-transparent-select   →  fill-secondary-state-select  (C212 (5))
fill-success-transparent-overlay    →  fill-success-container-strong  (C212 (5))
fill-success-transparent-select     →  fill-success-state-select  (C212 (5))
fill-surface-0                      →  fill-surface-page  (C212 (5))
fill-surface-1                      →  fill-surface-area  (C212 (5))
fill-surface-transparent-overlay    →  fill-surface-container-strong  (C212 (5))
fill-surface-transparent-select     →  fill-surface-state-select  (C212 (5))
fill-tertiary-transparent-overlay   →  fill-tertiary-container-strong  (C212 (5))
fill-tertiary-transparent-select    →  fill-tertiary-state-select  (C212 (5))
fill-warning-transparent-overlay    →  fill-warning-container-strong  (C212 (5))
fill-warning-transparent-select     →  fill-warning-state-select  (C212 (5))
placeholder-on-disable              →  placeholder-on-surface-disabled  (C212 (5))
ring-error-transparent-overlay      →  ring-error-container-strong  (C212 (5))
ring-offset-error-transparent-overlay  →  ring-offset-error-container-strong  (C212 (5))
ring-offset-primary-transparent-overlay  →  ring-offset-primary-container-strong  (C212 (5))
ring-offset-secondary-transparent-overlay  →  ring-offset-secondary-container-strong  (C212 (5))
ring-offset-success-transparent-overlay  →  ring-offset-success-container-strong  (C212 (5))
ring-offset-surface-0               →  ring-offset-surface-page  (C212 (5))
ring-offset-surface-1               →  ring-offset-surface-area  (C212 (5))
ring-offset-surface-overlay         →  ring-offset-surface-veil  (C212 (5))
ring-offset-surface-transparent-overlay  →  ring-offset-surface-container-strong  (C212 (5))
ring-offset-tertiary-transparent-overlay  →  ring-offset-tertiary-container-strong  (C212 (5))
ring-offset-warning-transparent-overlay  →  ring-offset-warning-container-strong  (C212 (5))
ring-primary-transparent-overlay    →  ring-primary-container-strong  (C212 (5))
ring-secondary-transparent-overlay  →  ring-secondary-container-strong  (C212 (5))
ring-success-transparent-overlay    →  ring-success-container-strong  (C212 (5))
ring-surface-0                      →  ring-surface-page  (C212 (5))
ring-surface-1                      →  ring-surface-area  (C212 (5))
ring-surface-overlay                →  ring-surface-veil  (C212 (5))
ring-surface-transparent-overlay    →  ring-surface-container-strong  (C212 (5))
ring-tertiary-transparent-overlay   →  ring-tertiary-container-strong  (C212 (5))
ring-warning-transparent-overlay    →  ring-warning-container-strong  (C212 (5))
stripe-surface-transparent-overlay  →  stripe-surface-container-strong  (C212 (5))
bg-error-transparent                →  bg-error-state  (C212 (5))
bg-primary-transparent              →  bg-primary-state  (C212 (5))
bg-secondary-transparent            →  bg-secondary-state  (C212 (5))
bg-success-transparent              →  bg-success-state  (C212 (5))
bg-surface                          →  bg-surface-area  (C212 (5))
bg-surface-transparent              →  bg-surface-state  (C212 (5))
bg-tertiary-transparent             →  bg-tertiary-state  (C212 (5))
bg-warning-transparent              →  bg-warning-state  (C212 (5))
border-surface                      →  border-surface-area  (C212 (5))
drop-shadow-surface                 →  drop-shadow-surface-area  (C212 (5))
fill-error-transparent              →  fill-error-state  (C212 (5))
fill-primary-transparent            →  fill-primary-state  (C212 (5))
fill-secondary-transparent          →  fill-secondary-state  (C212 (5))
fill-success-transparent            →  fill-success-state  (C212 (5))
fill-surface                        →  fill-surface-area  (C212 (5))
fill-surface-transparent            →  fill-surface-state  (C212 (5))
fill-tertiary-transparent           →  fill-tertiary-state  (C212 (5))
fill-warning-transparent            →  fill-warning-state  (C212 (5))
ring-offset-surface                 →  ring-offset-surface-area  (C212 (5))
ring-surface                        →  ring-surface-area  (C212 (5))
color-white                         →  color-on-surface-inverse  (C212 (5))
color-black                         →  color-on-surface  (C212 (5))
color-gray                          →  color-on-surface-variant  (C212 (5))
color-gray-0                        →  color-on-surface-inverse  (C212 (5))
color-gray-1                        →  color-on-surface-inverse  (C212 (5))
color-gray-2                        →  color-on-surface-inverse  (C212 (5))
color-gray-3                        →  color-on-surface-inverse  (C212 (5))
color-gray-4                        →  color-on-surface-variant  (C212 (5))
color-gray-5                        →  color-on-surface-variant  (C212 (5))
color-gray-6                        →  color-on-surface-variant  (C212 (5))
color-gray-7                        →  color-on-surface-variant  (C212 (5))
color-gray-8                        →  color-on-surface  (C212 (5))
color-gray-9                        →  color-on-surface  (C212 (5))
color-red                           →  color-error  (C212 (5))
color-red-0                         →  color-on-error  (C212 (5))
color-red-1                         →  color-on-error  (C212 (5))
color-red-2                         →  color-on-error  (C212 (5))
color-red-3                         →  color-error  (C212 (5))
color-red-4                         →  color-error  (C212 (5))
color-red-5                         →  color-error  (C212 (5))
color-red-6                         →  color-error  (C212 (5))
color-red-7                         →  color-error  (C212 (5))
color-red-8                         →  color-error  (C212 (5))
color-red-9                         →  color-error  (C212 (5))
color-orange                        →  color-warning  (C212 (5))
color-orange-0                      →  color-on-warning  (C212 (5))
color-orange-1                      →  color-on-warning  (C212 (5))
color-orange-2                      →  color-on-warning  (C212 (5))
color-orange-3                      →  color-on-warning  (C212 (5))
color-orange-4                      →  color-warning  (C212 (5))
color-orange-5                      →  color-warning  (C212 (5))
color-orange-6                      →  color-warning  (C212 (5))
color-orange-7                      →  color-warning  (C212 (5))
color-orange-8                      →  color-warning  (C212 (5))
color-orange-9                      →  color-warning  (C212 (5))
color-yellow                        →  color-on-warning  (C212 (5))
color-yellow-0                      →  color-on-warning  (C212 (5))
color-yellow-1                      →  color-on-warning  (C212 (5))
color-yellow-2                      →  color-on-warning  (C212 (5))
color-yellow-3                      →  color-on-warning  (C212 (5))
color-yellow-4                      →  color-on-warning  (C212 (5))
color-yellow-5                      →  color-on-warning  (C212 (5))
color-yellow-6                      →  color-on-warning  (C212 (5))
color-yellow-7                      →  color-warning  (C212 (5))
color-yellow-8                      →  color-warning  (C212 (5))
color-yellow-9                      →  color-warning  (C212 (5))
color-green                         →  color-success  (C212 (5))
color-green-0                       →  color-on-success  (C212 (5))
color-green-1                       →  color-on-success  (C212 (5))
color-green-2                       →  color-on-success  (C212 (5))
color-green-3                       →  color-on-success  (C212 (5))
color-green-4                       →  color-success  (C212 (5))
color-green-5                       →  color-success  (C212 (5))
color-green-6                       →  color-success  (C212 (5))
color-green-7                       →  color-success  (C212 (5))
color-green-8                       →  color-success  (C212 (5))
color-green-9                       →  color-on-success-container  (C212 (5))
color-blue                          →  color-primary  (C212 (5))
color-blue-0                        →  color-on-primary  (C212 (5))
color-blue-1                        →  color-on-primary  (C212 (5))
color-blue-2                        →  color-on-primary  (C212 (5))
color-blue-3                        →  color-primary  (C212 (5))
color-blue-4                        →  color-primary  (C212 (5))
color-blue-5                        →  color-primary  (C212 (5))
color-blue-6                        →  color-primary  (C212 (5))
color-blue-7                        →  color-primary  (C212 (5))
color-blue-8                        →  color-on-primary-container  (C212 (5))
color-blue-9                        →  color-on-primary-container  (C212 (5))
color-purple                        →  color-tertiary  (C212 (5))
color-purple-0                      →  color-on-tertiary  (C212 (5))
color-purple-1                      →  color-on-tertiary  (C212 (5))
color-purple-2                      →  color-on-tertiary  (C212 (5))
color-purple-3                      →  color-tertiary  (C212 (5))
color-purple-4                      →  color-tertiary  (C212 (5))
color-purple-5                      →  color-tertiary  (C212 (5))
color-purple-6                      →  color-tertiary  (C212 (5))
color-purple-7                      →  color-tertiary  (C212 (5))
color-purple-8                      →  color-on-tertiary-container  (C212 (5))
color-purple-9                      →  color-on-tertiary-container  (C212 (5))
color-pink                          →  color-tertiary  (C212 (5))
color-pink-0                        →  color-on-tertiary  (C212 (5))
color-pink-1                        →  color-on-tertiary  (C212 (5))
color-pink-2                        →  color-on-tertiary  (C212 (5))
color-pink-3                        →  color-tertiary  (C212 (5))
color-pink-4                        →  color-tertiary  (C212 (5))
color-pink-5                        →  color-tertiary  (C212 (5))
color-pink-6                        →  color-tertiary  (C212 (5))
color-pink-7                        →  color-tertiary  (C212 (5))
color-pink-8                        →  color-tertiary  (C212 (5))
color-pink-9                        →  color-tertiary  (C212 (5))
bg-white                            →  bg-surface-page  (C212 (5))
bg-black                            →  bg-surface-inverse  (C212 (5))
bg-gray                             →  bg-surface-inverse  (C212 (5))
bg-gray-0                           →  bg-surface-area  (C212 (5))
bg-gray-1                           →  bg-surface-area  (C212 (5))
bg-gray-2                           →  bg-surface-container-strong  (C212 (5))
bg-gray-3                           →  bg-surface-container-strong  (C212 (5))
bg-gray-4                           →  bg-surface-container-strong  (C212 (5))
bg-gray-5                           →  bg-surface-inverse  (C212 (5))
bg-gray-6                           →  bg-surface-inverse  (C212 (5))
bg-gray-7                           →  bg-surface-inverse  (C212 (5))
bg-gray-8                           →  bg-surface-inverse  (C212 (5))
bg-gray-9                           →  bg-surface-inverse  (C212 (5))
bg-red                              →  bg-error  (C212 (5))
bg-red-0                            →  bg-error-container  (C212 (5))
bg-red-1                            →  bg-error-container-strong  (C212 (5))
bg-red-2                            →  bg-error-container-strong  (C212 (5))
bg-red-3                            →  bg-error-container-strong  (C212 (5))
bg-red-4                            →  bg-error  (C212 (5))
bg-red-5                            →  bg-error  (C212 (5))
bg-red-6                            →  bg-error  (C212 (5))
bg-red-7                            →  bg-error  (C212 (5))
bg-red-8                            →  bg-error  (C212 (5))
bg-red-9                            →  bg-error  (C212 (5))
bg-orange                           →  bg-warning  (C212 (5))
bg-orange-0                         →  bg-warning-container  (C212 (5))
bg-orange-1                         →  bg-warning-container  (C212 (5))
bg-orange-2                         →  bg-warning-container-strong  (C212 (5))
bg-orange-3                         →  bg-warning-container-strong  (C212 (5))
bg-orange-4                         →  bg-warning-container-strong  (C212 (5))
bg-orange-5                         →  bg-warning  (C212 (5))
bg-orange-6                         →  bg-warning  (C212 (5))
bg-orange-7                         →  bg-warning  (C212 (5))
bg-orange-8                         →  bg-warning  (C212 (5))
bg-orange-9                         →  bg-warning  (C212 (5))
bg-yellow                           →  bg-warning-container-strong  (C212 (5))
bg-yellow-0                         →  bg-warning-container  (C212 (5))
bg-yellow-1                         →  bg-warning-container  (C212 (5))
bg-yellow-2                         →  bg-warning-container  (C212 (5))
bg-yellow-3                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-4                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-5                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-6                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-7                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-8                         →  bg-warning  (C212 (5))
bg-yellow-9                         →  bg-warning  (C212 (5))
bg-green                            →  bg-success  (C212 (5))
bg-green-0                          →  bg-success-container  (C212 (5))
bg-green-1                          →  bg-success-container  (C212 (5))
bg-green-2                          →  bg-success-container-strong  (C212 (5))
bg-green-3                          →  bg-success-container-strong  (C212 (5))
bg-green-4                          →  bg-success-container-strong  (C212 (5))
bg-green-5                          →  bg-success  (C212 (5))
bg-green-6                          →  bg-success  (C212 (5))
bg-green-7                          →  bg-success  (C212 (5))
bg-green-8                          →  bg-success  (C212 (5))
bg-green-9                          →  bg-success  (C212 (5))
bg-blue                             →  bg-primary  (C212 (5))
bg-blue-0                           →  bg-primary-container  (C212 (5))
bg-blue-1                           →  bg-primary-container  (C212 (5))
bg-blue-2                           →  bg-primary-container-strong  (C212 (5))
bg-blue-3                           →  bg-primary-container-strong  (C212 (5))
bg-blue-4                           →  bg-primary  (C212 (5))
bg-blue-5                           →  bg-primary  (C212 (5))
bg-blue-6                           →  bg-primary  (C212 (5))
bg-blue-7                           →  bg-primary  (C212 (5))
bg-blue-8                           →  bg-primary  (C212 (5))
bg-blue-9                           →  bg-primary  (C212 (5))
bg-purple                           →  bg-tertiary  (C212 (5))
bg-purple-0                         →  bg-tertiary-container  (C212 (5))
bg-purple-1                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-2                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-3                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-4                         →  bg-tertiary  (C212 (5))
bg-purple-5                         →  bg-tertiary  (C212 (5))
bg-purple-6                         →  bg-tertiary  (C212 (5))
bg-purple-7                         →  bg-tertiary  (C212 (5))
bg-purple-8                         →  bg-tertiary  (C212 (5))
bg-purple-9                         →  bg-tertiary  (C212 (5))
bg-pink                             →  bg-tertiary  (C212 (5))
bg-pink-0                           →  bg-tertiary-container  (C212 (5))
bg-pink-1                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-2                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-3                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-4                           →  bg-tertiary  (C212 (5))
bg-pink-5                           →  bg-tertiary  (C212 (5))
bg-pink-6                           →  bg-tertiary  (C212 (5))
bg-pink-7                           →  bg-tertiary  (C212 (5))
bg-pink-8                           →  bg-tertiary  (C212 (5))
bg-pink-9                           →  bg-tertiary  (C212 (5))
border-white                        →  border-surface-page  (C212 (5))
border-black                        →  border-on-surface  (C212 (5))
border-gray                         →  border-on-surface-variant  (C212 (5))
border-gray-0                       →  border-surface-page  (C212 (5))
border-gray-1                       →  border-surface-page  (C212 (5))
border-gray-2                       →  border-outline-variant  (C212 (5))
border-gray-3                       →  border-outline-variant  (C212 (5))
border-gray-4                       →  border-outline  (C212 (5))
border-gray-5                       →  border-on-surface-variant  (C212 (5))
border-gray-6                       →  border-on-surface-variant  (C212 (5))
border-gray-7                       →  border-on-surface-variant  (C212 (5))
border-gray-8                       →  border-on-surface  (C212 (5))
border-gray-9                       →  border-on-surface  (C212 (5))
border-red                          →  border-error  (C212 (5))
border-red-0                        →  border-error-container  (C212 (5))
border-red-1                        →  border-error-container-strong  (C212 (5))
border-red-2                        →  border-error-container-strong  (C212 (5))
border-red-3                        →  border-error-container-strong  (C212 (5))
border-red-4                        →  border-error  (C212 (5))
border-red-5                        →  border-error  (C212 (5))
border-red-6                        →  border-error  (C212 (5))
border-red-7                        →  border-error  (C212 (5))
border-red-8                        →  border-error  (C212 (5))
border-red-9                        →  border-error  (C212 (5))
border-orange                       →  border-warning  (C212 (5))
border-orange-0                     →  border-warning-container  (C212 (5))
border-orange-1                     →  border-warning-container  (C212 (5))
border-orange-2                     →  border-warning-container-strong  (C212 (5))
border-orange-3                     →  border-warning-container-strong  (C212 (5))
border-orange-4                     →  border-warning  (C212 (5))
border-orange-5                     →  border-warning  (C212 (5))
border-orange-6                     →  border-warning  (C212 (5))
border-orange-7                     →  border-warning  (C212 (5))
border-orange-8                     →  border-warning  (C212 (5))
border-orange-9                     →  border-warning  (C212 (5))
border-yellow                       →  border-warning-container-strong  (C212 (5))
border-yellow-0                     →  border-warning-container  (C212 (5))
border-yellow-1                     →  border-warning-container  (C212 (5))
border-yellow-2                     →  border-warning-container  (C212 (5))
border-yellow-3                     →  border-warning-container-strong  (C212 (5))
border-yellow-4                     →  border-warning-container-strong  (C212 (5))
border-yellow-5                     →  border-warning-container-strong  (C212 (5))
border-yellow-6                     →  border-warning-container-strong  (C212 (5))
border-yellow-7                     →  border-warning  (C212 (5))
border-yellow-8                     →  border-warning  (C212 (5))
border-yellow-9                     →  border-warning  (C212 (5))
border-green                        →  border-success  (C212 (5))
border-green-0                      →  border-success-container  (C212 (5))
border-green-1                      →  border-success-container  (C212 (5))
border-green-2                      →  border-success-container-strong  (C212 (5))
border-green-3                      →  border-success-container-strong  (C212 (5))
border-green-4                      →  border-success  (C212 (5))
border-green-5                      →  border-success  (C212 (5))
border-green-6                      →  border-success  (C212 (5))
border-green-7                      →  border-success  (C212 (5))
border-green-8                      →  border-success  (C212 (5))
border-green-9                      →  border-success  (C212 (5))
border-blue                         →  border-primary  (C212 (5))
border-blue-0                       →  border-primary-container  (C212 (5))
border-blue-1                       →  border-primary-container  (C212 (5))
border-blue-2                       →  border-primary-container-strong  (C212 (5))
border-blue-3                       →  border-primary-container-strong  (C212 (5))
border-blue-4                       →  border-primary  (C212 (5))
border-blue-5                       →  border-primary  (C212 (5))
border-blue-6                       →  border-primary  (C212 (5))
border-blue-7                       →  border-primary  (C212 (5))
border-blue-8                       →  border-primary  (C212 (5))
border-blue-9                       →  border-primary  (C212 (5))
border-purple                       →  border-tertiary  (C212 (5))
border-purple-0                     →  border-tertiary-container  (C212 (5))
border-purple-1                     →  border-tertiary-container-strong  (C212 (5))
border-purple-2                     →  border-tertiary-container-strong  (C212 (5))
border-purple-3                     →  border-tertiary  (C212 (5))
border-purple-4                     →  border-tertiary  (C212 (5))
border-purple-5                     →  border-tertiary  (C212 (5))
border-purple-6                     →  border-tertiary  (C212 (5))
border-purple-7                     →  border-tertiary  (C212 (5))
border-purple-8                     →  border-tertiary  (C212 (5))
border-purple-9                     →  border-tertiary  (C212 (5))
border-pink                         →  border-tertiary  (C212 (5))
border-pink-0                       →  border-tertiary-container  (C212 (5))
border-pink-1                       →  border-tertiary-container-strong  (C212 (5))
border-pink-2                       →  border-tertiary-container-strong  (C212 (5))
border-pink-3                       →  border-tertiary-container-strong  (C212 (5))
border-pink-4                       →  border-tertiary  (C212 (5))
border-pink-5                       →  border-tertiary  (C212 (5))
border-pink-6                       →  border-tertiary  (C212 (5))
border-pink-7                       →  border-tertiary  (C212 (5))
border-pink-8                       →  border-tertiary  (C212 (5))
border-pink-9                       →  border-tertiary  (C212 (5))
placeholder-disable                 →  placeholder-on-surface-disabled  (C212 (5))
color-disable                       →  color-on-surface-disabled  (C212 (5))
모듈의 모든 클래스: mix-blend-mode    →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-brightness  →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-contrast   →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-grayscale  →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-hue-rotate  →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-invert     →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-opacity    →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-saturate   →  대체 없음  (C187 (5))
모듈의 모든 클래스: filter-sepia      →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filer-hue-rotate  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-brightness  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-contrast  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-grayscale  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-invert  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-opacity  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-saturate  →  대체 없음  (C187 (5))
모듈의 모든 클래스: backdrop-filter-sepia  →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-clip         →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-composite    →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-mode         →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-origin       →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-position     →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-repeat       →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-size         →  대체 없음  (C187 (5))
모듈의 모든 클래스: mask-type         →  대체 없음  (C187 (5))
gr1-transparent                     →  from-transparent  (C212 (1))
gr1-current                         →  from-current  (C212 (1))
gr1-inherit                         →  from-inherit  (C212 (1))
gr1-surface-0                       →  from-surface-page  (C212 (1))
gr1-surface-page                    →  from-surface-page  (C212 (1))
gr1-surface-1                       →  from-surface-area  (C212 (1))
gr1-surface-area                    →  from-surface-area  (C212 (1))
gr1-on-surface                      →  from-on-surface  (C212 (1))
gr1-primary                         →  from-primary  (C212 (1))
gr1-primary-container               →  from-primary-container  (C212 (1))
gr1-secondary                       →  from-secondary  (C212 (1))
gr1-secondary-container             →  from-secondary-container  (C212 (1))
gr1-tertiary                        →  from-tertiary  (C212 (1))
gr1-tertiary-container              →  from-tertiary-container  (C212 (1))
gr1-success                         →  from-success  (C212 (1))
gr1-warning                         →  from-warning  (C212 (1))
gr1-info                            →  from-info  (C212 (1))
gr2-transparent                     →  via-transparent  (C212 (1))
gr2-current                         →  via-current  (C212 (1))
gr2-inherit                         →  via-inherit  (C212 (1))
gr2-surface-0                       →  via-surface-page  (C212 (1))
gr2-surface-page                    →  via-surface-page  (C212 (1))
gr2-surface-1                       →  via-surface-area  (C212 (1))
gr2-surface-area                    →  via-surface-area  (C212 (1))
gr2-on-surface                      →  via-on-surface  (C212 (1))
gr2-primary                         →  via-primary  (C212 (1))
gr2-primary-container               →  via-primary-container  (C212 (1))
gr2-secondary                       →  via-secondary  (C212 (1))
gr2-secondary-container             →  via-secondary-container  (C212 (1))
gr2-tertiary                        →  via-tertiary  (C212 (1))
gr2-tertiary-container              →  via-tertiary-container  (C212 (1))
gr2-success                         →  via-success  (C212 (1))
gr2-warning                         →  via-warning  (C212 (1))
gr2-info                            →  via-info  (C212 (1))
gr3-transparent                     →  to-transparent  (C212 (1))
gr3-current                         →  to-current  (C212 (1))
gr3-inherit                         →  to-inherit  (C212 (1))
gr3-surface-0                       →  to-surface-page  (C212 (1))
gr3-surface-page                    →  to-surface-page  (C212 (1))
gr3-surface-1                       →  to-surface-area  (C212 (1))
gr3-surface-area                    →  to-surface-area  (C212 (1))
gr3-on-surface                      →  to-on-surface  (C212 (1))
gr3-primary                         →  to-primary  (C212 (1))
gr3-primary-container               →  to-primary-container  (C212 (1))
gr3-secondary                       →  to-secondary  (C212 (1))
gr3-secondary-container             →  to-secondary-container  (C212 (1))
gr3-tertiary                        →  to-tertiary  (C212 (1))
gr3-tertiary-container              →  to-tertiary-container  (C212 (1))
gr3-success                         →  to-success  (C212 (1))
gr3-warning                         →  to-warning  (C212 (1))
gr3-info                            →  to-info  (C212 (1))
from-surface-0                      →  from-surface-page  (C212 (1))
from-surface-1                      →  from-surface-area  (C212 (1))
via-surface-0                       →  via-surface-page  (C212 (1))
via-surface-1                       →  via-surface-area  (C212 (1))
to-surface-0                        →  to-surface-page  (C212 (1))
to-surface-1                        →  to-surface-area  (C212 (1))
gr1-surface-2                       →  from-surface-area  (C212 (1))
gr2-surface-2                       →  via-surface-area  (C212 (1))
gr3-surface-2                       →  to-surface-area  (C212 (1))
from-surface-2                      →  from-surface-area  (C212 (1))
via-surface-2                       →  via-surface-area  (C212 (1))
to-surface-2                        →  to-surface-area  (C212 (1))
gr-line-2                           →  bg-gradient-to-r  (C212 (1))
gr-line-3                           →  bg-gradient-to-r  (C212 (1))
gr-radial-2                         →  gradient-glow  (C212 (1))
gr-radial-3                         →  gradient-glow  (C212 (1))
gr-conic-2                          →  대체 없음  (C212 (1))
gr-conic-3                          →  대체 없음  (C212 (1))
from-, via-, to-<role>-<tone> (계열)  →  …-… (같은 단계)  (C212 (1))
from-, via-<hue>-<tone> (계열)  →  gradient-color-… (같은 단계)  (C212 (1))
to-<hue>-<tone> (계열)         →  gradient-to-… (같은 단계)  (C212 (1))
from-, via-neutral-<tone> (계열)  →  gradient-color-gray  (C212 (1))
to-neutral-<tone> (계열)       →  gradient-to-gray  (C212 (1))
ease-in                             →  ease-exit  (C187 (6))
ease-out                            →  ease-enter  (C187 (6))
ease-in-out                         →  ease-move  (C187 (6))
animation-from-bottom               →  대체 없음  (C187 (6))
animation-from-left                 →  대체 없음  (C187 (6))
animation-from-right                →  대체 없음  (C187 (6))
모듈의 모든 클래스: transition-delay  →  대체 없음  (C187 (6))
모듈의 모든 클래스: will-change       →  대체 없음  (C187 (6))
sf-tab                              →  sf-tabs  (C187 (8))
sf-emoji                            →  대체 없음  (C187 (8))
sf-outline                          →  대체 없음  (C187 (8))
sf-hide-show                        →  대체 없음  (C187 (8))
justify-start                       →  content-main-start  (C212 (2))
justify-end                         →  content-main-end  (C212 (2))
justify-center                      →  content-main-center  (C212 (2))
justify-between                     →  content-main-between  (C212 (2))
justify-around                      →  content-main-around  (C212 (2))
justify-evenly                      →  content-main-evenly  (C212 (2))
start-start                         →  content-main-start items-cross-start  (C212 (2))
start-center                        →  content-main-start items-cross-center  (C212 (2))
start-end                           →  content-main-start items-cross-end  (C212 (2))
center-start                        →  content-main-center items-cross-start  (C212 (2))
center-center                       →  content-main-center items-cross-center  (C212 (2))
center-end                          →  content-main-center items-cross-end  (C212 (2))
end-start                           →  content-main-end items-cross-start  (C212 (2))
end-center                          →  content-main-end items-cross-center  (C212 (2))
end-end                             →  content-main-end items-cross-end  (C212 (2))
sf-doc-example                      →  대체 없음  (C187 (8))
sf-doc-pair                         →  대체 없음  (C187 (8))
sf-doc-source                       →  대체 없음  (C187 (8))
sf-doc-lead                         →  대체 없음  (C187 (8))
sf-doc-code                         →  대체 없음  (C187 (8))
sf-doc-checkerboard                 →  대체 없음  (C187 (8))
sf-doc-stripes                      →  대체 없음  (C187 (8))
editor--default                     →  sf-editor-overlay  (C170)
sf-tabs--full                       →  sf-tabs  (C96 (1))
sf-step--stage-default              →  sf-step--state-ahead  (C187 (1), C134, C101)
sf-step--stage-completed            →  sf-step--state-done  (C187 (1), C134, C101)
sf-step--stage-error                →  sf-step--state-error  (C187 (1), C134, C101)
sf-steps-separator--directional     →  대체 없음  (C187 (1), C134, C101)
sf-page-number--circle              →  sf-page-number--square  (C237)
sf-menu--framed                     →  sf-menu  (C238)
sf-online-indicator--offline        →  대체 없음  (C152 (5), C185 (8))
sf-avatar-group--size-1/4           →  sf-avatar-group  (C152 (6))
sf-avatar-group--size-1/3           →  sf-avatar-group  (C152 (6))
sf-avatar-group--size-1/2           →  sf-avatar-group  (C152 (6))
sf-avatar-card--portrait-9x16       →  sf-avatar-card--portrait  (C230)
print-block                         →  print-only  (C212 (6))
print-inline                        →  print-only  (C212 (6))
print-inline-block                  →  print-only  (C212 (6))
print-flex                          →  print-only  (C212 (6))
print-inline-flex                   →  print-only  (C212 (6))
print-table                         →  print-only  (C212 (6))
print-visible-none                  →  print-invisible  (C212 (6))
layout-col-auto                     →  대체 없음  (C212)
grid-row-auto                       →  row-auto  (C212)
grid-row-span-1                     →  row-span-1  (C212)
grid-row-span-2                     →  row-span-2  (C212)
grid-row-span-3                     →  row-span-3  (C212)
grid-row-span-4                     →  row-span-4  (C212)
grid-row-span-5                     →  row-span-5  (C212)
grid-row-span-6                     →  row-span-6  (C212)
grid-row-span-full                  →  row-span-full  (C212)
-m-auto                             →  대체 없음  (IN-4 (RG-UT-L))
-m-top-auto                         →  대체 없음  (IN-4 (RG-UT-L))
-m-bottom-auto                      →  대체 없음  (IN-4 (RG-UT-L))
-m-inline-start-auto                →  대체 없음  (IN-4 (RG-UT-L))
-m-inline-end-auto                  →  대체 없음  (IN-4 (RG-UT-L))
-m-inline-auto                      →  대체 없음  (IN-4 (RG-UT-L))
-m-block-auto                       →  대체 없음  (IN-4 (RG-UT-L))
bg-left                             →  bg-inline-start  (C212)
bg-left-top                         →  bg-inline-start-top  (C212)
bg-left-bottom                      →  bg-inline-start-bottom  (C212)
bg-right                            →  bg-inline-end  (C212)
bg-right-top                        →  bg-inline-end-top  (C212)
bg-right-bottom                     →  bg-inline-end-bottom  (C212)
blur                                →  blur-medium  (C212)
backdrop-blur                       →  backdrop-blur-medium  (C212)
radius-square                       →  radius-0  (C212)
radius-top-square                   →  radius-top-0  (C212)
radius-bottom-square                →  radius-bottom-0  (C212)
radius-inline-start-square          →  radius-inline-start-0  (C212)
radius-inline-end-square            →  radius-inline-end-0  (C212)
radius-top-inline-start-square      →  radius-top-inline-start-0  (C212)
radius-top-inline-end-square        →  radius-top-inline-end-0  (C212)
radius-bottom-inline-start-square   →  radius-bottom-inline-start-0  (C212)
radius-bottom-inline-end-square     →  radius-bottom-inline-end-0  (C212)
tracking-no-tracking                →  tracking-normal  (C212)
aspect-9x16                         →  aspect-3x4  (C264)
aspect-1x2                          →  aspect-3x4  (C264)
aspect-2x3                          →  aspect-3x4  (C264)
aspect-2x1                          →  aspect-16x9  (C264)
aspect-3x1                          →  aspect-21x9  (C264)
aspect-4x1                          →  aspect-21x9  (C264)
scroll-mt-* (계열)             →  scroll-m-top-… (같은 단계)  (C266)
scroll-mb-* (계열)             →  scroll-m-bottom-… (같은 단계)  (C266)
scroll-my-* (계열)             →  scroll-m-block-… (같은 단계)  (C266)
scroll-pt-* (계열)             →  scroll-p-top-… (같은 단계)  (C266)
scroll-pb-* (계열)             →  scroll-p-bottom-… (같은 단계)  (C266)
scroll-pl-* (계열)             →  scroll-p-inline-start-… (같은 단계)  (C266)
scroll-pr-* (계열)             →  scroll-p-inline-end-… (같은 단계)  (C266)
scroll-px-* (계열)             →  scroll-p-x-… (같은 단계)  (C266)
scroll-py-* (계열)             →  scroll-p-y-… (같은 단계)  (C266)
pointer-event-* (계열)         →  pointer-events-… (같은 단계)  (C268)
scale-1/4                           →  scale-80  (C271)
scale-1/3                           →  scale-90  (C271)
scale-1/2                           →  scale-95  (C271)
scale-1                             →  scale-100  (C271)
scale-2                             →  scale-105  (C271)
scale-3                             →  scale-110  (C271)
scale-4                             →  scale-120  (C271)
scale-x-1/4                         →  scale-x-80  (C271)
scale-x-1/3                         →  scale-x-90  (C271)
scale-x-1/2                         →  scale-x-95  (C271)
scale-x-1                           →  scale-x-100  (C271)
scale-x-2                           →  scale-x-105  (C271)
scale-x-3                           →  scale-x-110  (C271)
scale-x-4                           →  scale-x-120  (C271)
scale-y-1/4                         →  scale-y-80  (C271)
scale-y-1/3                         →  scale-y-90  (C271)
scale-y-1/2                         →  scale-y-95  (C271)
scale-y-1                           →  scale-y-100  (C271)
scale-y-2                           →  scale-y-105  (C271)
scale-y-3                           →  scale-y-110  (C271)
scale-y-4                           →  scale-y-120  (C271)
모듈의 모든 클래스: transform-skew    →  대체 없음  (C272)
d1                                  →  sf-display-1  (C274)
display1                            →  sf-display-1  (C274)
d2                                  →  sf-display-2  (C274)
display2                            →  sf-display-2  (C274)
d3                                  →  sf-display-3  (C274)
display3                            →  sf-display-3  (C274)
d4                                  →  sf-display-4  (C274)
display4                            →  sf-display-4  (C274)
d5                                  →  sf-display-5  (C274)
display5                            →  sf-display-5  (C274)
d6                                  →  sf-display-6  (C274)
display6                            →  sf-display-6  (C274)
text                                →  text-1  (C274)
text-medium                         →  text-1  (C274)
text-small                          →  text-1/2  (C274)
text-large                          →  text-2  (C274)
label                               →  text-1/3  (C274)
label-medium                        →  text-1/3  (C274)
label-small                         →  text-1/4  (C274)
label-large                         →  sf-label-large  (C274)
body-text                           →  text-1  (C274)
body-text-medium                    →  text-1  (C274)
body-text-small                     →  text-1/2  (C274)
body-text-large                     →  text-2  (C274)
모듈의 모든 클래스: scroll-slider-color  →  대체 없음  (C208 (2), (3))
모듈의 모든 클래스: scroll-slider-width  →  대체 없음  (C208 (2), (3))
모듈의 모든 클래스: scroll-backdrop-width  →  대체 없음  (C208 (2), (3))
모듈의 모든 클래스: scroll-hover      →  대체 없음  (C210 (5))
모듈의 모든 클래스: scroll-subtle     →  대체 없음  (C210 (5))
모듈의 모든 클래스: scroll-backdrop-color  →  대체 없음  (C210 (5))
모듈의 모든 클래스: scroll-backdrop-radius  →  대체 없음  (C210 (5))
모듈의 모든 클래스: scroll-slider-radius  →  대체 없음  (C210 (5))
scrollbar                           →  대체 없음  (C210 (5))
```

## 관련 문서

- 코어, 유틸리티, 컴포넌트가 배포본에서 맡는 역할은 [프레임워크의 계층](/ko/guide/introduction/levels/)과 [프레임워크의 구조](/ko/guide/introduction/structure/)에서 확인하세요.
- 제품 패키지의 위치, 빌드 방법, 버전 고정, 라이선스는 [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)를 참고하세요.
- `<html>`에 적용되는 테마는 [테마](/ko/guide/colour/themes/), `core.css`가 제공하는 토큰은 [디자인 토큰](/ko/guide/colour/design-tokens/)에서 설명합니다.
- 크기 단계와 반응형 타이포그래피는 [반응형 크기](/ko/guide/size-and-type/adaptive-sizing/), [크기 단계](/ko/guide/size-and-type/size-ladder/), [타이포그래피](/ko/guide/size-and-type/typography/)를 참고하세요.
- 로더가 클래스를 읽고 모듈을 선택하는 방법은 [유틸리티 이름](/ko/guide/utilities/naming/), [적용 조건](/ko/guide/utilities/conditions/), [유틸리티 로드](/ko/guide/utilities/loading/)에서 설명합니다.
- 스마트 컴포넌트의 기반, 템플릿, 이벤트는 [스마트 컴포넌트](/ko/guide/smart-components/), [컴포넌트 디렉터리](/ko/guide/smart-components/folder/), [마크업과 템플릿](/ko/guide/smart-components/markup/), [페이지에서 사용하기](/ko/guide/smart-components/page/)를 참고하세요.
- 품질 검사와 AI 사용법은 [프레임워크 자체 검사](/ko/guide/standards/framework-checks/)와 [AI 활용](/ko/guide/standards/ai/#ai-활용-1)에서 확인하세요.
