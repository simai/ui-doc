---
title: "Oberflächen und Barrierefreiheit"
description: "Komponenten verwenden gemeinsame Farbrollen für Rahmen und Symbole sowie feste Paare aus Oberfläche und Schatten für jede Ebene."
---

# Oberflächen und Barrierefreiheit

Dieser Abschnitt zeigt, welche Rahmen, Ebenen und Symbolfarben eine Komponente verwendet. Außerdem erfahren Sie, welche Anforderungen an die Barrierefreiheit die Komponente erfüllt und welche Aufgaben beim Erstellen des Markups bleiben.

## Oberflächen, Ebenen und Rahmen

Die Komponenten nutzen gemeinsame Rolle der Grenze, Paare der Höhe und Rollen der Ikonsfarben. Dieser Abschnitt erklärt, welche Rolle jede Komponententeil übernimmt.

### Rahmen für Bedienelemente und Bereiche

Komponenten folgen zwei neutralen Grenzrollen (vgl. [Grenzen](/de/guide/colour/colour-roles/#rahmen)). `--sf-outline` – **Grenze des Kontrollfelds**: das Feld, das Dropdown-Menü, die Schaltfläche, der Flagge, der Schalter, die Schaltfläche mit Rahmen. Der Benutzer muss das Feld vor dem Cursor- oder Fokus-Positionierung finden; bei Mobilgeräten gibt es keine Cursor-Positionierung; daher hält die Grenze des Kontrollfelds im Ruhezustand einen Kontrast von mindestens 3:1 in beiden Themen ([Kontrast](/de/guide/colour/contrast/)). `--sf-outline-variant` – **Grenze der Bereichsfläche**: Trennlinie, Kartenrahmen, Rand der Leiste; für Kontrollfelder ist sie zu schwach. Die Grenze eines nicht erreichbaren Kontrollfelds (`--sf-outline-disabled`) ist schwächer als das lebende, bleibt jedoch sichtbar: das Kontrollfeld verlor die Handlungsmöglichkeit, nicht jedoch die Form.

### Jede Ebene kombiniert Oberfläche und Schatten

Alles, was ein Komponente über die Seite hinaus bringt (zum Beispiel ein ausklappbares Menü, ein Kontextmenü, ein Popup-Fenster), nimmt **ein Paar aus einem Ort**: Oberfläche und Schatten – beispielsweise `--sf-surface-popup` und `--sf-shadow-overlay` (warum ein Paar? [Oberfläche und Schatten](/de/guide/colour/elevation/); welcher Hintergrund wo? – [Hintergründe](/de/guide/colour/surfaces/)). Komponenten nehmen den Schatten nicht umgangsweise; nur wenige Ausnahmen (Fader, Schieberegler, Akzent-Icon, Kopie eines verschiebbaren Elements) sind im Vertrag `elevation-shadow` dokumentiert mit der Begründung.

### Symbolfarben

Das Icon innerhalb des Komponenten nimmt eine der drei Rollen an: `on-surface` (Haupttext), `on-surface-variant` (verdunkelt) oder `on-surface-disabled` (nicht erreichbar). Andere Rollen für Icons existieren nicht (weitere Details siehe [Farbe des Icons: drei Rollen](/de/guide/colour/colour-roles/#drei-rollen-für-symbolfarben)).

**Siehe auch:** [Grenzen](/de/guide/colour/colour-roles/#rahmen) – Rollen der Grenze; [Höhe: Oberfläche und Schatten](/de/guide/colour/elevation/) und [Höhe über Seite](/de/guide/size-and-type/borders-and-radii/#ebenen-über-der-seite) – Höhe; [Iconfarbe: drei Rollen](/de/guide/colour/colour-roles/#drei-rollen-für-symbolfarben) – Iconfarbe.

## Barrierefreiheit in der Komponente und im Projekt

Der Komponenten übernimmt einen Teil der Anforderungen an Barrierefreiheit, der Rest hängt von der Markierung des Autors ab. Dieser Abschnitt teilt diese Bereiche der Verantwortung auf.

Der Komponente wird folgendes bereitgestellt:

- sichtbares Brennring und dessen Variante für gezwungene Farben;
- Kontrast der Grenze des Kontrollbereichs ist mindestens 3:1.
- Verbindung von Signatur, Hinweisen und Fehlern mit der Validierung (für Felder);
- Die Schaltfläche mit `type="button"` wird standardmäßig im Konstruktor angezeigt, damit die Form versehentlich nicht gesendet wird;
- logische Seiten: eine Markierung funktioniert beim Schreiben von links nach rechts und von rechts nach links;
- Deaktivierung der Animation gemäß der Systemeinstellung.

Der Autor ist für:

- Native Elements according to function. Action — `<button>`, transition — `<a>`, input — `<input>`. Do not make a button from `<div>`. A transition that should appear as a button is a link with button classes and parts: `<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">Beginnen</span></a>`. Loader attaches a button by class to any element, and link colors do not apply to such a link. The link has no attribute `disabled`, so it also lacks the appearance of inaccessibility: inaccessible transitions are not displayed as links;
- **verfügbares Namen.** Die Unterschrift beschreibt das Ergebnis („Speichern“, nicht „Ja“); bei einer Schaltfläche ohne Text – `aria-label`;
- **dekorative Ikone** – `aria-hidden="true"`;
- **Schalter** – `active` zusammen mit `aria-pressed` und ausschließlich für den aktuellen Schalter;
- **Fehlermeldung**, die erklärt, wie sie behoben werden kann;
- **Ergebnis der Aktion** – anzeigen neben der Schaltfläche oder im Statusbereich;
- **Ansicht einer nicht erreichbaren Schaltfläche.** Die Farben der Unerreichbarkeit `.sf-button` werden nach dem Attribut `disabled` dargestellt. Die Klasse `disabled` entfernt die Formatierung des Mauszeigers und des Klicks (die Farben der Unerreichbarkeit nach der Klasse werden nur die Ansicht `surface` darstellen), während das Attribut `aria-disabled="true"` der Schaltfläche nicht verändert wird. Wenn die Schaltfläche im Fokus bleibt und daher das `aria-disabled` erhält, wird ihre Ansicht der Unerreichbarkeit durch die CSS-Projektrolle `--sf-surface-disabled`, `--sf-on-surface-disabled` und `--sf-outline-disabled` definiert (vgl. [Abgeschaltetes Zustands](/de/guide/colour/colour-roles/#deaktivierter-zustand)).

**Zahlenfeld mit eigenen Schritt-Schaltflächen.** Verwenden Sie möglichst das fertige [Mengenfeld](/de/components/forms/quantity/) (`sf-quantity`) oder ein natives `<input type="number">`. Das native Element `<input>` hält den Wert. Rolle und Tastaturbedienung übernimmt der Browser. Bei einem eigenen Steuerelement mit Minus, Wert und Plus benötigt das Wertelement `role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` und `tabindex="0"` sowie die folgenden Tastaturaktionen:

| Taste | Aktion |
| :--- | :--- |
| Pfeil nach oben | Um einen Schritt erhöhen |
| Pfeil nach unten | Verringern um Schritt |
| Page Up / Page Down | Um einen großen Schritt vorwärts oder rückwärts zu gehen, falls verfügbar. |
| Home | Minimalwert |
| End | Maximalwert |

Die Schaltflächen „Minus“ und „Plus“ sind normale `<button>` mit verfügbaren Bezeichnungen; an den Grenzen des Bereichs ist die entsprechende Schaltfläche nicht verfügbar. Ein bestätigtes Änderung des Werts des Kontrollers informiert über das Ereignis `change` (vgl. [Ereignis `change`](/de/guide/smart-components/page/#das-ereignis-change)).

Was löst der Autor dieses Controls noch zusätzlich?

- **Name und Wert.** Die Gruppe und der Wertelement erhalten ihren Namen über die sichtbare Beschriftung durch `aria-labelledby`. Falls eine Zahl ohne Einheit unklar ist, ergänzt das Wertelement einen Attribut `aria-valuetext` (z. B. „3 Tickets“). Für die Identifikatoren von `aria-labelledby` erstellen Sie jeweils ein individuelles, z. B. durch einen Modulzähler (`project-counter-${++sequence}`): ein fertiger Helfer im Basisklasse existiert nicht.
- **Fokus an der Grenze.** Wenn der Fokus auf einer Schaltfläche liegt, die nicht mehr aktiv ist (die Grenze wurde erreicht), wird der Fokus vom Browser automatisch auf `<body>` zurückgesetzt, wodurch eine Benutzerin oder ein Benutzer mit Tastatur die Position verliert. Verschieben Sie den Fokus auf das Element des Werts, bevor die Schaltfläche nicht mehr aktiv wird.
- **Ausgabe.** Bei Änderung über die Tastatur liest der Bildschirmleser selbst die Änderung aus `aria-valuenow`, weshalb der Statusbereich diese Wiederholung nicht widerspiegelt. Der Effekt des Taste-Drucks wird in einem Statusbereich (`role="status"`) innerhalb des Steuerelements angezeigt, als Text „Belegung: Wert“. Der Bereich wird visuell mit der Klasse `sr-only` ausgeblendet: Die Zahl ist bereits im Wertelement sichtbar.
- **Taste-Haltefunktion.** Ein automatischer Wiederholungsmechanismus beim Halten ist nicht erforderlich: `sf-quantity` ändert den Wert um einen Schritt pro Tasteaktion.
- **Wertart.** Im Framework gibt es keine Klasse für das Feld eines einzelnen Wertelements. Der Rahmen liefert bereits ein `sf-quantity`; das einzelne Feld erhält die Steuerelementgrenzen über Hilfsprogramme `border-1 border-solid border-outline`.
- Pfeile links und rechts. Sie sind nicht erforderlich. Wenn ein Controller sie verarbeitet, werden sie im Richtung von rechts nach links vertauscht ([Textrichtung](/de/guide/size-and-type/directions/)). Die Richtung wird zum Zeitpunkt des Klicks gelesen: `element.matches(':dir(rtl)')`; dazu verfügt das Framework über keinen Helfer.
- **Großer Schritt.** Page Up und Page Down funktionieren nur dann, wenn der Projekt einen großen Schritt definiert hat; ohne diesen Schritt erfüllen diese Tastenkombinationen nichts.
- **Kein Maximum.** Wenn keine obere Grenze existiert, wird `aria-valuemax` nicht gesetzt und die Taste End erzeugt keine Aktion. Ebenso bei der unteren Grenze, `aria-valuemin` und Home.
- **Unzugänglicher Kontrolle.** Beide Schaltflächen erhalten `disabled`, der Wertelement hat `aria-disabled="true"` und ändert sich nicht mehr über die Tastatur. Das Wertelement bleibt im Tab-Verlauf (`tabindex="0"`), damit der Wert gelesen werden kann, und zeigt ein Fokusring an.

Prüfung des Elements im Projekt: Tastatur (Tab, Enter, Leerzeichen), sichtbarer Fokus, Inaccessibilität und Laden, helle und dunkle Themen, schmaler Bildschirm, beide Schreibrichtungen.

**Siehe auch:** [Fokus](/de/guide/size-and-type/focus/) – sichtbarer Fokus; [Zustände](/de/guide/components/states/) – Zustände; [Name, Unterschrift, Hinweis](/de/guide/components/form-fields/#name-beschriftung-und-hilfetext) – Unterschrift und Hinweis.
