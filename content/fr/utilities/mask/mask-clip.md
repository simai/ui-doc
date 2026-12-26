---
title: "Zone de découpe du masque"
description: "Les anciennes classes restent prises en charge jusqu’au 1ᵉʳ janvier 2027. Évitez-les dans le nouveau balisage."
---

# Zone de découpe du masque

SIMAI Framework abandonne progressivement les classes `mask-*` (C187 (5)). Leur comportement reste identique jusqu’au 1ᵉʳ janvier 2027. Le Loader consigne leur première utilisation sur chaque page dans `SF.deprecations`. Évitez ces classes dans le nouveau balisage.

SIMAI Framework utilise `radius-*` pour arrondir les angles des images et `aspect-*` pour régler leur rapport largeur/hauteur. Aucun masque n’intervient dans ces opérations.
