---
title: "페이지의 첫 렌더링"
description: "페이지의 구조를 첫 렌더링부터 표시합니다. 데이터가 아직 도착하지 않은 위치에는 같은 크기의 스켈레톤을 사용합니다."
---

# 페이지의 첫 렌더링

관리자 화면, 메일, 채팅의 로딩 시간은 네트워크와 데이터 크기에 따라 달라집니다. 흰 화면 대신 페이지 구조를 먼저 보여 주고 이미 보고 있던 내용의 위치를 유지하세요. 서버에서 렌더링한 메뉴는 첫 화면에 바로 표시합니다. 목록 행과 지표 카드는 데이터가 들어갈 정확한 위치에 스켈레톤을 두고, 갱신 버튼은 자체 진행 표시를 사용합니다.

## 예제

네트워크 속도를 선택하세요: "뉴스" 섹션의 다운로드를 반복하는 예시입니다. 메뉴는 첫 번째 화면에서 나타나고, 목록과 타일의 뼈대들은 데이터로 대체되며, 갑작스러운 전환 없이 진행됩니다. "업데이트" 버튼을 통해 진행 상황을 보여줍니다.

:::example {id="recipes/first-paint/overview" label="뉴스" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 미래 데이터의 형태는 다음과 같습니다: 줄, 타일, 카드 | 데이터가 들어갈 자리에 스켈레톤을 표시합니다 |
| 때로는 0.3 초 이상 로딩 | 첫 렌더링부터 스켈레톤을 표시합니다 |
| 데이터는 부분으로 나온다. | 각 요소는 준비되는 대로 해당 스켈레톤을 대체합니다 |
| 메뉴와 헤더를 서버에 렌더링합니다. | 첫 렌더링부터 표시되므로 스켈레톤을 사용하지 않습니다 |
| 버튼이 작동을 시작합니다. | 버튼을 사용하는 작업 - `loading` |
| 작은 공간, 형태 없는 상태: 파일 아이콘, "파일 준비 중..." | 서명과 함께 스핀 |

절대 – 페이지 전체 또는 섹션에 스핀너를 사용하면 페이지의 형태가 보이지 않고, 로딩 후 화면이 계속 움직여서 사용자가 얼마나 기다려야 할지 알 수 없습니다.

## 상태

:::example {id="recipes/first-paint/states" label="상태" preview=sandbox}
:::

로딩이 10초를 넘으면 스켈레톤 아래에 진행 상황을 한 줄로 안내합니다. 예: “레코드 12,400개를 불러오는 중입니다. 약 1분 걸립니다.”

## 모바일

모바일에서는 메뉴가 버튼으로 바뀌고 목록은 전체 너비를 차지합니다. 스켈레톤은 그대로 유지합니다. 예제를 전체 화면으로 연 뒤 휴대전화 너비를 선택하세요.

:::example {id="recipes/first-paint/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면에 있는 목록은 간결하게 구성되어 있습니다. 목록의 높이는 데이터와 동일하게 유지되며, 데이터의 양이 줄어들 때 함께 줄어듭니다.

:::example {id="recipes/first-paint/density" label="밀도" preview=sandbox}
:::

## 문구 작성

- 골격은 아무것도 쓰지 않아요: "로딩 중..."은 필요 없고, 형태 자체가 말해요.
- 스핀너는 개별적으로, 작은 글씨로 설명이 붙은 "파일 준비 중"이라고 표시된 상태로 제공됩니다.
- 10초 이상 걸리는 경우 스켈레톤 아래에 “레코드 12,400개를 불러오는 중입니다. 약 1분 걸립니다”라고 표시합니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 메뉴 | [메뉴](/ko/smart/navigation/menu/) | 서버가 첫 화면에 바로 렌더링하므로 스켈레톤을 표시하지 않습니다 |
| 스케일 리스트 - 다운로드 목록 자체 | [목록](/ko/smart/content/list/) | `loading`; 데이터 - `items`, 다음 제거 `loading` |
| 지표 카드의 스켈레톤은 카드와 같은 크기의 도형 하나입니다 | [스케일](/ko/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"`, `height` - 플레이트 높이 (`var(--sf-e1)`) |
| 펄스 | [스케일](/ko/smart/feedback/skeleton/) | `animation="pulse"` (그러나 그들은 침묵을 지키고 |
| 작업에 있는 버튼 | [버튼](/ko/smart/actions/buttons/) | `loading` |
| 작은 곳에 스핀 | [스핀더](/ko/smart/feedback/spinner/) | `size="1/2"`, `label` 근처에 서명 |
| 공백과 오류 | [텅 빈 상태](/ko/smart/feedback/empty-state/) | `kind="first-use"`, `kind="error"` |

## 접근성

- 로딩 중인 영역은 사용 중으로 표시되며, 골격은 읽기에서 숨겨져 있습니다.
- 데이터가 도착했을 때, 특별히 어떤 것을 선언하거나 변경하지 않고, 이전의 상태를 유지합니다.
- 작동 버튼은 작업이 진행 중임을 나타내고, 스핀너는 상태 표시 영역입니다.
- 움직임이 줄어들면 펄스가 멈추게 됩니다.

## 구현 방법

:::example {id="recipes/first-paint/do-dont" label="구현 방법" preview=sandbox}
:::

- **실제 데이터와 같은 공간을 확보합니다.** 표시할 행 수와 높이에 맞춰 스켈레톤을 배치합니다.
- **서버가 제공하는 메뉴에는 스켈레톤을 사용하지 않습니다.** 메뉴는 첫 화면에 바로 표시합니다. 별도 요청으로 불러오는 메뉴에만 행 스켈레톤을 사용합니다.
- **버튼의 진행 상태는 버튼 안에 표시합니다.** 별도의 스피너나 ‘갱신 중’ 토스트를 덧붙이지 않습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘첫 번째 페이지, 출판 ui-1ed6b6c9a040.
규칙:
1. 서버가 첫 화면에 메뉴와 헤더를 렌더링합니다. 메뉴를 스켈레톤으로 바꾸지 마세요.
2. 목록 — sf-list loading 첫 번째 사진 : 데이터 — items, 그 다음 삭제 loading.
3. 카드 및 카드 — sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" 각각의 좌석에 있는 좌석; C aria-busy="true", 스케일 aria-hidden.
4. 버튼의 작용 — sf-button loading. sf-spinner 첨부 파일 – 작은 공간에서만, 형식 없이. 페이지나 섹션에 스피너는 절대 사용하지 마세요..
5. 더 오래 10 몇 분 – 뼈 아래의 한 줄, 무슨 일이 일어나고 얼마나 기다려야 하는지. -->
<sf-menu label="관리자 메뉴" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="뉴스"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## 사용처

- 엘리자베스 - 섹션, 목록, 리뷰.
- 우편 및 채팅 SIMAI Pro - 편지 및 대화 목록.

## 유의 사항

목록 스켈레톤에는 아이콘과 두 번째 줄을 위한 공간이 없어, 실제 데이터가 표시된 행보다 로딩 중 목록의 높이가 조금 작습니다.

## 관련 문서

- [스케일](/ko/smart/feedback/skeleton/), [스핀더](/ko/smart/feedback/spinner/)
- [비어있는 공간](/ko/recipes/progress/empty-state/)
- [파일 업로드 진행률](/ko/recipes/progress/file-upload-progress/)
