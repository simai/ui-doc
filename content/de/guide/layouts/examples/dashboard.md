---
title: "Dashboard"
description: "Dashboards und Arbeitsbereiche als Baum aus Abschnitten, Spalten, Komponenten und Smart-Komponenten entwerfen."
---

# Dashboard

Für ein Dashboard, ein Benutzerkonto oder einen Arbeitsplatz entwerfen Sie die Oberfläche als Baum aus Abschnitten, Spalten, Komponenten und Smart-Komponenten. Legen Sie zuerst die sichtbaren Bereiche und den Datenfluss fest. Binden Sie dann Typen ein, deren Verträge feststehen.

Die Leiste teilt sich in einen Zusammenfassungs- und einen Tabelle-Bereich. Die Zusammenfassung umfasst die Projektierungs-Karten der Kennzahlen. Die Tabelle ist eine Smart-Komponente mit deklarativem Vertrag ([Deklarativer Vertrag](/de/guide/layouts/building/smart-component/#deklarativer-vertrag)); die Verbindung „Auswahl in einer Tabelle – Kontext für die andere“ wird durch `layout.scope` ([Komplexer Komponente im Mockup](/de/guide/layouts/building/composite-smart-component/)) definiert. Die festen Bereiche der Arbeitsfläche – Header, Navigation, Hauptbereich – lassen sich gut als Bereiche beschreiben ([Bereiche der Seite](/de/guide/layouts/building/slots/#seitenbereiche)).

Dieser Ansatz führt nicht dazu, dass ein einziger, sehr großer Komponente entsteht, die gleichzeitig das Interface zeichnet, Daten erhält und Berechtigungen verwalten muss.

## Beispiel im Browser

Wählen Sie „Komplexer Interface“. Im Beispiel sind zwei Abschnitte mit statischen Werten vorhanden – Zusammenfassung und neueste Aktionen; echte Tabellen oder Karten werden über separate registrierte Typen hinzugefügt. Solange ein Typ nicht registriert ist, speichert der Dokumententyp einen überprüfbarer Rahmen, während das Projekt die Daten an bestätigte Knoten anfügt.

:::internal_preview {size="tall" title="Funktionsbeispiel"}
[Demonstration öffnen](/de/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.de.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.de.js" lang="javascript" title="index.js"}
:::
