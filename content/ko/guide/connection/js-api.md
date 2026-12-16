---
title: "JavaScript API"
description: "window.SF에서 사용할 수 있는 공개 함수와 객체를 로드 시점별로 정리하고 각 API의 사용법을 안내합니다."
---

# JavaScript API

프레임워크는 함수와 객체를 `window.SF`에 제공합니다. 아래 표는 각 API를 페이지에 로드하는 주체에 따라 공개 이름을 분류합니다. 개별 이름을 선택하면 [함수](/ko/guide/functions/) 또는 해당 API를 설명하는 페이지로 이동합니다. `SF.Input`, `SF.Tabs` 같은 컴포넌트의 스크립트 API는 각 컴포넌트의 참조 페이지에서 확인하세요.

공개 이름은 기존 의미를 유지합니다. 속성과 마찬가지로 공개 이름을 바꾸거나 제거하려면 [변경 수명 주기](/ko/guide/connection/change-lifecycle/)에 따라 변경 기록에 남겨야 합니다. 실행 환경의 내부 이름은 `SF.__internal`에 있으며 어느 릴리스에서든 바뀔 수 있으므로 페이지 코드에서는 호출하지 마세요. `SF.send`, `SF.litHtml`처럼 `SF`에 직접 노출된 이전 이름은 변경 기록에 명시된 날짜까지 작동하며, 사용하면 `SF.deprecations`에 기록됩니다.

컴포넌트 패키지(pro, view, chat, mail, editor, effects, chart)는 `SF.package('패키지 이름')`를 통해 자체 함수를 제공합니다. 함수별 사용법은 각 패키지 문서와 [패키지 API](/ko/guide/functions/loading/package/)를 참고하세요.

## 로드 단계별 공개 이름

이 목록은 릴리스 `ui-87018fb0417e`의 계약 파일 `core/contracts/public-js-api.json`을 기준으로 하며 릴리스와 함께 갱신됩니다.

### 코어

`core.js`가 실행된 직후부터 사용할 수 있습니다.

