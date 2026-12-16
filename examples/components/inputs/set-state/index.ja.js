const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', () => {
  const field = document.querySelector('input[name="email"]');
  const hint = '招待メールをこのアドレスに送信します';

  // 値の検証はページが担当し、コンポーネントはその状態を表示します。
  const check = () => {
    const personal = /@(gmail|mail|yandex)\./.test(field.value);
    SF.Input.setState(field, personal
      ? {invalid: true, errorMessage: '勤務先のメールアドレスを入力してください'}
      : {invalid: false, errorMessage: hint});
  };

  document.querySelector('#inputs-check').addEventListener('click', check);
  // コードで値を変更した場合も、キー入力時と同じように入力欄で input が発生します。
  document.querySelector('#inputs-fix').addEventListener('click', () => {
    SF.Input.setState(field, {value: 'tanaka@example.jp'});
    check();
  });
}));
