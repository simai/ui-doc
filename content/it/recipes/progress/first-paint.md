---
title: "Primo rendering della pagina"
description: "Mostra immediatamente il layout della pagina con un menu reso dal server, scheletri per liste e piastrelle e feedback di caricamento sul pulsante che ha avviato il lavoro."
---

# Primo rendering della pagina

Una pagina del pannello, della posta o della chat può aprirsi in una frazione di secondo o richiederne diversi. Mostra subito dove appariranno i contenuti senza spostare ciò che l’utente sta già leggendo. Il server restituisce il menu nel primo rendering; elenchi e schede usano segnaposto delle dimensioni finali. Se l’utente aggiorna i dati con un pulsante, è quel pulsante a indicare l’attesa.

## Esempio

Scegliere una velocità di rete per ricaricare la sezione Notizie. Il menu viene visualizzato immediatamente. I dati sostituiscono l’elenco e i segnaposto delle tessere senza spostare il layout. Aggiornare mostra i progressi sul pulsante stesso.

:::example {id="recipes/first-paint/overview" label="Novità" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## Quando usarla

| Scenario | Uso |
|:---|:---|
| La forma dei dati in entrata è nota, come righe, tessere o carte | Posizionare un segnaposto nello spazio che i dati occuperanno. |
| Il caricamento a volte richiede più di 0,3 secondi | Includere un segnaposto nella primo rendering. |
| I dati arrivano in parti | Sostituisci lo scheletro di ogni parte quando quella parte è pronta. |
| Il server visualizza il menu e l’intestazione | Mostrali nella primo rendering senza scheletri. |
| Un pulsante ha avviato l’azione | Mostra `loading` sul pulsante. |
| Una piccola area non ha una forma di contenuto prevedibile, come un’icona di file o la riga «Preparazione del file...» | Usa uno spinner etichettato. |

Evita uno spinner che riempie la pagina o la sezione. Nasconde il layout, lascia gli utenti incerti per quanto tempo attendere e consente all’intero schermo di spostarsi quando arrivano i dati.

## Stati

:::example {id="recipes/first-paint/states" label="Stati" preview=sandbox}
:::

Se il caricamento richiede più di 10 secondi, aggiungi una riga sotto lo scheletro che spiega il lavoro, come «Caricamento 12.400 record. Questo richiederà circa un minuto».

## Sul telefono

Riduci il menu in un pulsante e dai all’elenco l’intera larghezza. Tieni lo stesso scheletro. Apri l’esempio a schermo intero e seleziona una finestra del telefono.

:::example {id="recipes/first-paint/phone" label="Telefono" preview=sandbox}
:::

## Densità

In un elenco di amministratori compatto, dare righe scheletro la stessa altezza delle righe di dati e ridurre entrambi insieme.

:::example {id="recipes/first-paint/density" label="Densità" preview=sandbox}
:::

## Messaggi

- Uno scheletro trasmette il caricamento attraverso il proprio aspetto. Omettete il testo «Caricamento..».
- Per uno spinner autonomo, aggiungi una piccola etichetta nel colore del testo di supporto, ad esempio «Preparazione file ...».
- Dopo 10 secondi, fornire una linea di stato sotto lo scheletro, come ad esempio «Caricamento 12.400 record. Questo richiederà circa un minuto.»

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Menu | [Menu](/it/smart/navigation/menu/) | Server-rendered sulla primo rendering. Nessun scheletro necessario. |
| Elencare lo scheletro utilizzando lo stato di caricamento dell’elenco | [Elenco](/it/smart/content/list/) | Impostare `loading`, fornire i dati in `items`, quindi cancellare `loading`. |
| Scheletro di piastrelle con le stesse dimensioni della piastrella | [Segnaposto di caricamento](/it/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"` e `height` corrispondenti alla piastrella (`var(--sf-e1)`) |
| Pulse | [Segnaposto di caricamento](/it/smart/feedback/skeleton/) | `animation="pulse"` (predefinito) |
| Pulsante occupato | [Pulsante](/it/smart/actions/buttons/) | `loading` |
| Spinner in una piccola area | [Spinner](/it/smart/feedback/spinner/) | `size="1/2"`, `label` e testo adiacente |
| Stato vuoto ed errore | [Stato vuoto](/it/smart/feedback/empty-state/) | `kind="first-use"`, `kind="error"` |

## Accessibilità

- Segna la regione di carico come occupata e nascondi lo scheletro dai lettori di schermo.
- Quando arrivano i dati, tieni la concentrazione in posizione senza fare un annuncio.
- Un pulsante occupato annuncia che il lavoro è in corso. Uno spinner è un’area di stato etichettata.
- Arrestare l’impulso quando il sistema richiede un movimento ridotto.

## Linee guida

:::example {id="recipes/first-paint/do-dont" label="Linee guida" preview=sandbox}
:::

- **Aggancia lo scheletro ai dati.** Riserva il numero previsto di file alle loro altezze finali.
- **Render il menu sul server.** Utilizzare un segnaposto di riga solo per un menu recuperato in una richiesta separata.
- **Mostra l’attività del pulsante sul pulsante.** Evita un toast separato «Ripristino...» o uno spinner adiacente.

## Blocco per l’IA

```html
<!-- Ricetta «Primo rendering della pagina» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Genera menu e intestazione sul server per il primo rendering. Ometti il segnaposto per un menu già reso dal server.
2. Inizia con sf-list loading. Assegna items all’arrivo dei dati e poi rimuovi loading.
3. Per riquadri e schede inserisci sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" nelle posizioni definitive. Imposta aria-busy="true" sull’area e aria-hidden sul segnaposto.
4. Per il lavoro avviato da un pulsante usa sf-button loading. Riserva sf-spinner con etichetta a piccole aree dalla forma imprevedibile ed evita indicatori che coprono una pagina o una sezione intera.
5. Dopo dieci secondi aggiungi sotto il segnaposto una riga che descriva l’operazione e l’attesa prevista. -->
<sf-menu label="Sezioni di amministrazione" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="Novità"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## Dove si usa

- Sezioni, elenchi e panoramica di Larena.
- Elenco messaggi e conversazioni in SIMAI Pro mail e chat.

## Note di implementazione

Lo scheletro attuale omette lo spazio dell’icona e la seconda riga, quindi una riga di caricamento è leggermente più corta di una riga popolata.

## Vedi anche

- [Segnaposto di caricamento](/it/smart/feedback/skeleton/) e [Spinner](/it/smart/feedback/spinner/)
- [Stato vuoto](/it/recipes/progress/empty-state/)
- [Carica file con avanzamento](/it/recipes/progress/file-upload-progress/)
