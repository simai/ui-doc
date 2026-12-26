---
title: "Mode de fusion"
description: "Les anciennes classes restent prises en charge jusqu’au 1ᵉʳ janvier 2027. Évitez-les dans le nouveau balisage."
---

# Mode de fusion

SIMAI Framework abandonne progressivement les classes `mix-blend-*` (C187 (5)). Leur comportement reste identique jusqu’au 1ᵉʳ janvier 2027. Le Loader consigne leur première utilisation sur chaque page dans `SF.deprecations`. Évitez ces classes dans le nouveau balisage.

SIMAI Framework n'utilise pas de mélange de couches. Utilisez les rôles de couleur et le [Dégradé `gradient-scrim`](/fr/utilities/background/gradient/) pour la couleur sur une image.
