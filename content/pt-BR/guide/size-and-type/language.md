---
title: "Idioma da interface"
description: "Controle o idioma das mensagens dos componentes, dos rótulos padrão e dos nomes acessíveis por meio da marcação da página e da API de idioma."
---

# Idioma da interface

Os componentes do framework fornecem nomes acessíveis para botões, rótulos padrão, dicas de teclado e mensagens. Veja como o idioma desses textos é escolhido.

## Regra

Os componentes usam a **pag Language** quando têm uma tradução e **English** como o relevo. Esta regra aplica- se a strings os componentes que fornecem eles mesmos.

Todos os componentes determinam o idioma na mesma ordem:

> `lang` mais próximo abaixo de `<html>` → idioma selecionado com `SF.language.use()` → `lang` do documento → inglês.

A busca pelo `lang` mais próximo atravessa os limites do shadow DOM até os elementos que contêm o componente. Uma região com `lang` próprio usa esse idioma. Nos demais casos, a seleção explícita tem precedência sobre o idioma do documento. Na ausência de ambos, o componente usa inglês. A regra mantém o idioma consistente entre os componentes da página.

```html
<html lang="ru">
  …
  <sf-tag closable text="Q3.pdf"></sf-tag>
  <!-- o botão para remover a tag usa a tradução russa de “Remove” -->
</html>
```

O padrão `kind` para `sf-tag` é o `checkbox`. O atributo `closable` adiciona um botão remover.

Defina a língua de apenas uma região com seu próprio atributo:

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- o campo e os nomes dos países aparecem em inglês -->
</section>
```

## Ordem de busca das mensagens

Para cada mensagem, o componente usa a primeira correspondência:

1. Um atributo componente. Um rótulo fornecido explicitamente aparece exatamente como escrito, em qualquer idioma.
2. Uma mensagem de projeto registrada para o idioma selecionado (ver [Cadastre um idioma e selecione-o explicitamente](#cadastre-um-idioma-e-selecione-o-explicitamente)).
3. Uma mensagem do pacote de framework para essa língua, ou a mensagem integrada do componente para o inglês. Veja o [Padrão dos arquivos de idioma](/pt-br/guide/size-and-type/language-file/).
4. Repita os passos 2 e 3 para a língua base de uma localidade regional, como `pt` para `pt-BR`.
5. Repita os passos 2 e 3 para o inglês.
6. Exibir a chave em si para que as mensagens faltantes sejam visíveis.

Uma mensagem que falta das traduções do projeto, portanto, volta para o inglês.

## Cadastre um idioma e selecione-o explicitamente

Adicionar traduções faltando no código do projeto:

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // selecione explicitamente o idioma para toda a página
SF.language.use(null);   // limpar a escolha explícita e seguir novamente o atributo lang
```

- `SF.language.register(component, code, words)` registra mensagens de um componente, e `registerAll(code, byComponent)`, de vários. As novas entradas se somam às existentes. Passe `null` como `words` para remover as entradas registradas desse componente para o idioma. Use as chaves do arquivo de idioma do componente, como `show-more-text` ou `pages-label`. Veja [Componentes e chaves](/pt-br/guide/size-and-type/language-file/#componentes-e-chaves).
- `SF.language.use(code)` alterna o idioma sem recarregar a página. Os componentes inteligentes são renderizados novamente, e Core atualiza `lang` em `<html>` para que o navegador, as tecnologias assistivas e os estilos `:lang()` usem o mesmo idioma. A marcação original determina a primeira renderização. O código selecionado, inclusive a região, também determina a formatação. Por exemplo, o calendário `sf-input-date` usa `Intl` para obter os nomes dos meses e dias da semana. Os códigos regionais podem afetar os algarismos: conforme os dados de localidade do navegador, `ar` pode usar algarismos latinos para o ano e `ar-EG`, algarismos arábico-indianos. Para um código sem região, `Intl` resolve os valores regionais padrão, por exemplo `en-US` para `en`. O atributo `locale` do próprio componente tem precedência.
- O `SF.language.use(null)` limpa a seleção explícita, restaura o documento original `lang` e renderiza os componentes usando o `lang` mais próximo aplicável.
- `SF.language.current(node)` retorna o idioma ativo, inclusive a região, por exemplo `ru-ru`. Omita o argumento para obter o idioma do documento. `known(component)` lista os idiomas que têm mensagens registradas pelo projeto para o componente. `components()` lista os componentes com mensagens registradas. `onChange(listener)` permite receber notificações de alterações no idioma ou nas mensagens e devolve uma função para cancelar a inscrição.
- `SF.language.forget()` remove todas as mensagens registradas e elimina a seleção explícita do idioma.

Os elementos do projeto podem seguir as mesmas regras. `SF.pageLanguage(node)` devolve o idioma do nó sem a região. `SF.pageText(dictionary, key, node, component?)` procura uma mensagem em um dicionário como `{ en: { key: '…' }, ru: { key: '…' } }`. Na ausência da entrada, a busca tenta o idioma base, depois o inglês e, por fim, retorna a própria chave. Para mensagens registradas com `SF.language`, `pageText` identifica o componente pelo nome da tag do nó. Use o quarto argumento opcional, `component`, para informar o nome explicitamente.

Um switcher de idioma de página chama o `SF.language.use()` para selecionar o idioma e atualizar o `lang` do documento. Defina o `dir` separadamente para a direção de escrita:

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // mensagens, formatos e lang do documento
  document.documentElement.dir = direction;   // direção da escrita
}