| 이름 | 설명 | 참고 문서 |
|:---|:---|:---|
| `SF.aliases` | 요소에서 지원하는 이전 이벤트, 옵션, 속성 이름을 제공합니다. | [이름과 공통 용어](/ko/guide/smart-components/names/) |
| `SF.Assembly` | 어셈블리 실행 환경을 제공합니다. | [어셈블리](/ko/guide/smart-components/assemblies/) |
| `SF.breakpoints` | 스크립트에서 사용할 화면 너비 분기점을 제공합니다. | [분기점](/ko/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | 본문 안의 코드를 클릭하면 복사합니다. | [본문의 코드 복사](/ko/guide/functions/actions/code-copy/) |
| `SF.Composition` | 레이아웃 구성과 블록 편집에 쓰는 도우미를 제공합니다. | [레이아웃 구성 API](/ko/guide/layouts/reference/api/) |
| `SF.copyFeedback` | 사용자 정의 복사 버튼에 확인 표시, 화면 낭독기용 복사 완료 메시지, 복사 거부 시 안내를 제공합니다. | [텍스트 복사](/ko/guide/functions/actions/copy-text/) |
| `SF.copyText` | 텍스트를 클립보드에 복사합니다. | [텍스트 복사](/ko/guide/functions/actions/copy-text/) |
| `SF.deprecations` | 아직 지원하는 이전 이름과 대체 이름을 알려 줍니다. | [변경 수명 주기](/ko/guide/connection/change-lifecycle/) |
| `SF.device` | 컴포넌트가 놓인 공간의 레이아웃(모바일 또는 데스크톱)과 페이지의 포인터 유형을 확인하고, `devices` 표시로 항목을 필터링합니다. | [기기별 레이아웃과 포인터](/ko/guide/functions/screen/device/) |
| `SF.displaySettings` | 사용자가 선택한 사이트의 글자 크기, 색 구성표, 간격, 모션 설정을 제공합니다. | [표시 설정](/ko/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | 마크업에 선언된 포트가 컴포넌트 코드 로드 전에 첫 요청을 보낼 수 있게 합니다. | [서버 데이터](/ko/guide/smart-components/data/) |
| `SF.Effects` | 배경 효과 엔진의 이전 이름입니다. 새 코드에서는 `SF.package('effects')`를 사용하세요. | [배경 효과](/ko/guide/layouts/building/background-effects/) |
| `SF.format` | 페이지 언어에 맞게 날짜, 요일, 숫자, 파일 크기를 표시합니다. | [날짜, 숫자, 파일 크기](/ko/guide/functions/text/format/) |
| `SF.FragmentRefresh` | 블록 안의 링크와 양식을 통해 페이지 전체를 다시 로드하지 않고 해당 블록만 갱신합니다. | [블록 갱신 ](/ko/guide/layouts/building/block-refresh/) |
| `SF.icons` | 사용자가 선택할 수 있는 아이콘 목록을 제공합니다. | [아이콘 선택](/ko/guide/functions/person/icons/) |
| `SF.language` | 페이지 전체의 언어와 컴포넌트에 추가한 번역을 관리합니다. | [페이지 언어](/ko/guide/functions/text/language/) |
| `SF.loadRuntime` | 스마트 컴포넌트의 공통 실행 환경을 불러옵니다. 로더가 호출합니다. | [로딩과 공통 실행 환경](/ko/guide/smart-components/runtime/) |
| `SF.locales` | SIMAI 언어 목록과 그중에서 시스템 언어를 고르는 기능입니다. | [페이지 언어](/ko/guide/functions/text/language/) |
| `SF.longPress` | 목록, 카드, 보드에서 공통으로 사용하는 길게 누르기 동작을 처리합니다. | [길게 누르기](/ko/guide/functions/screen/long-press/) |
| `SF.Mask` | 입력 필드에 마스크를 적용하고 값의 형식을 맞춥니다. | [입력 마스크](/ko/guide/functions/text/mask/) |
| `SF.menu` | 버튼 옆이나 지정한 좌표에 페이지의 작업 메뉴를 열고 선택한 항목을 반환합니다. | [컨텍스트 메뉴](/ko/smart/navigation/context-menu/#페이지-메뉴) |
| `SF.newTabLink` | 새 탭에서 열리는 링크에 아이콘과 안내 문구를 표시하고 필요할 때 다시 적용합니다. | [새 탭에서 열리는 링크](/ko/components/navigation/link/#새-탭) |
| `SF.notifications` | 알림 영역의 설정과 표시된 메시지를 제공합니다. | [알림](/ko/guide/functions/actions/notify/) |
| `SF.notify` | 페이지의 알림 영역에 메시지를 표시합니다. | [알림](/ko/guide/functions/actions/notify/) |
| `SF.package` | 컴포넌트 패키지가 등록한 함수로 구성된 API를 반환합니다. | [패키지 API](/ko/guide/functions/loading/package/) |
| `SF.pageLanguage` | 페이지의 특정 노드에 적용되는 언어를 반환합니다. | [컴포넌트의 번역 문자열](/ko/guide/functions/text/page-text/) |
| `SF.pageText` | 노드의 언어에 맞는 컴포넌트 문자열을 반환합니다. | [컴포넌트의 번역 문자열](/ko/guide/functions/text/page-text/) |
| `SF.Position` | 팝업 패널을 기준 요소에 맞춰 배치합니다. | [기준 요소에 패널 배치](/ko/guide/functions/screen/position/) |
| `SF.Preferences` | 순서, 너비, 정렬 등 사용자가 선택한 보기 설정을 저장합니다. | [보기 설정](/ko/guide/functions/person/preferences/) |
| `SF.readingPosition` | 스크롤할 수 있는 열에서 마지막으로 읽던 위치를 저장합니다. | [읽기 위치](/ko/guide/functions/screen/reading-position/) |
| `SF.ready` | Promise로 기다리거나 함수로 호출해 로더가 시작될 때까지 기다립니다. | [로더 준비 상태](/ko/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | 콘텐츠 영역을 교체해 다른 페이지로 이동합니다. | [페이지 영역 탐색 ](/ko/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | 로딩 규칙을 관리하고 컴포넌트 패키지를 등록합니다. | [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지) |
| `SF.runtimeModule` | 빌드된 스마트 컴포넌트에 공통 실행 환경의 모듈을 제공합니다. | [로딩과 공통 실행 환경](/ko/guide/smart-components/runtime/) |
| `SF.safeHref` | 링크 주소를 그대로 사용해도 되는지 확인합니다. | [외부 HTML 처리](/ko/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | 외부에서 받은 HTML을 페이지에 삽입하기 전에 정리합니다. | [외부 HTML 처리](/ko/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | 페이지의 단축키: 등록, 충돌 처리, 키 기록. | [툴팁: 단축키](/ko/smart/feedback/tooltip/) |
| `SF.tags` | 이름이 바뀐 스마트 컴포넌트의 이전 태그를 제공합니다. | [이름과 공통 용어](/ko/guide/smart-components/names/) |
| `SF.workspace` | 목록, 본문, 패널로 구성된 작업 영역을 관리합니다. | [작업 영역 ](/ko/guide/layouts/building/workspace/) |

### 로더

`sf-loader-init` 이벤트가 발생하거나 `await SF.ready`가 완료되면 다음 API를 함께 사용할 수 있습니다.

| 이름 | 설명 | 참고 문서 |
|:---|:---|:---|
| `SF.create` | 이름으로 컴포넌트 요소를 생성합니다. | [요소 생성](/ko/guide/functions/loading/create/) |
| `SF.createAsync` | 요소를 생성하고 해당 태그의 정의가 등록될 때까지 기다립니다. | [요소 생성](/ko/guide/functions/loading/create/) |
| `SF.Loader` | 필요에 따라 컴포넌트를 로드하고 페이지에 새로 추가된 영역을 감시합니다. | [요청 시 로딩](/ko/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | 스마트 컴포넌트의 공통 기반을 로드합니다. | [스마트 컴포넌트 기반 로드](/ko/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | 로드 경로와 관계없이 스마트 컴포넌트 기반이 준비되면 완료되는 Promise입니다. | [스마트 컴포넌트 기반 로드](/ko/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | `SF.whenDefined`의 이전 이름입니다. | [요소 정의 기다리기](/ko/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | 스마트 요소의 정의가 등록될 때까지 기다립니다. | [요소 정의 기다리기](/ko/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | 필드 렌더러 모음을 불러옵니다. | [속성 유형별 필드](/ko/guide/smart-components/field-renderers/) |

### 스마트 컴포넌트 기반

페이지의 첫 스마트 요소를 로드하거나 `await SF.loadSmartBase()`가 완료되면 사용할 수 있습니다.

| 이름 | 설명 | 참고 문서 |
|:---|:---|:---|
| `SF.html` | 스마트 요소를 렌더링할 때 사용하는 템플릿 태그입니다. | [스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) |
| `SF.nothing` | 템플릿에서 아무것도 표시하지 않을 자리를 나타냅니다. | [스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) |
| `SF.render` | 지정한 노드에 템플릿을 렌더링합니다. | [스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | 스마트 요소의 기본 클래스입니다. | [스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) |
| `SF.smart` | 사용자 정의 스마트 컴포넌트의 기본 클래스와 도우미를 제공합니다. | [스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) |

### 컴포넌트 스크립트

로더가 페이지의 마크업에서 컴포넌트를 찾아 로드하면 해당 객체가 생깁니다. 메서드별 사용법은 각 컴포넌트 페이지를 참고하세요.

| 이름 | 참고 문서 |
|:---|:---|
| `SF.AdminMenu` | [관리자 메뉴 기반](/ko/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [기준 요소에 배지 배치](/ko/components/feedback/badges/#기준-요소에-연결한-배지) |
| `SF.ButtonGroup` | [버튼 그룹](/ko/components/actions/button-group/#javascript) |
| `SF.Carousel` | [캐러셀](/ko/components/overlays-media/carousel/) |
| `SF.Checkbox` | [체크박스](/ko/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [클립보드 복사](/ko/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [편집기 오버레이](/ko/smart/editor/composition-overlay/#메서드) |
| `SF.CountryCode` | [국가 번호](/ko/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [파일 다운로드](/ko/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [속성 유형별 필드](/ko/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [파일 업로드](/ko/components/forms/file-upload/#javascript) |
| `SF.Flag` | [국기](/ko/components/content/flag/#javascript) |
| `SF.Gallery` | [갤러리 요소 없이 뷰어 열기](/ko/smart/content/gallery/#갤러리-없이-보기) |
| `SF.Highlight` | [코드 강조 표시](/ko/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [인라인 편집기](/ko/smart/editor/inline-editor/#메서드) |
| `SF.Input` | [텍스트 입력 필드](/ko/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [진행률 표시줄](/ko/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [진행률 눈금](/ko/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [라디오 버튼](/ko/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [범위 슬라이더](/ko/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [너비 조절](/ko/smart/overlays/resizer/#메서드) |
| `SF.Scrollbar` | [스크롤바](/ko/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [콘텐츠 슬라이더](/ko/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [드래그로 순서 바꾸기](/ko/smart/editor/sortable/#메서드) |
| `SF.Spinner` | [로딩 스피너](/ko/components/feedback/spinner/#javascript) |
| `SF.Switch` | [스위치](/ko/components/forms/switch/#javascript) |
| `SF.Tab` | [탭의 이전 이름](/ko/components/navigation/tabs/#이전-이름) |
| `SF.Tabs` | [탭](/ko/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [여러 줄 입력 필드](/ko/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [코드에서 테마 사용](/ko/smart/forms/color/#코드-내의-주제) |
| `SF.Toast` | [토스트 알림](/ko/components/feedback/toast/#javascript) |
| `SF.Tree` | [트리](/ko/components/navigation/tree/#javascript) |
| `SF.Verification` | [인증 코드](/ko/components/forms/verification/#javascript) |

## 관련 문서

- [함수](/ko/guide/functions/)에서 수행할 작업별 함수와 예시를 찾아보세요.
- [로더의 작동 방식](/ko/guide/connection/loader/)에서는 페이지를 열 때 어떤 일이 일어나며 어떤 순서로 API를 사용할 수 있게 되는지 설명합니다.
- [변경 수명 주기](/ko/guide/connection/change-lifecycle/)에서는 공개 이름을 변경하고 제거하는 절차를 설명합니다.
