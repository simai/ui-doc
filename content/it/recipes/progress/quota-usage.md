---
title: "Quota del piano"
description: "Mostra i limiti di archiviazione, sito e utente su una scheda piano, in una riga di impostazioni o nel menu utente o in una cella di tabella."
---

# Quota del piano

Un piano può comprendere cinque siti, dieci gigabyte o venti utenti. Mostra la quota utilizzata, quella disponibile e cosa fare quando si avvicina il limite. Una quota descrive un valore misurato e non il completamento di un’attività: usa quindi un indicatore `meter`.

## Esempio

Spostare il cursore di archiviazione utilizzato. A 80% la barra e il numero passare a avviso, e al 95% passano a errore. La riga sotto la scheda mostra quanto spazio rimane. Vedere la scheda JavaScript per il codice.

:::example {id="recipes/quota-usage/overview" label="Piano aziendale" preview=sandbox}
:::

## Quando usarla

| Scenario | Uso |
|:---|:---|
| Utilizzo su un piano o una pagina di archiviazione | Scheda con `sf-progress-bar meter text-position="top"` e una linea sotto la barra che mostra le unità |
| Utilizzo in una riga di impostazioni, menu utente, riga di elenco o cella di tabella | In linea: `sf-progress-bar meter inline` |
| Limite basato sul conteggio, come «3 di 5 siti» | Usa una barra e mostra «3 di 5» accanto ad essa. |
| Nessun limite | Mostra solo il valore, ad esempio «12 siti · illimitato». |
| Il progresso aumenta automaticamente man mano che il lavoro procede | [Operazione di lunga durata](/it/recipes/progress/long-job/) |
| Livello o valutazione, come «4 di 5» | [Scala di avanzamento segmentata](/it/components/feedback/progress-scale/) invece di una barra |

## Uso in linea

In una riga di impostazioni, menu utente o tabella, mettere il contatore alla fine della riga (`inline`). La traccia è larga 64 px e spessa 4 px, con "72%" sempre visibile prima di esso. Il numero si trova al di fuori della larghezza della pista in modo che le barre si allineano in una colonna. A una soglia, sia il numero che la barra prendono il colore dello stato. Mettere il nome e le unità all'inizio. In spazi ristretti, ridurre il nome e preservare la larghezza.

:::example {id="recipes/quota-usage/rows" label="Impostazioni della riga, menu utente e tabella siti" preview=sandbox}
:::

## Messaggi

| Posizione | Uso | Evitare |
|:---|:---|:---|
| Percentuale | «72 %» con uno spazio non di rottura | «72%» |
| Unità | «7,4 di 10 GB» o «3 di 5» sotto la barra o nella riga | Solo il 74% |
| Vicino al limite | Mostra cosa rimane: «1.4 GB gratis» | «Attenzione!» o «Limito quasi superato» |
| Limite raggiunto | Spiega cosa smette di funzionare: «Conservazione completa: i nuovi file non possono essere salvati». | «Errore di citazione» |
| Pulsante | «Aumentare lo stoccaggio» o «Cambia piano» | «Acquista» o «Impara di più» |

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Utilizzo su una carta | [Barra di avanzamento](/it/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label` e `value-text` con unità |
| Uso in linea | [Barra di avanzamento](/it/smart/feedback/progress-bar/) | `meter`, `inline`. Impostare la larghezza della traccia con `--sf-progress-bar-track-size`. |
| Soglie | [Barra di avanzamento](/it/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| Riga menu | [Voce di elenco](/it/smart/content/list-item/) | Bar nello slot `trailing` |
| Tabella | [Tabelle](/it/utilities/tables/) | `table` classe |
| Pulsante di azione piano | [Pulsante](/it/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## Accessibilità

- `meter` espone un ruolo del metro per una frazione di limite.
- Utilizzare `value-text` come «74%, 7,4 di 10 GB» in modo da lettori di schermo annunciare sia la percentuale e le unità. Dare alla barra un `label`. In una tabella, identificare il sito e colonna.
- Visualizzare sempre il numero e aggiungere testo come «1,4 GB disponibili» o «Spazio esaurito» sotto la barra.
- Tenere il contatore fuori dall’ordine di messa a fuoco. Evitare di annunciare ogni cambiamento.

## Linee guida

- **Le coppie con percentuali.** Aggiungi «7,4 su 10 GB» in modo che gli utenti possano interpretare «74%».
- ** Imposta le soglie sulla pagina e lascia che la barra applichi i colori di stato.** Usa `warning-at` e `error-at` per valutare l'utilizzo.
- ** Non utilizzare la barra per piani illimitati.** Un contatore che mostra lo 0% travisa l’utilizzo.

## Blocco per l’IA

```html
<!-- Ricetta «Quota del piano» di SIMAI Framework.
Regole:
1. Per il consumo rispetto a un limite usa sf-progress-bar meter con ruolo meter. Imposta value sulla percentuale, label sul nome e value-text su un testo come «74%, 7,4 di 10 GB».
2. Imposta warning-at="80" e error-at="95" e lascia che il componente scelga i colori di stato.
3. In una scheda usa text-position="top" e mostra le quantità sotto la barra, ad esempio «7,4 di 10 GB · 2,6 GB disponibili».
4. In una riga di impostazioni, nel menu utente (sf-list-item slot="trailing") o in una cella usa inline con una traccia 64 × 4 e il valore numerico prima della barra. Ometti text-position.
5. Per piani senza limiti indica la quantità in parole e ometti la barra. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="Stoccaggio" value-text="74%, 7,4 su 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>Stoccaggio</span><span class="text-1/2 color-on-surface-variant">7.4 di 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="Stoccaggio" value-text="74%, 7,4 su 10 GB"></sf-progress-bar>
</div>
```

## Vedi anche

- [Barra di avanzamento](/it/smart/feedback/progress-bar/) per le varianti a barre.
- [Operazione di lunga durata](/it/recipes/progress/long-job/) per il progresso che avanza man mano che il lavoro procede.
