---
title: "Temas"
description: "Selecione o tema claro ou escuro, acompanhe a preferência do sistema e personalize os papéis de cor no tema do projeto."
---

# Temas

Ao alternar o tema, os valores dos papéis de cor mudam e a marcação permanece a mesma. Veja os temas disponíveis, a API de seleção, as personalizações de projeto e as verificações de consistência.

## Temas

O tema define os valores dos papéis de cor. O framework oferece temas claro e escuro, e o Core seleciona qual deles se aplica à página.

### Como funciona um tema

As classes `.theme-light` e `.theme-dark` selecionam o esquema de cores CSS:

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

Cada papel tem **uma declaração** com os valores para ambos os temas lado a lado em `light-dark()`:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

Com `color-scheme: light`, o navegador usa o primeiro valor; com `dark`, usa o segundo. Declarar o par garante um valor para o papel em cada tema.

Barras de rolagem, campos nativos e caixas de seleção também seguem `color-scheme` e acompanham o tema do framework.

### Como a página seleciona o tema

Antes do primeiro renderização, o Core seleciona um tema e define a classe no `<html>`:

1. Se o cookie `sf-theme` tiver uma preferência explícita de `light` ou `dark`, use-o.
2. Caso contrário, siga a configuração `prefers-color-scheme` do dispositivo e atualize a página sempre que ela mudar.

O Loader gerencia a seleção. O exemplo mostra como ativar o tema escuro, voltar à preferência do sistema, alternar o tema atual e acompanhar as mudanças:

```js
SF.Loader.setTheme('dark');    // memorizar uma escolha explícita
SF.Loader.setTheme('system');  // voltar a seguir a preferência do sistema
SF.Loader.changeTheme();       // alternar entre os temas claro e escuro

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

O objeto `detail` no evento `sf-theme-change` contém:

| Campo | Valores | Significado |
|:---|:---|:---|
| `theme` | `light`, `dark` | O tema atualmente mostrado. |
| `preference` | `system`, `light`, `dark` | Escolha do usuário. Com `system`, o cookie `sf-theme` não existe e a página segue a preferência do dispositivo. |

O Core dispara `sf-theme-change` uma vez na inicialização com os valores iniciais e depois sempre que o tema ou a preferência mudar. Após a inicialização, consulte os dois valores nas propriedades somente leitura de Loader:

```js
SF.Loader.theme;            // 'light' ou 'dark'
SF.Loader.themePreference;  // 'system', 'light' ou 'dark'
```

Para usar o seletor pronto, aplique a classe `.sf-theme-button` a um botão. Para escolher uma preferência específica, defina `data-theme` como `system`, `light` ou `dark`. O framework atualiza `aria-pressed` e a classe visual `active`:

- Um botão com `data-theme` fica pressionado quando seu valor corresponde a `preference`. O botão do sistema fica pressionado enquanto não houver uma escolha explícita.
- Um botão sem `data-theme` alterna entre os temas claro e escuro. Fica pressionado quando a página está no tema escuro.

Cada botão do grupo é um controle de alternância independente e usa `aria-pressed`.

Para controlar o tema no código do projeto, desative a seleção automática com `window.SF_BOOT_CONFIG = { theme: false }`. Inclua a classe do tema em `<html>` já na marcação para que [os papéis de cor são declarados](/pt-br/guide/colour/design-tokens/#onde-os-tokens-são-declarados).

### Região com outro tema

A regra básica de `body` do Core em `core.css` define o fundo `--sf-surface-page` e a cor do texto `--sf-on-surface`. Uma página com tema em `<html>` já tem um fundo. Consulte [Conteúdo de cada camada](/pt-br/guide/colour/cascade-layers/#conteúdo-de-cada-camada).

Aplique uma classe de tema a uma região quando quiser, por exemplo, uma seção escura em uma página clara. A classe atualiza os papéis e define `--sf-on-surface` como cor do texto da região, dispensando `color-on-surface`. **Defina o fundo da região explicitamente:**

```html
<section class="theme-dark bg-surface-page">
  Bloco escuro em uma página clara
