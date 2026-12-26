:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# SIMAI Framework로 무엇을 만들 수 있을까요?

디자인 토큰부터 유틸리티, 컴포넌트, 스마트 컴포넌트까지 CDN에서 불러오세요. npm이나 별도의 빌드 과정 없이 시작할 수 있습니다.

[5분 만에 시작하기](/ko/guide/introduction/quick-start/)

[컴포넌트 둘러보기](/ko/components/)
:::

## 직접 사용해 보기

관리 화면, 채팅, 편집기에서 버튼을 누르고 글을 입력해 보세요. 각 탭은 처음 열 때 로드됩니다.

:::internal_preview {size=tall title="관리 화면, 채팅, 편집기"}
[데모 열기](/ko/demos/home/showcase/)
:::

[관리 화면을 별도 페이지에서 열기](/ko/demos/home/admin/). 아래의 관리 화면, 채팅, 편집기 세트에는 Pro 라이선스가 적용됩니다. SIMAI Framework는 Apache-2.0 라이선스로 공개됩니다.

## 세 단계로 시작하기

1. CDN에서 스타일시트와 스크립트를 불러옵니다.
2. HTML에 컴포넌트 클래스나 사용자 정의 요소를 추가합니다.
3. 페이지를 열면 로더가 필요한 모듈을 가져옵니다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js"></script>

<sf-button text="저장"></sf-button>
```

[빠른 시작: 완성된 페이지로 연결 확인하기](/ko/guide/introduction/quick-start/)

## 작업별 안내

:::features
- **[프로젝트 설정](/ko/guide/connection/project-setup/)** CDN을 사용하거나 파일을 직접 호스팅합니다.
- **[컴포넌트](/ko/components/)** CSS 클래스로 버튼, 입력 필드, 카드를 만듭니다.
- **[스마트 컴포넌트](/ko/smart/)** 사용자 정의 요소로 대화형 표, 메뉴, 양식을 추가합니다.
- **[레이아웃](/ko/guide/layouts/)** 섹션과 블록을 배치해 페이지를 구성합니다.
:::

:::features
- **[테마](/ko/guide/colour/themes/)** 밝은 테마와 어두운 테마를 사용하거나 색상 하나로 나만의 테마를 만듭니다.
- **[업데이트](/ko/guide/connection/updating/)** 릴리스를 고정하고 변경 기록을 확인합니다.
- **[컴포넌트 세트](/ko/sets/)** 세트의 구성과 설치 방법, 버전, 라이선스를 확인합니다.
- **[AI 도구 활용](/ko/guide/standards/ai/)** `ai.json` 색인과 각 페이지의 텍스트 버전을 활용합니다.
:::

## 컴포넌트 세트

세트는 특정 작업에 필요한 스마트 컴포넌트를 묶은 패키지입니다. 전체 목록과 릴리스 정보, 각 세트의 구성은 [컴포넌트 세트](/ko/sets/)에서 확인하세요.

:::features
- **[관리 화면 — admin](/ko/sets/admin/)** 관리 메뉴, 페이지 틀, 알림을 제공합니다. Pro. [admin.simai.io](https://admin.simai.io/)
- **[데이터 보기 — view](/ko/sets/view/)** 표, 레코드 상세, 보드, 카드, 달력 보기를 제공합니다. Pro.
- **[채팅 — chat](/ko/sets/chat/)** 채팅 창, 메시지, 입력 필드, 대화 목록을 제공합니다. Pro.
:::

:::features
- **[페이지 편집기 — editor](/ko/sets/editor/)** 페이지 블록을 한 곳에서 편집합니다. Pro.
- **[이메일 — mail](/ko/sets/mail/)** 메일 목록, 블록, 문서 구조, 캔버스, 속성 패널을 제공합니다. Pro.
- **[차트 — chart](/ko/sets/chart/)** 차트와 다이어그램을 표시합니다. Pro.
- **[효과 — effects](/ko/sets/effects/)** 배경에 애니메이션을 적용합니다. 무료. [effects.simai.io](https://effects.simai.io/)
:::

기존 `pro` 패키지 릴리스를 고정한 프로젝트는 2027년 3월 1일까지 해당 패키지를 사용할 수 있습니다. [Pro](/ko/pro/)를 참조하세요.

---

**SIMAI Framework** · 릴리스 `ui-87018fb0417e` ·
[GitHub](https://github.com/simai/ui-source) ·
[문제 신고](https://github.com/simai/ui-source/issues) ·
[버전](/ko/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
