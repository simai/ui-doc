---
title: "Rotation de la teinte de l’arrière-plan"
description: "Les anciennes classes restent prises en charge jusqu’au 1ᵉʳ janvier 2027. Évitez-les dans le nouveau balisage."
---

# Rotation de la teinte de l’arrière-plan

SIMAI Framework abandonne progressivement les classes `backdrop-hue-rotate-*` (C187 (5)). Leur comportement reste identique jusqu’au 1ᵉʳ janvier 2027. Le Loader consigne leur première utilisation sur chaque page dans `SF.deprecations`. Évitez ces classes dans le nouveau balisage.

Utilisez [`backdrop-blur-*`](/fr/utilities/backdrop-filter/backdrop-blur/) pour flouter l’arrière-plan derrière une boîte de dialogue ou un panneau.
