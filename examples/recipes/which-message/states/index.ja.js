document.querySelector('#many').addEventListener('click', () => {
  ['手紙送られた', '手紙送られた', '連絡先追加', 'ファイルがアップロードされました', 'サンプル保存']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
