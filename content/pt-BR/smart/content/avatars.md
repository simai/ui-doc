---
title: "Avatares"
description: "Combine avatares para mostrar uma pessoa e sua origem, um grupo, uma identificação ou um perfil."
---

# Avatares

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

Escolha entre uma pessoa com indicação de origem, um grupo com contador de itens excedentes, um avatar com duas linhas de identificação ou um avatar de perfil. Para um único avatar, com rótulo ou em cartão, use [Avatar](/pt-br/smart/content/avatar/) para definir o nome acessível e escolher entre todos os tamanhos.

Para montar avatares individuais, grupos, rótulos e cartões sem JavaScript, consulte [Avatares baseados em classes](/pt-br/components/content/avatars/).

## Exemplo

:::example {id="smart-components/avatars/overview" label="Pessoa e origem"}
:::

## Marcação

Selecione a combinação com `template`, em seguida, defina seus atributos:

```html
<sf-avatar-group template="user" name="Ana Braga" source="simai.ru"></sf-avatar-group>
```

- O `user` utiliza o `image-url` para a imagem, o `name` para a pessoa e o `source` com um ícone de link para a fonte.
- O `group` utiliza o `avatars` para a linha de avatares e o `avatars-more` para o contador de overflow.
- O `label` utiliza o `avatar-url` para a imagem e os `label-text` e `label-second-text` para duas linhas de texto.
- O `profile` exibe uma imagem de perfil com um sinal de verificação.
- `default` exibe um avatar vindo de `image-url`. Adicione `active` para um ponto de presença ou `check` para um sinal de verificação.

Esses modelos usam os mesmos estilos e tamanhos de `<sf-avatar>`. Para exibir um único avatar, você pode usar `<sf-avatar>` diretamente.

## Comportamento

### Passar dados em um atributo

Defina valores por atributo individual ou juntos no formato JSON. `fields` aceita os mesmos campos em camelCase ou snake_case (`imageUrl`, `label_text`, `avatars`). `property` aceita tamanhos (`roundSize`, `labelSize`, `profileSize`). Um atributo explícito sobrescreve o campo JSON correspondente. Os passos de tamanho disponíveis incluem `1/4`, `1/3`, `1/2`, `2` e `3`.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg", "name": "Ana Barbosa"}, {"imageUrl": "/team/ivan.jpg", "name": "Ivan Oliveira"}]'
  avatars-more="5"></sf-avatar-group>
```

## Acessibilidade

- Todas as imagens dos modelos são decorativas (`alt=""`). O texto visível identifica a pessoa: `name` no modelo `user` e `label-text` no modelo `label`.
- Cada integrante é representado por uma imagem cujo nome acessível vem do nome ou das iniciais da pessoa. Para abrir o perfil, adicione um link que identifique a pessoa.
- O nome acessível do grupo inclui o total de participantes. Se `avatars` tiver mais de quatro entradas, o botão “+N” abre a lista recebida em um `sf-popover`. Se apenas `avatars-more` indicar a quantidade adicional, “+N” aparece como texto.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `fields` | string | vazio | — | O texto JSON para campos também está disponível como atributos individuais abaixo (imageUrl, avatarUrl, avatarSize, active, check, name, source, labelText, labelSecondText, avatars, avatarsMore). Um atributo explícito sobrepõe o seu campo correspondente. |
| `property` | string | vazio | — | Texto JSON para tamanhos também aceito por `round-size`, `label-size` e `profile-size`. |
| `image-url` | string | vazio | — | A imagem dos modelos padrão, de usuário e de perfil. |
| `avatar-url` | string | vazio | — | A imagem do modelo de etiqueta. |
| `avatar-size` | string | vazio | — | O tamanho do avatar no modelo padrão e no modelo do usuário (1/4 ... 3; as palavras anteriores pequeno, médio, grande e extra_grande continuam válidas). |
| `check` | booleano | não | — | Desenhar o distintivo verificado no avatar do modelo padrão. |
| `name` | string | vazio | — | O nome da pessoa no modelo de usuário. |
| `source` | string | vazio | — | A linha sob o nome no modelo de usuário, com um glifo de ligação: de onde vem a pessoa. |
| `label-text` | string | vazio | — | O título do modelo de etiqueta. |
| `label-second-text` | string | vazio | — | A linha sob o título no modelo de etiqueta. |
| `avatars-more` | string | vazio | — | Número de membros além dos avatares fornecidos. É adicionado ao contador “+N” e ao nome do grupo (“Membros: N”). Sem uma lista subjacente, “+N” é exibido como texto simples. Um valor de texto curto é exibido conforme fornecido. |
| `round-size` | string | vazio | — | O passo de tamanho dos avatares no modelo do grupo (e no padrão quando dado). Os avatares sobrepõem-se por 4 px até o tamanho 1 e 8 px em 2 e 3; o corte entre eles é o anel do ponto de presença, 2 px de 1/2 (C132). |
| `label-size` | string | vazio | — | O passo do tamanho do avatar no modelo de etiqueta. |
| `profile-size` | string | vazio | — | O tamanho do avatar do modelo de perfil é o passo: 2 ou 3 (as palavras antigas pequenas e grandes ainda leem). |
| `active` | booleano | não | — | Desenvolve o distintivo online no avatar padrão do modelo; verificação (verificado) ganha quando ambos estão definidos. |
| `avatars` | lista | `[]` | — | As pessoas do grupo (decisão do proprietário C152 (6)): cada uma com uma imagem (sobre suas iniciais), suas iniciais (texto), seu nome — que nomeia o avatar, fornece as iniciais e a tonalidade do nome e exibe em um tooltip — um status de presença (online, ausente) e uma tonalidade nomeada. Até quatro são exibidas; com mais de quatro, a quinta posição é “+N”, um botão que abre a lista de todos. O atributo também aceita a lista como texto em JSON. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

O componente não define eventos próprios. Consulte [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos herdados do elemento base.

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-avatar-group>`, contrato `smart.avatar-group`, versão `1.5.3` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como um grupo. O componente define o seu nome acessível. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/avatar-group` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-avatar-group` |

## Veja também

- [Avatar](/pt-br/smart/content/avatar/) — um avatar com um nome, status e rótulo.
- [Avatares baseados em classes](/pt-br/components/content/avatars/) — avatares em marcação estática.