</section>
```

Se a região não tiver fundo próprio, o fundo da página aparecerá através de campos preenchidos, blocos de código e botões tonais. Nesse caso, o texto claro do tema escuro ficará sobre a página clara.

Para destacar um único elemento com contraste nos dois temas, use o par inverso `--sf-surface-inverse` e `--sf-on-surface-inverse`. Para cores que devem permanecer fixas, use os papéis `-fixed`.

### Temas personalizados do projeto

O [campo de cor da marca](/pt-br/smart/forms/color/#cor-da-marca) gera um tema a partir de uma única cor de marca. O resultado é uma regra CSS para a camada do projeto com os tons das paletas e suas variantes translúcidas. Para criar um tema personalizado, substitua primitivas ou papéis em uma [camada de cascata do projeto](/pt-br/guide/colour/cascade-layers/#como-substituir-valores-do-framework) carregada após `core.css`. Mantenha intactos os arquivos compilados de Core. O exemplo mostra três formas de personalização:

```css
@layer project {
  /* Paleta personalizada: os papéis herdam-a através de tokens primitivos. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* Papel personalizado para ambos os temas. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* Ou apenas para um tema. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

Regras:

- **Defina as primitivas em `:root`.** O navegador resolve `var()` antes de selecionar o lado de `light-dark()`; portanto, os dois temas recebem o novo tom.
- **Defina os papéis de cor nas classes de tema.** Uma região com tema próprio declara os papéis novamente em seu elemento, prevalecendo sobre os valores herdados de `:root`.
- Personalize superfícies, sombras e contornos por meio de papéis como `--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay` e `--sf-outline`.

### Temas adicionais

Para acrescentar um tema de baixo contraste, alto contraste ou com uma tonalidade específica aos temas claro e escuro, defina no projeto uma classe que configure `color-scheme`. Substitua as primitivas ou os papéis dessa classe.

### Veja também

- [Onde os tokens são declarados](/pt-br/guide/colour/design-tokens/#onde-os-tokens-são-declarados) — onde os papéis de cores produzem efeito.
- [Como substituir valores do framework](/pt-br/guide/colour/cascade-layers/#como-substituir-valores-do-framework) — por que o projeto CSS tem prioridade.
- [Como substituir uma paleta](/pt-br/guide/colour/palettes/#como-substituir-uma-paleta) — definir novos tons de marca.
- [Verificações](#verificações) — o contrato `theme-owner`.
- [Personalização do design](#personalização-do-design) — personalizar a aparência do componente.
- [Seletor de tema](/pt-br/components/tools/theme/) — a referência `.sf-theme-button`.

## Como componentes e utilitários usam os temas

Todas as camadas do framework compartilham tokens, cores e temas. Utilitários, componentes e componentes inteligentes consultam os mesmos papéis e se atualizam juntos quando o tema muda.

### Camadas e papéis do framework

**Utilitários** disponibilizam os papéis como classes. Por exemplo, `color-primary` define `color: var(--sf-primary)`, `bg-surface-container` aplica um preenchimento de contêiner, `border-outline` aplica o contorno de um controle e `hover:bg-primary` altera o fundo ao passar o ponteiro. Essas classes recebem os novos valores quando o tema muda. Consulte [Cores](/pt-br/guide/utilities/values/#cores) e a referência de utilitários.

**Componentes** referenciam os papéis por meio de tokens próprios. A configuração `scheme` escolhe a família de papéis, `status` escolhe a família de estado e `appearance` escolhe o tratamento dentro dessa família: preenchimento sólido, contêiner ou contorno, por exemplo. A mesma aparência se aplica a diferentes esquemas e acompanha as mudanças do tema. Veja [Estrutura do componente](/pt-br/guide/components/what-is/#como-um-componente-é-construído) e [Configurações dos componentes compartilhados](/pt-br/guide/components/settings/#configurações-comuns-dos-componentes).

**Componentes inteligentes** geram as mesmas classes dos componentes e usam os mesmos tokens. Veja [Componentes inteligentes](/pt-br/guide/smart-components/).

**Camadas de cascata** determinam a precedência. Para declarações normais, a geometria do componente tem prioridade sobre os utilitários, os estados prevalecem sobre os ajustes do componente e as regras do projeto fora de camadas prevalecem sobre as que estão dentro delas. Consulte [Camadas de cascata](/pt-br/guide/colour/cascade-layers/).

### Como as partes se integram

```text
palette (primitives, :root)
   └─ roles (theme classes, light-dark)
        ├─ component tokens → components and smart components
        └─ color, background, border, and height utilities
```

Escolha a mudança de acordo com o seu escopo:

- Para uma mudança de marca, atualize a paleta.
- Para uma mudança na forma como uma cor é usada, atualize o papel.
- Para alterar a estrutura de um componente inteligente, fornecer um [modelo de projeto](/pt-br/guide/smart-components/markup/).

Essas alterações usam os pontos de personalização previstos e preservam a implementação e as variáveis internas do componente. Veja [Personalização do design](#personalização-do-design).

### Veja também

- [Cores](/pt-br/guide/utilities/values/#cores) — utilitários de cor.
- [Estrutura do componente](/pt-br/guide/components/what-is/#como-um-componente-é-construído) e [Configurações dos componentes compartilhados](/pt-br/guide/components/settings/#configurações-comuns-dos-componentes) — componentes e suas opções.
- [Componentes inteligentes](/pt-br/guide/smart-components/) — componentes inteligentes e seus modelos.

## Verificações

Testes de contrato no código-fonte do framework verificam o sistema de cores. Projetos que o personalizam podem aplicar os mesmos critérios.

| Contrato | O que ele verifica |
|:---|:---|
| `token-derivation` | Os valores de design numérico originam- se em cores primitivas e na escala de tamanho. |
| `declared-tokens` | Cada símbolo lido por estilos compilados tem uma declaração. |
| `core-layer-order` | A ordem da camada em cascata aparece primeiro e é declarada uma vez. |
| `alpha-scale` | Opacidade usa passos de escala, cada primitivo é usado, e seu nome corresponde a sua opacidade. |
| `control-boundary`, `border-roles` | O contorno de controle usa `--sf-outline` e mantém contraste de 3:1. A borda de um controle desabilitado fica mais discreta que a de um controle ativo. |
| `disable-role` | Os papéis de estado desabilitado têm os valores esperados. |
| `muted-role` | Os papéis de baixo contraste são mantidos longe do texto destinado à leitura. |
| `icon-colour-roles` | Os ícones usam um de três papéis, e a regra de cor deles está dentro de uma camada de cascata. |
| `elevation-shadow`, `elevation-text` | Cada nível de elevação combina superfície e sombra, e o texto secundário atende aos requisitos de contraste em todos os níveis. |
| `theme-owner` | Seleção de temas, persistência e o evento `sf-theme-change`. |

### Veja também

- [Princípios de qualidade do framework](/pt-br/guide/standards/quality-principles/) e [Verificações do framework](/pt-br/guide/standards/framework-checks/) — padrões e testes.
- [Contraste](/pt-br/guide/colour/contrast/) — limiares de contraste.
- [Uma escala única](/pt-br/guide/colour/transparency/#uma-escala-única) — a escala de opacidade.

## Personalização do design

O projeto pode personalizar o framework em três níveis. Escolha o nível de acordo com o alcance da mudança.

### Três níveis de personalização

| Nível | O que muda | Como | Referência |
|:---|:---|:---|:---|
| Tokens compartilhados | Aparência entre os componentes | Defina raios compartilhados, papéis de cores, primitivos de paletas, passos de tamanho ou tipografia. | [Paletas](/pt-br/guide/colour/palettes/), [Papéis de cor](/pt-br/guide/colour/colour-roles/), [Temas do projeto](#temas-personalizados-do-projeto), [A escala de tamanho](/pt-br/guide/size-and-type/size-ladder/), [Tipografia](/pt-br/guide/size-and-type/typography/), [Raios dos cantos](/pt-br/guide/size-and-type/borders-and-radii/#raios-dos-cantos) |
| Variáveis de componentes públicos | Cores, bordas, raios ou acolchoamento em um componente | Use nomes estáveis com um único hífen após o nome do bloco, como `--sf-button-radius`. | [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente) e as variáveis de personalização listadas na referência do componente |
| Modelo de componente inteligente | Estrutura e estilo de um componente inteligente | Forneça um modelo de projeto externo que preserve o comportamento dos componentes. | [Marcação e modelos](/pt-br/guide/smart-components/markup/) |
| Variáveis internas dos componentes | Reservado para a implementação | Nomes como `--sf-button--…` conectam partes de um componente internamente. | [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente) |

### Tokens compartilhados

Os componentes usam os mesmos tokens compartilhados, portanto alterar um valor atualiza sua aparência de forma consistente. O exemplo reduz os raios dos cantos e muda a fonte de toda a interface usando uma [camada do projeto](/pt-br/guide/colour/cascade-layers/#como-substituir-valores-do-framework):

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

Os raios fazem referência aos valores da escala. Da mesma forma, você pode mudar as cores da marca ao [substituindo os tons da paleta](/pt-br/guide/colour/palettes/#como-substituir-uma-paleta) ou ao substituir papéis em [classes de tema](#temas-personalizados-do-projeto).

### Modelos de componentes inteligentes

Quando os tokens compartilhados não bastarem para expressar a estrutura necessária, carregue um modelo externo. O componente preserva o comportamento, os eventos e o estado. O modelo altera a marcação e os estilos:

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/ assess/ project/ smart- templates';</script>
<sf-button template="compact"></sf-button>
```

O modelo está em `/assets/project/smart-templates/button/compact/index.js`, com o `index.css` ao lado dele. Veja o [contrato do módulo do modelo](/pt-br/guide/smart-components/markup/#o-template-padrão-define-a-marcação).

### Regras

- Para personalizar o projeto, use tokens compartilhados com valores das escalas e paletas.
- Altere a estrutura de um componente inteligente com um [Modelo externo](/pt-br/guide/smart-components/markup/).
- Quando disponíveis, use as variáveis públicas documentadas, como `--sf-button-radius` ou `--sf-badge-color`, para personalizar um único componente.
- Reserve as variáveis internas, como `--sf-button--…` e `--sf-input-field--…`, para o próprio componente. Seus nomes e sua estrutura podem mudar. Os [tokens de tema](/pt-br/guide/colour/all-tokens/) compartilhados, como `--sf-focus--width` e `--sf-radius--ui`, continuam sendo pontos de personalização do projeto mesmo quando contêm dois hífens consecutivos.
- Altere os estilos do projeto. Evite editar os arquivos compilados ou aumentar a especificidade dos seletores para sobrepor as regras dos componentes.
- Se uma variante que falta seria útil a vários projetos, proponha sua inclusão no framework. Veja [Componente ou utilitários do projeto](/pt-br/guide/components/examples-and-project/#componentes-e-utilitários-do-projeto).

### Veja também

- [Como substituir valores do framework](/pt-br/guide/colour/cascade-layers/#como-substituir-valores-do-framework) — a camada do projeto.
- [Como substituir uma paleta](/pt-br/guide/colour/palettes/#como-substituir-uma-paleta) e [Temas personalizados do projeto](#temas-personalizados-do-projeto) — paletas e temas do projeto.
- [A escala de tamanho](/pt-br/guide/size-and-type/size-ladder/), [Tipografia](/pt-br/guide/size-and-type/typography/), e [Raios dos cantos](/pt-br/guide/size-and-type/borders-and-radii/#raios-dos-cantos) — dimensões e tipo compartilhados.
- [Marcação e modelos](/pt-br/guide/smart-components/markup/) — modelos de componentes inteligentes.
