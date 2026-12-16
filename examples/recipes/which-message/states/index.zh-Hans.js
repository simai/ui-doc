document.querySelector('#many').addEventListener('click', () => {
  ['邮件已发送', '邮件已发送', '已添加联系人', '文件已上传', '模板已保存']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
