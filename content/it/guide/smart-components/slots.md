---
title: "Slot"
description: "Inserire contenuto in un componente smart con slot semplici, slot che sostituiscono un’impostazione, slot con requisiti di interfaccia e slot ripetuti per record."
---

# Slot

Uno slot è un punto del componente in cui la pagina inserisce testo, pulsanti, un intero blocco o una parte con una determinata interfaccia. Sia le parti sia le composizioni possono dichiarare slot. La pagina conserva la proprietà del contenuto inserito.

## Dichiarazione

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="Modifica record">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">Annulla</button>
  </div>
</sf-modal>
```

| Campo | Significato |
|:---|:---|
| `default` | Riceve contenuti senza un attributo `slot`. |
| `replaces` | Il contenuto dello slot ha la precedenza sul testo dell’impostazione indicata. |
| `accepts` | Specifica l'interfaccia che una parte deve implementare per riempire lo slot. |
| `each` | Ripete lo slot per ogni record. |
| `bind` | Dichiara le associazioni della parte inserita, come per un ruolo. |

## Slot semplici

- Il componente **sposta i nodi esistenti** nella posizione prevista. Identità dei nodi, stato e gestori degli eventi collegati dalla pagina restano intatti perché il componente non li copia né li ricostruisce da una stringa HTML.
- Gli eventi che provengono dai contenuti degli slot appartengono alla pagina. Non attivano le regole del componente.
- Per richiedere un’operazione alla composizione, il contenuto di uno slot semplice invoca un’azione pubblica con `data-sf-action="<id-host>.<azione>"`. Le regole della composizione sono interne.

## Slot che accettano una parte

> **Supporto a runtime.** Lo standard definisce questi slot. Il runtime delle composizioni non associa ancora le parti inserite negli slot con `accepts` o `each` e non restituisce i motivi di rifiuto `needs-template` e `unknown-slot`.

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **Interfaccia richiesta.** Imposta `accepts` su `<nome>@<versione-principale>`. Il valore identifica un tratto condiviso o una directory di interfaccia con la stessa struttura.
- **Contenuto ammesso.** Nel manifesto del contenuto, `"implements"` deve includere l’interfaccia con la stessa versione principale. Il manifesto deve dichiarare anche tutte le impostazioni, gli eventi e i relativi campi del payload richiesti dall’interfaccia, con i tipi corrispondenti.
- **Nomi degli eventi.** L'interfaccia determina il nome, `sf-<interface>-<verb>`, indipendentemente dal tag dell'elemento inserito.
- **Momento della verifica.** Prima di verificare l’elemento personalizzato inserito, la composizione attende che venga definito. Il tempo massimo predefinito è di 1,5 secondi.
- **Associazioni.** Uno slot con `accepts` usa `bind` come un ruolo. La parte inserita assume il ruolo `<slot>` e le regole ascoltano `<slot>.<evento>`.
- **Interfaccia su un ruolo.** Un ruolo può dichiarare lo stesso requisito con `"accepts": "<nome>@<versione-principale>"`. Un componente di un partner entra in una composizione SIMAI tramite uno slot o un ruolo che accetta la sua interfaccia. Vedi [Pacchetti di partner e progetti](/it/guide/smart-components/packages/).

## Contenuto rifiutato

Per gli slot con `accepts` o `each`, lo standard definisce i motivi di rifiuto elencati sotto. Il runtime attuale non li emette.

Secondo lo standard, se un contenuto non supera la verifica dell’interfaccia o indica uno slot non dichiarato:

- la composizione omette il posizionamento e l’associazione;
- il contenuto resta nascosto nell’host con l’attributo `data-sf-refused="<motivo>"`;
- il registro riporta lo slot, il tag e il motivo.

| Motivo | Significato |
|:---|:---|
| `no-interface` | Il manifesto non ha alcuna dichiarazione `implements`. |
| `other-interface` | La parte implementa un'interfaccia diversa. |
| `major-mismatch` | La versione principale dell'interfaccia è diversa. |
| `missing-setting` | Manca un'impostazione dell'interfaccia richiesta. |
| `missing-event` | Manca un evento di interfaccia richiesto. |
| `carries-mismatch` | Un campo del payload di un evento ha un tipo diverso da quello richiesto. |
| `not-defined` | L'elemento non è stato definito prima del timeout. |
| `needs-template` | Uno slot per record ha ricevuto qualcosa di diverso da un `<template>`. |
| `unknown-slot` | Il componente non dichiara uno slot con quel nome. |

## Uno slot per ogni record

> **Supporto a runtime.** Lo standard definisce gli slot per record. Il runtime delle composizioni non associa ancora le parti inserite negli slot con `accepts` o `each` e non restituisce `needs-template` e `unknown-slot`.

Un nodo DOM può occupare una sola riga per volta. Uno slot per record crea quindi un’istanza del template per ogni record.

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

L’esempio usa i tag illustrativi `sf-record-list` e `sf-row-tools`, entrambi assenti dalla distribuzione.

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- Uno slot con `"each": "<list key>"` accetta un singolo `<template>`. Lo standard specifica `needs-template` per altri contenuti.
- La composizione crea un’istanza del template per ogni record e vi applica le associazioni `bind` dello slot, per esempio `"settings.record-id": "entry.id"`.
- Le istanze sono identificate dall’ID del record e vengono conservate al successivo rendering.
- Le associazioni riguardano solo l’interfaccia dichiarata. Le istanze non ereditano i gestori di eventi collegati dalla pagina.
- La parte in ogni istanza assume il ruolo `<slot>[<record ID>]`.
- Uno slot con `each` e nessun `accepts` ripete semplicemente il contenuto fornito.

## Vedi anche

- [Composizioni](/it/guide/smart-components/assemblies/): ruoli e associazioni su cui si basano gli slot.
- [Studio](/it/guide/smart-components/studio/) mostra gli slot nell'albero delle parti.
- [Verifiche](/it/guide/smart-components/quality/): controlli di validità degli slot.
