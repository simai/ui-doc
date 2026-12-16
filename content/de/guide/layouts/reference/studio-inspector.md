---
title: "Layoutinspektor"
description: "Im Layoutinspektor ändern Sie JSON und sehen das Prüfergebnis, die Prüfsumme, das erzeugte HTML und die Diagnosen."
---

# Layoutinspektor

Im **Layoutinspektor** können Sie JSON ändern und das Ergebnis sofort ansehen. Er verwendet dieselbe festgelegte Core-Version wie die Dokumentation und führt Validierung, Normalisierung und Rendering tatsächlich aus. Er zeigt den Fingerabdruck des Dokuments, das erzeugte HTML und bei Fehlern den Pfad zum betroffenen Feld an. Die Vorschau läuft in einem isolierten iframe. Skripte aus dem erzeugten HTML werden dort nicht ausgeführt. Die einfachen Vorschaustile machen den Aufbau erkennbar. Das endgültige Erscheinungsbild und Verhalten bestimmt das Projekt.

Probieren Sie, den Knotentyp auf `unknown.type` zu ändern – es tritt ein Fehler mit dem Pfad zum Feld auf.

Der Inspektor befindet sich in der Dokumentation auf den Seiten der Vorlagen zusammen mit fertigen Beispielen: im Bereich „Beispiel“ – Katalog, Informationsseite und komplexer Interface.

:::internal_preview {size="tall" title="Funktionsbeispiel"}
[Demonstration öffnen](/de/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.de.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.de.js" lang="javascript" title="index.js"}
:::

Der Inspector ist nützlich beim Studium von Beispielen, bei der Vorbereitung eines Prüffillets, beim Diskutieren von Fehlern und bei der Übergabe einer Aufgabe an das KI-System. Rechte zum Zugriff und die Publikation bleiben beim Projekt.
