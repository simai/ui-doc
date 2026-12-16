---
title: "Moduli: sfondo e gruppi di campi"
description: "Dove collocare un modulo, quale tipo di campo usare e come raggruppare i campi, affiancarli e dimensionarli."
---

# Moduli: sfondo e gruppi di campi

Un modulo non ha uno sfondo proprio. Si colloca direttamente sulla pagina, in una scheda o in un pannello a scomparsa. I campi hanno un bordo. Lo spazio e i titoli separano i gruppi. Il modulo qui sotto illustra queste regole.

## Esempio

:::example {id="guide/colour/forms/page" label="Un modulo breve sulla pagina"}
:::

Osserva la disposizione degli elementi:

- Il modulo si trova direttamente sotto il titolo della pagina, senza una scheda o uno sfondo proprio ([dove collocare il modulo](#dove-collocare-il-modulo)).
- Tutti i campi hanno un bordo ([quale campo usare](#quale-campo-usare)).
- Tra i campi c’è poco spazio, prima dei pulsanti ce n’è di più. Il gruppo è uno solo e non richiede un titolo ([spaziatura e gruppi](#spaziatura-e-gruppi)).
- Il codice è più breve del nome, quindi anche il suo campo è più corto ([righe e larghezza](#righe-e-larghezza)).

## Dove collocare il modulo

Per un’operazione semplice, come creare un progetto, accedere o inviare una richiesta, il modulo può stare direttamente sulla pagina, come nell’esempio. Una scheda aggiungerebbe un bordo senza separare contenuti distinti.

In una pagina di impostazioni, ogni sezione si modifica indipendentemente dalle altre e ha una scheda con un titolo. Un unico gruppo di pulsanti serve l’intero modulo e si trova sotto l’ultima scheda.

:::example {id="guide/colour/forms/cards" label="Impostazioni con una scheda per sezione"}
:::

Un pannello a scomparsa o una finestra delimitano già il modulo. Al loro interno usa i titoli per distinguere i gruppi. Puoi anche inserire una linea tra un gruppo e l’altro.

:::example {id="guide/colour/forms/panel" label="Modulo in un pannello a scomparsa"}
:::

Su una superficie grigia, come una barra laterale o uno sfondo secondario, inserisci il modulo in una scheda. La guida agli [sfondi](/it/guide/colour/surfaces/) descrive le superfici disponibili.

:::example {id="guide/colour/forms/do-place" label="Dove collocare un modulo"}
:::

## Quale campo usare

Il campo con bordo è la scelta predefinita in qualsiasi modulo e su qualsiasi superficie. Il contorno rimane visibile su sfondi bianchi, grigi e colorati.

Riserva i campi con riempimento (`appearance="filled"`) alla ricerca e ai filtri sopra una tabella o un elenco. Usali solo su una superficie bianca, come una pagina, una scheda o un pannello a comparsa. Su un’area grigia, un riquadro grigio o uno sfondo colorato il riempimento si confonde con la superficie.

:::example {id="guide/colour/forms/filter" label="Filtri sopra una tabella"}
:::

Usa lo stesso aspetto per tutti i campi di un modulo.

:::example {id="guide/colour/forms/do-field" label="Aspetto dei campi"}
:::

## Spaziatura e gruppi

| Elementi da separare | Spaziatura |
|:---|:---|
| Campi dello stesso gruppo | `--sf-space-1` (`gap-1`) |
| Opzioni della stessa domanda | `--sf-space-1/2` (`gap-1/2`) |
| Titolo del gruppo e primo campo | `--sf-space-1` |
| Due gruppi, oppure l’ultimo gruppo e i pulsanti | `--sf-space-3` (`gap-3`) |
| Schede delle sezioni | `--sf-space-3` (`gap-3`) |

Le distanze usano i token e si riducono automaticamente con la [densità compatta](/it/guide/size-and-type/density/). Assegna un titolo a ogni gruppo quando ce n’è più di uno. Lascia i gruppi senza bordo. Per una domanda composta da più controlli, come pulsanti di opzione, caselle di controllo o parti di una data o di un indirizzo, usa un `fieldset` senza bordo e scrivi la domanda nella sua `legend`. Aggiungi una linea tra i gruppi solo se hanno un titolo e si trovano nello stesso pannello a scomparsa, nella stessa finestra o nella stessa scheda.

:::example {id="guide/colour/forms/do-groups" label="Come raggruppare i campi"}
:::

## Righe e larghezza

Affianca solo campi che compongono la stessa risposta, come cognome e nome, città e CAP o data di inizio e di fine. La larghezza del campo suggerisce la lunghezza della risposta. Usa un campo corto per CAP e codici (`w-e6`, 8rem), uno medio per numeri di telefono e date (`w-f6`, 16rem) e l’intera colonna per nomi, email e indirizzi. La colonna del modulo arriva al massimo a `max-w-h0` (40rem). Imposta la larghezza sull’elemento che contiene il campo: `<div class="w-e6"><sf-input …></sf-input></div>`. Posiziona le etichette sopra i campi: lo sguardo segue un’unica linea e le etichette mantengono la posizione anche sul telefono.

:::example {id="guide/colour/forms/widths" label="Righe e larghezza dei campi"}
:::

:::example {id="guide/colour/forms/do-widths" label="Come affiancare i campi"}
:::

Sul telefono il modulo occupa una sola colonna. I campi affiancati si dispongono uno sotto l’altro, le etichette restano sopra i campi, le schede mantengono i margini interni e i pulsanti restano in fondo al modulo.

## Verifica il modulo

- **Posizione.** Il modulo si trova sulla pagina, nella scheda di una sezione o in un pannello a scomparsa. Il modulo non ha uno sfondo proprio. Su un’area grigia inseriscilo in una scheda. [Dove collocare il modulo](#dove-collocare-il-modulo)
- **Campi.** Tutti i campi hanno un bordo. Il riempimento è riservato alla ricerca e ai filtri sopra la tabella. [Quale campo usare](#quale-campo-usare)
- **Spaziatura.** Usa `gap-1` tra i campi e `gap-3` tra i gruppi e prima dei pulsanti. [Spaziatura e gruppi](#spaziatura-e-gruppi)
- **Gruppi.** Usa un titolo se i gruppi sono più di uno. Lasciali senza bordo e racchiudi le opzioni di una domanda in un `fieldset` senza bordo. [Spaziatura e gruppi](#spaziatura-e-gruppi)
- **Larghezza.** Adatta il campo alla risposta e limita la colonna a 40rem. Affianca solo le parti di una stessa risposta. [Righe e larghezza](#righe-e-larghezza)
- **Telefono.** Usa una colonna, con le etichette sopra i campi e i pulsanti alla fine. [Righe e larghezza](#righe-e-larghezza)

## Vedi anche

- [Modulo delle impostazioni](/it/recipes/edit/settings-form/) — come realizzare una pagina di impostazioni
- [Sfondi](/it/guide/colour/surfaces/) — le superfici disponibili
- [Campo di testo](/it/smart/forms/inputs/) — aspetti dei campi
- [Scheda](/it/components/content/card/)
