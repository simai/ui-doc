// 分割按钮的文字部分执行常用操作，箭头展开其他选项。菜单中不重复主要操作。
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: '添加栏目', icon: 'create_new_folder'},
    {id: 'import', text: '从文件导入', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: '另存副本', icon: 'file_copy'},
    {id: 'save-draft', text: '保存草稿', icon: 'draft'},
  ];
};

initializeSplitButtons();
