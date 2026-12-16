---
title: "Calcolo delle dimensioni del riquadro"
description: "Scegli se includere il bordo e la spaziatura interna nella larghezza e nell’altezza dell’elemento."
---

# Calcolo delle dimensioni del riquadro

`box-border` e `box-content` impostano `box-sizing`. Il bordo e la spaziatura interna sono inclusi nelle dimensioni specificate oppure vi si aggiungono. Usa queste classi per impostare con precisione le dimensioni del contenuto o ripristinare il calcolo predefinito del framework.

## Esempio

Entrambi i campioni hanno la stessa larghezza, altezza, spaziatura interna e bordo. Il contorno tranciato segna la dimensione specificata. L'etichetta sopra ogni campione identifica la sua classe.

:::example {id="utilities/layout/box-sizing" label="box-border e box-content"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — nessuna; stati — nessuno.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Calcolo predefinito delle dimensioni

Gli stili di base del framework impostano `box-sizing: border-box` su tutti gli elementi e sui rispettivi pseudoelementi `::before` e `::after`. La larghezza e l’altezza esplicite includono quindi la spaziatura interna e il bordo. Usa `box-border` per ripristinare questo comportamento quando un’altra regola lo ha modificato, per esempio all’interno di un widget di terze parti.

### Dimensione dell’area del contenuto

Con `box-content` la larghezza e l’altezza si applicano al solo contenuto. Bordo e spaziatura interna si aggiungono alle dimensioni specificate. Usa la classe quando il contenuto, ad esempio un canvas o un’immagine con cornice, richiede dimensioni precise.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  The content occupies exactly w-f2 × h-e6
</div>
```

## Limiti

- Questa famiglia non ha prefissi di viewport o di stato. La classe si applica a ogni larghezza di viewport.
- Se lo stesso elemento usa `box-content` e `w-full`, risulterà più largo del padre di un valore pari alla somma del bordo e della spaziatura interna.

## Vedi anche

- [Larghezza](/it/utilities/sizes/width/)
- [Altezza](/it/utilities/sizes/height/)
- [Spaziatura interna](/it/utilities/indents/padding/)
