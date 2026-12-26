---
title: "Il modello dei componenti"
description: "L’interfaccia in quattro parti dei componenti smart: tipi, valori correnti, predefiniti e controllati, eventi, azioni, esiti, effetti collaterali e versioni."
---

# Il modello dei componenti

La pagina, la composizione genitore e Studio accedono al componente attraverso la sua interfaccia. Una parte e una composizione espongono lo stesso tipo di interfaccia.

## Termini

| Termine | Etichetta in Studio | Significato |
|:---|:---|:---|
| Componente | Componente | Un tag `sf-…` con interfaccia, markup, comportamento, aspetto, esempi e stringhe localizzate |
| Parte | Parte | Un componente senza parti proprie |
| Composizione | Composizione | Componente composto da parti, con un bus distinto per ogni istanza |
| Parte di una composizione | Parte | Componente assegnato a un ruolo nella composizione |
| Ruolo | — | Posizione con un nome, che definisce ciò che la parte deve saper fare |
| Interfaccia | Interfaccia | Impostazioni, valori, eventi e azioni del componente |
| Impostazione | Impostazione | Un input fornito attraverso un attributo o una proprietà |
| Valore | Valore | Stato mantenuto ed esposto dal componente, per esempio `checked` o `selected` |
| Evento | Evento | Qualcosa che il componente segnala, come `open` o `saved` |
| Azione | Azione | Un'operazione che il componente esegue su richiesta, come `refresh` o `open {id}` |
| Bus | Bus | Dati e regole di una singola istanza della composizione |
| Chiave dei dati | Dati | Valore del bus identificato da un nome, con un tipo e un solo proprietario |
| Associazione | Associazione | Collegamento tra un’impostazione o un valore della parte e una chiave dei dati |
| Connettore | Connettore | Associazione offerta dalla parte stessa |
| Regola | Regola | Passaggi da eseguire al verificarsi di un evento, se la condizione è soddisfatta |
| Ciclo | Ciclo | Un evento e tutte le regole che attiva |
| Template | Template | File di markup. Un componente può avere più template. |
| Layout | Layout | Template della composizione che dispone le sue parti |
| Manifesto | Descrizione | Contratto del componente leggibile dalle macchine, in `component.json` |
| Esempio | Esempio | Un insieme di impostazioni con nome e un risultato atteso |
| Chiave derivata | — | Chiave calcolata da altre chiavi, senza un soggetto che vi scriva |
| Ambito dell’istanza | — | Tutto ciò che un’istanza avvia e il cui ciclo di vita termina con l’istanza |
| Impronta del contratto | — | Hash dell’interfaccia del componente, confrontato al caricamento |
| Pacchetto | — | Componenti rilasciati insieme sotto un prefisso condiviso |

## Le quattro parti dell’interfaccia

| Parte | Direzione | Funzione | Sull’elemento |
|:---|:---|:---|:---|
| `settings` | Ingresso | Valori forniti dall’esterno | Attributi e proprietà |
| `values` | Uscita | Stato mantenuto ed esposto dal componente | Proprietà di sola lettura ed evento `change` |
| `events` | Uscita | Fatti segnalati dal componente | Eventi DOM dichiarati come verbi nel manifesto |
| `actions` | Ingresso | Operazioni eseguite su richiesta | Metodi generati, invocabili dalle regole di una composizione |

Ad esempio, l'interfaccia `sf-switch` include:

| Parte | Cosa fornisce l'interruttore |
|:---|:---|
| Impostazioni | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| Valori | `checked` e `effective-checked`, lo stato che l'utente vede dopo che l'ereditarietà è stata risolta |
| Eventi | `change` |
| Azioni | Nessuna azione specifica. Il codice esterno può scrivere in `checked` come in un’impostazione. |
| Famiglia, nome, tastiera e variabile CSS | `family: switch`. Il nome accessibile deriva da `label` o `aria-label`. `Space` attiva `checked`. La variabile CSS è `--sf-switch-checked-background-color`. |

