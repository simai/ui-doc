---
title: "Ritardo della transizione"
description: "Classi in dismissione, supportate fino al 1º gennaio 2027. Evitale nel nuovo markup."
---

# Ritardo della transizione

Le classi `delay-*` sono in dismissione in SIMAI Framework (C187 (6)). Mantengono il comportamento attuale fino al 1º gennaio 2027 e il Loader ne registra il primo utilizzo su ciascuna pagina in `SF.deprecations`. Evitale nel nuovo markup.

Ogni componente gestisce il proprio ritardo. Le utilità descrivono il movimento attraverso i ruoli `ease-enter`, `ease-exit`, `ease-move` e `ease-linear`.
