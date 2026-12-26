---
title: "컴포넌트"
description: "스마트 컴포넌트별 역할, 키보드 조작, 접근성 참조 문서를 확인합니다."
---

# 컴포넌트

스마트 컴포넌트는 역할, 접근 가능한 이름, 상태를 설정하고 키보드 입력을 처리합니다. 아래 표는 릴리스에 포함된 컴포넌트 명세를 기준으로 각 컴포넌트의 주요 요소에 부여된 역할과 지원하는 키를 정리한 것입니다. 각 링크에서 이름, 화면 낭독기 안내, 포커스 동작을 자세히 확인할 수 있습니다.

역할 열의 ‘—’는 컴포넌트가 별도 역할을 지정하지 않고 버튼, 필드, 목록 등 내부 요소의 고유한 의미를 사용한다는 뜻입니다.

| 컴포넌트 | 역할 | 키 |
|:---|:---|:---|
| [인라인 편집기](/ko/smart/editor/inline-editor/#접근성) | — | Enter, Escape, Shift+Enter, Mod+B, Mod+I … |
| [아바타](/ko/smart/content/avatar/#접근성) | `img` | Tab |
| [아바타 그룹](/ko/smart/content/avatars/#접근성) | `group` | — |
| [아코디언](/ko/smart/content/accordion/#접근성) | — | Tab, Enter, Space, ArrowUp, ArrowDown, Home, End |
| [배지](/ko/smart/feedback/badges/#접근성) | — | — |
| [측면 패널](/ko/smart/overlays/drawer/#접근성) | `dialog` | Tab, Shift+Tab, Escape |
| [탭](/ko/smart/navigation/tabs/#접근성) | `tablist` | Tab, Enter, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [시간](/ko/smart/content/time/#접근성) | `time` | Tab, Escape |
| [팝오버](/ko/smart/overlays/popover/#접근성) | `dialog` | Tab, Enter, Space, Escape |
| [토스트 알림](/ko/smart/feedback/toast/#접근성) | `status` | Tab |
| [검색 선택 필드](/ko/smart/forms/lookup/#접근성) | `combobox` | Tab, Enter, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, Backspace, Delete |
| [선택 카드](/ko/smart/forms/input-choice/#접근성) | `radiogroup` | Tab, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight |
| [프로필 선택기](/ko/smart/composite/profile-picker/#접근성) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End |
| [언어 선택기](/ko/smart/navigation/language/#접근성) | `radiogroup` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [드롭다운](/ko/smart/navigation/dropdown/#접근성) | `combobox` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End, PageUp, PageDown |
| [갤러리](/ko/smart/content/gallery/#접근성) | `list` | Tab, Enter, Space |
| [트리](/ko/smart/navigation/tree/#접근성) | `tree` | Tab, Enter, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [파일 업로드](/ko/smart/forms/file-upload/#접근성) | `button` | Tab, Enter, Space |
| [변경 사항](/ko/smart/content/change/#접근성) | — | Tab, Enter, Space |
| [크기 조절 핸들](/ko/smart/overlays/resizer/#접근성) | `separator` | Tab, Enter, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown |
| [아이콘](/ko/smart/content/icons/#접근성) | `img` | — |
| [날짜 선택기](/ko/smart/forms/datepicker/#접근성) | `dialog` | Tab, Shift+Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown, Shift+PageUp, Shift+PageDown |
| [닫기 버튼](/ko/smart/actions/close/#접근성) | `button` | Tab, Enter, Space |
| [복사 버튼](/ko/smart/actions/copy-button/#접근성) | `button` | Tab, Enter, Space |
| [버튼](/ko/smart/actions/buttons/#접근성) | `button` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown |
| [아이콘 버튼](/ko/smart/actions/icon-buttons/#접근성) | `button` | Tab, Enter, Space |
| [인증 코드](/ko/smart/forms/code-input/#접근성) | `group` | Tab, ArrowLeft, ArrowRight, Home, End, Backspace |
| [국가 번호](/ko/smart/forms/country-code/#접근성) | `textbox` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End |
| [수량](/ko/smart/forms/quantity/#접근성) | `spinbutton` | Tab, Enter, Escape, ArrowUp, ArrowDown, Home, End, PageUp, PageDown |
| [원형 진행 표시기](/ko/smart/feedback/progress-ring/#접근성) | `meter` | — |
| [상황에 맞는 메뉴](/ko/smart/navigation/context-menu/#접근성) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [피드](/ko/smart/content/list-feed/#접근성) | `region` | Tab, ArrowUp, ArrowDown, Home, End |
| [페이지 이동기](/ko/smart/navigation/pager/#접근성) | `navigation` | Tab, Enter, Space, ArrowLeft, ArrowRight, BracketLeft, BracketRight |
| [단계별 마법사](/ko/smart/composite/wizard/#접근성) | `region` | Tab, Enter, Space, Escape |
| [메뉴](/ko/smart/navigation/menu/#접근성) | `navigation` | Tab, Enter, Space, Escape |
| [여러 줄 텍스트 입력](/ko/smart/forms/textarea/#접근성) | `textbox` | Tab |
| [모달 대화상자](/ko/smart/overlays/modal/#접근성) | `dialog` | Tab, Shift+Tab, Escape |
| [설정](/ko/smart/navigation/settings/#접근성) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [구성 편집 오버레이](/ko/smart/editor/composition-overlay/#접근성) | `tree` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [목차](/ko/smart/navigation/contents/#접근성) | `navigation` | Tab, Enter, Space, Escape |
| [페이지 번호 탐색](/ko/smart/navigation/pagination/#접근성) | `navigation` | Tab, Enter, Space |
| [스위치](/ko/smart/forms/switch/#접근성) | `switch` | Tab, Space |
| [순서 변경 목록](/ko/smart/editor/sortable/#접근성) | — | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [알림 표시줄](/ko/smart/feedback/alert-bar/#접근성) | `region` | Tab, Enter, Space, Escape |
| [지표 타일](/ko/smart/content/tile-metric/#접근성) | `group` | Tab, Enter, Space |
| [도구 설명](/ko/smart/feedback/tooltip/#접근성) | `tooltip` | — |
| [도움말 버튼](/ko/smart/feedback/help-mark/#접근성) | `button` | Tab, Enter, Space, Escape |
| [확인](/ko/smart/actions/confirm/#접근성) | `group` | Tab, Enter, Space, Escape |
| [변경 확인](/ko/smart/actions/confirm-change/#접근성) | `region` | Tab, Enter, Space |
| [사이트 검색](/ko/smart/composite/search/#접근성) | `dialog` | Tab, Enter, Escape, ArrowUp, ArrowDown, ArrowRight, Mod+K, Mod+Enter, Backspace |
| [이미지 필드](/ko/smart/forms/image-field/#접근성) | `group` | Tab, Enter, Space |
| [파일 미리보기](/ko/smart/content/file-preview/#접근성) | `group` | Tab |
| [진행률 표시줄](/ko/smart/feedback/progress-bar/#접근성) | `progressbar` | — |
| [빈 상태](/ko/smart/feedback/empty-state/#접근성) | `status` | Tab |
| [라디오 버튼](/ko/smart/forms/radio/#접근성) | `radio` | Tab, Space, ArrowUp, ArrowDown |
| [분할 선택 컨트롤](/ko/smart/actions/segmented/#접근성) | `radiogroup` | Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [파일 다운로드](/ko/smart/actions/download-file/#접근성) | `link` | Tab, Enter, Space |
| [스켈레톤](/ko/smart/feedback/skeleton/#접근성) | — | — |
| [범위 슬라이더](/ko/smart/forms/range-slider/#접근성) | `slider` | Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown |
| [콘텐츠 슬라이더](/ko/smart/content/slider/#접근성) | `region` | Tab |
| [로딩 표시기](/ko/smart/feedback/spinner/#접근성) | `status` | — |
| [목록](/ko/smart/content/list/#접근성) | `list` | Tab, Enter, ArrowUp, ArrowDown, Home, End, F2, Shift+F10, ContextMenu |
| [설명 목록](/ko/smart/content/list-description/#접근성) | `group` | Tab, Enter |
| [참조 링크](/ko/smart/content/reference-link/#접근성) | `link` | Tab |
| [목록 항목](/ko/smart/content/list-item/#접근성) | — | Tab, Enter, ArrowUp, ArrowDown, Home, End |
| [태그](/ko/smart/content/tags/#접근성) | `button` | Tab, Enter, Space |
| [텍스트 입력](/ko/smart/forms/inputs/#접근성) | `textbox` | Tab |
| [확인이 필요한 항목](/ko/smart/feedback/list-attention/#접근성) | `region` | Tab, Enter, Space |
| [알림](/ko/smart/feedback/alert/#접근성) | `status` | Tab |
| [체크박스](/ko/smart/forms/checkbox/#접근성) | `checkbox` | Tab, Space |
| [서식 있는 텍스트](/ko/smart/forms/rich-text/#접근성) | `textbox` | Tab, ArrowDown, ArrowLeft, ArrowRight, Home, End, Mod+B, Mod+I, Mod+K … |
| [탐색 경로](/ko/smart/navigation/breadcrumbs/#접근성) | `navigation` | Tab, Enter |
| [작업 진행 상태](/ko/smart/feedback/progress-run/#접근성) | `region` | Tab, Enter, Space |
| [타임라인](/ko/smart/content/list-timeline/#접근성) | `list` | Tab, Enter, Space, Escape |
| [색상](/ko/smart/forms/color/#접근성) | `group` | Tab, Enter, Space, Escape |
| [페이지 일부 삽입](/ko/smart/content/include/#접근성) | — | Tab, Enter, Space |
| [단계](/ko/smart/navigation/steps/#접근성) | `list` | Tab, Enter, Space |
| [사이트 머리글](/ko/smart/composite/site-header/#접근성) | `banner` | Tab, Enter, Space, Escape |
| [페이지 머리글](/ko/smart/composite/page-header/#접근성) | — | Tab, Enter, Space |
| [단계별 진행 표시기](/ko/smart/feedback/progress-scale/#접근성) | `progressbar` | — |

## 키보드 조작 규칙

| 키 | 일반적인 동작 |
|:---|:---|
| Tab, Shift+Tab | 포커스를 앞뒤로 이동해 컴포넌트에 들어가거나 빠져나옵니다. |
| Enter, Space | 실행하거나 열거나 선택합니다. |
| Escape | 열린 요소를 닫고 원래의 버튼으로 포커스를 되돌립니다. |
| 방향키, Home, End | 목록, 메뉴, 탭 안에서 이동합니다. Home과 End는 각각 첫 항목과 마지막 항목으로 이동합니다. |
| PageUp, PageDown | 달력의 한 달이나 목록의 한 페이지처럼 더 큰 단위로 이동합니다. |
| Mod | Mac에서는 Command, 다른 운영체제에서는 Ctrl을 뜻합니다. |
