// 各ボタンは open() でパネルを開きます。4つのパネルは同じ辺から出ていますので、幅は並べて比較されます。この例はデスクトップの幅（1280px）で描画されています。44rem未満の幅では、各サイドパネルが全体の画面を占め、スマートフォンのような表示になります。4つのサイズは同じように見えます。
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // 一つずつ表示：開いているパネルは、その前に開かれたパネルが最初に閉じられます。
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
