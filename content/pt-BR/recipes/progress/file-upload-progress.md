---
title: "Envio de arquivos com progresso"
description: "Adicione arquivos, acompanhe cada upload, tente novamente falhas e mova grandes lotes para um painel de canto para que os usuários possam continuar trabalhando."
---

# Envio de arquivos com progresso

Ao anexar documentos e fotos a uma notícia, seção de arquivos, conversa ou e-mail, mostre o progresso de cada arquivo. Explique imediatamente por que um arquivo foi recusado e permita repetir um envio que falhou. Se houver mais de dez arquivos ou a estimativa ultrapassar 30 segundos, reúna as linhas em um painel no canto para que a pessoa possa continuar trabalhando.

## Exemplo

Escolha um cenário ou adicione seus próprios arquivos para simular um upload. Lotes com mais de dez arquivos ou uma duração estimada em 30 segundos passam para um painel de canto.

:::example {id="recipes/file-upload-progress/overview" label="Documentos para uma notícia" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## Quando usar

| Cenário | Use |
|:---|:---|
| Anexe arquivos a um registro, e-mail ou mensagem | Esta receita |
| Até dez arquivos e um tempo de upload inferior a 30 segundos | Linhas no campo, cada uma com seu próprio progresso |
| Mais de dez arquivos ou um tempo de upload mais de 30 segundos | Recolopar as linhas em um único painel de canto |
| Uma imagem para um registro | Campo de imagem única |
| Importação com processamento do lado do servidor, como uma planilha ou arquivo de site | [Operação demorada](/pt-br/recipes/progress/long-job/) |
| Upload não supervisionado, como sincronização | Barra de status ou centro de notificação |

## Estados

:::example {id="recipes/file-upload-progress/states" label="Estados" preview=sandbox}
:::

## No celular

No celular, mantenha Escolha arquivos disponíveis sem arrastar e soltar. O painel de canto se torna um painel de largura quase total na parte inferior. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/file-upload-progress/phone" label="Celular" preview=sandbox}
:::

## Densidade

Em uma interface de administração, use `data-sf-density="compact"` na raiz da tela para reduzir a zona de upload, linhas e barras de progresso por um passo de tamanho.

:::example {id="recipes/file-upload-progress/density" label="Densidade" preview=sandbox}
:::

## Mensagens

| Situação | Use | Evite |
|:---|:---|:---|
| Tipo não suportado | “estimate.zip: Este tipo de arquivo não é suportado. Escolha PDF, DOCX, XLSX, JPG ou PNG. | “Tipo de arquivo inválido” |
| Arquivo demasiado grande | “video.mov: 340 MB excede o limite de 20 MB. | “Arquar muito grande” |
| Upload interrompido | Conexão perdida em 62% · Tentar novamente | Erro de carregamento (ERR_NETWORK) |
| Resultado em lote | “46 de 48 arquivos enviados. Dois arquivos não foram carregados.” · Tentar novamente | “Completado com erros” |

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Zona de drops Dashed e formatos aceitos | [Upload de arquivo](/pt-br/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| Linha de arquivo com ícone de tipo, nome, tamanho e progresso | [Upload de arquivo](/pt-br/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| Mostrar uma rejeição abaixo do campo. Para um upload com falha, mostrar o motivo e Retry em sua linha. | [Upload de arquivo](/pt-br/smart/forms/file-upload/) | `sf-file-upload-rejected` evento, `state: 'error'`, `errorMessage`, `retryText` |
| Painel de canto com “N de M”, tempo restante, Cancelar e Minimizar | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable`, `minimizable` A página escolhe a colocação de canto. |
| Quando ir para o canto | Página | Mais de 10 arquivos ou uma estimativa de 30 segundos |
| Anexo em uma mensagem com um anel de progresso ao lado do nome | [Anel de progresso](/pt-br/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| Mensagem curta “Files uploaded” após o lote ser concluído | [`SF.notify`](/pt-br/guide/functions/actions/notify/) | `status: 'success'`. Se alguns uploads falharem, mantenha o resultado no painel até ser descartado. |

## Acessibilidade

- A zona de drop é um botão de seleção de arquivos rotulado com os formatos aceitos. Entre e Espaço abra o seletor de arquivos.
- Anuncie o nome, tamanho e progresso de cada arquivo juntos. Exponha o progresso como uma barra de progresso com um valor.
- Dê a cada linha falhada sua própria mensagem de erro. Inclua o nome do arquivo no nome acessível do botão “Tentar novamente”.
- Mantenha o foco no lugar quando o painel de canto aparecer. Anuncie a conclusão, por exemplo “48 arquivos enviados”.
- Ordem do teclado: zona de drop → linhas de arquivo (Remover, Retry) → painel de canto (Minimizar, Cancelar).

## Boas práticas

- **Explicar falhas na linha de arquivo.** Mostrar “banner.jpg: Conexão perdida em 62%“ com Retry ao lado.
- **Mantenha grandes lotes fora do caminho.** Por mais de dez arquivos ou mais de 30 segundos, use um único painel de canto em vez de deixar dezenas de linhas no formulário.
- **Desempenho de sucesso automaticamente.** Uma breve mensagem “Files uploaded” pode desaparecer. Mantenha um resultado com erros visíveis até ser descartado.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Envio de arquivos com progresso, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-file-upload multiple com formats, accept e max-size. Monte as linhas em items[] com {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'Tentar novamente'}.
2. O envio é feito pela página ou pelo servidor. Na linha com falha, informe a causa, por exemplo, “Conexão perdida em 62%”. Repita o envio em sf-file-upload-retry.
3. Acima de dez arquivos ou 30 segundos de estimativa, oculte as linhas e apresente o lote em um painel no canto com sf-progress-run look="notice", total, value, remaining, cancelable e minimizable. Em falha parcial, use run-state="partial", result-text, errors e retryable.
4. Após o sucesso, chame SF.notify({status: 'success', title: 'Arquivos enviados'}).
5. Para anexos de mensagens, coloque sf-progress-ring size="1/3" ao lado do nome do arquivo. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="Selecionar arquivos" text="ou arrastá-los aqui"
  formats="PDF, DOCX, XLSX, JPG ou PNG, até 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="Foto upload" unit="arquivos" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'Arquivos enviados'}));
</script>
```

## Onde se aplica

- Registros Larena e a seção Arquivos.
- SIMAI Pro mensagens de bate-papo, com um anel de progresso ao lado do anexo.
- Anexos de e-mail.

## Observações de implementação

A página decide quando colapsar as linhas de arquivo em um painel de canto, como mostrado no exemplo. O campo de arquivo em si não gerencia essa transição.

## Veja também

- [Upload de arquivo](/pt-br/smart/forms/file-upload/) para o componente.
- [Operação demorada](/pt-br/recipes/progress/long-job/) para importações e outros trabalhos do lado do servidor.
- [Primeira pintura](/pt-br/recipes/progress/first-paint/)
