---
title: "Nomes dos componentes"
description: "Todos os conjuntos usam o prefixo sf-. O nome de cada componente começa com sua família, e um registro compartilhado reserva cada família para um único responsável."
---

# Nomes dos componentes

Os componentes de todos os conjuntos usam o mesmo prefixo `sf-` dos componentes do SIMAI Framework. Para distinguir os nomes, cada um começa pela família do componente. Cada família pertence a um único conjunto ou ao Framework.

## Como se forma o nome

O nome segue o padrão `sf-<família>-<parte>-<variante>`. A parte e a variante são opcionais. A família é a primeira palavra depois de `sf-`.

| Componente | Família | Responsável |
|:---|:---|:---|
| `sf-effect` | `effect` | Conjunto `effects` |
| `sf-chat-composer` | `chat` | Conjunto `chat` |
| `sf-chat-window` | `chat` | Conjunto `chat` |
| `sf-view-table` | `view` | Conjunto `view` |
| `sf-button` | `button` | SIMAI Framework |

Pelo nome da tag é possível identificar o conjunto que fornece o componente e qual nome declarar em `data-sf-sets`.

## Registro de nomes

- O registro compartilhado de nomes do SIMAI Framework associa cada família a um único responsável: o próprio Framework ou um conjunto.
- Um conjunto pode ter várias famílias. Os conjuntos publicados descritos aqui usam uma família cada: `admin`, `chart`, `chat`, `editor`, `effect` ou `view`.
- Para acrescentar um componente a uma família que já pertence ao conjunto, basta usar o nome da família. Para usar uma nova família, o conjunto precisa registrá-la primeiro.
- A verificação de lançamento bloqueia um conjunto que tente usar uma família reservada a outro conjunto ou ao SIMAI Framework.

Assim, você pode carregar vários conjuntos na mesma página sem que dois deles declarem componentes com o mesmo nome.

## Nomes antigos

Quando um componente muda de nome, o nome antigo continua funcionando por um período e o console informa o nome novo. O mesmo vale para os componentes do Framework. Consulte [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/). Cada conjunto informa até quando aceita o nome antigo. A tabela de mudanças de novembro de 2026 está em [Atualização](/pt-br/guide/connection/updating/).
