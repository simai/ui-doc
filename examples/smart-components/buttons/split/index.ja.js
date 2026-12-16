// 分割ボタンのラベル側は頻用する操作（press）を実行し、矢印側はそれ以外の操作を開きます。主操作はメニューに重ねて表示しません。
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'セクションを追加する', icon: 'create_new_folder'},
    {id: 'import', text: 'ファイルから読み込む', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'コピーとして保存する', icon: 'file_copy'},
    {id: 'save-draft', text: 'ダミーを保存する', icon: 'draft'},
  ];
};

initializeSplitButtons();
