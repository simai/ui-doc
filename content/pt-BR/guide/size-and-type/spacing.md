---
title: "Espaçamento"
description: "Escolha o intervalo entre elementos relacionados e defina o espaçamento interno de contêineres e controles."
---

# Espaçamento

O espaçamento tem duas finalidades. O **intervalo** indica a relação entre elementos vizinhos. O **espaçamento interno** afasta o conteúdo da borda do contêiner. Veja como escolher ambos na escala compartilhada.

## Escala de espaçamento

Todos os intervalos usam a escala responsiva `--sf-space-*`. Seus níveis `0`, `1/4`, `1/3`, `1/2` e de `1` a `8` seguem a notação de [passos proporcionais](/pt-br/guide/size-and-type/scales/#níveis-proporcionais). O nível `1` define um intervalo padrão próximo ao tamanho de fonte do corpo do texto.

| Nível | Móvel | Desktop |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

Para a tabela completa, veja o [Referência de espaçamento](/pt-br/guide/size-and-type/spacing-scale/). Padding, margem e utilitários de gap (`p-*`, `m-*`, `gap-*`, e `space-y-*`) usem esta escala. Por exemplo, `gap-2` define `gap: var(--sf-space-2)`. Veja [Nomes de utilidade](/pt-br/guide/utilities/naming/) e [Valores](/pt-br/guide/utilities/values/) para a sintaxe.

- Use a escala compartilhada do `--sf-space-*`. Adicionar outra escala numérica deixa dois conjuntos de intervalos para manter.

## Defina o intervalo no elemento pai

Por padrão, um componente **não define a sua própria margem externa**. Um gap descreve a relação entre dois vizinhos. A mesma carta pode ficar mais perto dos seus vizinhos numa barra lateral do que numa fonte. O pai controla esse espaçamento.

Escolha o papel de espaçamento de acordo com a relação dos elementos vizinhos:

| Toque | Papel | Relação | Abaixo do `lg` | Em ou acima do `lg` |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | Fluxo de texto normal | 12px | 16px |
| `--sf-content--space-related` | `related` | Itens estreitamente relacionados dentro de um bloco | 16px | 20px |
| `--sf-content--space-block` | `block` | Bloques independentes em uma seção | 16px | 24px |
| `--sf-content--space-section` | `section` | Início de uma nova seção | 24px | 32px |

Escolha o intervalo conforme a relação:

- Entre passagens adjacentes do texto, use o `--sf-content--space-text`.
- Entre o rótulo, o controle ou uma nota dentro de um bloco, use `--sf-content--space-related`.
- Entre blocos independentes, como tabelas, avisos, exemplos ou cartões, use o `--sf-content--space-block`.
- Antes de uma nova seção, use o `--sf-content--space-section`.

Cada papel usa um nível da escala `--sf-space-*`. Por padrão, o utilitário correspondente produz o mesmo intervalo:

| Papel | Nível da escala | Utilitário de espaçamento |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

Por exemplo, use o `flex flex-col gap-3` para empilhar blocos independentes dentro de uma seção. Se o seu projeto sobrepõe um papel, o utilitário ainda lê o passo original da escala. Nesse caso, consulte o papel no CSS como mostrado abaixo.

Defina o intervalo **uma só vez entre elementos vizinhos**. Evite somar a margem inferior do primeiro bloco à superior do seguinte.

Neste layout de artigo, apenas a margem superior do próximo elemento irmão determina o intervalo:

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

Estes seletores pertencem ao projeto de exemplo. O framework não necessita de uma classe de envolvimento específica.

## Fluxo de texto

O framework aplica espaçamento para HTML comum:

- Parágrafos, listas, tabelas e citações recebem a margem inferior `--sf-text--space-bottom`, que corresponde ao intervalo entre textos.
- Os títulos de `h2` a `h6` recebem a margem superior `--sf-heading--space-top`, que separa seções, e a inferior `--sf-heading--space-bottom`, que separa textos.
- Um `h1` não tem margem superior porque geralmente inicia a página.

O intervalo maior antes do título anuncia uma nova seção. O intervalo menor depois dele mantém o título junto ao texto.

Estas variáveis referem o [papéis de espaçamento dos pais](#defina-o-intervalo-no-elemento-pai). Mudar um papel também muda o fluxo de texto:

- Referências `--sf-text--space-bottom` `--sf-content--space-text`.
- Referências `--sf-heading--space-top` `--sf-content--space-section`.
- Referências `--sf-heading--space-bottom` `--sf-content--space-text`.
- `--sf-heading--margin` é um nome de compatibilidade para o `--sf-heading--space-top`.

Use os papéis `--sf-content--space-*` para os intervalos entre blocos independentes. Para os estilos padrão do Core em texto sem classes, veja [Texto padrão](/pt-br/guide/size-and-type/default-text/).

## Erros comuns

- Aplicando o mesmo `margin-bottom` a cada componente.
- Usando espaçamento de cabeçalho entre cada par de elementos de bloco.
- Mudar o espaçamento dentro de um componente infantil para ajustar a diferença entre esse componente e o seu vizinho.

## Espaçamento interno do bloco

Escolha um cartão ou painel de espaçamento interno e raio de canto do mesmo passo. Mova para baixo um passo em cada nível anidado. Veja [Elementos aninhados: combine o espaçamento interno e o raio dos cantos](/pt-br/guide/size-and-type/borders-and-radii/#elementos-aninhados-combine-o-espaçamento-interno-e-o-raio-dos-cantos).

## Espaçamento interno dos controles e eixos de alinhamento compartilhados

O [escala de tamanho](/pt-br/guide/size-and-type/size-ladder/#as-partes-do-componente-usam-o-mesmo-nível) configura o padding de controle. Use o `--sf-ui-S--space-x` para padding horizontal e o `--sf-ui-S--text-space-x` para o intervalo entre uma imagem e o seu rótulo. O padding vertical depende da densidade.

Espaçamento interno vertical **permite espaço para a borda**. Subtraia a largura da borda da metade da diferença entre a altura de controle (H) e a altura de linha (L):

```text
vertical padding = (H − L) / 2 − border
```

Um controle de 40 px consiste, portanto, em pixels `1 + 7 + 24 + 7 + 1`: borda, espaçamento interno, linha, espaçamento interno, borda. Reduzir o conteúdo para `L − 2` em vez disso faria cada imagem 2 px menor do que a mesma imagem em outro lugar.

**Alinhe as partes relacionadas pelos mesmos eixos.** Alinhe o campo com a lista aberta, o rótulo com o controle e a linha com seu título. Se o painel externo acrescentar espaçamento interno ou borda, compense na lista: some o espaçamento interno e a espessura da borda do elemento vizinho e subtraia o recuo do contêiner.

```text
inner padding = neighbor padding + neighbor border − container padding
```

A imagem de um item da lista suspensa deve começar no mesmo eixo da imagem do campo. Alinhe o rótulo com o valor do campo e a marca de seleção com a seta do campo. Meça o próprio glifo, excluindo o botão que o contém.

## Veja também

- [As partes do componente usam o mesmo nível](/pt-br/guide/size-and-type/size-ladder/#as-partes-do-componente-usam-o-mesmo-nível) — dimensões dentro de um controle.
- [Elementos aninhados: combine o espaçamento interno e o raio dos cantos](/pt-br/guide/size-and-type/borders-and-radii/#elementos-aninhados-combine-o-espaçamento-interno-e-o-raio-dos-cantos) — espaçamento interno e cantos em contêineres anidados.
- [Nomes de utilidade](/pt-br/guide/utilities/naming/) e [Valores](/pt-br/guide/utilities/values/) — utilitários de espaçamento interno, margem e gap.
- [Referência de espaçamento](/pt-br/guide/size-and-type/spacing-scale/) — todos os passos do `--sf-space-*` em telas estreitas e largas.
- [Intervalo](/pt-br/utilities/grid-and-flexbox-utilities/gap/) — a referência do utilitário `gap-*`.
