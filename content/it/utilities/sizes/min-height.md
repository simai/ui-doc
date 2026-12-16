---
title: "Altezza minima"
description: "Imposta come altezza minima quella del padre, del viewport o del contenuto, oppure rimuovi l’altezza minima automatica in un layout flex."
---

# Altezza minima

Le classi di altezza minima impostano `min-height`. L’elemento può superare il valore indicato. Usale quando il blocco deve occupare almeno l’altezza del padre o del viewport e deve poter crescere con il contenuto.

## Esempi

### Altezza del padre

Il contorno tratteggiato indica il padre di altezza `h-e6`. Con `min-h-full` l’elemento occupa tutta l’altezza del padre anche se la sua altezza è impostata su `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### Altezza del contenuto

Ogni esempio ha altezza `h-a8`, insufficiente per il testo. Senza un minimo, il testo oltrepassa lo sfondo. `min-h-min`, `min-h-max` e `min-h-fit` aumentano l’altezza dell’elemento per adattarla al contenuto.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max e min-h-fit"}
:::

### Scorrimento in una colonna flex

Per impostazione predefinita un elemento flex non diventa più basso del suo contenuto: l’elenco annidato viene tagliato dal riquadro anziché scorrere. `min-h-0` rimuove l’altezza minima. L’elemento occupa lo spazio rimanente e l’elenco scorre al suo interno.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 in una colonna flex"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

[Condizioni](/it/guide/utilities/conditions/): prefissi del viewport: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:min-h-full`.

Gli elenchi di classi e variabili provengono dal CSS della versione e vengono aggiornati a ogni rilascio.

## Utilizzo

### Scelta del valore

- Utilizzare `min-h-screen` per una pagina o sezione introduttiva che dovrebbe essere almeno alta come la vista e crescere con il suo contenuto.
- Utilizzare `min-h-full` per un blocco che dovrebbe essere almeno alto come un genitore con un'altezza specificata.
- Usa `min-h-0` per un elemento flex o grid con contenuto scorrevole.
- Utilizzare `min-h-fit` per un elemento con un'altezza fissa che dovrebbe espandersi per evitare la ritagliatura del testo.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">Area scorribile</div>
  </div>
</div>
```

### Minimi responsive

Il prefisso di breakpoint applica la classe dalla larghezza indicata in poi.

```html
<section class="md:min-h-screen">Sezione introduttiva</section>
```

## Limiti

- Questa famiglia non ha scale di dimensioni. Utilizzare la [Classi di altezza](/it/utilities/sizes/height/) per impostare un'altezza specifica.
- `min-h-full` richiede un genitore con un'altezza specificata.
- `min-h-screen` corrisponde all’altezza del viewport (`100vh`). Nei browser mobili può superare l’area visibile quando compare la barra degli indirizzi.
- L'altezza minima ha la precedenza sull'altezza e sull'altezza massima.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Altezza](/it/utilities/sizes/height/)
- [Altezza massima](/it/utilities/sizes/max-height/)
- [Larghezza minima](/it/utilities/sizes/min-width/)
- [Contenuto in eccesso](/it/utilities/layout/overflow/)
