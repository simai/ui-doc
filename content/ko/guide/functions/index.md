---
title: "함수"
description: "페이지 스크립트에서 로딩, 텍스트와 언어, 사용자 동작, 화면, 사용자 설정을 다루는 SIMAI Framework 함수와 실행 예제를 살펴봅니다."
---

# 함수

SIMAI Framework의 함수를 사용하면 페이지 스크립트에서 로딩을 기다리고, 요소를 만들고, 페이지 언어에 맞게 날짜를 표시할 수 있습니다. 텍스트 복사, 알림 표시, 피드에서 읽던 위치 유지도 지원합니다. 각 문서에는 기능, 호출 방법, 사용할 수 있는 시점과 직접 실행할 수 있는 예제가 있습니다. 실행 단계별 `window.SF` 멤버 목록은 [JavaScript API](/ko/guide/connection/js-api/)를 참고하세요.

## 로딩과 준비 상태

로더를 기다리고 필요한 컴포넌트를 불러오거나, 요소와 프로젝트 전용 스마트 컴포넌트를 만듭니다.

- [로더가 준비될 때까지 기다리기](/ko/guide/functions/loading/ready/) — `SF.ready`
- [필요할 때 컴포넌트 불러오기](/ko/guide/functions/loading/loader/) — `SF.Loader`
- [요소 정의 기다리기](/ko/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [요소 만들기](/ko/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [스마트 컴포넌트의 공통 기반 불러오기](/ko/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [프로젝트의 스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) — `SF.smart`
- [컴포넌트 세트 API](/ko/guide/functions/loading/package/) — `SF.package`

## 텍스트, 언어, 값

페이지 언어에 맞춰 값을 표시하고, 컴포넌트의 번역 문구를 가져오고, 외부 HTML을 삽입하거나 입력 필드에 마스크를 적용합니다.

- [날짜, 숫자, 크기](/ko/guide/functions/text/format/) — `SF.format`
- [페이지 언어](/ko/guide/functions/text/language/) — `SF.language`
- [컴포넌트 문구](/ko/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [외부 HTML](/ko/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [입력 마스크](/ko/guide/functions/text/mask/) — `SF.Mask`

## 페이지에서 실행하는 동작

텍스트를 복사하고, 처리 결과를 알리고, 테마를 변경합니다.

- [텍스트 복사](/ko/guide/functions/actions/copy-text/) — `SF.copyText`
- [본문의 코드 복사](/ko/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [알림](/ko/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [테마](/ko/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## 화면과 스크롤

페이지 너비를 확인하고, 피드에서 읽던 위치를 유지하고, 기준 요소에 맞춰 패널을 배치합니다.

- [분기점](/ko/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [읽던 위치](/ko/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [기준 요소에 맞춰 배치하기](/ko/guide/functions/screen/position/) — `SF.Position`
- [기기 레이아웃과 포인터](/ko/guide/functions/screen/device/) — `SF.device`
- [길게 누르기](/ko/guide/functions/screen/long-press/) — `SF.longPress`

## 사용자 선택

사용자가 선택한 보기 설정을 저장하고 아이콘을 고를 수 있게 합니다.

- [보기 설정](/ko/guide/functions/person/preferences/) — `SF.Preferences`
- [아이콘 선택](/ko/guide/functions/person/icons/) — `SF.icons`

## 세트의 함수

pro, view, chat, mail, editor, effects, chart 세트가 제공하는 함수는 [`SF.package('세트명')`](/ko/guide/functions/loading/package/)으로 가져옵니다. 각 함수의 사용법은 해당 세트 문서에서 확인하세요.
