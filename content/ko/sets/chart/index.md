---
title: "차트"
description: "chart 세트는 SIMAI Framework에 차트와 다이어그램을 추가합니다. 도구 설명, 키보드로 움직이는 커서, 텍스트 설명, 표 형식 데이터를 제공합니다."
---

# 차트

`chart` 세트는 꺾은선, 막대, 원형, 히트맵, 퍼널, 게이지, 산점도, 상자 수염, 레이더, 캔들스틱, 폭포, 트리맵, 타임라인, 생키, 선버스트, 지도 차트를 제공합니다. 각 차트는 도구 설명, 키보드로 움직이는 커서, 텍스트 설명, 표 형식 데이터를 제공합니다. 숫자 하나를 표시하는 타일은 SIMAI Framework의 `sf-tile-metric` 컴포넌트입니다. `sf-chart-metric`는 이 컴포넌트의 이전 이름입니다.

## 연결

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="chart"></script>
```

세트 릴리스는 세트를 빌드한 SIMAI Framework 릴리스와 이후 버전에서 작동합니다. 필요한 Core 버전은 아래에 표시합니다. Loader의 릴리스 선택 규칙은 [버전 및 호환성](/ko/sets/versions/)를 참고하세요.

## 세트 릴리스

아래 정보는 `@simai-studio/sets` 릴리스 카탈로그와 세트 명세를 바탕으로 합니다.

- 버전: **1.3.0**. 2026년 11월 22일에 배포된 `chart-105ea59b8819` 릴리스입니다. SIMAI Framework `ui-078a4b4c6f6e`(Core `>=1.38.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-chart-bar` 0.6.0 (프리뷰), `sf-chart-box` 0.2.0 (프리뷰), `sf-chart-candlestick` 0.1.1 (프리뷰), `sf-chart-funnel` 0.1.1 (프리뷰), `sf-chart-gauge` 0.1.1 (프리뷰), `sf-chart-heatmap` 0.1.2 (프리뷰), `sf-chart-line` 0.5.0 (프리뷰), `sf-chart-map` 0.1.1 (프리뷰), `sf-chart-metric` 1.0.0 (프리뷰), `sf-chart-parts` 0.4.0 (프리뷰), `sf-chart-pie` 0.4.0 (프리뷰), `sf-chart-radar` 0.2.0 (프리뷰), `sf-chart-sankey` 0.1.1 (프리뷰), `sf-chart-scatter` 0.2.0 (프리뷰), `sf-chart-sparkline` 0.2.1 (프리뷰), `sf-chart-sunburst` 0.1.1 (프리뷰), `sf-chart-timeline` 0.1.1 (프리뷰), `sf-chart-treemap` 0.1.1 (프리뷰), `sf-chart-waterfall` 0.2.0 (프리뷰)
- npm 패키지: `@simai-studio/chart`, 페이지에 지정할 값: `data-sf-sets="chart"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
