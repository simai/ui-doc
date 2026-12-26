// 各ボタンは open() でパネルを開きます。スクリプトから開かれたパネルは、そのヘッドの終わりに閉じます。aria-controlsを持つトグルは、その行の端に位置する場合、閉じる処理をそのボタンの軸に移します（以下「ボタンの軸にクロス」を参照）。
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-side-panel]')) {
    const drawer = document.getElementById(button.dataset.sidePanel);
    button.addEventListener('click', () => {
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
