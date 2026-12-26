---
title: "Komponente"
description: "Eine reguläre Komponente nimmt als registrierter Typ mit Manifest und Renderer am Layout teil."
---

# Komponente

Eine gewöhnliche Komponente (siehe [Was ist eine Komponente?](/de/guide/components/what-is/#was-ist-eine-komponente)) wird als **registrierter Typ** in ein Layout eingebunden. Ihr Typmanifest deklariert die zulässigen Daten, Einstellungen und Varianten. Das HTML erzeugt der Renderer des Typs. Es wird nicht ins JSON kopiert. Das eignet sich für Schaltflächen, Karten, Felder oder Menüs ohne komplexen eigenen Zustand. Für zustandsbehaftete Elemente verwenden Sie eine [Smart-Komponente im Layout](/de/guide/layouts/building/smart-component/).

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "Sessel", "price": "129,00 €"},
  "presentation": {"preset": "catalog"}
}
```

Dieser Knoten ist nur erlaubt, nach der Registrierung des Manifests und des Renderer-Typs `project.product-card` ([eigenen Typ](/de/guide/layouts/reference/custom-type/)). Die Prüfung lehnt unbekannte Eigenschaften oder Varianten vor der Rendernung ab. Der Komponenten-Referenz bleibt der Hauptquelle für seine Parameter; dieser Teil erklärt lediglich das Einbinden in das Baumstruktur.
