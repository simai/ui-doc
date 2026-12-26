// 이 페이지의 호스트가 레코드 한 건을 반환합니다.
//
// sf-property-view는 데이터를 소유하지 않습니다. 의도를
// 보내고 호스트 응답을 표시합니다. 이
// 예제 자체가 호스트이므로 실제 패널과 같이
// 동작하며 저장 후 새 리비전을 반환합니다.
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI: 결제 #178',
    sections: [
      {
        key: 'main',
        label: '일반',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: '기본 설정',
            columns: 2,
            fields: [
              { key: 'code', label: '솔루션 코드', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: '이름', propertyType: 'string', value: 'SIMAI: 결제 #178', width: 'half', required: true },
              { key: 'section', label: '섹션', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: '결제 및 청구', href: 'https://ui.simai.io/ko/sets/view/table/' } },
              { key: 'version', label: '버전', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: '설명', propertyType: 'text', width: 'full',
                value: '은행과 연동해 결제, 환불, 청구 취소를 처리합니다.' },
            ],
          },
          {
            key: 'state',
            label: '상태',
            columns: 2,
            fields: [
              { key: 'status', label: '상태', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: '개발 중' },
                  { value: 'frozen', label: '일시 중지' },
                  { value: 'archived', label: '보관됨' },
                ] },
              { key: 'released', label: '출시일', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: '공개 접근', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: '담당자', propertyType: 'string', value: '연동 팀', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// 이 예제에서 저장하는 이름 있는 뷰입니다. ID가 고정되어
// 이름을 바꿔도 같은 뷰로 취급합니다. `shared`는 뷰의 범위를 구분합니다.
const profiles = [
  { id: 'default', label: '표준', shared: true },
  { id: 'expert', label: '전문가', shared: true },
  { id: 'mine', label: '개인', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// 목록은 호스트가 관리합니다. 읽기 요청에 이
// 예제가 보유한 목록과 최종 선택된 뷰를 반환합니다.
const answer = () => {
  const next = copy(record);
  next.record.view = { ...(next.record.view ?? {}), profiles: copy(profiles), profile: current, editable: ['personal'] };
  return next;
};

const initializeSolutionPropertyView = async () => {
  await customElements.whenDefined('sf-view-properties');

  const panel = document.querySelector('#solution-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  // 호스트에서 지원할 기능을 명시적으로 선언합니다. 패널에는
  // 호스트가 선언한 기능에 해당하는 컨트롤만 표시합니다.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // 실제 호스트는 데이터를 검증하고 저장한 레코드를
        // 반환합니다. 이 예제는 받은 값을 그대로
        // 사용하고 새 리비전을 반환해 패널의 편집을
        // 끝냅니다. 의도에는 요청이 발생한 섹션과 그룹,
        // 변경된 필드만 담기며 레코드 전체를 보내지 않습니다.
        const group = record.record.sections
          .find((section) => section.key === payload?.section)?.groups
          .find((item) => item.key === payload?.group);
        for (const field of group?.fields ?? []) {
          if (payload?.values && field.key in payload.values) field.value = payload.values[field.key];
        }
        record.record.revision += 1;
        return answer();
      }
      if (intent === 'view.profile') {
        if (!profiles.some((profile) => profile.id === payload?.profile)) {
          return { answer: 'refused', reason: 'unknown-view' };
        }
        current = payload.profile;
        return answer();
      }
      if (intent === 'view.rename') {
        const found = profiles.find((profile) => profile.id === payload?.profile);
        if (!found) return { answer: 'refused', reason: 'unknown-view' };
        found.label = String(payload.label ?? found.label);
        return answer();
      }
      if (intent === 'view.delete') {
        const found = profiles.find((profile) => profile.id === payload?.profile);
        if (!found) return { answer: 'refused', reason: 'unknown-view' };
        // 사용자가 개인 뷰를 만들지 않았다면 공용 뷰가 없는
        // 영역에는 표시할 뷰가 없으므로 마지막 공용 뷰를 유지합니다.
        if (found.shared && profiles.filter((profile) => profile.shared).length < 2) {
          return { answer: 'refused', reason: 'last-shared-view' };
        }
        profiles.splice(profiles.indexOf(found), 1);
        if (current === found.id) current = profiles[0]?.id ?? null;
        return answer();
      }
      return { answer: 'unavailable', reason: 'unknown-intent' };
    },
  });
};

initializeSolutionPropertyView();
