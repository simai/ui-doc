---
title: "Preferenze della vista"
description: "SF.Preferences conserva ordine, larghezza e ordinamento delle colonne o densità degli elenchi nel browser e presso l’host."
---

# Preferenze della vista

Chi modifica l’ordine o la larghezza delle colonne, l’ordinamento o la densità di un elenco vuole ritrovare la stessa vista alla riapertura. `SF.Preferences` conserva queste scelte con una procedura comune a tutti i componenti. Il valore associato a una chiave è leggibile subito, prima del primo rendering, e viene salvato nel browser. Se l’host (ad esempio Larena) gestisce le preferenze dell’utente, riceve anch’esso il valore.

## Sintassi

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // il valore oppure null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // ripristina la vista
```

| Membro | Funzione |
|:---|:---|
| `read(key)` | Legge subito il valore fornito dall’host o, se assente, la copia del browser. Restituisce `null` se la chiave non ha un valore. |
| `readMerged(...keys)` | Unisce i campi di più chiavi dalla più generale alla più specifica: `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | Salva un valore JSON nel browser e, se c’è un host, glielo invia 400 ms dopo l’ultima scrittura. Evita di riscrivere un valore identico. Restituisce `false` per una chiave non valida. |
| `remove(key)` | Rimuove il valore dal browser e dall’host e notifica `null` ai sottoscrittori. |
| `subscribe(key, listener)` | Chiama `listener(value, key)` quando un valore arriva dall’host, cambia in un’altra scheda o viene rimosso. Restituisce la funzione per annullare la sottoscrizione. |
| `preload(values)` | Carica le preferenze dell’utente fornite dall’host come `{chiave: valore}`. Le differenze sostituiscono la copia del browser e vengono comunicate ai sottoscrittori. |
| `useHost(adapter)` | Collega l’host con `{save(key, value), remove(key), load?(keys)}`. |
| `load(keys)` | Richiede all’host le chiavi che non ha ancora fornito. |
| `hosted` | Indica se è collegato un host. |
| `flush()` | Invia subito all’host le scritture in attesa. Viene eseguito automaticamente all’uscita dalla pagina. |

La chiave ha la forma `<componente>/<istanza>`, ad esempio `sf-table/orders`. Può contenere lettere, cifre e i caratteri `_ . * : -`, fino a 200 caratteri.

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

L’host di esempio conserva le impostazioni in memoria, le fornisce tramite `preload` e registra tutto ciò che riceve. I pulsanti della densità salvano la scelta: l’host la riceve dopo 400 ms. «Ripristina» la rimuove.

:::example {id="guide/functions/preferences" label="Preferenze della vista" preview=sandbox log_console=true}
:::

Puoi includere i valori dell’host nel markup della pagina, prima della prima lettura:

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## Casi particolari

- In assenza di una chiave valida non viene salvato nulla: `read` restituisce `null` e `write` restituisce `false`.
- Una scrittura locale non invoca i propri sottoscrittori.
- Se il browser impedisce l’archiviazione, ad esempio in un frame isolato, `read` restituisce solo i valori forniti dall’host. Una chiave mai caricata dall’host rimane illeggibile anche dopo `write`.

## Vedi anche

- [Vista personale](/it/guide/smart-components/view-preferences/) — preferenze conservate dai diversi componenti.
- [Regole di interazione](/it/guide/standards/interaction-rules/) — dove si conserva la vista e come ripristinarla.
