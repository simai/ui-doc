---
title: "Ancoraggio dello sfondo"
description: "Stabilisce se l’immagine di sfondo si sposta quando scorre la pagina o il contenuto dell’elemento."
---

# Ancoraggio dello sfondo

Le classi `bg-scroll`, `bg-local` e `bg-fixed` impostano `background-attachment`. Lo sfondo può essere ancorato al riquadro dell’elemento, al suo contenuto o alla finestra del browser. Usale per blocchi con un’immagine di sfondo e scorrimento interno oppure per mantenere fisso lo sfondo mentre scorre la pagina.

## Esempio

Scorri ciascun pannello con la rotellina, con un gesto o con la tastiera dopo avergli dato il focus con Tab. `bg-scroll` mantiene fermo lo sfondo nel pannello. `bg-local` lo fa scorrere insieme al contenuto. `bg-fixed` lo ancora alla finestra del browser.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local e bg-fixed"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:bg-fixed`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Come scegliere

| Classe | Sfondo durante lo scorrimento del contenuto | Sfondo durante lo scorrimento della pagina |
| :--- | :--- | :--- |
| `bg-scroll` | Resta fermo | Si sposta con l’elemento |
| `bg-local` | Si sposta con il contenuto | Si sposta con l’elemento |
| `bg-fixed` | Resta fermo | Resta fermo rispetto alla finestra |

`bg-scroll` è il valore predefinito del browser. Usa la classe per ripristinarlo sugli schermi più larghi dopo aver applicato un altro valore.

### Combinare ancoraggio, dimensione e posizione

Le classi di ancoraggio controllano solo il punto di riferimento. Per dimensione, posizione e ripetizione usa le rispettive classi. Specifica l’immagine con `background-image` nel CSS del progetto o nell’attributo `style`.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### Larghezza dello schermo

Con un prefisso di larghezza, la classe si applica dalla soglia indicata in poi. `md:bg-fixed` attiva lo sfondo fisso solo sugli schermi larghi.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## Limiti

- I browser mobili spesso ignorano `bg-fixed` e disegnano lo sfondo come con `bg-scroll`. Usa un prefisso di larghezza per limitare l’effetto.
- Con `bg-fixed` lo sfondo viene ridisegnato a ogni passo dello scorrimento. Le pagine lunghe possono rallentare.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Dimensione dello sfondo](/it/utilities/background/background-size/)
- [Posizione dello sfondo](/it/utilities/background/background-position/)
- [Contenuto in eccesso](/it/utilities/layout/overflow/)
