---
title: "Modifica di un valore"
description: "Confronta il valore precedente di un campo con quello nuovo in una frase, in un elenco o in due blocchi espandibili."
---

# Modifica di un valore

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

Il componente mostra il valore precedente e quello nuovo di un campo, per esempio «Preparato → Affidato al corriere». Il valore precedente ha un colore tenue, quello nuovo è in grassetto nel colore del testo. Badge e testo barrato suggerirebbero stati, errori o rimozioni. Un valore assente è indicato con «vuoto». Usa la coppia in una cronologia, nella colonna delle modifiche di un registro, in una notifica o nella storia delle versioni.

## Esempio

:::example {id="smart-components/change/overview" label="In una frase e in elenco" preview=sandbox}
:::

## Markup

Per un singolo campo indica i valori in `before` e `after` e il nome in `label`:

```html
<p>Anna Conti ha modificato lo stato
  <sf-change label="Stato" before="Preparato" after="Affidato al corriere"></sf-change></p>
```

Per più campi modificati insieme, passa un elenco di oggetti `{label, before, after}` in `changes`: usa JSON nell’attributo o assegna direttamente la proprietà da JavaScript. I numeri vengono visualizzati come testo. Il valore `null` e la stringa vuota sono rappresentati da «vuoto».

```html
<sf-change layout="list"
  changes='[{"label":"Peso","before":"4,2 kg","after":"4,6 kg"},
            {"label":"Magazzino","before":"Milano Nord","after":"Milano Sud"}]'></sf-change>
```

Se non ci sono modifiche da mostrare, l’elemento rimane vuoto e riceve l’attributo `data-empty`.

## Varianti

### In linea

`layout` • predefinito: `inline` • [attributi](#attributi)

Con `inline` la coppia fa parte della frase. La freccia rimane unita alla prima parola del nuovo valore. I valori brevi, per esempio «4,6 kg», un numero di telefono o un nome, restano sulla stessa riga. I testi lunghi vanno a capo. Aggiungi `show-label` per anteporre il nome del campo, per esempio «Responsabile: …» in una cella o in una notifica. Omettilo se il campo è già nominato nella frase.

:::example {id="smart-components/change/inline" label="In una frase e con il nome del campo" preview=sandbox}
:::

### In elenco

`layout` • predefinito: `inline` • [attributi](#attributi)

Con `list` i campi modificati insieme compaiono in due colonne. La prima si adatta al nome più lungo; la seconda mostra le coppie di valori. Sotto i 24rem di larghezza ogni nome passa sopra la propria coppia.

:::example {id="smart-components/change/list" label="Quattro campi modificati insieme" preview=sandbox}
:::

### Testo lungo

`reveal` • predefinito: `auto` • [attributi](#attributi)

Con valori di oltre 80 caratteri, «Mostra le modifiche» apre due blocchi nella pagina, etichettati «Prima» e «Dopo». «Nascondi le modifiche» li richiude. Con `reveal="none"` la coppia resta sempre in linea.

:::example {id="smart-components/change/long" label="Blocchi espandibili e coppia in linea" preview=sandbox}
:::

## Utilizzo

### Confermare una modifica

Il componente di [conferma della modifica](/it/smart/actions/confirm-change/) usa lo stesso confronto tra il valore attuale e quello proposto. Un cambiamento in attesa di conferma ha quindi la stessa presentazione di una modifica già avvenuta nella cronologia.

:::example {id="smart-components/change-confirm/overview" label="Modifica in attesa di conferma" preview=sandbox}
:::

## Accessibilità

- La freccia è decorativa (`aria-hidden`). Il lettore di schermo annuncia la relazione fra i valori, per esempio «prima Preparato, ora Affidato al corriere».
- Nell’elenco di descrizioni (`dl`) il nome del campo è il termine e la coppia di valori è la descrizione.
- Il pulsante di apertura indica se i blocchi sono visibili con `aria-expanded` e li identifica con `aria-controls`. Le etichette sono «Prima» e «Dopo».
- Un valore assente viene letto come «vuoto».

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `before` | stringa | vuoto | — | Valore precedente. La stringa vuota viene indicata come «vuoto». Usa solo l’attributo: la proprietà nativa `element.before` è un metodo di `ChildNode`. Da script o dal blocco JSON del server usa `changes`, anche per una sola voce. Il blocco ignora il campo `before` e scrive un avviso nella console. |
| `after` | stringa | vuoto | — | Nuovo valore. La stringa vuota viene indicata come «vuoto». Usa solo l’attributo: `element.after` è un metodo nativo di `ChildNode` (C279). Da script o nel blocco `data-sf-settings` del server passa l’elenco `changes`. Il blocco ignora il campo `after` e scrive un avviso nella console. |
| `label` | stringa | vuoto | — | Nome del campo, per esempio «Stato». Compare prima della coppia solo con `show-label`. Con `layout="list"` il nome di ogni campo è il termine dell’elenco. |
| `show-label` | booleano | falso | — | Mostra il nome davanti alla coppia, per esempio «Stato: » in una cella o in una notifica. Omettilo se la frase indica già il campo. |
| `layout` | stringa | `inline` | `inline`, `list` | Con `inline` la coppia fa parte della frase e la freccia resta unita al nuovo valore. Con `list` ogni nome è affiancato dalla coppia; sotto i 24rem passa sopra i valori. |
| `reveal` | stringa | `auto` | `auto`, `none` | Con `auto` nella vista `inline` un valore di oltre 80 caratteri viene presentato nei blocchi «Prima» e «Dopo», apribili con «Mostra le modifiche». Con `none` la coppia resta in linea. |
| `changes` | elenco | `[]` | — | Modifiche dello stesso aggiornamento in formato `{label, before, after}`. Per `layout="list"` assegna la proprietà, usa il blocco JSON del server oppure serializza l’elenco nell’attributo. I numeri sono testo e i valori nulli o vuoti sono indicati come «vuoto». Nella vista `inline` senza `before` e `after` viene usata la prima modifica. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

Per gli attributi comuni usa la proprietà in camelCase, per esempio `iconStart` per `icon-start` e `templateName` per `template`. Indica `before` e `after` solo come attributi; da JavaScript assegna la proprietà `changes`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-change>`, contratto `smart.change`, versione `1.2.5` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente non ha un ruolo dedicato. Quando i testi lunghi sono compressi, Tab raggiunge «Mostra le modifiche»; Invio e la barra spaziatrice aprono o chiudono i blocchi. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/change` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-change` |

## Vedi anche

- [Data e ora](/it/smart/content/time/) — quando è avvenuta la modifica.
- [Cronologia](/it/smart/content/list-timeline/) — eventi e modifiche nel tempo.
- [Conferma della modifica](/it/smart/actions/confirm-change/) — cambiamento che deve ancora essere accettato.
