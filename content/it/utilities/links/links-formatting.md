---
title: "Collegamenti"
description: "Come il core colora i collegamenti nel testo, come ereditare il colore circostante e come personalizzare la sottolineatura."
---

# Collegamenti

Il core applica ai collegamenti nel testo il ruolo cromatico dei link e cambia il colore al passaggio del puntatore, alla pressione e dopo la visita. Le classi `link-*` permettono di ereditare il colore del testo circostante e scegliere lo stile della sottolineatura.

## Esempio

### Colore predefinito

Un collegamento senza classe e uno con una classe `link-…` usano il ruolo cromatico dei link. Passa il puntatore sui collegamenti e premili per osservarne gli stati.

:::example {id="utilities/links/links-formatting" label="Collegamenti senza classe e con una classe link-…"}
:::

### Colore del testo circostante

Sotto ciascun esempio trovi la classe applicata. Passa il puntatore sul testo: `link-inherit` eredita il colore solo nello stato normale, mentre `link-inherit-link` lo mantiene anche al passaggio del puntatore.

:::example {id="utilities/links/links-inherit" label="link-inherit e link-inherit-link"}
:::

### Stile della sottolineatura

`underline` o `hover:underline` attivano la sottolineatura. `link-dotted` e `link-dashed` impostano rispettivamente una linea puntinata o tratteggiata.

:::example {id="utilities/links/links-underline" label="link-dotted e link-dashed"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | Come sopra, nello stato normale e al passaggio del puntatore | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` nello stato normale e al passaggio del puntatore | — |

Ogni classe agisce sul collegamento stesso oppure sui collegamenti contenuti nell’elemento al quale è applicata.

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

## Utilizzo

### Colore predefinito

Il core applica il ruolo cromatico dei link in tre casi:

- Il collegamento è privo dell’attributo `class`.
- Il collegamento ha una classe il cui nome contiene `link-`, per esempio `link-dotted`.
- Il collegamento è preceduto, allo stesso livello, da un elemento con una classe di questo tipo.

| Stato | Colore del testo e della sottolineatura |
| :--- | :--- |
| Normale | `--sf-link` |
| Al passaggio del puntatore | `--sf-link-hover` |
| Alla pressione | `--sf-link-active` |
| Già visitato | `--sf-link-visited` |

La pagina [Link](/it/guide/colour/colour-roles/#ruoli-di-colore-di-servizio) riporta i valori dei ruoli nei temi chiaro e scuro. La distanza della sottolineatura dal testo è `--sf-a3`.

Il core imposta i colori al passaggio del puntatore, alla pressione e dopo la visita per tutti i collegamenti tranne il pulsante `sf-button`. Per un collegamento con altre classi, il colore nello stato normale è definito dal componente a cui appartiene.

Un’utilità di colore applicata direttamente al collegamento (`color-on-surface` o un’altra classe `color-*`) ha precedenza anche sui colori di questi stati. Il livello delle utilità viene dopo quello di base del core (vedi [Livelli della cascata](/it/guide/colour/cascade-layers/)). In questo caso il colore rimane invariato al passaggio del puntatore. Offri un altro segnale visivo, per esempio una sottolineatura.

La terza regola mantiene lo stesso colore per collegamenti consecutivi. Nella riga `<a class="link-dotted" href="/a">Primo</a> · <a class="font-bold" href="/b">Secondo</a>` il secondo collegamento riceve il colore dei link perché è preceduto da un collegamento con una classe `link-`, anche se la sua classe non definisce alcun colore.

Un collegamento dentro un elemento con classe `disabled` usa il colore del testo circostante e il cursore normale.

### Colore del testo circostante

Un collegamento all’interno di un blocco colorato, per esempio un avviso o una didascalia su sfondo colorato, deve avere lo stesso colore del testo che lo circonda.

- `link-inherit` eredita il colore del testo nello stato normale. Al passaggio del puntatore e alla pressione usa rispettivamente i ruoli `--sf-link-hover` e `--sf-link-active`, segnalando così che il collegamento è interattivo.
- `link-inherit-link` mantiene il colore del testo nello stato normale, al passaggio del puntatore e alla pressione. Usa la sottolineatura per rendere riconoscibile il collegamento.

```html
<p class="color-error">Salvataggio non riuscito. <a href="/help" class="link-inherit">Dettagli</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">Condizioni</a>
</div>
```

### Sottolineatura

Per impostazione predefinita i collegamenti sono privi di sottolineatura. Le classi di [formattazione del testo](/it/utilities/text-formatting/text-decoration/) la attivano: `underline` la mostra sempre, `hover:underline` solo al passaggio del puntatore. La linea segue il colore del collegamento e cambia con il suo stato.

`link-dotted` e `link-dashed` modificano solo lo stile della linea. Per vederne l’effetto occorre aggiungere `underline` o `hover:underline`.

```html
<a href="/docs" class="underline link-dotted">Documentazione</a>
<a href="/faq" class="hover:underline link-dashed">Domande frequenti</a>
```

`link-underline-none` rimuove la sottolineatura dal collegamento o dai collegamenti contenuti nel blocco, sia nello stato normale sia al passaggio del puntatore.

## Limitazioni

- Aggiungendo `underline` o `hover:underline`, il collegamento acquista un attributo di classe. Per conservare il colore dei link gli serve anche una classe `link-…`, per esempio `link-dotted`. Nessuna delle classi `link-*` imposta una sottolineatura continua. Per sottolineare con una linea continua i collegamenti senza classi nel testo di un articolo, usa il CSS del progetto.
- Nello stato normale, un collegamento già visitato con `link-inherit` o `link-inherit-link` usa `--sf-link-visited` anziché il colore del testo.
- Le classi `link-*` appartengono al livello di base del core. Non prevalgono sulle sottolineature impostate da un’utilità, da un componente o dal CSS del progetto. Sullo stesso collegamento `link-underline-none` non annulla `underline`.
- Le classi non hanno prefissi per la larghezza dello schermo o per gli stati.
- La sottolineatura rende riconoscibili i collegamenti nel testo. Se la ometti, distinguili dal testo circostante con il colore.

## Vedi anche

- [Formattazione del testo](/it/utilities/text-formatting/text-decoration/)
- [Stile delle linee decorative](/it/utilities/text-formatting/text-decoration-style/)
- [Link](/it/guide/colour/colour-roles/#ruoli-di-colore-di-servizio)
- [Collegamento](/it/components/navigation/link/)