- Passa le impostazioni di tipo `list` e `object` soltanto come proprietà. Le altre impostazioni hanno un attributo e una proprietà camelCase corrispondente.
- Un valore modificabile dall'utente come `checked` o `value` può anche essere scritto dall'esterno come un'impostazione con lo stesso nome. Dichiaralo una volta in `values`.
- **Dichiarare gli eventi come verbi**, come `open`, `saved` o `change`. La build deriva il nome DOM `<tag>-<verb>`. Vedere [Nomi degli eventi](/it/guide/smart-components/page/#nomi-degli-eventi).
- Una composizione (`"kind": "assembly"`) aggiunge `keys`, `roles`, `layouts` e `rules`. Vedi [Composizioni](/it/guide/smart-components/assemblies/).

## Interfaccia di base

Gli elementi condividono l’interfaccia di base. Lo standard la dichiara una volta sola: i manifesti dei componenti possono ometterla.

| Parte | Nomi |
|:---|:---|
| Impostazioni | `template` seleziona il modello di rendering. Altre impostazioni sono `root-class` e `root-style`. |
| Azioni | `focus`, `blur`, `connect-port {port}` (alias `setHostPort`) |
| Valori | `shown` indica che l’elemento è visibile in un contenitore aperto. `started` indica che la composizione lo ha avviato. |
| Eventi | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

L'interfaccia di base possiede eventi di rendering del ciclo di vita. Un componente non li duplica con nomi come `modal:ready` o `modal:update`. I nomi dei componenti devono essere distinti dai nomi dell'interfaccia di base per evitare collisioni con azioni generate.

## Tipi

| Tipo | Cosa immagazzina |
|:---|:---|
| `string` | Una stringa |
| `enum` | Uno degli `values` dichiarati |
| `boolean` | Vero o falso |
| `number` | Un numero. Può dichiarare `"integer": true`, `min`, `max` e `step`. |
| `list` | Un elenco. Può descrivere i campi di record con `"of": {"<field>": "<type>"}`. |
| `object` | Un oggetto |
| `state` | Uno dei [sette stati dei dati](/it/guide/smart-components/data/) |
| `id` | Una stringa o intero. Comparato come una stringa e restituito nel suo tipo originale. |
| `icon` | Nome di un’icona, verificato nel font delle icone |
| `date` | Una stringa di data ISO 8601 |

Due opzioni si applicano a qualsiasi tipo:

- `"optional": true` tratta **non impostato** come uno stato distinto, diverso da una stringa vuota o `false`. Un attributo booleano ha tre forme: assente, presente o esplicitamente impostato su `"false"`.
- `"nullable": true` ammette `null`, per esempio per rappresentare un numero assente o un limite non definito.

Un campo payload evento o un parametro di azione può anche utilizzare `enum` con un elenco di `values`.

## Valore predefinito, corrente ed effettivo

Un valore modificabile dall'utente ha due stati:

- Il **valore predefinito** deriva da un attributo. Il ripristino del modulo lo ripristina.
- Il **valore corrente** è una proprietà.

Il manifesto dichiara `"default-from": "<attribute>"`. L'attributo rispecchia il valore corrente solo quando `"reflect": true` è impostato.

Se un valore facoltativo non è impostato, lo stato visualizzato può differire da quello memorizzato. Il componente dichiara allora un valore `effective-<nome>` per lo stato visualizzato. Ad esempio, `effective-checked` di un interruttore espone la posizione ereditata finché non viene impostato un valore proprio.

## Valori controllati

Un valore può dichiarare `"controlled": true`. Quando un utente tenta di modificarlo, il componente invia una richiesta `change` con il valore desiderato. Viene visualizzato il nuovo valore solo dopo che l'impostazione è stata scritta. L'ordinamento della tabella funziona in questo modo: l'utente fa clic su un'intestazione di colonna e l'host cambia l'ordine di ordinamento.

## Azioni ed esiti

- Passa i parametri `with` in **un unico oggetto**, nell’ordine dichiarato. È possibile passarli anche per posizione.
- Un'azione restituisce un **risultato**: `applied` o `refused {reason}`. Un'azione che attende l'host restituisce la risposta dell'host: `applied`, `conflict`, `refused` o `unavailable`. Il metodo generato restituisce il risultato. L'interfaccia non supporta la catenazione del metodo.
- Un'azione può dichiarare `"emits": "<event>"`. Rappresenta quindi un equivalente programmatico di una richiesta dell'utente e invia l'evento esattamente una volta.
- La pagina legge i valori tramite proprietà. Metodi di lettura come `getModalRoot`, `getSlotHtml` e `getInputElement` esulano dall’interfaccia.
- Per un valore scrivibile come impostazione, ometti l'azione `set-<name>`. La build del componente lo genera se una regola lo richiede.
- **Esito `cancelled`.** Un’azione in attesa può restituire `cancelled` se l’utente la interrompe, una nuova esecuzione la sostituisce o l’istanza viene rimossa dalla pagina. L’annullamento salta il ramo alternativo perché è stato l’utente o la pagina a porre fine all’operazione.
- Con `concurrency`, `timeout` e `retry`, un’azione dichiara come gestire le chiamate sovrapposte. Le regole usano gli stessi campi. Vedi [Esecuzioni concorrenti](/it/guide/smart-components/rules/#esecuzioni-concorrenti).

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## Effetti collaterali

In `side-effects`, dichiarare ogni effetto che il componente ha al di fuori del proprio elemento, ad esempio `"side-effects": ["locks-page", "portal"]`.

| Effetto | Significato |
|:---|:---|
| `locks-page` | Impedisce alla pagina di scorrere |
| `portal` | Sposta il contenuto reso alla fine di `body` |
| `network` | Effettua le proprie richieste di rete |

La verifica segnala gli effetti non dichiarati. Un componente privo di `network` riceve il contenuto tramite una parte sorgente o la porta dell’host.

## Versione dell’interfaccia

Il campo obbligatorio `version` segue il versionamento semantico dell’interfaccia del componente, indipendentemente dalla versione di SIMAI Framework. Il tag conserva lo stesso nome tra le versioni.

| Modifica dell’interfaccia | Impatto sulla versione |
|:---|:---|
| Rimuovere, modificare o rinominare un’impostazione, un valore, un evento, un campo del payload, un’azione o un parametro | Versione principale |
| Aggiungi un membro | Versione minore |
| Modificare stringhe localizzate, esempi o valori predefiniti | Esclusi dall'impronta digitale dell'interfaccia |

La build calcola l’impronta dell’interfaccia e la confronta con il rilascio precedente. Vedi [Impronta del contratto](/it/guide/smart-components/folder/#impronta-del-contratto).

## Vedi anche

- [Uso nella pagina](/it/guide/smart-components/page/): l’interfaccia in HTML e JavaScript.
- [Directory e manifesto del componente](/it/guide/smart-components/folder/): dove dichiarare l’interfaccia.
- [Confronto con il modello precedente](/it/guide/smart-components/comparison/) mappa le proprietà e i metodi dei componenti precedenti all'interfaccia corrente.
