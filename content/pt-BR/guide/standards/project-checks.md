---
title: "Como o projeto verifica seu uso do Framework"
description: "Verifique a versão fixada do Framework, o uso que o projeto faz dela e os arquivos que o site publicado realmente entrega."
---

# Como o projeto verifica seu uso do Framework

Um projeto usando o SIMAI Framework pode confiar no [verificações de lançamento frameworks](/pt-br/guide/standards/framework-checks/). Seus próprios cheques devem estabelecer três coisas: o projeto usa uma versão fixada, suas páginas usam essa versão corretamente e o site publicado serve a mesma versão.

Implemente o pin e as verificações do site publicado no repositório do projeto usando as regras abaixo. O framework não envia um corredor universal para eles. Execute a ferramenta Frameworks `sf-upgrade` a partir de uma checkout de fonte na revisão da versão para a qual você está atualizando. Veja o [A ferramenta sf-upgrade](/pt-br/guide/connection/updating/#a-ferramenta-sf-upgrade).

## Fixar a versão distribuída

Grave revisões exatas e hashes de arquivos para a liberação do Framework no arquivo de bloqueio do projeto. Se o projeto usar um pacote de produto, pin seu recibo também. A verificação do projeto rejeita:

- Um pin que caiu atrás do conteúdo da distribuição.
- Um recibo de pacote de produto que nomeia uma versão de framework diferente do que foi preenchido ao lado dele.

## Verificar o que o navegador recebe

Os arquivos de repositório e testes de passagem não podem provar que um navegador está executando a mesma versão. Verifique diretamente o site publicado.

- Inclua o ID de lançamento no caminho do arquivo da distribuição ou nos marcadores de cache `cacheVersion` e `pluginListVersion`. Publicar uma nova versão então altera os URLs para que o navegador não possa reutilizar uma cópia antiga. Veja o [Configuração do projeto](/pt-br/guide/connection/project-setup/).
- A verificação do site publicado solicita cada página através do HTTP, lê a URL de distribuição que ele refere e hacheia os arquivos realmente servidos.
- Execute a verificação contra o próprio site. Os arquivos de repositório por si só não podem confirmar o que o navegador recebe.

## Verificar o uso em cada página

Para cada página alterada, verifique que:

- O `SF.deprecations.list()` está vazio. Nenhum componente leu um nome anterior através de um alias. Para os limites desta verificação, consulte o [Identificar nomes descontinuados em uma página em execução](/pt-br/guide/connection/change-lifecycle/#como-encontrar-nomes-descontinuados-em-uma-página).
- O `node scripts/sf-upgrade.mjs <project>`, executado a partir das fontes de framework, não encontra nada para atualizar.
- O console não mostra erros de carregamento, e todos os componentes são definidos.
- A interação do teclado e o foco funcionam em ambos os temas, nas larguras de área de trabalho e móvel, e em ambas as direções de escrita se o projeto os suporta.
- Para cada porta host, o projeto passou o kit de conformidade para a versão da porta que alega suportar e gravou a versão do kit, revisão do projeto e resultado.

## Evidências insuficientes

- Um exemplo de Playground em funcionamento não estabelece compatibilidade com a versão do projeto.
- Passar testes de projeto executar contra outra versão não cobre este.
- Um console limpo não pode confirmar a aparência da página. Se faltar um modelo externo, o componente renderiza silenciosamente o seu modelo integrado.

## Defeitos do Framework encontrados em um projeto

- Informe um defeito de framework no [rastreador de problemas do simai/ui-source](https://github.com/simai/ui-source/issues) com a versão afetada e uma medida. A fixação do defeito a montante evita manter uma solução permanente do projeto.
- Para uma solução temporária do projeto, registre a versão em que ele pode ser removido.

## Veja também

- Identificadores de liberação de cobertura e pinnings [Versão e registro da versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão) e [Pin uma versão](/pt-br/guide/connection/versions/).
- [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) até [Atualizar um projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto) cobre nomes antigos, `SF.deprecations`, e `sf-upgrade`.
- O [Portas e suítes de teste](/pt-br/guide/standards/ports/) cobre portas hospedeiras e kits de conformidade.
- O [Como o Framework verifica a si mesmo](/pt-br/guide/standards/framework-checks/) descreve as verificações já realizadas no framework.
