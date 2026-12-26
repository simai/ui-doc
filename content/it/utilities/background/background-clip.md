---
title: "Ritaglio dello sfondo"
description: "Limita lo sfondo al bordo, alla spaziatura interna, al contenuto o alla forma delle lettere."
---

# Ritaglio dello sfondo

Le classi `bg-clip-*` impostano `background-clip`, che determina fin dove disegnare lo sfondo: sotto il bordo, fino alla spaziatura interna, soltanto sotto il contenuto o dentro le lettere. Usale per evitare che lo sfondo si intraveda sotto un bordo semitrasparente o tratteggiato, oppure per riempire il testo con un gradiente.

## Esempio

### Bordo, spaziatura interna e contenuto

Tutti e tre gli esempi hanno un bordo tratteggiato e una spaziatura interna. Solo con `bg-clip-border` il colore appare negli intervalli del bordo. Con `bg-clip-content` la spaziatura interna resta priva di sfondo.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding e bg-clip-content"}
:::

### Sfondo dentro le lettere

`bg-clip-text` mantiene lo sfondo soltanto sotto le lettere. Rendi trasparente il colore del testo per farlo apparire.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text con un gradiente"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:bg-clip-border`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Come scegliere

| Classe | Area in cui si vede lo sfondo |
| :--- | :--- |
| `bg-clip-border` | Fino al bordo esterno, il valore predefinito del browser |
| `bg-clip-padding` | Fino al lato interno del bordo. Il bordo stesso non ha sfondo |
| `bg-clip-content` | Solo sotto il contenuto, esclusa la spaziatura interna |
| `bg-clip-text` | Solo dentro le lettere |

### Testo con gradiente

`bg-clip-text` richiede un colore del testo trasparente e un’immagine di sfondo, come un gradiente o una fotografia.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  Titolo con gradiente
</h2>
```

### Larghezza dello schermo

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi, per esempio `md:bg-clip-padding`.

## Limiti

- Con `bg-clip-text` e `color-transparent` il testo è invisibile in assenza di un’immagine di sfondo. Verifica il contrasto del gradiente sullo sfondo della pagina in entrambi i temi.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Area di origine dello sfondo](/it/utilities/background/background-origin/)
- [Tipo di gradiente](/it/utilities/background/background-gradient-type/)
- [Colore del testo](/it/utilities/text-formatting/text-color/)
