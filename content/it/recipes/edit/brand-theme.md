---
title: "Colore del marchio e tema"
description: "Lascia che il proprietario del sito scelga un colore e un tema del marchio, visualizza immediatamente le modifiche in anteprima e applicale al sito con Salva."
---

# Colore del marchio e tema

Il proprietario del sito sceglie il colore del marchio e un tema chiaro, scuro o di sistema. L’anteprima cambia subito per consentire il confronto. I visitatori vedono ancora l’aspetto precedente finché il proprietario non preme «Salva».

## Esempio

Prova la schermata Aspetto nell’amministrazione Larena. Seleziona Logo e guarda l’anteprima sull’aggiornamento corretto. Un colore chiaro diventa testo scuro. Un promemoria sotto i pulsanti spiega che il sito in diretta non è cambiato. Selezionare Salva. Abilitare l’opzione di errore del server per provare un salvataggio non riuscito.

:::example {id="recipes/brand-theme/overview" label="Aspetto del sito" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## Quando usarla

| Situazione | Cosa usare |
|:---|:---|
| Un proprietario del sito sceglie un colore e un tema di marca | Questa schermata Aspetto con un campo colore, controllo tema e anteprima |
| Cambiare rapidamente un colore nell’intestazione | Un campione di colore `variant="theme"`, senza etichetta o selettore tema |
| Un visitatore sceglie un tema e un colore personali | [Menu Impostazioni](/it/smart/navigation/settings/) con righe di tema e colore |
| Scegli un colore per una serie di etichette o grafici | Uno standard [campo colore](/it/smart/forms/color/) |

## Stati

:::example {id="recipes/brand-theme/states" label="Stati di aspetto" preview=sandbox}
:::

## Sul telefono

Apri il primo esempio alla larghezza del telefono. Il campo, il controllo del tema e i pulsanti si impilano sopra l’anteprima. Il selettore colore si apre come foglio inferiore.

## Densità

Larena amministrazione utilizza densità compatta. Una schermata di branding su un portale può utilizzare densità standard.

:::example {id="recipes/brand-theme/density" label="Densità standard e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Etichetta i controlli «Colore del marchio» e «Tema del sito». Offri Luce, Scuro e Sistema.
- Nomina i colori preimpostati, ad esempio «Blu SIMAI» e «Logo».
- Prima di salvare: «Hai modifiche non salvate. Il sito utilizza ancora il suo aspetto attuale».
- Dopo il salvataggio: «Aspetto salvato. Il sito è stato aggiornato».
- In caso di errore, spiegare ciò che i visitatori vedono: «Il sito utilizza ancora i colori precedenti. Selezionare Salva per riprovare.»

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Colore del marchio | [Campo colore](/it/smart/forms/color/) | `variant="brand"`. Fornire i colori dei prodotti in `swatches` e impostare `target` per l'anteprima in modo che il tema si aggiorna immediatamente. Utilizzare `clearable` per ripristinare il colore SIMAI. |
| Tema del sito | [Controllo segmentato](/it/smart/actions/segmented/) | Luce, buio e sistema cambiano solo l’anteprima. |
| Anteprima | Marcatura pagina | Header utilizza `--sf-brand` e `--sf-on-brand`. La copertina e i pulsanti utilizzano i colori del tema. |
| Salva | [Pulsante](/it/smart/actions/buttons/) | Utilizzare `appearance="ghost"` e `scheme="on-surface"` per ripristinare il colore SIMAI e `loading` durante il salvataggio. |
| Promemoria e risultato | Linea di stato con `role="status"` | Sotto i pulsanti |
| Errore | [Avviso](/it/smart/feedback/alert/) | `status="error"` |

## Accessibilità

Sequenza tastiera:

1. Tab al campo colore. Invio apre il picker, i tasti freccia navigano le preset e Invio seleziona. Escape chiude il picker e restituisce la messa a fuoco.
2. Il controllo tema ha un arresto scheda. Utilizzare i tasti freccia per modificare la selezione.
3. Scheda per salvare e ripristinare il colore SIMAI. Il promemoria e il risultato vengono annunciati automaticamente.

| Elemento | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Campo | «Colore del marchio, SIMAI blu» | `label` e il nome di `swatches` |
| Tema | «Tema del sito, Sistema, selezionato» | `aria-labelledby` |
| Anteprima | «Preview del sito» | `aria-label` |
| Promemoria | «Hai cambiato qualcosa..». | `role="status"` |

## Indicazioni pratiche

:::example {id="recipes/brand-theme/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Preview immediatamente e pubblicare su Save.** Mentre il proprietario prova i colori, i visitatori vedono l’aspetto esistente.
- **Mantenere l’interfaccia di amministrazione nei propri colori.** Applicare il tema all’anteprima da solo in modo che i controlli rimangano coerenti man mano che l’utente lavora.
- ** Lascia che il nucleo scelga il colore del testo sullo sfondo del marchio. ** Utilizza il testo scuro sui colori chiari e il testo bianco sui colori scuri.

## Blocco per l’IA

```html
<!-- Ricetta «Colore del marchio e tema» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per il colore del marchio usa sf-input-color variant="brand" con label, swatches contenente i colori del prodotto con nome, target="#<id-anteprima>" e clearable.
2. Usa sf-segmented con un’etichetta e le opzioni «Chiaro», «Scuro» e «Di sistema». Cambia la classe theme-dark o theme-light soltanto sull’anteprima.
3. Aggiorna subito l’anteprima. Applica i cambiamenti al sito solo con «Salva». Nel frattempo mostra «Ci sono modifiche non salvate. Il sito mantiene l’aspetto attuale» in un messaggio role="status".
4. Per l’intestazione dell’anteprima usa --sf-brand e --sf-on-brand: quest’ultimo imposta il colore del testo sullo sfondo del marchio.
5. Metti «Salva» per primo e imposta loading durante la richiesta. Per «Ripristina colore SIMAI» usa appearance="ghost" e scheme="on-surface". Distanzia i pulsanti con gap-1/3.
6. Se il salvataggio fallisce, mostra sf-alert status="error". Conserva la selezione e mantieni l’aspetto attuale del sito.
7. Applica data-sf-density="compact" al pannello amministrativo e mantieni i suoi colori. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="Colore del marchio" name="brand" value="#0b57d0" swatches="#0b57d0|SIMAI blue, #e8a33d|Logo" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="Tema del sito" name="theme" value="system" items='[{"value":"light","label":"Chiaro"},{"value":"dark","label":"Scuro"},{"value":"system","label":"Sistema predefinito"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="Salva"></sf-button>
    <sf-button text="Ripristina il colore SIMAI" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="Anteprima del sito">…</div>
</div>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Larena somministrazione | Aspetto del sito |
| simai.io portale | Organizzazione branding |

## Vedi anche

- [Campo colore](/it/smart/forms/color/) — `brand` e `theme` varianti
- [Menu Impostazioni](/it/smart/navigation/settings/) — tema visitatore e colore
- [Modulo impostazioni](/it/recipes/edit/settings-form/) — Altre impostazioni del sito
