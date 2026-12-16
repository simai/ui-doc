---
title: "Pacchetti di partner e progetti"
description: "Distribuire componenti smart con un prefisso proprio: dichiarare il pacchetto nel manifesto e collegare i componenti alle composizioni SIMAI tramite un’interfaccia con versione."
---

# Pacchetti di partner e progetti

SIMAI sviluppa componenti in SIMAI Framework e nei suoi [set di componenti](/it/sets/). Partner e progetti dei clienti possono distribuire pacchetti propri. La pagina descrive titolarità, nomi, integrazione con le composizioni SIMAI e verifiche.

## Chi può distribuire un pacchetto?

| Proprietario | Politica di rilascio dei componenti |
|:---|:---|
| SIMAI Framework | Rilascia componenti condivisi con il prefisso `sf-`. |
| Set di componenti SIMAI (`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | Distribuisce con il prefisso `sf-` i componenti delle famiglie di cui è responsabile. |
| Prodotto SIMAI, come Larena o una soluzione Bitrix | I componenti necessari al prodotto sono sviluppati in un set di componenti o in SIMAI Framework. |
| Progetto partner o cliente | Rilascia un pacchetto sotto il proprio prefisso. |

Un pacchetto riunisce componenti con lo stesso prefisso, una versione comune e un unico ciclo di rilascio. Può dipendere da SIMAI Framework e dai suoi set. I componenti SIMAI non dipendono dai pacchetti dei partner.

## Prefissi dei pacchetti

- Usa il prefisso del pacchetto su ogni tag che definisce, come in `acme-map` e `acme-route-list`.
- Scegli un prefisso diverso da `sf-`, `simai-` e da ogni parola elencata in `naming-words.json`.
- Segui le regole consuete: indica prima la famiglia e poi la variante, usa al massimo tre parole dopo il prefisso e dichiara la famiglia in `family`. Vedi [Nomi e vocabolario comune](/it/guide/smart-components/names/).
- Usa il tag del componente per dare un nome agli eventi, per esempio `acme-map-pick`.

## Il campo `package` del manifesto

Ogni manifesto di componente identifica il pacchetto a cui appartiene:

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

Un componente SIMAI può omettere `package`.

## Integrazione tramite interfaccia

Una composizione SIMAI accetta un componente di un pacchetto tramite un’interfaccia con versione, nel formato `<nome>@<versione-principale>`. Il componente può essere fornito in due modi:

- tramite **uno slot che dichiara `accepts`**, è la pagina a fornirlo;
- tramite **un ruolo che dichiara `accepts`**, lo fornisce la composizione. Il ruolo può indicare una parte e una versione principale specifiche, per esempio `"part": "acme-map@1"`.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

Un'interfaccia definita da un pacchetto include il prefisso, come in `acme-map-view@1`. Un'interfaccia pubblicata da SIMAI omette il prefisso, come in `record-view@1`. Una parte che manca dell'interfaccia richiesta o implementa una versione principale diversa viene rifiutata. Le ragioni provengono dallo stesso elenco utilizzato per gli slot, tra cui `no-interface`, `other-interface` e `major-mismatch`.

:::diagram {engine=mermaid title="Una composizione SIMAI accetta il componente del partner tramite l’interfaccia acme-map-view@1"}
flowchart LR
    subgraph pkg["Pacchetto acme-widgets con prefisso acme"]
        map["acme-map implementa acme-map-view@1"]
    end
    subgraph asm["Composizione SIMAI"]
        role["Il ruolo map accetta acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "verifica implements" --> role
    points -- "settings.points" --> role
    role -- "evento map.pick" --> chosen
:::

## Un registro con ambito locale per ogni versione principale

- Il runtime definisce i tag in un **registro degli elementi personalizzati con ambito locale** per ogni versione principale del pacchetto. Due versioni principali possono così convivere sulla stessa pagina.
- Il browser analizza il markup statico utilizzando il registro globale, quindi ogni tag ha una versione principale nel primo frame della pagina.
- Nei browser privi di registri con ambito locale, la pagina usa una sola versione principale per tag. I registri con ambito locale costituiscono un miglioramento progressivo, secondo le regole del framework per le funzionalità con supporto limitato. Vedi [Browser](/it/guide/smart-components/runtime/#browser).

Nell’ambiente di prova, Chromium 149 ha eseguito `acme-widgets` 1.2.0 e 2.0.0 sulla stessa pagina in registri distinti. Su una pagina che forniva soltanto `@2`, una composizione costruita per `@1` è stata rifiutata con `major-mismatch` e l’indicazione di entrambe le versioni.

## I pacchetti usano il runtime condiviso

Per creare un pacchetto di prodotto, per esempio `pro` di ui-pro o i componenti specifici di un progetto, usa ui-source dalla versione di SIMAI Framework fissata dal progetto. Il pacchetto viene eseguito sul runtime di quella versione. I bundle richiedono alla pagina Lit, la base degli elementi smart e il livello degli elementi tramite `SF.runtimeModule(id, abi)`.

- ui-builder mantiene i moduli di runtime condivisi fuori dal pacchetto.
- La ricevuta del pacchetto registra l'ABI, i moduli e i nomi richiesti in `framework.runtime`. Una ricevuta può essere emessa solo se la versione di destinazione ha l'ABI corrispondente e tutti i moduli e nomi richiesti.
- Quando un elemento smart ne richiede un altro, richiedilo per tag: il loader potrà definirlo dal relativo bundle. Importarne direttamente `index.js` includerebbe una seconda copia.

Per la struttura e l’ABI del runtime, vedi [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/).

## Verifiche dei pacchetti

Ai pacchetti si applicano le stesse verifiche dei componenti SIMAI, salvo il controllo dei nomi: al posto del registro `sf-`, il controllo usa il prefisso e l’elenco di nomi del pacchetto. Il manifesto deve dichiarare `package`. Vedi [Verifiche](/it/guide/smart-components/quality/).

## Vedi anche

- [Directory e manifesto del componente](/it/guide/smart-components/folder/): dove sviluppare i componenti SIMAI e come organizzare il manifesto.
- [Slot](/it/guide/smart-components/slots/) descrive `accepts` e i motivi di rifiuto.
- [Composizioni](/it/guide/smart-components/assemblies/): campi dei ruoli, tra cui `accepts` e la versione principale di `part`.
- [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/): l’istanza comune del codice degli elementi smart e la sua ABI.
