---
title: "사이트 첫 화면과 프로모션"
description: "첫 화면에서 사이트의 용도를 소개하고 주요 행동으로 안내합니다. 본문에 프로모션 배너를 배치하고 사진 위에 문구를 표시하는 방법도 설명합니다."
---

# 사이트 첫 화면과 프로모션

첫 화면에는 사이트의 용도와 방문자가 할 수 있는 일을 보여 주세요. 큰 제목으로 메시지 하나를 전달하고, 버튼 두 개와 은은한 패턴을 배치합니다. 본문에는 하나의 제안을 담은 프로모션 배너를 한 번만 넣습니다. 첫 화면의 장식은 웹사이트에 사용하며 관리자 화면과 양식에서는 생략합니다.

## 예제

simai.io 홈페이지의 첫 화면과 그 아래에 놓인 프로모션 배너입니다. ‘간결한 스타일’을 켜면 패턴과 글자의 그라데이션이 사라지고 제목과 버튼만 남습니다. 닫기 버튼을 누르면 배너가 숨겨집니다.

:::example {id="recipes/hero-and-promo/overview" label="홈 simai.io" preview=sandbox log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 홈페이지, 제품 랜딩 페이지 | 첫 화면 제목에 `.title-9` 크기 적용 |
| 로그인, 회원 가입, 사이트 내부 페이지 | 첫 화면의 높이를 줄이고 제목에 `.title-7` 크기 적용 |
| 페이지나 관리자 화면 안에서 하나의 제안을 보여 줄 때 | 옅은 배경색, 아이콘, 문구, 동작 버튼, 닫기 버튼을 갖춘 프로모션 배너 |
| 사진 설명 | 캡션은 이미지 아래에 배치합니다. 사진 위에 문구가 필요할 때는 하단을 은은하게 어둡게 하거나 문구 뒤에 배경을 깝니다. |
| 관리자 화면, 표, 양식 | 첫 화면의 장식은 생략합니다. 관리자 화면의 프로모션 대신 [메시지](/ko/smart/feedback/alert/)에 `status="info"`를 적용합니다. |

## 변형

### 로그인 및 내부 페이지

로그인 및 내부 페이지에서는 첫 화면 높이를 줄이고 제목을 두 단계 작은 `.title-7`로 표시합니다.

:::example {id="recipes/hero-and-promo/variants" label="Larena 로그인" preview=sandbox}
:::

### 이미지 위의 텍스트

캡션은 기본적으로 이미지 아래에 둡니다. 사진 위에 텍스트를 넣을 때는 사진 하단을 살짝 어둡게 합니다. 배경이 복잡하고 문구가 길면 텍스트 뒤에 배경을 추가합니다.

:::example {id="recipes/hero-and-promo/variants-2" label="사진 캡션과 사진 위의 텍스트" preview=sandbox}
:::

## 상태

:::example {id="recipes/hero-and-promo/states" label="상태" preview=sandbox}
:::

## 모바일

첫 번째 예제를 휴대전화 너비로 열어 보세요. `.title-9` 제목은 자동으로 모바일 크기가 됩니다. 버튼은 각각 전체 너비를 차지하며 세로로 쌓입니다. 프로모션 배너의 동작 버튼은 문구 아래로 이동하고 닫기 버튼은 모서리에 남습니다.

## 밀도

사이트의 첫 화면은 기본 밀도를 사용합니다. Larena 관리자 화면에서는 프로모션 배너를 컴팩트하게 표시할 수도 있습니다. 동작 버튼과 닫기 버튼은 한 단계 작게, 본문은 더 작은 글자로 표시합니다.

:::example {id="recipes/hero-and-promo/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 제목 위에는 제품이나 섹션 이름을 표시합니다. 예를 들면 ‘SIMAI Framework 5’, ‘Larena’입니다.
- 제목에는 방문자가 얻을 수 있는 이점을 하나만 담습니다. 예를 들어 ‘웹사이트와 관리자 화면을 하나의 기반으로’라고 씁니다. 그라데이션은 한두 단어, 많아도 세 단어에만 사용합니다.
- 제목 아래에는 핵심 내용을 보충하는 한 문장을 둡니다. 모든 기능을 나열할 필요는 없습니다.
- 버튼에는 ‘시작하기’, ‘문서’처럼 수행할 행동이나 이동할 곳을 씁니다.
- 프로모션 배너에는 ‘내 도메인을 연결하세요’처럼 제안 하나와 ‘연결’ 버튼 하나를 둡니다. 닫기 버튼의 접근 가능한 이름은 ‘제안 숨기기’입니다.

## 구성 요소

| 요소 | 구현 수단 | 설정 |
|:---|:---|:---|
| 옅은 점 패턴 | 페이지 장식 | 간격은 `--sf-space-1`, 기본 색상의 불투명도 단계는 24(다크 테마에서는 32)입니다. 중앙과 텍스트 아래에서 점이 흐려집니다. |
| 제목 위 문구 | 텍스트 | 작은 크기, 기본 색상, 중간 굵기 |
| 제목 | `h1`와 [글자 크기 유틸리티](/ko/utilities/) 조합 | 홈페이지와 랜딩 페이지는 `.title-9`, 로그인 및 내부 페이지는 `.title-7`입니다. 휴대전화에서는 자동으로 한 단계 작아집니다. `text-wrap: balance` |
| 글자 그라데이션 | 페이지 장식 | 기본 색상에서 보라색으로 전환합니다. 색조는 50, 다크 테마에서는 80입니다. `data-sf-style="expressive"`일 때만 적용합니다. |
| 첫 화면 스타일 | 섹션에 `data-sf-style` 적용 | `expressive`이면 패턴과 그라데이션을 표시합니다. `strict`이면 관리자 화면처럼 장식을 생략합니다. |
| 버튼 | [버튼](/ko/smart/actions/buttons/) | 주요 버튼은 채움형, 보조 버튼은 `appearance="outline"`입니다. 간격은 8입니다. |
| 프로모션 배너 | 배경 `primary-container`, [버튼](/ko/smart/actions/buttons/), [닫기 버튼](/ko/smart/actions/close/) | 제안 하나와 버튼 하나를 배치하고 닫기 버튼으로 숨깁니다. |
| 사진 위의 텍스트 | [어둡게 처리하는 유틸리티](/ko/utilities/background/gradient/) | 하단의 은은한 음영은 `gradient-scrim`, 텍스트 배경은 `gradient-scrim gradient-scrim-plate`입니다. 글자는 자동으로 흰색이 됩니다. |

## 접근성

키보드 탐색 순서:

1. 첫 화면 제목은 페이지의 `h1`입니다. 화면 낭독기의 제목 탐색 키로 이동할 수 있습니다. 장식 패턴에는 `aria-hidden`를 지정합니다.
2. Tab 키로 ‘시작하기’, ‘문서’, ‘연결’, 배너 닫기 버튼 순서로 이동합니다.
3. 닫기 버튼은 배너를 숨기고 포커스를 제목으로 돌려보냅니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 제목 | “웹사이트와 관리자 화면을 하나의 기반으로, 제목 수준 1” | `h1`. 그라데이션은 읽히는 텍스트를 바꾸지 않습니다. |
| 배너 | ‘제안’ 영역 | `aside`의 `aria-label` |
| 닫기 버튼 | “제안 숨기기” | `aria-label` |
| 사진 | “언덕 옆의 가문비나무 숲” | `role="img"` 및 `aria-label` |

## 구현 방법

:::example {id="recipes/hero-and-promo/do-dont" label="구현 방법" preview=sandbox}
:::

- **페이지당 프로모션 배너는 하나만 둡니다.** 여러 배너를 연달아 배치하면 광고처럼 보여 사용자가 모두 건너뛰기 쉽습니다.
- **캡션은 이미지 아래에 둡니다.** 사진 위에 텍스트를 꼭 넣어야 할 때는 배경에 음영을 적용합니다.
- **관리자 화면은 단순하게 유지합니다.** 패턴과 그라데이션은 웹사이트에서 사용하고 관리자 화면에는 간결한 컴포넌트를 씁니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘사이트 첫 화면과 프로모션’, 버전 ui-1ed6b6c9a040.
규칙:
1. 첫 화면 제목 — h1. 홈페이지 및 랜딩 페이지 — class="title-9"; 로그인, 회원 가입 및 내부 페이지 — class="title-7". text-wrap: balance.
2. 제목 위에 제품 이름, 아래에 설명 한 문장을 배치합니다. 주요 버튼은 채움형 sf-button 보조 버튼은 appearance="outline", 간격 gap-1/3; 휴대전화에서는 세로로 쌓고 전체 너비 사용.
3. 스타일 — data-sf-style="expressive" 또는 "strict" 섹션에 지정합니다. 점 패턴과 그라데이션은 1–3 개 단어에만 사용하며 적용 조건은 expressive, 시스템 토큰 사용 (--sf-space-1, 불투명도 단계와 팔레트 색조). 장식 패턴: aria-hidden. 관리자 화면에서는 사용하지 않습니다.
4. 페이지당 프로모션 배너 하나: aside aria-label="제안" 대상 bg primary-container 및 color on-primary-container, 아이콘, 문구, 버튼 하나 sf-button size="1/2", sf-button-close aria-label="제안 숨기기"; 숨긴 뒤 포커스를 제목으로 이동.
5. 사진 캡션은 이미지 아래에 둡니다. 사진 위에 놓을 때: class="gradient-scrim" (하단의 은은한 음영) 또는 "gradient-scrim gradient-scrim-plate" (텍스트 배경). 글자는 흰색.
6. 예제에는 평면 일러스트를 사용하고 로딩 중에도 공간을 확보합니다 16:9 대상 surface-container. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">웹사이트와 관리자 화면을 <span class="hero-accent">하나의 기반으로</span></h1>
    <p class="hero-lead">웹사이트용 컴포넌트, 테마, 레시피 Larena, 포털 및 문서.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="시작하기" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="문서" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="제안">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">내 도메인을 연결하세요</p><p class="m-0 text-1/2">비즈니스 요금제에서는 무료입니다.</p></div>
  <sf-button size="1/2" text="연결" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="제안 숨기기"></sf-button-close>
</aside>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| simai.io | 홈페이지, 제품 페이지 |
| Larena 기반 웹사이트 | 홈페이지, 랜딩 페이지, 로그인 |
| Larena 관리자 화면 | ‘내 도메인을 연결하세요’ 프로모션 배너 |

## 유의 사항

옅은 점 패턴은 예제처럼 시스템 토큰을 사용하는 페이지 스타일로 구현합니다.

## 관련 문서

- [버튼](/ko/smart/actions/buttons/) — 주요 버튼과 보조 버튼
- [메시지](/ko/smart/feedback/alert/) — 관리자 화면에서 프로모션 대신 사용
- [카드](/ko/components/content/card/) — 같은 섹션의 다른 제안
