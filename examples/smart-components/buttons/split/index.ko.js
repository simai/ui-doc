// 분할 버튼에서 레이블은 자주 실행하는 기본 작업을, 화살표는 나머지 작업 메뉴를 엽니다. 메뉴에는 기본 작업을 중복 표시하지 않습니다.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: '섹션을 추가하세요.', icon: 'create_new_folder'},
    {id: 'import', text: '파일에서 불러오기', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: '복사하기로 저장', icon: 'file_copy'},
    {id: 'save-draft', text: '초안 저장', icon: 'draft'},
  ];
};

initializeSplitButtons();
