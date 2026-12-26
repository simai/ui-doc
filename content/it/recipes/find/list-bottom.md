---
title: "Controlli in fondo all’elenco"
description: "Mostra il conteggio dei record, la posizione corrente, le dimensioni della pagina e un modo per continuare con i numeri di pagina, un campo di pagina, Avanti o Mostra altro."
---

# Controlli in fondo all’elenco

In fondo all’elenco mostra il numero totale di record, la posizione corrente e il comando per proseguire. Per una tabella amministrativa usa un campo con il numero di pagina, per un catalogo numeri di pagina selezionabili e per un feed «Mostra altri».

## Esempio

Sfoglia gli ordini del negozio nell’area admin. Usa una freccia o inserisci un numero di pagina. Selezionando «20 per pagina» cambia la dimensione della pagina e ritorna alla prima pagina. Passare le visualizzazioni sopra l’elenco per confrontare i piè di pagina del catalogo e del feed.

:::example {id="recipes/list-bottom/overview" label="Ordini" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## Quando usarla

| Elenco | Piè di pagina |
|:---|:---|
| Tabella o elenco di amministrazione con un conteggio dei record noto | Una riga: «41–60 di 240 · 20 per pagina ▾ · ‹ [3] di 12 ›« utilizzando `field` |
| Catalogo o ricerca del sito | Utilizza `numbers` con collegamenti `?page=` forniti dal server che funzionano anche senza script. Mostra fino a sette posizioni o cinque sui telefoni. |
| Conteggio pagine sconosciuto | «Indietro / Avanti» con `arrows`, `count-known="false"` e `has-next` |
| Il server utilizza i cursori e non ha un’ultima pagina | «Inizio · Avanti» con `cursor` |
| Feed, messaggi o commenti | «Mostra altro» con `more`, separato dalle frecce |
| Scheda o articolo | Usa il [controllo di navigazione tra pagine](/it/smart/navigation/pager/) con «‹ 3 di 240 ›«O» Precedente / Successivo». |

## Stati

:::example {id="recipes/list-bottom/states" label="Stati a piè di pagina" preview=sandbox}
:::

## Sul telefono

Apri l’esempio alla larghezza del telefono. Il piè di pagina dell’amministratore si avvolge su due righe: «1–20 di 340» e «20 per pagina» sopra la navigazione centrata della pagina. La paginazione del catalogo si riduce a cinque posizioni, e «Mostra altro» rimane centrato.

:::example {id="recipes/list-bottom/phone" label="Elencare il piè di pagina su un telefono" preview=sandbox}
:::

## Densità

Usa la densità compatta nell’area admin con i pulsanti di dimensione 1/2 e l’ingresso e la spaziatura dei pulsanti più stretta.

:::example {id="recipes/list-bottom/density" label="Densità regolare e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Scrivi la gamma come «41–60 di 240» senza prefisso «Totale».
- Prefissare una stima con una tilde, come «circa 12.000» mostrata come «~12.000». Offrire «Mostra totale» per ottenere il numero esatto.
- Usa «20 per pagina», con opzioni di menu per 10, 20, 50 e 100.
- Spiega cosa non è riuscito: «Non è possibile caricare altri 20 messaggi», con un pulsante Riprova.

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Gamma | Testo della pagina | «41–60 di 240» in testo muto con cifre tabulari |
| Dimensione pagina | [Pulsante](/it/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"` e `menu`. Su `sf-button-select`, torna alla prima pagina. |
| Navigazione pagina | [Paginazione](/it/smart/navigation/pagination/) | Imposta `appearance` per l'elenco, con `total`, `page-size` e `current`. Un esplicito `appearance` rende disponibile solo la navigazione. Controllo dell'intervallo di posizione e delle dimensioni della pagina accanto ad esso. |
| Mostra altri | [Paginazione](/it/smart/navigation/pagination/) | `appearance="more"`, `show-more-busy` durante il caricamento e `sf-pagination-load-more` |
| Vuoto | [Stato vuoto](/it/smart/feedback/empty-state/) | `kind="nothing-found"`. Omettere il piè di pagina. |
| Disposizione del telefono | Stile pagina | Navigazione centrale sulla propria riga con `flex-basis: 100%`. |

## Accessibilità

Navigazione tastiera:

1. Dopo l’ultima riga dell’elenco, Invio apre il menu «20 per pagina». Usa le frecce e Invio per scegliere. Avanti vieni Prima, Precedente, il campo numero di pagina, Avanti e Ultimo.
2. Digitare un numero nel campo pagina e premere INVIO. Un numero non valido ripristina la pagina corrente.
3. Dopo la navigazione, tieni a fuoco il pulsante attivato. Dopo Mostra di più, sposta lo stato attivo sulla prima nuova riga.

| Elemento | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Navigazione pagina | «Pagine d’ordine» navigazione | `aria-label` |
| Numero di pagina | Pagina 5, attuale | Paginazione |
| Disabili Precedente | «Pagina precedente, non disponibile» | Paginazione |
| Dimensione | «20 per pagina, menu» | Pulsante con `menu` |

## Indicazioni pratiche

:::example {id="recipes/list-bottom/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Disattivare le frecce non disponibili alle estremità.** Tienile in posizione in modo che la riga rimanga della stessa larghezza e i bersagli tattili rimangano stabili.
- **Omettete il piè di pagina per un elenco vuoto.** Usate lo stato vuoto per spiegare cosa fare invece di mostrare «0 di 0» e frecce disabilitate.
- **Utilizzare i link per le pagine del catalogo.** I motori di ricerca e gli utenti senza script possono seguire `?page=`.

## Blocco per l’IA

```html
<!-- Ricetta «Controlli in fondo all’elenco» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Scegli appearance di sf-pagination in funzione dell’elenco: "field" per tabelle amministrative, "numbers" con collegamenti ?page= forniti dal server per i cataloghi, "arrows" con count-known="false" e has-next quando il totale è ignoto, "cursor" per la paginazione a cursore, "more" su una riga centrata per i feed.
2. Nel pannello amministrativo usa una riga con l’intervallo in testo attenuato («41–60 di 240»), un sf-button appearance="ghost" scheme="on-surface" con menu («20 per pagina») e sf-pagination all’estremità. Una appearance esplicita mostra solo i controlli di navigazione. Usa gap-1/3.
3. Sul telefono disponi intervallo e dimensione della pagina sopra i controlli di navigazione centrati con flex-basis: 100%.
4. Al cambio di dimensione torna alla prima pagina. Ai limiti dell’elenco lascia visibili i pulsanti disabilitati.
5. Se l’elenco è vuoto mostra sf-empty-state senza piè di pagina. Durante il caricamento imposta show-more-busy. In caso di errore indica il motivo e offri «Riprova».
6. Nel pannello amministrativo usa data-sf-density="compact" e size="1/2". -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 di 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="20 per pagina" icon-end="expand_more" menu='[{"id":"20","text":"20 per pagina"},{"id":"50","text":"50 per pagina"},{"id":"100","text":"100 per pagina"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="Pagine d’ordine"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Larena admin | Ordini, pagine e utenti: campo pagina o cursore |
| Siti e negozi di Larena e Bitrix | Catalogo e ricerca: linked page numbers |
| SIMAI Pro mail e chat | Lista dei messaggi: |

## Note di implementazione

La [Tabella di visualizzazione dei dati](/it/sets/view/table/) visualizza l'intervallo, le dimensioni della pagina e la navigazione in una riga di piè di pagina. Per un semplice elenco, assemblare le parti come mostrato qui. La paginazione gestisce solo la navigazione.

## Vedi anche

- [Paginazione](/it/smart/navigation/pagination/) — varianti e impostazioni
- [Documento adiacente](/it/smart/navigation/pager/) — Spostamento tra record o articoli
- [Lista di registrazione](/it/recipes/find/resource-list/) — la schermata di elenco completo
