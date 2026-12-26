---
title: "Lingua della pagina"
description: "SF.language cambia la lingua della pagina da script e aggiunge o personalizza le traduzioni dei componenti."
---

# Lingua della pagina

I componenti del Framework usano la lingua della pagina. `SF.language` la cambia da script, ad esempio tramite il [selettore della lingua](/it/smart/navigation/language/), che richiama direttamente l’API. Puoi aggiungere traduzioni per una lingua non ancora supportata o sostituire una sola etichetta. I componenti sulla pagina aggiornano automaticamente la visualizzazione.

## Sintassi

```js
SF.language.use('en');                                     // lingua dell’intera pagina
SF.language.register('sf-pager', 'it', {next: 'Avanti'});  // personalizza una singola etichetta
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| Membro | Funzione |
|:---|:---|
| `current(node)` | Lingua con regione applicata al nodo (per impostazione predefinita `<html>`). |
| `use(language)` | Sceglie la lingua dell’intera pagina, aggiorna `<html lang>` e restituisce la lingua scelta. `use(null)` ripristina la lingua del markup. |
| `register(component, language, words)` | Aggiunge o sostituisce le traduzioni di un componente in una lingua, unendole al dizionario esistente. `null` rimuove le aggiunte. |
| `registerAll(language, {componente: testi})` | Esegue la stessa operazione su più componenti. |
| `known(component)` | Lingue per cui sono state aggiunte traduzioni al componente. |
| `components()` | Componenti per cui sono state registrate aggiunte. |
| `onChange(listener)` | Chiama `listener` quando cambia la lingua o un testo. Restituisce la funzione per annullare la sottoscrizione. |
| `forget()` | Rimuove tutte le aggiunte e annulla la scelta della lingua. |

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

I primi pulsanti cambiano la lingua della pagina, il terzo assegna l’etichetta «Avanti» alla paginazione italiana. Il componente si aggiorna e il registro mostra la lingua dopo ogni modifica.

:::example {id="guide/functions/language" label="Lingua della pagina" preview=sandbox log_console=true}
:::

## Casi particolari

- Un blocco con il proprio `lang` mantiene la lingua dichiarata anche dopo `use()`.
- Un testo impostato sull’elemento stesso, ad esempio con `next-label` nella paginazione, resta invariato sia al cambio di lingua sia dopo `register`.
- Senza componente o lingua `register` genera un `TypeError`.

## Vedi anche

- [Lingua dell’interfaccia](/it/guide/size-and-type/language/) — come il componente determina lingua e testi.
- [Selettore della lingua](/it/smart/navigation/language/) — controllo pronto all’uso.
- [Testi dei componenti](/it/guide/functions/text/page-text/) — ottenere un testo nella lingua di un nodo.
