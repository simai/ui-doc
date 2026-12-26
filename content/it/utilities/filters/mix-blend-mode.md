---
title: "Fusione dei colori"
description: "Classi in dismissione, supportate fino al 1º gennaio 2027. Evitale nel nuovo markup."
---

# Fusione dei colori

Le classi `mix-blend-*` sono in dismissione in SIMAI Framework (C187 (5)). Mantengono il comportamento attuale fino al 1º gennaio 2027. Il Loader registra il primo utilizzo su ciascuna pagina in `SF.deprecations`. Evitale nel nuovo markup.

SIMAI Framework non usa la fusione dei colori tra livelli. Per sovrapporre un colore a un’immagine usa i ruoli cromatici e il gradiente [`gradient-scrim`](/it/utilities/background/gradient/).
