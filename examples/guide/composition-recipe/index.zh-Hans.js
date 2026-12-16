const modeSelect = document.querySelector('#recipe-mode');
const status = document.querySelector('#recipe-status');
const preview = document.querySelector('#recipe-preview');
const documentOutput = document.querySelector('#recipe-document');
const htmlOutput = document.querySelector('#recipe-html');

let fixture;
const stable = (value) => JSON.stringify(value, (_, entry) =>
  entry && !Array.isArray(entry) && typeof entry === 'object'
    ? Object.fromEntries(Object.keys(entry).sort().map((key) => [key, entry[key]]))
    : entry);

async function show() {
  const mode = modeSelect.value;
  status.textContent = '正在构建页面…';
  preview.replaceChildren();
  documentOutput.textContent = '';
  htmlOutput.textContent = '';
  try {
    const expected = fixture.expected[mode];
    const result = await SF.Composition.resolveRecipe(fixture.recipe, {
      trustedContext: fixture.trustedContext,
      inputs: fixture.inputs[mode],
      executionContract: expected.dependencyReceipt.executionContract,
      ports: {
        readReference: async (reference) => ({
          source: fixture.sources[reference.ref],
          revision: reference.revision,
        }),
      },
    });
    if (result.diagnostics.length) throw new Error(result.diagnostics.map(({ code }) => code).join(', '));
    if (stable(result.document) !== stable(expected.document)) {
      throw new Error('构建的 Document 与预期结果不符');
    }
    const rendered = await SF.Composition.render(result.document, {
      resolveBinding: async (binding) => ({ status: 'demo-only', binding }),
    });
    if (rendered.diagnostics.length) throw new Error(rendered.diagnostics.map(({ code }) => code).join(', '));
    documentOutput.textContent = JSON.stringify(result.document, null, 2);
    htmlOutput.textContent = rendered.html;
    const frame = document.createElement('iframe');
    frame.title = '生成的文章';
    frame.setAttribute('sandbox', '');
    frame.style.cssText = 'width:100%;height:220px;border:1px solid #888;box-sizing:border-box';
    frame.srcdoc = `<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>body{font:16px/1.5 system-ui;padding:16px;margin:0;color:#202124;background:#fff;overflow-wrap:anywhere}</style></head><body>${rendered.html}</body></html>`;
    preview.append(frame);
    status.textContent = '页面已根据经过校验的 Recipe 构建。';
  } catch (error) {
    status.textContent = `示例构建失败： ${error.message}`;
  }
}

modeSelect.addEventListener('change', show);
fetch('./assets/header-switch.zh-Hans.json').then((response) => {
  if (!response.ok) throw new Error('待校验的示例加载失败');
  return response.json();
}).then((value) => {
  fixture = value;
  return show();
}).catch((error) => {
  status.textContent = `示例构建失败： ${error.message}`;
});
