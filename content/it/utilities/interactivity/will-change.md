---
title: "Preparazione alle modifiche"
description: "Classi in dismissione: restano attive fino al 2027-01-01. Evitale nel nuovo markup."
---

# Preparazione alle modifiche

Le classi `will-change-*` sono in dismissione in SIMAI Framework (C187 (6)). Mantengono il loro comportamento fino al 2027-01-01. Al primo utilizzo in una pagina il loader le registra in `SF.deprecations`. Evita di inserirle nel nuovo markup.

Il browser prepara autonomamente le animazioni. Nel markup non serve il suggerimento `will-change`.
