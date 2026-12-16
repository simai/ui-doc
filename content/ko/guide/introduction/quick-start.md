---
title: "빠른 시작"
description: "패키지 설치, 번들러 설정, 백엔드 코드 없이 첫 페이지를 만듭니다."
---

# 빠른 시작

첫 페이지에는 패키지 설치, 빌드 도구, 서버 측 코드가 필요하지 않습니다. 브라우저, 텍스트 편집기, 로컬 HTTP 서버가 있으면 됩니다. 프레임워크 파일은 CDN에서 불러옵니다.
페이지는 UTF-8 인코딩이어야 합니다. SIMAI Framework는 UTF-8만 지원하며 windows-1251 같은 다른 인코딩은 지원하지 않습니다.

## Core로 페이지 만들기

다음 예제는 Core 스타일과 토큰, 유틸리티, 클래스 기반 컴포넌트로 구성한 최소한의 페이지입니다.

빈 폴더를 만들고 다음 내용을 `index.html`로 저장합니다. CDN은 npm 패키지 `@simai-studio/ui`의 파일을 제공합니다. 세 URL 모두 릴리스 `ui-87018fb0417e`에 해당하는 버전 `5.20261213.2224`을 고정합니다. 다른 릴리스를 사용할 때는 세 주소의 버전을 함께 바꾸세요([릴리스 고정](/ko/guide/connection/versions/)):

```html
<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>첫 SIMAI Framework 페이지</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework를 사용할 준비가 되었습니다</h1>
      <p class="sf-body-medium color-on-surface">
        스타일, 토큰과 유틸리티가 적용되었습니다.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">CSS 클래스 버튼</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

해당 폴더에서 로컬 서버를 실행합니다.

```bash
python3 -m http.server 8080
```

브라우저에서 `http://localhost:8080`을 엽니다. 안쪽 여백, 배경, 둥근 모서리, 프레임워크 글꼴과 버튼이 적용된 카드가 나타납니다.

클래스를 보면 [프레임워크의 계층](/ko/guide/introduction/levels/#계층별-역할)을 구분할 수 있습니다. `p-4`, `radius-2`, `bg-surface-container`는 유틸리티이고 `sf-h-2`와 `sf-body-medium`은 Core의 타이포그래피 클래스입니다. 버튼에는 기본 클래스 `sf-button`, 변형 `sf-button--default`, **색 구성표** `sf-button--primary`, 크기 `sf-button--size-1`이 필요합니다. 다른 [버튼 변형](/ko/components/actions/buttons/#보기)에는 `tonal`, `outline`, `ghost`가 있습니다. 버튼 문구는 `<span class="sf-button-text-container">` 안에 넣습니다. 색 구성표 클래스가 없으면 해당 색상이 적용되지 않습니다. 타이포그래피는 Core 스타일시트에 포함되며, 로더가 유틸리티와 컴포넌트 클래스를 찾아 모듈을 자동으로 불러옵니다.

`window.sfPath`는 선택 사항입니다. 기본적으로 Core는 자신의 스크립트 URL을 기준으로 같은 버전의 `distr/` 디렉터리를 찾습니다. 예제에서는 모듈의 위치를 보여 주려고 경로를 명시했습니다. [전역 설정](/ko/guide/connection/project-setup/#전역-설정)

예제에서는 읽기 쉬운 `core.css`와 `core.js`를 사용하고, 로더는 압축된 유틸리티와 컴포넌트 모듈을 불러옵니다. npm 패키지에는 디버그 모드(`?sf-debug`)에서도 압축된 모듈만 있습니다. 압축하지 않은 모듈을 보려면 배포본을 로컬에 설치하세요. [압축 파일](/ko/guide/connection/loader/#축소된-파일)에서 자세히 설명합니다. `<link rel="icon" href="data:,">`는 파비콘 요청이 콘솔에 `404`를 남기는 것을 방지합니다.

`window.SF_BOOT_CONFIG = {preloader: {enabled: false}}`를 설정하면 `sf-loader-ready` 전에 로딩 표시 없이 카드가 바로 나타납니다. 실제 프로젝트에서 이 설정을 생략하면 로딩이 300ms를 넘을 때 기본 표시기가 나타납니다. [페이지를 열 때의 동작](/ko/guide/connection/loader/#페이지-시작-과정)

## 연결 확인

브라우저의 개발자 도구를 엽니다.

- 네트워크 탭에서 `404` 응답이 없고 프레임워크 파일이 모두 `cdn.jsdelivr.net/npm/@simai-studio/ui@<version>`에서 왔는지 확인합니다.
- 콘솔에서 로드 오류나 고정되지 않은 `main` 브랜치에 대한 경고가 있는지 확인합니다.
- `window.SF?.Loader`를 입력합니다. 로더 객체가 반환되어야 합니다.

## CDN을 통한 첫 방문

처음 방문할 때 브라우저는 CDN에서 작은 파일을 여러 개 내려받습니다. 스마트 컴포넌트가 표시되기까지 몇 초 걸릴 수 있습니다. 이후에는 캐시를 사용하므로 대기 시간이 거의 없습니다. 운영 환경에서는 [프레임워크 파일을 직접 호스팅](/ko/guide/connection/project-setup/#cdn과-자체-호스팅)하는 방법을 참고하세요.

## 스마트 컴포넌트 추가

스마트 컴포넌트는 `distr/smart/`에 포함되어 있습니다. 로더는 `window.sfPath`를 기준으로 파일을 찾습니다. 위에서 만든 [Core 페이지](#core로-페이지-만들기)에 스마트 버튼을 추가하려면 다음 태그를 넣습니다.

```html
<sf-button text="저장" scheme="primary" size="1"></sf-button>
```

로더는 `<sf-button>`을 발견하면 스마트 버튼, 스타일을 제공하는 클래스 기반 버튼, [공통 스마트 컴포넌트 기반](/ko/guide/connection/loader/#스마트-컴포넌트-공통-기반)을 불러옵니다. 공통 기반은 페이지당 한 번만 로드됩니다. 자체 호스팅은 [로드 순서](/ko/guide/connection/project-setup/#로드-순서), 배포 방식은 [CDN과 자체 호스팅](/ko/guide/connection/project-setup/#cdn과-자체-호스팅), 패키지 추가는 [컴포넌트 패키지](/ko/guide/connection/loader/#컴포넌트-패키지)를 참고하세요. 릴리스 선택과 변경은 [릴리스 고정](/ko/guide/connection/versions/)과 [프로젝트 업데이트](/ko/guide/connection/updating/#프로젝트-업데이트-절차)에서 설명합니다.

## 프로젝트 없이 사용해 보기

[SIMAI Playground](https://play.simai.io/)에서 예제를 열고 클래스를 바꿔 브라우저에서 결과를 확인해 보세요. 이 단계는 선택 사항입니다. 프로젝트에서 프레임워크를 사용하려면 위의 페이지만 있으면 됩니다.
