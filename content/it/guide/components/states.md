---
title: "Stati"
description: "Come un componente segnala il passaggio del puntatore, la pressione, il focus, la disabilitazione, il caricamento e gli errori."
---

# Stati

Lo stato rende visibile ciò che accade a un componente: passaggio del puntatore, pressione, focus, disabilitazione, caricamento o errore. La tabella indica come attivare e riconoscere ciascuno stato.

| Stato | Come si imposta | Aspetto |
|:---|:---|:---|
| Passaggio del puntatore | `:hover` | Riempimento o bordo più marcato di un livello |
| Pressione | `:active`; per un selettore, classe `active` | Un ulteriore livello di intensità |
| Focus da tastiera | `:focus-visible` | Anello di focus |
| Disabilitato | Attributo nativo `disabled` (classe `disabled` per gli elementi diversi dai controlli) | Riempimento, bordo e testo attenuati; nessuna reazione |
| Sola lettura | Attributo nativo `readonly` | Focus e selezione disponibili, nessuna reazione al passaggio del puntatore |
| Caricamento | Classe `loading`, `aria-busy="true"` e `disabled` | Aspetto disabilitato e indicatore di caricamento al posto dell’icona o sopra l’etichetta |
| Errore | Classe `error` sulla radice e sul controllo, `aria-invalid="true"` | Bordo e messaggio nel colore di errore |

Regole per gli stati:

- **Usa prima l’attributo nativo.** L’attributo `disabled` fa sì che il browser impedisca l’attivazione. Un colore grigio o una sola classe possono al massimo comunicarne l’aspetto. Il pulsante applica lo stile disabilitato in presenza di `:disabled`. L’attributo `aria-disabled="true"` comunica lo stato alle tecnologie assistive senza cambiare l’aspetto. La classe `disabled` sul pulsante elimina le reazioni al passaggio del puntatore e alla pressione, ma applica l’aspetto disabilitato solo alla variante `surface` ([Accessibilità del componente e responsabilità dell’autore](/it/guide/components/surfaces-and-accessibility/#accessibilità-del-componente-e-responsabilità-dell-autore)).
- **Un elemento disabilitato non reagisce.** Le regole per il puntatore e la pressione escludono gli elementi disabilitati, quindi il pulsante non si illumina.
- **Durante il caricamento il controllo è disabilitato.** Il pulsante riceve `disabled` per impedire un secondo avvio e tutte le varianti assumono l’aspetto disabilitato. Un unico [indicatore di caricamento](/it/components/feedback/spinner/), grande quanto un’icona, compare al posto dell’icona o sopra l’etichetta. L’etichetta mantiene il suo spazio e la larghezza del pulsante resta stabile. È l’applicazione a terminare lo stato di caricamento perché gestisce la richiesta.
- **Un errore richiede un messaggio.** Oltre al contorno rosso, mostra vicino al campo un testo che spieghi come correggere il valore ([Campi dei moduli](/it/guide/components/form-fields/)).
- **Ogni componente ha un solo anello di focus.** Circonda la parte visibile: in un campo è `sf-input-field`, anziché il solo `<input>` interno. L’anello usa `outline` con i token `--sf-focus--width`, `--sf-focus--style`, `--sf-focus--color` e `--sf-focus--offset`, preservando l’ombra degli elementi rialzati. Nei pulsanti pieni una linea interna nel colore del testo distingue l’anello dal riempimento nel tema scuro.
- **Rispetta le impostazioni del sistema.** In modalità colori forzati l’anello usa il colore di sistema. Se l’utente preferisce meno movimento, le transizioni si disattivano e l’indicatore di caricamento mostra un fotogramma statico.

Per gli stati dei componenti smart e dei relativi dati (caricamento, dati assenti, errore), consulta [I sette stati dei dati](/it/guide/smart-components/data/#i-sette-stati-dei-dati).

**Vedi anche:** [Focus](/it/guide/size-and-type/focus/) per il focus visibile, [Errore](/it/guide/components/form-fields/#errore) per gli errori nei campi e [I sette stati dei dati](/it/guide/smart-components/data/#i-sette-stati-dei-dati) per gli stati dei componenti smart.
