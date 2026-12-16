---
title: "O que é um padrão?"
description: "Entenda o que um padrão especifica, como distinguir o padrão da documentação de componentes e como ler seu contrato em formato legível por máquina."
---

# O que é um padrão?

Este capítulo explica para que serve um padrão do Framework e apresenta o formato comum usado para escrevê-lo.

## O que é um padrão?

Um **padrão** estabelece condições que todas as implementações devem atender. Componentes, aplicativos e testes usam os mesmos requisitos para determinar se uma implementação está em conformidade.

### O que faz parte de um padrão

Os requisitos do padrão independem da implementação. Por exemplo, duas instâncias na página devem ter IDs diferentes, uma mutação deve informar a revisão e um nome antigo deve seguir o cronograma de remoção.

Documente nomes de eventos, classes CSS, larguras de coluna e outros detalhes específicos na referência do componente.

Cada padrão contém de 15 a 20 requisitos. Uma verificação do Framework impõe esse intervalo. Ultrapassá-lo indica que detalhes da implementação entraram no padrão.

### Como distinguir um padrão dos demais documentos

1. **Um padrão publicado é imutável.** Qualquer correção gera uma nova versão. Os bytes exatos da edição anterior continuam disponíveis.
2. **Quem usa o padrão fixa sua versão por hash.** Registre a versão e o hash SHA-256 dos bytes exatos. Apenas o endereço não é suficiente.
3. **Um padrão tem duas representações.** A documentação apresenta o padrão para quem o lê. Programas consomem um arquivo JSON no formato `standard-contract`. O site publica esses arquivos em `/ai/standards/<id>/<version>/standard.json`. Se as cópias divergirem, prevalece a fonte do Framework em `contracts/standards/`.

### Quem demonstra a conformidade?

Cada componente ou aplicativo demonstra sua própria conformidade através de testes ou uma conta explícita de como ele atende a cada requisito. O padrão define o que verificar.

### Veja também

- O [Formato Standard Contract](#formato-standard-contract) descreve o formato compartilhado por todos os padrões.
- O [Mapa dos padrões](/pt-br/guide/standards/map/) lista os padrões de framework.
- O [Mudar o ciclo de vida e a compatibilidade](/pt-br/guide/connection/change-lifecycle/) explica como o framework retira nomes antigos.

## Formato Standard Contract

**Contrato Standard** (`standard-contract`) é o formato para cada padrão de framework. Um único validador pode ler qualquer padrão e verificar os seus campos, requisitos e dependências de forma consistente.

O projeto AI First mantém este formato. O SIMAI Framework mantém uma cópia pinneada do seu esquema (`contracts/standards/standard-contract-1.0.schema.json`) e registra a revisão da fonte e o hash. Seu validador pode, portanto, executar independentemente do repositório externo. O site de documentação publica o [mesmo esquema](/ai/standards/standard-contract/1.0.0/standard.schema.json).

### Estrutura comum

Um padrão é armazenado em um arquivo de envelope com os seguintes campos obrigatórios:

| Campo | Conteúdo |
|:---|:---|
| `format`, `formatVersion` | O nome do formato, sempre `standard-contract`, e sua versão |
| `id` | Identificador, como o `simai.composite-component` |
| `version` | Versão padrão completa no formulário `<major>.<minor>.<patch>` |
| `title` | Título padrão |
| `appliesTo` | Tipos aplicáveis, como `simai.framework.component` ou `simai.framework.composite-component` |
| `requirements` | Lista de requisitos |

Os campos opcionais incluem:

- `extends`, `uses` e `references` para [relações entre padrões](#relações-entre-os-padrões).
- `specification` para uma referência ao esquema de formato.
- `extensions` para detalhes de propriedade e publicação.

O caminho deve corresponder ao identificador e à versão: `contracts/standards/<id>/<version>/standard.json`.

### Requisitos e níveis

Cada requisito tem um identificador, nível, texto e método de verificação. Por exemplo:

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Every mutation carries the revision the client last saw…",
  "verification": "manual"
}
```

A frase normativa em inglês indica que toda mutação deve incluir a última revisão conhecida pelo cliente.

Níveis de requisitos:

| Nível | Significado | Efeito |
|:---|:---|:---|
| `must` | Necessário | Um componente que viola este requisito não se conforma. |
| `should` | Recomendado | Um componente pode desviar-se se sua documentação registrar o motivo. |
| `may` | Opcional | Uma implementação é livre para fornecer a capacidade. |

Métodos de verificação:

- O `manual` requer que o autor identifique como a implementação atende ao requisito.
- O `equals` é uma verificação de máquina: o nome `property` deve ser igual ao `value`. Este método aplica-se apenas aos requisitos obrigatórios.

O campo `guidance` aponta para o código que aplica o requisito, por exemplo, o. Framework: mantido por testes/mudança- ciclo de vida.contract.test.mjs.

### Relações entre os padrões

| Relação | Significado | Obrigações |
|:---|:---|:---|
| `extends` | Herança | Todos os requisitos dos pais se aplicam. Uma criança não pode anulá-los nem repeti-los. |
| `uses` | Dependência de um contrato, como esquema, política ou gramática | Os bytes são pinneados. Os requisitos não são herdados. |
| `references` | Material de referência | Nenhum |

Regras de referência:

- Uma referência `extends` deve incluir um caminho e hash SHA-256.
- Os caminhos são opcionais em `uses` e `references`. Se um caminho local estiver presente, o seu hash é necessário.

### Fixação por hash

**Um consumidor pins uma cópia local do padrão por caminho e hash SHA-256.** Um URL só deixa a referência normativa incompleta porque os bytes servidos nesse endereço podem mudar.

O SIMAI Framework adiciona três regras:

1. **Pin padrão atual congelado cópias.** As dependências residem em `contracts/standards/pinned/`. A fixação de um esquema de trabalho permitiria que a próxima edição invalide um padrão publicado.
2. **A versão fixada deve corresponder ao arquivo .** Schemas declara `x-simai-version`, e lockfiles declaram `version`. A validação rejeita um pin que associaria um número de versão com dois arquivos diferentes.
3. **O arquivo preserva bytes publicados.** Uma edição substituída permanece no `contracts/standards/history/<id>/<version>/standard.json` para que os consumidores existentes possam continuar a usar seus pinos.

A alteração dos bytes pinneados de uma dependência requer uma nova versão padrão mesmo que os próprios requisitos não sejam alterados.

### Como validar o formato

O `tests/standards.contract.test.mjs` é executado como parte do [verificações do mantenedor](/pt-br/guide/standards/framework-checks/#verificações-do-mantenedor). Para cada envelope, ele verifica que:

- O envelope corresponde ao esquema fixada e não contém campos adicionais.
- O seu caminho corresponde ao seu identificador e versão.
- Os IDs de requisitos são únicos e os níveis são válidos.
- O padrão contém 15 a 20 requisitos.
- Cada arquivo fixada hash.
- Uma criança aplica-se apenas aos tipos cobertos pelo pai e não repete os requisitos herdados.
- Os arquivos de pins padrões atuais apenas do `pinned/`, e o arquivo preserva versões publicadas.
- A origem da cópia do esquema é gravada.

### Veja também

- O [O que é um padrão?](#o-que-é-um-padrão) define um padrão de framework.
- O [Mapa dos padrões](/pt-br/guide/standards/map/) lista os padrões escritos neste formato.
- O [Verificações do mantenedor](/pt-br/guide/standards/framework-checks/#verificações-do-mantenedor) descreve as verificações que incluem validação de formato.