switchLanguage('ar', 'rtl');
```

Ao contrário do tema (`sf-theme`), o framework não grava automaticamente a escolha de idioma em cookies nem no armazenamento do navegador. Para preservar a escolha, salve-a no projeto e restaure-a antes de `core.js`. Um script embutido pode definir `lang` e `dir` em `<html>` para que a primeira renderização já use o idioma salvo.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

Salve a seleção no mesmo formato com `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`. Após restaurá-la, chame `SF.language.use()` se o calendário ou a formatação numérica exigir uma variante regional. A API fica disponível logo após a execução de `core.js`.

Um atributo explícito ganha no [ordem de busca de mensagem](#ordem-de-busca-das-mensagens). Atualize os valores do `aria-label` fornecidos pelo autor e outros atributos da etiqueta se atribuam ao mudar de idioma.

### Exemplo de seletor de idioma

O [Seletor de idioma](/pt-br/smart/navigation/language/) (`sf-language`) fornece um botão com o código do idioma atual e um menu com os nomes nativos dos idiomas, uma URL por idioma, um indicador de páginas sem tradução e a opção de guardar a escolha. Ele chama `SF.language.use()` e define `dir` para idiomas escritos da direita para a esquerda. O exemplo abaixo implementa o seletor manualmente para mostrar as etapas.

Alterne entre os três idiomas. Para o árabe, o exemplo cadastra mensagens da paginação e das tags e define `dir="rtl"`. As mensagens sem tradução permanecem em inglês. A última linha mostra o idioma ativo e o nome acessível do botão de remover a tag.

:::example {id="guide/language-switch" label="Alterar o idioma da interface"}
:::

Observe o seguinte comportamento:

- **Core fornece `SF.language`, `SF.pageLanguage`, e `SF.pageText`.** Todos os três funcionam imediatamente após a execução do `core.js`, inclusive em uma página sem elementos inteligentes. Veja o [Eventos Loader](/pt-br/guide/connection/loader/#eventos-do-loader). Registrando mensagens após o primeiro renderização também atualiza os componentes.
- **Todos os elementos inteligentes respondem às alterações de linguagem.** Isto inclui componentes do projeto que estendem `SF.smart.SfBaseElement`. A classe base os subscribe para `SF.language.onChange`.
- **Os componentes observam `lang`.** A chamada a `use()` define o atributo em `<html>`. Atualizar `lang` no documento ou em uma região renderiza novamente seus componentes sem recarregar a página. O `lang` da região tem precedência sobre a seleção explícita da página. Tanto `SF.pageLanguage()` quanto `SF.pageText()` respeitam a escolha.
- **Defina a direção de escrita separadamente** usando o `dir`. Veja o [Início e fim da linha](/pt-br/guide/size-and-type/directions/#início-e-fim-da-linha).
- **Procure a tecla de dicionário separada do nome do atributo.** O botão de remoção `sf-tag` usa o atributo `close-label`, mas a tecla de dicionário é `remove`. Uma tecla não reconhecida não tem efeito, e o componente segue o [Ordem normal de busca](#ordem-de-busca-das-mensagens).

**Chaves de dicionários componentes.** Registe mensagens sob o nome da etiqueta. O [modal baseado em classes](/pt-br/components/overlays-media/modal/) compartilha o dicionário `sf-modal` com o `<sf-modal>`, por isso um registro traduz ambos.

| Componente | Chave | Mensagem integrada (`en`) | Mensagem do pacote russo (tradução para o português) |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | Fechar mensagem |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | Breadcrumb |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | Mostrar panos escondidos |
| `sf-drawer` | `close-label` | Close drawer | Fechar painel |
| `sf-drawer` | `handle-label` | Resize the panel | Redimensionar o painel |
| `sf-drawer` | `back-label` | Back | Voltar |
| `sf-file-preview` | `aria-label` | File | Arquivo |
| `sf-file-preview` | `error-text` | Not uploaded | O upload falhou |
| `sf-file-preview` | `retry-text` | Retry | Reproduzir |
| `sf-file-preview` | `delete-text` | Delete | Excluir |
| `sf-file-preview` | `viewer-previous` | Previous file | Arquivo anterior |
| `sf-file-preview` | `viewer-next` | Next file | Próximo arquivo |
| `sf-modal` | `close` | Close | Fechar |
| `sf-modal` | `loading` | Loading… | Carregando... |
| `sf-modal` | `minimize` | Minimize | Minimizar |
| `sf-modal` | `title` | Dialog | Diálogo |
| `sf-pagination` | `aria-label` | Result pages | Páginas de resultados |
| `sf-pagination` | `next-label` | Next page | Próxima página |
| `sf-pagination` | `pages-label` | Pages: | Páginas: |
| `sf-pagination` | `previous-label` | Previous page | Página anterior |
| `sf-pagination` | `show-more-text` | Show more | Mostrar mais |
| `sf-pagination` | `total-label` | Total: | Total: |
| `sf-spinner` | `label` | Loading… | Carregando... |
| `sf-tag` | `remove` | Remove | Excluir |
| `sf-toast` | `close-label` | Close message | Fechar mensagem |

A tabela mostra mensagens selecionadas. Para o conjunto completo de chaves, veja a seção `runtime` no `lang/en.json` Inglês do componente. Veja [Componentes e chaves](/pt-br/guide/size-and-type/language-file/#componentes-e-chaves).

O seguinte exemplo adiciona mensagens em árabe às etiquetas e paginação:

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## Responsabilidades do projeto

O framework traduz as mensagens fornecidas pelos seus componentes. O seu projeto trata:

- Dados, incluindo nomes de registros, títulos de seções e rótulos de opções.
- Formatos de números e datas para valores fornecidos pelo aplicativo. Os componentes formatam os valores que eles próprios exibem. Por exemplo, `sf-input-date` usa algarismos latinos e a máscara `format` (como `DD.MM.YYYY`) para a data e obtém de `Intl` os nomes localizados dos meses e dias da semana.
- Formulários pluriais em mensagens específicas do projeto.

## Regras para novos componentes

- Leia mensagens através do `pageText`. Forneça uma mensagem em inglês sob a entrada `en` do dicionário.
- Dê precedência aos atributos de rótulo explícitos. Por exemplo, use `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`. Se a propriedade tiver `'Remove'` como padrão, o componente não distinguirá a ausência do atributo de um rótulo em inglês informado explicitamente e poderá exibir inglês em outro idioma. Use uma string vazia como valor padrão.
- Siga a seleção de idioma da página. Se a página não especificar um idioma, use o inglês sem consultar a preferência do idioma do navegador.
- Formate datas e números usando as mesmas regras de resolução do idioma, incluindo a região e qualquer seleção explícita do `SF.language.use()`.

## Veja também

- [Direção do texto](/pt-br/guide/size-and-type/directions/) — disposição consciente da direção.
- [Padrão dos arquivos de idioma](/pt-br/guide/size-and-type/language-file/) — o formato para um pacote de idioma personalizado.
- [Componentes inteligentes](/pt-br/smart/) — comportamento de linguagem para componentes individuais.
