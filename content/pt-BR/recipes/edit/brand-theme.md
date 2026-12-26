---
title: "Cor da marca e tema"
description: "Deixe o proprietário do site escolher uma cor e tema da marca, visualize as alterações imediatamente e aplique-as ao site com Salvar."
---

# Cor da marca e tema

O responsável pelo site escolhe a cor da marca e o tema claro, escuro ou do sistema. A prévia muda imediatamente, mas os visitantes continuam vendo a aparência atual até que as alterações sejam salvas.

## Exemplo

Experimente a tela Aparência na administração Larena. Selecione Logotipo e assista à visualização na atualização correta. Uma cor clara recebe texto escuro. Um lembrete abaixo dos botões explica que o site ao vivo não mudou. Selecione Salvar. Ative a opção de erro do servidor para tentar salvar um erro.

:::example {id="recipes/brand-theme/overview" label="Aparência do site" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## Quando usar

| Situação | O que usar |
|:---|:---|
| O proprietário do site escolhe uma cor e tema da marca | Esta tela de aparência com um campo de cor, controle de tema e visualização |
| Mude rapidamente uma cor no cabeçalho | E `variant="theme"` swatch colorido, sem rótulo ou seletor de tema |
| Um visitante escolhe um tema e cor pessoal | [Menu de configurações](/pt-br/smart/navigation/settings/) com Tema e Linhas de Cor |
| Escolha uma cor para uma série de rótulos ou gráficos | Um padrão [campo de cor](/pt-br/smart/forms/color/) |

## Estados

:::example {id="recipes/brand-theme/states" label="Estados Aparência" preview=sandbox}
:::

## No celular

Abra o primeiro exemplo na largura do telefone. O campo, controle de tema e botões empilham acima da visualização. O seletor de cores abre como uma folha inferior.

## Densidade

A administração da Larena usa densidade compacta. Uma tela de marca em um portal pode usar a densidade padrão.

:::example {id="recipes/brand-theme/density" label="Densidade padrão e compacta" preview=sandbox}
:::

## Textos da interface

- Rotule os controles “Cor da marca” e “Tema do site”. Ofereça luz, escuro e sistema.
- Nomeie as cores predefinidas, por exemplo “azul SIMAI” e “Logo”.
- Antes de salvar: “Você tem mudanças não salvas. O site ainda usa sua aparência atual.”
- Depois de salvar: “Aparência salva. O site foi atualizado.”
- Em caso de falha, explique o que os visitantes veem: “O site ainda usa as cores anteriores. Selecione Salvar para tentar novamente.”

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Cor da marca | [Campo de cor](/pt-br/smart/forms/color/) | `variant="brand"`. Fornecer cores de produtos em `swatches` e defina `target` para a pré-visualização, assim o seu tema é atualizado imediatamente. Use `clearable` para restaurar a cor SIMAI. |
| Tema do site | [Controle segmentado](/pt-br/smart/actions/segmented/) | Luz, Escuro e Sistema mudam apenas a visualização. |
| Pré-visualização | Marcação da página | Usos de cabeçalho `--sf-brand` e `--sf-on-brand`. A tampa e os botões usam cores do tema. |
| Salvar | [Botão](/pt-br/smart/actions/buttons/) | Coloque a ação primária em primeiro lugar. Use `appearance="ghost"` e `scheme="on-surface"` para restaurar a cor SIMAI e `loading` enquanto economiza. |
| Lembrete e resultado | Linha de status com `role="status"` | Abaixo dos botões |
| Erro | [Alerta](/pt-br/smart/feedback/alert/) | `status="error"` |

## Acessibilidade

Sequência do teclado:

1. Entre no campo de cor. Entre abre o seletor, as teclas de seta navegam predefinições e Enter seleciona. Escape fecha o seletor e retorna o foco.
2. O controle de tema tem uma parada de tabulação. Use as teclas de seta para alterar a seleção.
3. A guia para salvar e restaurar a cor SIMAI. O lembrete e o resultado são anunciados automaticamente.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Campo | “Brand color, SIMAI blue” | `label` e o nome de `swatches` |
| Tema | “Tema do site, Sistema, selecionado” | `aria-labelledby` |
| Pré-visualização | “Preview do Site” | `aria-label` |
| lembrete | “Você tem mudanças não salvas...” | `role="status"` |

## Boas práticas

:::example {id="recipes/brand-theme/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Preview imediatamente e publique no Save.** Enquanto o proprietário tenta cores, os visitantes veem a aparência existente.
- **Mantenha a interface de administração em suas próprias cores.**Aplique o tema apenas à visualização para que os controles permaneçam consistentes conforme o usuário trabalha.
- **Deixe o núcleo escolher a cor do texto no fundo da marca.** Ele usa texto escuro em cores claras e texto branco em cores escuras.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Cor da marca e tema, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-input-color variant="brand" com label, swatches com nomes das cores, target="#<id-da-previa>" e clearable.
2. Ofereça “Claro”, “Escuro” e “Sistema” em sf-segmented com rótulo. Altere a classe theme-dark ou theme-light somente na prévia.
3. Atualize a prévia imediatamente, mas aplique as mudanças ao site apenas ao salvar. Antes disso, informe em role="status": “Há alterações não salvas. O site continua com a aparência atual.”
4. No cabeçalho da prévia, use --sf-brand como fundo e --sf-on-brand para obter a cor de texto correspondente.
5. Coloque “Salvar” primeiro e use loading durante o envio. Para “Restaurar a cor SIMAI”, use appearance="ghost" e scheme="on-surface". Separe os botões com gap-1/3.
6. Em caso de falha, mostre sf-alert status="error", mantenha a seleção e preserve a aparência atual do site.
7. Use data-sf-density="compact" no painel administrativo. A prévia não altera as cores do painel. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="Cor da marca" name="brand" value="#0b57d0" swatches="#0b57d0|SIMAI blue, #e8a33d|Logo" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="Tema do site" name="theme" value="system" items='[{"value":"light","label":"Claro"},{"value":"dark","label":"Escuro"},{"value":"system","label":"Padrão do sistema"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="Salvar"></sf-button>
    <sf-button text="Restaurar cor SIMAI" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="Pré-visualização do site">…</div>
</div>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Administração Larena | Aparência do site |
| simai.io portal | Organização branding |

## Veja também

- [Campo de cor](/pt-br/smart/forms/color/) — `brand` e `theme` variantes
- [Menu de configurações](/pt-br/smart/navigation/settings/) — tema visitante e cor
- [Formulário de configurações](/pt-br/recipes/edit/settings-form/) — Outras configurações do site
