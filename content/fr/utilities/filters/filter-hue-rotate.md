---
title: "Rotation de la teinte de l’élément"
description: "Les anciennes classes restent prises en charge jusqu’au 1ᵉʳ janvier 2027. Évitez-les dans le nouveau balisage."
---

# Rotation de la teinte de l’élément

SIMAI Framework abandonne progressivement les classes `hue-rotate-*` (C187 (5)). Leur comportement reste identique jusqu’au 1ᵉʳ janvier 2027. Le Loader consigne leur première utilisation sur chaque page dans `SF.deprecations`. Évitez ces classes dans le nouveau balisage.

Les effets pris en charge sont flous ( `blur-*` et `backdrop-blur-*` ) et opacité ( `opacity-*` ). Pour assouplir une photo sous une légende, utilisez le [Dégradé `gradient-scrim`](/fr/utilities/background/gradient/).
