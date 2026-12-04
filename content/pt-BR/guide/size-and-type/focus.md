---
title: "Foco"
description: "Indique qual elemento tem o foco do teclado com o anel de foco compartilhado."
---

# Foco

O anel de foco mostra a quem usa o teclado qual elemento receberá a próxima entrada. Todos os componentes compartilham um anel com a mesma aparência, fácil de reconhecer e de personalizar em um só lugar.

## Um anel de foco comum aos componentes

Quando navegar sem um mouse, as pessoas contam com o indicador de foco para rastrear a sua posição. Cada componente desenhar o seu anel a partir de quatro variáveis:

| Variável | Valor | Razão |
|:---|:---|:---|
| `--sf-focus--width` | 2 px | O framework usa a área de um perímetro de 2 px como seu indicador de foco WCAG 2.2. Um anel de 1 px ao longo do mesmo perímetro tem menos área. |
| `--sf-focus--style` | `solid` | O anel translúcido medido tinha uma razão de contraste de 1.4:1, abaixo do alvo 3:1. |
| `--sf-focus--offset` | 1 px | O intervalo deixa aparecer a superfície ao redor do controle e destaca o anel. |
| `--sf-focus--color` | O papel `--sf-focus` ([Papéis de cor do utilitário](/pt-br/guide/colour/colour-roles/#papéis-de-cor-nos-utilitários)) | Mudar este papel atualiza o anel durante todo o projeto. |

Largura e desvio usam pixels via `--sf-px`. Mudar o tamanho da fonte raiz deixa a linha sólida de 2 px e 1 px gap inalterada.

O exemplo mostra como desenhar o anel. Core já fornece uma regra global para elementos com foco visível (veja [Casos especiais](#casos-especiais)). Adicione uma regra ao projeto apenas quando um controle precisar de tratamento diferente.

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

Os valores vêm de medições. Por exemplo, um anel encostado na trilha azul de um interruptor tinha contraste de 1:1. Um intervalo de um pixel separa o anel da trilha.

## Foco do teclado

O framework usa `:focus-visible` para mostrar o anel durante a navegação por teclado. Ao ativar um controle com o ponteiro, o navegador determina se deve mostrar o indicador de foco.

- Use o `:focus-visible` para o anel. Usando o `:focus` também o mostra em cada clique que dá o foco do elemento.

## Desenhe o anel com um contorno

Use `outline` no anel. Uma sombra compartilha a propriedade usada para elevação, pode cobrir controles vizinhos e desaparece no modo de cores forçadas.

A mesma distinção se aplica aos utilitários. Use `focus-visible:outline-*` para desenhar um contorno real. Os utilitários [utilitários `focus-visible:ring-*`](/pt-br/utilities/outline/ring/) desenham uma sombra. Para o foco por teclado, use o prefixo `focus-visible:`, pois `focus:` também se aplica depois de um clique do mouse. No modo de alto contraste (`forced-colors`), o navegador substitui a cor do contorno por uma cor do sistema, como a cor do texto do elemento ou `Highlight`. Um controle do projeto que usa um contorno recebe esse comportamento automaticamente.

## Casos especiais

- **Elementos adjacentes.** Segmentos de um grupo de botões, abas, células de calendário e linhas de lista podem ficar encostados. Um anel externo pode cobrir o item vizinho ou ser cortado por um contêiner com rolagem. Use `outline-offset: calc(var(--sf-focus--width) * -1)` para movê-lo para dentro.
- **Elementos preenchidos.** O fundo e o anel podem usar níveis próximos da mesma paleta. No tema escuro, por exemplo, o contraste entre o anel e o fundo de um botão primário é de 1,31:1. Por isso, o botão preenchido adiciona uma linha interna da mesma cor do rótulo, que já contrasta com o fundo. Essa linha preserva a sombra de elevação do botão.
- **Controles personalizados do projeto.** A regra global `:focus-visible { outline: … var(--sf-focus--*) }` de Core em `sf.base` desenha o anel em qualquer elemento com foco de teclado, inclusive um elemento do projeto que aceite foco com `tabindex="0"` ou `role="button"`. Forneça uma regra `:focus-visible` própria apenas para um tratamento diferente, como um anel interno. A classe `.focus-visible` desenha o mesmo anel.
- **Qual elemento desenha o anel?** A regra global estiliza o elemento que recebe o foco. Se um componente desenhar o anel em um contêiner visível, como a borda do campo, a caixa de seleção ou a trilha de um interruptor, remova o contorno do elemento nativo interno enquanto o substituto estiver visível. Caso contrário, os dois anéis aparecerão:

  `` ` css
  .project-field:has(input:focus-visible).project-field-box {
      contorno: var(-- sf- focus-- width) var(-- sf- focus-- style) var(-- sf- focus-- cor);
      schema- offset: var(-- sf- focus-- offset);
  }

  Input. project-field:focus-visível {
      contorno: nenhum;
  }
  ```

Siga estas regras:

- Sempre forneça um indicador visível equivalente ao remover o anel padrão. Usando o `outline: none` apenas oculta o foco do teclado.
- Desenhe o anel com um contorno. As sombras podem cobrir os vizinhos e desaparecer no modo de alto contraste.
- Use o papel de cor `--sf-focus` compartilhado para que um projeto possa alterar todos os anéis de foco juntos.

## Veja também

- [Papéis de cor do utilitário](/pt-br/guide/colour/colour-roles/#papéis-de-cor-nos-utilitários) — o papel de cor `--sf-focus`.
- [Elevação: superfícies e sombras](/pt-br/guide/colour/elevation/) — sombras de elevação.
- [Links](/pt-br/guide/size-and-type/typography/#links) — indicadores de foco para links.
