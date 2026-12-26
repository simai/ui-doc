---
title: "Délai de transition"
description: "Les anciennes classes restent prises en charge jusqu’au 1ᵉʳ janvier 2027. Évitez-les dans le nouveau balisage."
---

# Délai de transition

SIMAI Framework abandonne progressivement les classes `delay-*` (C187 (6)). Leur comportement reste identique jusqu’au 1ᵉʳ janvier 2027. Le Loader consigne leur première utilisation sur chaque page dans `SF.deprecations`. Évitez ces classes dans le nouveau balisage.

Chaque composant gère ses propres délais. Utilisez les rôles de mouvement `ease-enter`, `ease-exit`, `ease-move` et `ease-linear` pour régler la courbe d’accélération.
