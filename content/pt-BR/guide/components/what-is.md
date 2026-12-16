---
title: "O que é um componente?"
description: "Um componente fornece um elemento de interface de usuário reutilizável com uma estrutura e estilo HTML consistentes que segue o tema."
---

# O que é um componente?

Esta página explica o que é um componente, como carrega, como identificar suas partes no marcador e como seus estilos funcionam.

## O que é um componente?

Um componente lhe dá um elemento de interface de usuário pronto para usar que segue o tema. Você pode reutilizá-lo em várias páginas. Esta seção descreve onde os componentes se encaixam entre as camadas Framework.

Um **componente** é um elemento de interface UI reutilizável com uma estrutura HTML consistente e estilo integrado. Botões, entradas de texto, caixas de seleção, alertas e abas são todos exemplos. O componente define como o elemento se parece e quais partes contém.

Os componentes desenham os blocos de construção introduzidos mais cedo no guia:

- **Tokens** fornece cores, tamanhos, raios de canto, sombras e duraçãos. Veja [Tokens, cores e temas](/pt-br/guide/colour/) e [Tamanho, espaçamento, tipo e forma](/pt-br/guide/size-and-type/).
- **Utilitários** arranje as peças. Veja [Organizar as partes do componente na marcação](/pt-br/guide/utilities/layout/#organizar-as-partes-do-componente-na-marcação).
- **O componente CSS** mapeia os símbolos para as partes e define variantes e estados.
- **JavaScript** lida com tarefas que precisam de um script, tais como associar uma etiqueta com um campo, aplicar uma máscara de entrada ou restaurar a aparência inicial após uma redefinição do formulário.

Os componentes usam os mesmos tokens do restante da página e acompanham as mudanças de tema e idioma.

| Camada | O que ele fornece | Exemplo |
|:---|:---|:---|
| Utilidade | Uma única propriedade | `gap-2`, `flex`, `shadow-raised` |
| Componente | Estrutura e estilo para um elemento inteiro | `.sf-button`, `.sf-input` |
| Componente inteligente | Comportamento, estado e eventos construídos nas mesmas classes | `<sf-button>` |

Cada camada mantém sua responsabilidade. O `<input>` nativo armazena o valor, o navegador envia o formulário e o projeto trata as solicitações ao servidor.

**Veja também:** [Organizar as partes do componente na marcação](/pt-br/guide/utilities/layout/#organizar-as-partes-do-componente-na-marcação) para layout e [Componentes inteligentes](/pt-br/guide/smart-components/) para comportamento construído nas mesmas classes.

## Como um componente é carregado

Inclua a **classe raiz do componente na marcação**. O [Loader](/pt-br/guide/connection/loader/) examina a página e carrega automaticamente o CSS e o JavaScript correspondentes. Por exemplo, a classe `sf-button` carrega o botão e `sf-input` carrega o campo de entrada.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Salvar alterações</span>
</button>
```

O Loader também processa o marcador adicionado mais tarde, incluindo o marcador recebido do servidor.

O JavaScript do componente identifica seus próprios elementos, inclusive os inseridos depois, e inicializa cada um apenas uma vez. Por exemplo, o campo de formulário atribui um ID ao controle e associa o rótulo e o texto de ajuda. Veja [Campos de formulário](/pt-br/guide/components/form-fields/).

**Veja também:** [Como funciona o Loader](/pt-br/guide/connection/loader/) e [Como os utilitários são carregados](/pt-br/guide/utilities/loading/).

## Anatomia: raiz, partes, modificadores e estados

Cada componente segue o mesmo padrão de nomeação. Um nome de classe indica se ele identifica a raiz, uma parte, uma variante ou um estado.

| Papel | Padrão | Exemplo |
|:---|:---|:---|
| Raiz | `sf-<component>` | `sf-button`, `sf-input`, `sf-checkbox` |
| Parte | `sf-<component>-<part>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| Modificador | `sf-<component>--<value>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| Modificador de tamanho | `sf-<component>--size-<step>` | `sf-button--size-1`, `sf-input--size-1/2` |
| Estado | Classe curta não prefixada ou estado nativo | `error`, `active`, `loading`, `disabled`, `:disabled` |
| Classe compartilhada | Nenhum prefixo específico do componente | `sf-icon`, `radius-rounded` |

O Loader reconhece a classe raiz. Nomes de peça adicionam um único hífen, como em `sf-input-label`, `sf-input-text`, `sf-input-field` e `sf-input-hint-text-wrap`. Os modificadores usam dois hífens e selecionam uma variante. As classes de estado usam palavras curtas separadas porque estados como erro ou pressionados têm o mesmo significado entre os componentes.

Aqui está um campo completo:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">E-mail profissional</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="nome@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">Usado apenas para notificações</span>
</label>
```

A raiz `sf-input` tem dois modificadores, um para o tamanho e outro para a aparência. Suas partes são `sf-input-label`, `sf-input-text`, `sf-input-field` e `sf-input-hint-text-wrap`. O marcador também inclui um `sf-icon` compartilhado e os utilitários `flex`, `flex-col`, `items-cross-center` e `transition`.

**Os utilitários aplicados às partes integram a estrutura do componente.** Eles definem a direção e o alinhamento das partes. Ao copiar um exemplo da referência, mantenha essas classes para preservar o layout.

Para consultar todas as partes e os modificadores, abra **Classes públicas** na página do componente na referência (`/pt-br/components/…`).

**Veja também:** [Definição de utilidade](/pt-br/guide/utilities/what-is/#definição), [Configurações dos componentes](/pt-br/guide/components/settings/#configurações-comuns-dos-componentes) e [Estados](/pt-br/guide/components/states/).

## Como um componente é construído

As variações e estados alteram a aparência do componente através de variáveis. As seções seguintes descrevem essas variáveis, as camadas em cascata que as aplicam e o diretório fonte do componente.

### Variáveis do componente

Cada parte lê **sua própria variável** para propriedades como cor e espaçamento interno. As variantes e os estados mudam o valor da variável.

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

O nome da variável identifica a parte, como em `--sf-button--background-color`, `--sf-input-field--border-color` ou `--sf-checkbox-box--border-color`. Seu valor vem de um token, como um papel de cor (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), um passo de opacidade ou um passo de tamanho. Isto permite que as variantes, estados e temas ajustem uma única variável sem declarações concorrentes para a propriedade CSS.

Existem dois tipos de variáveis de componentes:

- **Variáveis públicas** são as configurações expostas para cores, bordas, raios e espaçamento. No nome, um único hífen separa a raiz e a propriedade, como em `--sf-badge-color` e `--sf-button-radius`. Os nomes são estáveis. A renomeação ou remoção exige aviso prévio no registro de alterações. O Framework deixa essas variáveis sem valor definido: você pode defini-las no componente ou em um ancestral para alterar sua aparência em repouso. Os estilos de passagem do ponteiro, foco, desabilitação e erro continuam válidos.
- **Variáveis internas** usam dois hífens após o nome da raiz, como em `--sf-button--background-color`. Os modificadores definem essas variáveis, e as partes do componente leem seus valores. Seus nomes e estrutura podem mudar em qualquer versão. No CSS do projeto, use as variáveis públicas.

```css
/* Buttons in pricing cards — with a larger corner radius */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

Em cada página de referência do componente, **Variáveis → Configuração** lista as suas variáveis públicas, se existirem. **Internas** descreve as variáveis internas. Para alterar a aparência de um projeto inteiro, use fichas compartilhadas. Para alterações mais profundas para um componente inteligente, use o seu modelo. Veja o [Personalizar o design](/pt-br/guide/colour/themes/#personalização-do-design).

### Camadas da cascata

O Framework declara suas camadas nesta ordem: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, e `sf.states`. Os preenchimentos, bordas e cores pertencem ao `sf.paint`, antes dos utilitários, para que os utilitários de cores possam recolorar um componente. A geometria pertence ao `sf.components`, depois dos utilitários. Os estilos Hover, Focus, Pressionado e Desabilitado pertencem ao `sf.states`. Esta última camada preserva o estado visível mesmo quando uma variante usa um seletor mais específico. Veja o [Camadas da cascata](/pt-br/guide/colour/cascade-layers/).

### Diretório de origem do componente

Se você ler o código fonte Framework ou escrever um componente para ele, procure no `src/component/<name>/`:

| Arquivo ou diretório | Finalidade |
|:---|:---|
| `index.js` | Ponto de entrada que importa estilos e o script do componente. |
| `rule.js` | Regra Loader que identifica a classe usada para carregar o componente. |
| `scss/` | Estilos. O `index.scss` importa os arquivos `_css__…` e quaisquer arquivos `_var__…`. |
| `js/` | Script do componente, se necessário. |
| `json/<root>.utility.json` | Lista opcional de utilitários de layout aplicados às peças. Um exemplo é o `buttons/json/button.utility.json`. |
| `docs/docs.md` | Notas do desenvolvedor opcional que cobrem o marcador, opções de configuração pública e estados. |

A distribuição `ui` publicada é construída a partir dessas fontes. Faça alterações nos arquivos fonte. Veja o [Fonte e arquivos construídos](/pt-br/guide/connection/delivery/#código-fonte-e-arquivos-compilados).

**Veja também:** [Camadas da cascata](/pt-br/guide/colour/cascade-layers/) e [Fonte e arquivos construídos](/pt-br/guide/connection/delivery/#código-fonte-e-arquivos-compilados).
