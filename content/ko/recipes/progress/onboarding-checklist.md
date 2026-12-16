---
title: "시작 체크리스트"
description: "시작 작업을 자유로운 순서로 완료하고 전체 진행률을 확인할 수 있는 체크리스트를 구성합니다."
---

# 시작 체크리스트

사이트를 설치하거나 SIMAI Pro를 연결하거나 포털에 가입한 뒤에는 디자인 선택, 로고 추가, 페이지 생성, 도메인 연결, 동료 초대를 할 수 있습니다. 순서는 자유이며 일부는 나중에 해도 됩니다. 체크리스트에 각 작업과 전체 진행률을 표시합니다. 행은 해당 작업으로 연결하고 모두 마치면 완료를 알린 후 다음 방문부터 숨깁니다.

## 예제

미완성 행을 클릭하면 – 예시에서는 즉시 완료 상태로 변경됩니다 (제품에서 행은 작업을 나타내고, 서버는 작업 완료 시에 표시됩니다). 진행률 표시와 “총 M개 중 M개”는 스스로 판단합니다. 마지막 완료 표시 후에는 “작업 완료”.

:::example {id="recipes/onboarding-checklist/overview" label="시작 체크리스트" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 순서에 상관없이 진행할 수 있는 시작 작업 여러 개 | 이 레시피: [목록](/ko/smart/content/list/), "M에서 N" 및 [진보의 폴리](/ko/smart/feedback/progress-bar/)의 카드 |
| 빈 곳에 있는 곳으로 가는 길이 있다. | 새로 생성된 부분은 "첫 사용" 상태로 비워져 있으며, 하나의 주요 버튼만으로 구성되어 있습니다 – 레시피 [비어있는 공간](/ko/recipes/progress/empty-state/) |
| 모든 것이 이루어졌다 | 최종 항목을 기록한 후, “모두 완료되었습니다”와 “목록 숨기기”를 즉시 실행합니다. 다음으로 목록에 진입할 때, 목록이 표시되지 않습니다. |

이 레시피를 사용하지 마십시오 :

- 단계는 엄격하게 순서대로 진행됩니다 (“설정”, “주문 처리”)는 [발걸음](/ko/smart/navigation/steps/) 입니다.
- 서버가 작업을 수행하는 것은 [장시간 작업](/ko/recipes/progress/long-job/)입니다.
- 하나의 화면 위치에 대한 간단한 지침이 필요합니다. 구체적으로는 [알림](/ko/smart/feedback/alert/)이며, 목록이 아닌 형태입니다.

## 상태

:::example {id="recipes/onboarding-checklist/states" label="상태" preview=sandbox}
:::

사이트 관리자는 작업 목록을 볼 수 있습니다. 편집자와 게스트에게는 이 목록을 보여주지 마십시오. 권한이 없는 경우 "접근 불가" 상태를 표시하는 것은 불필요합니다. 해당 작업이 권한 없는 섹션에 있다면, 해당 섹션 자체가 이를 알려줄 것입니다.

## 모바일

카드 전체 폭을 차지하며, "3/5"는 제목 오른쪽에 표시되고, 줄은 설명 아래에 위치합니다. 긴 작업 제목은 전체적으로 표시되며, "숨기기"는 오른쪽에 목록 아래에 있습니다. 전체 화면으로 예시를 열고, 휴대폰의 너비를 선택하세요.

:::example {id="recipes/onboarding-checklist/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면과 SIMAI Pro에서는 좁은 간격의 목록을 사용합니다. 화면 루트에 `data-sf-density="compact"`를 적용하면 행, 텍스트, 진행 표시줄이 한 단계씩 작아집니다. 왼쪽은 기본 간격, 오른쪽은 좁은 간격입니다.

:::example {id="recipes/onboarding-checklist/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 어디서 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 제목 | 첫 번째 단계, ‘어디서 시작할 것’ | ‘마스터’는 ‘마스터’를 |
| 사건 | 동작 및 항목: "로고 추가", "도메인 연결" | ‘도메인’이 무엇인지 모르겠지만, ‘도메인’이 무엇인지 모르겠다. |
| 두 번째 라인 | 얼마나 걸리나요 (2분) 또는 “제안” | “행복하지 않아” “필요한 것” |
| 부분 | “5개 중 3개” | ‘60%’는 100이 아닌 5가지의 일이다. |
| 끝 끝 끝 | “이제는 모든 것이 준비되어 있습니다, 웹사이트가 작동합니다.” | “안녕하세요, 100% 링크를 해주셨어요.” |
| 숨기기 | “기록을 숨기기”; 돌려보내기 — “조직 → 첫 걸음” | 더 이상 보이지 않는다, 다시 보이지 않는다. |

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 제목과 ‘5개 중 3개’ | 페이지 레이아웃 | 단계 카드 제목; 숫자는 부드러운 색으로 숨겨져, 내레이터에게는 줄로 표시됩니다. |
| 왜 이 모든 것이 한 줄에 | 텍스트 | 사이트는 이 다섯 가지 일을 완료하면 작동합니다. 순서에 관계없이. |
| 전체 비율 | [진보의 흐름](/ko/smart/feedback/progress-bar/) | `value` — 완료율, 총 100%, `value-text="3 / 5 개 작업"`, `label`; 모든 것이 완료되면 `status="success"` |
| 사례 | [목록](/ko/smart/content/list/) | 스크립트 실행: `text`, `supporting`, `icon`; 완료 - `check_circle` 및 “완료”, 앞으로는 `radio_button_unchecked` 및 소요 시간; `sf-list-open`는 상황을 이끌어감 |
| 숨기기 | [버튼](/ko/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"`언제든지 ‘열쇠’를 닫습니다. |
| 빈 부분이 가는 곳 | [텅 빈 상태](/ko/smart/feedback/empty-state/) | `kind="first-use"`, `icon` 섹션 및 하나의 행동 "도메인 연결" |

작업 표시(아이콘과 텍스트)는 목록의 항목에 나타납니다. 항목 자체에 "완료" 상태는 필요하지 않으며, 아이콘의 형태와 텍스트는 색상 없이도 읽을 수 있습니다.

## 접근성

- 카드는 실제 제목 ‘첫 단계’에서 이름을 가져오는 영역입니다(`aria-labelledby`).
- 바라(Barra)는 "처음 발걸음"이라는 이름의 진행 지표이며, "5개의 과제 중 3개 완료"라는 의미를 가지고 있습니다. "3개 완료"라는 숫자는 내레이터에게 두 번 반복되지 않도록 제목에서 숨겨져 있습니다.
- 이 줄에는 제목과 두 번째 줄 – “완료” 또는 “2분”: 이 정보는 단순히 아이콘이 아닌, 단어로 표시됩니다.
- 문제가 표시되면, 페이지는 다음과 같이 정중하게 말합니다 (`role="status"`): “완료: 로고 추가. 4/5”. “완료” 역시 정중한 표현입니다.
- 키보드 경로: `Tab` – 목록으로 이동, 화살표 – 줄 단위로 이동, `Enter` – 파일을 열기; 그 후 “목록 숨기기”. “숨기기” 이후, 목록을 되돌리는 행에 포커스가 이동하며, 빈 공간으로 이동하는 것이 아닙니다.
- 녹색은 ‘모든 것이 준비되어 있다’는 말이다.

## 구현 방법

:::example {id="recipes/onboarding-checklist/do-dont" label="구현 방법"}
:::

- **순서가 자유로우면 단계 대신 체크리스트를 사용합니다.** 순차 단계로 표시하면 로고를 추가하기 전에 도메인을 연결할 수 없다고 오해할 수 있습니다.
- **진행도는 완료한 작업 수로 표시합니다.** 다섯 가지 작업이라면 ‘60%’보다 ‘5개 중 3개 완료’가 이해하기 쉽습니다.
- **모두 완료한 상태는 한 번만 표시합니다.** 마지막 작업 직후 ‘모두 완료’를 표시하고 다음 로그인부터 체크리스트를 숨깁니다.
- **언제든지 숨길 수 있게 합니다.** ‘목록 숨기기’를 제공하고 도움말 메뉴에서 다시 열 수 있게 합니다.

## AI에 전달하기

전체 블록을 복사하세요. 이 블록에는 카드 레이아웃과 이를 구성하는 방식이 포함되어 있습니다.

```html
<!-- 레시피 SIMAI Framework ‘첫 번째 단계, 출판 ui-1ed6b6c9a040.
규칙:
1. 모든 일 - 목록을 가진 카드 sf-list 그리고 끈 sf-progress-bar, 아니요 sf-steps (단계는 순서만).
2. 카드의 단계 제목; 근처 «N / M» 조용한 색상, aria-hidden="true" — 끈이 말하는 부분.
3. sf-progress-bar: value = 만들어진 ÷ 모든 것 × 100, value-text «N / M 개 작업’, label — 카드 이름 : 모든 것이 만들어졌습니다. — status="success".
4. 행 sf-list: text — 동사와 대상을 씁니다. 완료 시: — icon check_circle 및 supporting ‘준비가 되었습니다~ 앞서 — icon radio_button_unchecked 및 supporting ‘얼마나 많은 걸까."새로운 상태는 없어.
5. 클릭 (sf-list-open) 사건을 완료했을 때 서버가 기록합니다..
6. 변경된 페이지는 해당 영역으로 발표됩니다. role="status": ‘준비: 로고를 추가. 4 / 5».
7. «“모두 준비되었습니다.” – 마지막 기록 후 즉시; 다음 방문 시 목록은 표시되지 않습니다. “목록 숨기기”» — sf-button appearance="ghost" scheme="on-surface", 도움말 메뉴에서 돌아오기.
8. 빈 부분으로 가는 거죠~ sf-empty-state kind="first-use" 한 번의 행동으로, 엠마니 — data-sf-density="compact". -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">시작 체크리스트</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 / 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">다섯 가지 작업을 완료하면 사이트를 운영할 수 있습니다. 순서는 자유입니다..</p>
  <sf-progress-bar value="60" label="시작 체크리스트" value-text="3 / 5 개 작업"></sf-progress-bar>
  <sf-list id="start-list" label="시작할 작업"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="목록 숨기기"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: '디자인 선택', supporting: '완료', icon: 'check_circle'},
    {id: 'logo', text: '로고 추가', supporting: '완료', icon: 'check_circle'},
    {id: 'page', text: '첫 페이지 만들기', supporting: '완료', icon: 'check_circle'},
    {id: 'domain', text: '도메인 연결', supporting: '5 분', icon: 'radio_button_unchecked'},
    {id: 'team', text: '동료 초대', supporting: '1 분', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 첫 사이트 출시 |
| SIMAI Pro | 작업 시작 |
| 심아이(simai.io) 플랫폼 | “어디서 시작할 것인가” |

## 관련 문서

- [목록](/ko/smart/content/list/) - 라인, 표지판 및 두 번째 라인
- [진보의 흐름](/ko/smart/feedback/progress-bar/) 단어의 의미와 의미
- [빈 화면에서 첫 작업 안내](/ko/recipes/progress/empty-state/) 어디로 가는 일
- [장시간 작업](/ko/recipes/progress/long-job/) - 서버가 작업을 수행하는 경우
