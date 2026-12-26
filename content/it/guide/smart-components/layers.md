---
title: "Finestre e pannelli"
description: "I componenti sovrapposti alla pagina condividono una pila di livelli. Come funzionano il focus, i motivi di chiusura e le richieste di conferma."
---

# Finestre e pannelli

Finestre modali, pannelli laterali, superfici a comparsa, menu, elenchi a discesa e notifiche si aprono sopra la pagina. Tutti usano la pila di livelli del core di SIMAI Framework. Vediamo come funziona la pila, come gestire il focus, come conoscere la causa di una chiusura e come chiedere conferma da una regola.

## Una pila per documento

Ogni componente sovrapposto alla pagina si registra in **un’unica pila di livelli per documento** e dichiara:

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| Campo | Significato |
|:---|:---|
| `kind` | `modal` per una finestra modale, `panel` per un pannello, `surface` per una superficie a comparsa, `toast` per una notifica |
| `locks-page` | Blocca lo scorrimento della pagina |
| `traps-focus` | Trattiene il focus all’interno del livello |

- La pila assegna i valori di z-index secondo l’ordine di apertura, usando una scala comune di token. L’ultimo livello aperto occupa la cima della pila.
- Solo il livello in cima gestisce Escape, i clic all’esterno e Tab. I livelli sottostanti li ignorano.

## Il livello conserva il contesto dell’host

Un livello visualizzato fuori dal proprio host, per esempio attraverso un portale in fondo a `body`, porta con sé:

- i valori calcolati di `lang` e `dir` dell’host;
- il tema dell’antenato più vicino che ne definisce uno;
- i valori calcolati delle variabili CSS pubbliche dichiarate dall’host.

La lingua e l’aspetto restano quelli che il livello avrebbe dentro l’host. Se dichiara `locks-page`, continua a bloccare la pagina.

## Focus

Un livello con `traps-focus`:

- sposta il focus al proprio interno quando si apre;
- mantiene Tab e Maiusc+Tab al proprio interno finché si trova in cima alla pila;
- alla chiusura, restituisce il focus all’elemento attivo prima dell’apertura. Se questo è scomparso, usa nell’ordine il nuovo livello in cima alla pila, il punto di riferimento della pagina più vicino (landmark) o `body`.

Se si chiude un livello che si trova sotto altri livelli aperti, il focus resta al suo posto.

## Chiusura con un motivo

Prima di chiudersi, il livello invia una **richiesta annullabile** `<tag>-close {reason, unsaved}`. A chiusura avvenuta emette l’evento `<tag>-closed {reason}`.

| `reason` | Causa della chiusura |
|:---|:---|
| `close` | Pulsante di chiusura del livello |
| `escape` | Tasto Escape |
| `outside` | Clic sullo sfondo o all’esterno del livello |
| `cancelled` | Azione esplicita di annullamento |
| `api` | Azione di una regola o di uno script |

- `unsaved` riflette l’impostazione omonima del livello. La pagina può specificarla o associarla alla chiave che segnala modifiche al modulo.
- `dismissible: false` disabilita `escape` e `outside`. Le azioni esplicite restano disponibili.
- In un pannello, il verbo `cancel` produce `close {reason: cancelled}`.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('Chiudere? I dati inseriti andranno persi.')) {
    event.preventDefault();
  }
});
```

## Chiedere conferma

Il passaggio `ask` apre un livello e ne attende la chiusura. La risposta ha la forma `{accepted, reason, value}`.

- `accepted` vale true solo per l’azione di conferma: il ruolo `confirm` nel piè di pagina del livello oppure un pulsante con `data-sf-action="<id>.confirm"`.
- La regola scrive la risposta nella chiave del passaggio e conserva la catena delle cause. Può quindi verificare la risposta, per esempio con `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`.

```html
<sf-modal id="ask-delete" heading="Eliminare il record?">
  <p slot="content">Il record verrà eliminato definitivamente.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">Elimina</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">Annulla</span>
    </button>
  </div>
</sf-modal>
```

## Vedi anche

- [Regole](/it/guide/smart-components/rules/): un esempio completo di `ask`.
- [Uso nella pagina](/it/guide/smart-components/page/): richieste annullabili e `data-sf-action`.
- [Accessibilità](/it/guide/smart-components/accessibility/): tasti ed effetti.
