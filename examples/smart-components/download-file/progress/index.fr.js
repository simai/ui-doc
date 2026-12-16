const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  const file = document.querySelector('#download-file-archive');
  if (!file || file.dataset.exampleReady === 'true') return;
  file.dataset.exampleReady = 'true';
  let timer = 0;
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    file.removeAttribute('value');
  };
  file.addEventListener('sf-file-download-request', (event) => {
    docara.example.log('sf-file-download-request', event.detail);
    if (file.getAttribute('href')) return;
    event.preventDefault();
    let done = 0;
    file.setAttribute('value', '0');
    file.setAttribute('state', 'preparing');
    timer = setInterval(() => {
      done += 5;
      file.setAttribute('value', String(done));
      if (done < 100) return;
      stop();
      const archive = new Blob([Uint8Array.from(atob('UEsDBBQAAAAIAAAAZV2jByYl0gAAAE4BAAAQAAAAaWxsdXN0cmF0aW9uLnN2Z32QMU/DMBCFd37F6ToTXxwnTVGcARYWVga24DixpdBEqVWXf8+5gQoxsNh+p/e9u3NzOo9w+ZiOJ40uhOVBiBhjFotsXkchiUiwAyH6PjiNOVcQnPWjCz/q7G18nC8aCQhS6Xpg26zWhP/AwU+Txt0w9LWtUbSN8auZLBjOkooN5lNjkZwr31LdCKL33nR/iJzkN5LnamNkpX51KZU6JGbpgoNe4wtBreipqAgqHnoveXAmtxVYvabHM73dIjoqyn25yft56YwP3C27hqZfau++AFBLAQIUAxQAAAAIAAAAZV2jByYl0gAAAE4BAAAQAAAAAAAAAAAAAACAAQAAAABpbGx1c3RyYXRpb24uc3ZnUEsFBgAAAAABAAEAPgAAAAABAAAAAA=='), character => character.charCodeAt(0))], {type: 'application/zip'});
      file.setAttribute('file-size', `${archive.size} o`);
      file.setAttribute('href', URL.createObjectURL(archive));
      file.setAttribute('state', 'ready');
      docara.example.log('state', 'ready');
    }, 300);
  });
  file.addEventListener('sf-file-download-cancel', (event) => {
    docara.example.log('sf-file-download-cancel', event.detail);
    stop();
  });
};

initialize();
