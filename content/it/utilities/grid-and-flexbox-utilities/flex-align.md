---
title: "Allineamento flex sui due assi"
description: "Queste classi deprecate continuano a funzionare fino al 1º gennaio 2027. Nel nuovo markup usa classi di allineamento separate."
---

# Allineamento flex sui due assi

SIMAI Framework sta ritirando le classi da `start-start` a `end-end` (C212 (2)). L’aspetto resta invariato fino al 1º gennaio 2027. Il loader registra il primo utilizzo di ciascuna classe sulla pagina in `SF.deprecations`. Nel nuovo markup usa le classi attuali.

Indica due classi, `content-main-*` per l’asse principale e `items-cross-*` per quello trasversale. Per esempio, sostituisci `center-center` con `content-main-center items-cross-center`. Vedi [Allineamento del contenuto sull’asse principale](/it/utilities/grid-and-flexbox-utilities/justify-content/).
## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:start-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.
