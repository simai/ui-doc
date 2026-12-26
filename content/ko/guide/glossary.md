---
title: "용어집"
description: "SIMAI Framework 가이드의 주요 용어를 한국어로 설명하고 영문 명칭, 코드 식별자, 자세한 설명으로 연결합니다."
---

# 용어집

이 표에서 가이드에 쓰이는 용어의 뜻과 코드에서 사용하는 이름을 확인할 수 있습니다. 마지막 열의 링크를 따라가면 해당 용어를 사용하는 방법과 예제를 살펴볼 수 있습니다.

| 용어 | 영문 명칭 또는 코드 | 뜻 | 관련 문서 |
|:---|:---|:---|:---|
| 반응형 단계 | `--sf-space-1`, `--sf-text--size-1` | 모바일과 데스크톱에서 사용할 두 값을 한 단계에 묶은 척도입니다. | [반응형 크기](/ko/guide/size-and-type/adaptive-sizing/) |
| 블록 | block | 특정 용도의 레이아웃 예시입니다. 프로젝트에서 Recipe 템플릿으로 보관하고 재사용합니다. 독립된 Framework 타입이나 계층이 아니며 전용 스키마도 없습니다. | [레이아웃과 블록](/ko/guide/introduction/levels/#레이아웃과-블록), [블록](/ko/guide/layouts/building/block/) |
| 브라우저 검사 | browser probe | 실제 브라우저에서 페이지를 열고 화면에 렌더링된 결과를 측정하는 검사입니다. | [브라우저 검사](/ko/guide/standards/framework-checks/#브라우저-검사) |
| 표준 버전 | `version` | 발행한 표준의 전체 버전 번호입니다. 식별자 `id`와 별도로 `<major>.<minor>.<patch>` 형식으로 기록합니다. | [표준 파일의 구성](/ko/guide/standards/what-is/#표준-파일의-구성), [이름과 버전](/ko/guide/standards/map/#이름과-버전) |
| 형식 버전 | `schema_version` | 데이터 형식의 주 버전을 나타내는 정수입니다. 호환되는 항목을 추가할 때는 바꾸지 않습니다. | [이름과 버전](/ko/guide/standards/map/#이름과-버전) |
| 세로 치수 계약 | `simai.vertical-sizing` | 글꼴 크기, 줄 높이, 컨트롤 높이, 간격을 규정하는 기계 판독용 계약입니다. | [세로 치수 명세](/ko/guide/size-and-type/adaptive-sizing/#세로-치수-명세) |
| 릴리스 | release | 검증을 마친 단일 배포 빌드입니다. 프로젝트는 릴리스 전체를 고정합니다. | [릴리스](/ko/guide/introduction/structure/#릴리스), [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록) |
| 표면 높이 | elevation, `--sf-surface-popup` + `--sf-shadow-overlay` 등 | 페이지 위에 놓이는 요소에 적용하는 표면과 그림자의 조합입니다. 떠 있는 영역, 팝업, 창 등에 사용합니다. | [표면과 그림자](/ko/guide/colour/elevation/), [페이지 위의 높이](/ko/guide/size-and-type/borders-and-radii/#페이지-위의-높이) |
| 관리자의 릴리스 검증 | owner gate | Framework 변경 사항이 거치는 모든 검사 단계입니다. 핵심 명령은 `npm test`입니다. | [관리자가 수행하는 릴리스 검증](/ko/guide/standards/framework-checks/#관리자가-수행하는-릴리스-검증) |
| 문서 검증 | docs gate | 공개 계약을 변경하면 같은 배포본에서 문서도 함께 갱신하도록 하는 규칙입니다. | [문서 검증](/ko/guide/standards/framework-checks/#문서-검증) |
| 컨트롤 테두리 | `--sf-outline` | 사용자가 찾아야 하는 컨트롤의 경계를 나타내는 색상 역할입니다. 배경과의 명암비를 최소 3:1로 유지합니다. | [경계선](/ko/guide/colour/colour-roles/#경계선), [테두리](/ko/guide/size-and-type/borders-and-radii/#테두리) |
| 영역 테두리 | `--sf-outline-variant` | 영역의 경계와 내부 구분선을 은은하게 표시하는 색상 역할입니다. | [경계선](/ko/guide/colour/colour-roles/#경계선), [테두리](/ko/guide/size-and-type/borders-and-radii/#테두리) |
| 디자인 토큰 | design token, `--sf-*` | 하나의 디자인 결정을 이름으로 참조할 수 있게 담은 CSS 변수입니다. | [디자인 토큰](/ko/guide/colour/design-tokens/) |
| 동적 복합 컴포넌트 | `simai.dynamic-composite-component` | 의도를 통해 애플리케이션의 데이터를 다루는 복합 컴포넌트입니다. | [서버 데이터](/ko/guide/smart-components/data/), [동적 복합 컴포넌트(`simai.dynamic-composite-component`)](/ko/guide/standards/map/#동적-복합-컴포넌트-simai-dynamic-composite-component) |
| 컴포지션 문서 | Document, `simai.composition.document` | 변형 선택과 데이터 대입을 끝내고 검증까지 마친 페이지 트리입니다. | [Recipe, Document와 HTML](/ko/guide/layouts/introduction/recipe-document-html/) |
| 변경 수명 주기 | `simai.change-lifecycle` | 공개 이름을 폐기하는 절차입니다. 먼저 호환성을 유지하고 정해진 일정에 따라 제거합니다. | [변경 수명 주기](/ko/guide/connection/change-lifecycle/), [변경 수명 주기(`simai.change-lifecycle`)](/ko/guide/standards/map/#변경-수명-주기-simai-change-lifecycle) |
| 변경 기록 | `contracts/changes/journal.json` | Framework를 사용하는 쪽에서 조치해야 하는 변경 사항을 정리한 기계 판독용 목록입니다. | [변경 기록](/ko/guide/connection/change-lifecycle/#변경-기록) |
| 릴리스 기록 | release lock, `ui-<revision>.lock.json` | 리비전, 원본 소스, 빌더, 체크섬을 담은 기계 판독용 릴리스 파일입니다. | [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록) |
| 릴리스 식별자 | release id, `ui-<revision>` | 빌드 커밋 해시의 처음 12자리를 사용해 붙인 릴리스 이름입니다. | [릴리스](/ko/guide/introduction/structure/#릴리스), [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록) |
| 형식 이름 | `schema` | 버전을 포함하지 않는 데이터 형식 이름입니다. `simai.<name>` 형식으로 표기합니다. | [이름과 버전](/ko/guide/standards/map/#이름과-버전) |
| 캐스케이드 레이어 | cascade layer, `@layer sf.*` | CSS 우선순위를 미리 정해 둔 이름 있는 레이어입니다. | [캐스케이드 레이어](/ko/guide/colour/cascade-layers/) |
| 효과 카탈로그 | effects catalogue, `simai/ui-effects`, `SF_BOOT_CONFIG.effects` | 커밋으로 고정한 배경 효과 모음입니다. 각 파일을 카탈로그 색인의 SHA-256과 대조합니다. | [효과 카탈로그](/ko/guide/layouts/building/background-effects/#효과-카탈로그) |
| 패키지 배포 확인서 | package receipt | 제품 패키지의 파일별 체크섬과 해당 패키지를 빌드하고 검증한 Framework 릴리스를 기록한 파일입니다. | [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지), [버전](/ko/guide/connection/versions/) |
| 포커스 링 | focus ring, `--sf-focus--*` | 키보드 포커스를 표시하는 공통 윤곽선입니다. 요소에서 1px 떨어진 곳에 두께 2px의 실선을 그립니다. | [포커스](/ko/guide/size-and-type/focus/) |
| 컴포넌트 | component, `.sf-*` | 일관된 HTML 구조와 정해진 스타일을 갖추고 반복해서 사용할 수 있는 요소입니다. | [컴포넌트의 역할](/ko/guide/components/what-is/#컴포넌트의-역할) |
| 컨테이너 색상 | `-container` | 역할 색상의 색조를 유지하면서 배경을 은은하고 반투명하게 채우는 색상입니다. | [역할과 전경색, 컨테이너](/ko/guide/colour/colour-roles/#역할과-전경색-컨테이너) |
| 계약 테스트 | contract test | 소스나 계약 파일을 읽고 구현이 규칙을 충족하는지 확인하는 테스트입니다. | [관리자가 수행하는 릴리스 검증](/ko/guide/standards/framework-checks/#관리자가-수행하는-릴리스-검증) |
| 분기점 | breakpoint, `sm:` … `xxl:` | 반응형 유틸리티가 적용되기 시작하는 뷰포트 너비입니다. | [화면 너비와 중단점](/ko/guide/utilities/conditions/#화면-너비와-중단점) |
| 크기 척도 | size ladder, `size` | 모든 컴포넌트가 공유하는 크기 단계입니다. 단계 값은 `1/3`, `1/2`, `1`, `2`, `3`입니다. | [공통 크기 척도](/ko/guide/size-and-type/size-ladder/), [모든 컴포넌트가 공유하는 크기 척도](/ko/guide/components/settings/#모든-컴포넌트가-공유하는-크기-척도) |
| 논리적 방향 | logical side, `inline-start`, `inline-end` | 좌우를 고정하는 대신 쓰기 방향에 따라 줄의 시작과 끝을 지정합니다. | [텍스트 방향](/ko/guide/size-and-type/directions/) |
| 레이아웃 | layout, composition | 검증 가능한 JSON으로 표현한 페이지 구성입니다. | [레이아웃이란](/ko/guide/layouts/introduction/what-is-layout/) |
| 스마트 컴포넌트 매니페스트 | `smart.manifest.json`, 표준 `simai.smart-component-manifest` | 컴포넌트의 프로퍼티, 이벤트, 상태, 준비 단계를 설명하는 기계 판독용 파일입니다. | [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/) |
| 타입 매니페스트 | type manifest, `simai.composition.type-manifest` | 레이아웃 노드 타입의 데이터, 설정, 슬롯, 렌더러를 정의하는 계약입니다. | [유형 매니페스트](/ko/guide/layouts/reference/type-manifest/) |
| 삽입 지점 | insertSlot | 호출자가 콘텐츠를 전달할 수 있도록 Recipe 템플릿에 지정한 위치입니다. | [Recipe 용어](/ko/guide/layouts/building/recipe-templates-and-variants/#recipe-용어) |
| 컴포넌트 수정자 | `sf-<component>--<value>` | 컴포넌트의 변형을 선택하는 클래스입니다. | [루트, 부분, 수정자와 상태](/ko/guide/components/what-is/#루트-부분-수정자와-상태) |
| 의도 | intent | 사용자가 요청한 동작을 컴포넌트가 알리는 메시지입니다. 실제 처리는 애플리케이션이 결정합니다. | [서버 데이터](/ko/guide/smart-components/data/), [편집 의도 전달](/ko/guide/layouts/editor/overview/#편집-의도-전달) |
| 적합성 테스트 모음 | conformance kit | 특정 호스트 포트 버전의 샘플 데이터, 의도, 예상 응답을 모은 테스트 키트입니다. | [적합성 테스트 모음](/ko/guide/standards/ports/#적합성-테스트-모음) |
| 페이지 영역 | `layout.regions`, `layout.region` | 페이지에서 일정한 자리를 차지하며 접근성 랜드마크로 구분되는 영역입니다. | [페이지 영역](/ko/guide/layouts/building/slots/#페이지-영역) |
| 스마트 컴포넌트 공통 기반 | shared Smart runtime, `core/js/smart-base.js` | Lit, 스마트 컴포넌트의 기본 클래스, 공통 모듈을 담은 페이지당 하나의 파일입니다. Core가 첫 스마트 요소와 함께 로드하며 개별 컴포넌트 모듈에 중복 포함되지 않습니다. | [스마트 컴포넌트 공통 기반](/ko/guide/connection/loader/#스마트-컴포넌트-공통-기반) |
| 전경색 역할 | `--sf-on-*` | 해당 역할의 배경 위에 놓이는 텍스트와 아이콘의 색상입니다. | [역할과 전경색, 컨테이너](/ko/guide/colour/colour-roles/#역할과-전경색-컨테이너) |
| 지연 의존성 | lazy relation, `{name, lazy: true}` | 브라우저가 한가해지는 `sf-loader-ready` 이후에 Loader가 로드하는 의존 관계입니다. 명시적으로 요청하면 즉시 로드합니다. | [의존성](/ko/guide/connection/loader/#의존성) |
| 컴포넌트 패키지 | component package, `SF_BOOT_CONFIG.packages` | 자체 디렉터리와 로딩 규칙 파일을 갖춘 스마트 컴포넌트 모음입니다. 페이지가 선언하면 Loader가 연결하며 제품 패키지도 이 방식을 사용합니다. 현재 `simai.component-package` 1.1.3은 1.1.0부터 사용한 매니페스트 스키마 2.5.0을 고정합니다. 스키마 2.2.0을 쓰던 1.0.0은 이력에 보존됩니다. | [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지), [컴포넌트 패키지(`simai.component-package`)](/ko/guide/standards/map/#컴포넌트-패키지-simai-component-package) |
| 제품 패키지 | product package, `SF_BOOT_CONFIG.packages.<name>` | 한 제품의 스마트 컴포넌트와 복합 컴포넌트를 담습니다. 컴포넌트 저장소의 소스를 Framework 소스 리비전에 고정하고 `sf-build`로 빌드합니다. 배포 확인서와 함께 제품 배포본에 포함되며 제품 라이선스를 따릅니다. Larena의 예는 SIMAI Pro 저장소 `simai/ui-pro`의 `pro` 패키지입니다. | [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지), [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지) |
| 팔레트 | palette | 한 색상을 거의 흰색에서 거의 검은색까지 16개 톤으로 나눈 집합입니다. | [색상 프리미티브와 팔레트](/ko/guide/colour/palettes/) |
| 의존성 목록 | `simai.composition.dependencies` | 문서를 빌드할 때 실제로 사용된 항목을 기록한 목록입니다. | [의존성 목록과 캐시](/ko/guide/layouts/content-and-data/snapshots-and-cache/#의존성-목록과-캐시) |
| 컨트롤 높이 | `height` | 컨트롤 콘텐츠 위아래에 확보하는 여유 공간의 크기입니다. | [높이 설정](/ko/guide/size-and-type/size-ladder/#높이-설정) |
| 영역 밀도 | density, `data-sf-density="compact"` | 영역 또는 애플리케이션 전체의 밀도 설정입니다. 데스크톱에서만 적용되며 내부 컴포넌트의 높이, 여백, 아이콘, 텍스트 크기를 함께 한 단계 줄입니다. | [밀도](/ko/guide/size-and-type/density/) |
| 표면 | surface, `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card`, `--sf-surface-popup` | 페이지, 영역, 카드, 팝업이 놓이는 위치에 따른 중립적인 배경입니다. | [배경](/ko/guide/colour/surfaces/), [표면과 그 위의 콘텐츠](/ko/guide/colour/colour-roles/#표면과-그-위의-콘텐츠) |
| 호스트 포트 | host port, `simai.composite-host-port` | 컴포넌트와 애플리케이션 사이에 명시적으로 선언하고 버전을 부여한 인터페이스입니다. | [포트](/ko/guide/smart-components/data/#포트), [포트와 적합성 테스트 모음](/ko/guide/standards/ports/) |
| 라우팅 포트 | routing port | 컴포지션 안에서 다른 컴포넌트와 연결할 때 사용하는 타입이 지정된 입력 또는 출력입니다. | [역할과 바인딩](/ko/guide/smart-components/assemblies/#역할과-바인딩), [레이아웃의 복합 컴포넌트](/ko/guide/layouts/building/composite-smart-component/) |
| 배포본 | distribution, `ui` | 프로젝트에 연결할 수 있도록 빌드한 Framework 파일 모음입니다. 사람이 읽는 버전과 축소된 버전을 제공합니다. 제품 패키지는 해당 제품의 배포본으로 전달됩니다. | [배포본과 릴리스](/ko/guide/connection/delivery/), [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지) |
| 상호작용 규칙 | `simai.interaction-rules` | 스마트 컴포넌트가 로드되고 다른 요소와 통신하며 화면을 그리는 방식을 규정하는 표준입니다. | [컴포넌트 간 상호작용 규칙](/ko/guide/standards/interaction-rules/) |
| 이전 이름 | alias | 호환성을 위해 별칭으로 유지하는 속성, 값, 클래스 또는 이벤트의 옛 이름입니다. | [두 단계](/ko/guide/connection/change-lifecycle/#두-단계), [표준 이름과 호환성](/ko/guide/components/settings/#표준-이름과-호환성) |
| 기본 토큰 | primitive, `--sf-primary-40`, `--sf-a4` | 테마에 따라 바뀌지 않는 구체적인 값을 담은 토큰입니다. | [프리미티브, 역할, 컴포넌트 토큰](/ko/guide/colour/design-tokens/#프리미티브-역할-컴포넌트-토큰), [기본 단위와 기본 척도](/ko/guide/size-and-type/scales/#기본-단위와-기본-척도) |
| 불투명도 척도 | alpha scale | 세 계열로 구성되며 각 계열은 11개의 불투명도 단계를 제공합니다. | [투명도](/ko/guide/colour/transparency/) |
| 컴포넌트 공개 변수 | public variable, `--sf-button-radius` | 컴포넌트가 외부 설정용으로 제공하는 변수입니다. 블록 이름 뒤에 하이픈 하나를 붙입니다. 이름을 변경할 때는 변경 기록을 거칩니다. | [컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) |
| 타입 레지스트리 | type registry | 컴포지션 타입 매니페스트와 각 타입의 렌더러를 모은 레지스트리입니다. | [노드 유형](/ko/guide/layouts/introduction/levels/#노드-유형) |
| 창 모드 | windows mode, `data-sf-effect-windows`, `capabilities: ["windows"]` | 카드 그룹 뒤에 배경 효과 하나를 배치하고 창 역할을 하는 카드를 통해서만 보이게 합니다. | [창 모드](/ko/guide/layouts/building/background-effects/#창-모드) |
| 효과 테마 모드 | theme mode, `data-sf-effect-theme` | 배치한 효과를 어떤 색상 체계로 그릴지 정합니다. 값은 `auto`, `dark`, `light`입니다. | [테마 모드](/ko/guide/layouts/building/background-effects/#테마-모드) |
| 렌더러 | renderer | 문서 노드를 마크업으로 변환하는 타입별 함수입니다. | [페이지가 만들어지는 순서](/ko/guide/layouts/introduction/document-flow/#페이지가-만들어지는-순서) |
| 색상 역할 | colour role, `--sf-primary`, `--sf-on-surface` | 색상의 용도를 나타내며 테마에 따라 값이 달라지는 토큰입니다. | [색상 역할](/ko/guide/colour/colour-roles/) |
| 섹션 | `layout.section` | 레이아웃에서 하나의 의미 단위를 이루는 페이지 부분입니다. | [섹션](/ko/guide/layouts/building/section/) |
| 레이아웃 슬롯 | slot | 노드가 자식 노드를 받는 이름 있는 위치입니다. 허용되는 슬롯은 타입 매니페스트에 정의합니다. | [슬롯과 순서](/ko/guide/layouts/building/slots/) |
| 스마트 컴포넌트 슬롯 | `slot="…"` | 태그를 사용하는 쪽에서 전달한 콘텐츠를 배치하는 이름 있는 위치입니다. | [슬롯](/ko/guide/smart-components/slots/) |
| 입력 스냅샷 | `simai.composition.inputs` | 빌드가 끝날 때까지 그대로 유지하는 설정과 콘텐츠입니다. | [입력 스냅샷](/ko/guide/layouts/content-and-data/snapshots-and-cache/#입력-스냅샷) |
| 복합 스마트 컴포넌트 | composite smart component, `kind: "composite"` | 여러 스마트 컴포넌트를 공통 로직으로 묶은 스마트 컴포넌트입니다. | [복합 스마트 컴포넌트](/ko/guide/introduction/levels/#복합-스마트-컴포넌트), [복합 컴포넌트](/ko/guide/smart-components/assemblies/) |
| 표준 | standard, Standard Contract | 반드시 충족해야 할 요구 사항을 문서로 정리하고 해시로 고정한 것입니다. | [표준이란](/ko/guide/standards/what-is/#표준이란), [표준 형식 Standard Contract](/ko/guide/standards/what-is/#표준-형식-standard-contract) |
| 기하 규격 | geometry standard | 공통 크기 척도, 여백, 정렬축에 관한 규칙입니다. 화면에서 실제 치수를 측정해 검증합니다. | [기하 규격과 검증](/ko/guide/size-and-type/geometry/#기하-규격과-검증) |
| 테마 | theme, `theme-light`, `theme-dark` | `color-scheme`을 지정하여 역할 색상의 `light-dark()`에서 사용할 값을 결정하는 클래스입니다. | [테마의 동작](/ko/guide/colour/themes/#테마의-동작) |
| 값 타입 | value type, `record-ids` | `layout.scope`의 라우트를 통해 전달되는 값의 타입입니다. 허용 목록이 정해져 있으며 타입마다 스키마와 검사가 있습니다. | [라우트 값의 타입](/ko/guide/layouts/reference/value-types/) |
| 컴포넌트 토큰 | component token, `--sf-button--background-color` | 컴포넌트의 특정 부분을 위한 내부 변수입니다. 변형과 상태가 이를 통해 모양을 바꿉니다. 프로젝트가 외부에서 설정하는 공개 변수와 구별됩니다. | [프리미티브, 역할, 컴포넌트 토큰](/ko/guide/colour/design-tokens/#프리미티브-역할-컴포넌트-토큰), [컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수), [디자인 변경](/ko/guide/colour/themes/#디자인-변경) |
| 준비 단계 | readiness | 스마트 컴포넌트의 검증 정도입니다. `inventoried`부터 `accepted`까지 있으며, `host-required`이면 호스트 포트가 있어야 동작합니다. | [컴포넌트 사용 준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) |
| 유틸리티 조건 | condition, `md:`, `hover:`, `cq-md:` | 유틸리티가 적용되는 조건을 나타내는 접두사입니다. | [유틸리티의 적용 조건](/ko/guide/utilities/conditions/) |
| 컨테이너 조건 | container condition, `query-container`, `cq-*` | 뷰포트 대신 컨테이너의 너비를 기준으로 적용되는 조건입니다. | [컨테이너 너비](/ko/guide/utilities/conditions/#컨테이너-너비) |
| 유틸리티 | utility | 접두사 없이 단일 속성을 지정하고 토큰에서 값을 가져오는 클래스입니다. | [유틸리티](/ko/guide/introduction/levels/#유틸리티), [유틸리티란?](/ko/guide/utilities/what-is/) |
| 배경 효과 | background effect, `simai.effect`, `effect.json`, `SF.Effects` | 페이지 영역 하나에 배치하는 애니메이션 배경입니다. 매니페스트와 `mount`를 제공하는 모듈로 구성됩니다. 효과가 지원하는 색상 체계로 렌더링하며 영역의 테마는 실제로 그린 체계를 따릅니다. | [배경 효과](/ko/guide/layouts/building/background-effects/), [색상 체계와 대비](/ko/guide/layouts/building/background-effects/#색상-체계와-대비) |
| Recipe 조각 | fragment | 매개변수와 삽입 지점 없이 재사용하는 Recipe의 일부입니다. | [Recipe 용어](/ko/guide/layouts/building/recipe-templates-and-variants/#recipe-용어) |
| 인터페이스 조각 | interface fragment, `simai.interface-fragment` | 이름 있는 페이지 영역에 배치하는 복합 컴포넌트입니다. 설명자에 영역, 포트, 입출력, 접근 권한, URL 키, 리소스 예산을 선언합니다. Recipe 조각과 구별됩니다. | [인터페이스 조각](/ko/guide/layouts/building/interface-fragments/), [인터페이스 프래그먼트(`simai.interface-fragment`)](/ko/guide/standards/map/#인터페이스-프래그먼트-simai-interface-fragment) |
| Recipe 템플릿 | template | 매개변수와 삽입 지점으로 페이지나 섹션의 공통 형식을 정의합니다. | [Recipe 용어](/ko/guide/layouts/building/recipe-templates-and-variants/#recipe-용어) |
| 스마트 컴포넌트 템플릿 | template, `templateContext()` | 허용된 값을 받아 Lit 마크업을 반환하는 함수입니다. | [마크업과 템플릿](/ko/guide/smart-components/markup/) |
| 참조 호스트 | reference host | 컴포넌트 테스트에서 적합성 테스트 모음을 실행하기 위해 구현한 호스트입니다. | [참조 호스트](/ko/guide/standards/ports/#참조-호스트) |
| 인터페이스 언어 | `lang`, `page-language.js` | 컴포넌트가 자체적으로 표시하는 문구의 언어를 선택하는 규칙입니다. | [인터페이스 언어](/ko/guide/size-and-type/language/) |
| Core | `distr/core` | 스타일, 토큰, 테마, Loader, 스마트 컴포넌트의 공통 기반을 담은 Framework의 핵심입니다. | [디자인 토큰과 Core](/ko/guide/introduction/levels/#디자인-토큰과-core), [소스와 배포본](/ko/guide/introduction/structure/#소스와-배포본) |
| Loader | `SF.Loader` | 마크업에 사용된 클래스와 태그에 따라 모듈을 로드하는 Core 모듈입니다. | [로더](/ko/guide/introduction/structure/#로더), [로더의 작동 방식](/ko/guide/connection/loader/) |
| Recipe | `simai.composition.recipe`, 표준 `simai.composition-recipe` | 템플릿, 변형 선택, 입력 데이터를 사용해 페이지를 구성하는 규칙입니다. | [표현 형식이 세 가지인 이유](/ko/guide/layouts/introduction/recipe-document-html/#표현-형식이-세-가지인-이유), [템플릿, 삽입과 변형](/ko/guide/layouts/building/recipe-templates-and-variants/), [Recipe (`simai.composition-recipe`)](/ko/guide/standards/map/#recipe-simai-composition-recipe) |
| 스마트 컴포넌트 | smart component, `<sf-*>` | 고유한 태그로 제공하며 동작, 상태, 이벤트를 갖는 요소입니다. | [스마트 컴포넌트](/ko/guide/introduction/levels/#스마트-컴포넌트), [스마트 컴포넌트](/ko/guide/smart-components/) |
| `change` | event | 모든 컨트롤에서 값 변경이 확정되었음을 알리는 공통 이벤트입니다. | [자동 치환 항목](/ko/guide/connection/updating/#자동-치환-항목), [change 이벤트](/ko/guide/smart-components/page/#change-이벤트) |
| `SF.deprecations` | — | 현재 페이지에서 스마트 컴포넌트가 실제로 읽은 이전 이름의 목록입니다. | [실행 중인 페이지에서 이전 이름 찾기](/ko/guide/connection/change-lifecycle/#실행-중인-페이지에서-이전-이름-찾기), [`SF.deprecations`](/ko/guide/smart-components/names/#이전-이름의-별칭) |
| `sf-upgrade` | `scripts/sf-upgrade.mjs` | 변경 기록에 따라 프로젝트를 업데이트하는 도구입니다. | [sf-upgrade 도구](/ko/guide/connection/updating/#sf-upgrade-도구) |
| `sf-build` | `ui-builder/bin/sf-build.js`, `libs/api.js` | Framework와 컴포넌트 패키지를 빌드하는 도구입니다. 두 번 빌드해 바이트 단위 일치를 검증하고 패키지 확인서를 생성하며 `--out`으로 출력 디렉터리를 지정합니다. | [`sf-build`로 패키지 빌드하기](/ko/guide/introduction/structure/#sf-build로-패키지-빌드하기) |
