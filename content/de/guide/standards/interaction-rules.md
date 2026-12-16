---
title: "Regeln für das Zusammenspiel von Komponenten"
description: "Der Standard `simai.interaction-rules` regelt, wie Smart-Komponenten geladen werden, miteinander kommunizieren und ihre Oberfläche darstellen. Neue Komponenten können sich dadurch in bestehende Projekte einfügen."
---

# Regeln für das Zusammenspiel von Komponenten

Der Standard für **Interaktionsregeln** (`simai.interaction-rules`) beschreibt, wie einfache und zusammengesetzte Smart-Komponenten geladen werden, miteinander kommunizieren und ihre Oberfläche darstellen. Die Regeln gelten innerhalb einer Komposition und zwischen benachbarten Komponenten auf einer Seite. Eine Bedienhandlung löst genau eine Aktualisierung der Ansicht aus. Ladezustände bleiben konsistent, und ein Fehler in einer Komponente beeinträchtigt die übrigen Komponenten nicht.

Der Standard erbt keine anderen Standards und bezieht sich auf Komponenten und zusammengesetzte Komponenten des Frameworks sowie auf Pakete. Produktseiten, beispielsweise Verwaltungsseiten, werden nach dem Produktstandard auf diesem aufgebaut.

## Aktion und Darstellung

| Vorgabe | Stufe | Die Essenz |
| :--- | :--- | :--- |
| `one-action-one-render` | pflichtgemäß | Eine Aktion eines Benutzers führt nicht mehr als ein Ziel an einen Host und verursacht eine einmalige Aktualisierung dessen, was geändert wurde; danach folgen nur die Zustände, durch die der Antrag läuft (Laden, dann Antwort). Nach der Aktualisierung schreibt das System die Stile direkt und erfordert keine weitere Aktualisierung. |
| `updates-coalesce` | pflichtgemäß | Der Komponenten sammelt seine Aktualisierungen in einen Frame zusammen: Änderungen an Eigenschaften in einer Aufgabe – eine einzelne Rendervorlage. |
| `stale-answers-dropped` | pflichtgemäß | Die Antwort auf einen nicht mehr endgültigen Anfrage wird gemäß Nummer oder Epoch abgewiesen und wird nicht gezeichnet; der neueste Anfrage gewinnt. |

Wie ein Komponente die Darstellung plant, ist in [Komponentenmodell](/de/guide/smart-components/model/); die Regel zum letzten Antwort in [Skelett](/de/guide/smart-components/first-paint/#ladeplatzhalter).

## Zustände

| Vorgabe | Stufe | Die Essenz |
| :--- | :--- | :--- |
| `five-states` | pflichtgemäß | Jeder Anfrage des Komponenten besitzt fünf Zustände: Laden, Daten vorhanden, leer, Zugriff verweigert, Fehler – die gleichen Wörter in allen Komponenten und Ports |
| `loading-is-a-skeleton` | pflichtgemäß | Laden – Skelett der endgültigen Form des Komponenten, nicht Text und nicht leerer Antwort; die Komponente entsteht beim Laden, daher ist der erste Frame das Skelett |
| `empty-states-by-one-component` | pflichtgemäß | Leer, Zugriff verweigert und Fehler wird angezeigt `sf-empty-state`: als Eintrag in Listen und Menüs, als Block auf der Seite; der Fehler fordert den Versuch erneut. |
| `pending-not-unavailable` | pflichtgemäß | Der Host, der noch nicht bereit ist, hält den Antrag in der Wartezeit und antwortet nicht `unavailable` auf „noch nicht“. `unavailable` bedeutet „Fehler“, und dem Benutzer wird eine Fehlermeldung angezeigt. |
| `no-flash-of-wrong-state` | pflichtgemäß | Der Komponente wird der Zustand angezeigt, in dem sie nicht ist: weder „leer“ bis zum ersten Antwort, noch „nicht verfügbar“ bis die Eintragung genannt ist, noch Inhalt ohne Formatierung bis die Styles eingetroffen sind. |

Die Zustände, Vorlagen bis zur Ankunft des Codes sowie leere Zustände werden in [Daten vom Server](/de/guide/smart-components/data/); Warten auf den Host – in [Daten vom Server](/de/guide/smart-components/data/) beschrieben.

## Beziehungen zwischen Komponenten

| Vorgabe | Stufe | Die Essenz |
| :--- | :--- | :--- |
| `vertical-props-events-port` | pflichtgemäß | Komplexer Komponente werden Daten über Eigenschaften und Attribute an Teile übermittelt und hört deren Ereignisse ab; ein Teil wendet sich nicht nach oben an die komplexen Komponente und nach außen an benachbarte Teile. Nur der äußere komplexe Komponente kommuniziert mit dem Host über den definierten Port. |
| `horizontal-through-routes` | pflichtgemäß | Komponenten neben einander kommunizieren ausschließlich über die von der Komposition deklarierten Ports und Routen (`simai.interface-fragment`) und suchen sich im DOM nicht gegenseitig. |
| `page-state-through-preferences` | pflichtgemäß | Der Zustand, der dem Menschen gehört und mehrere Komponenten betrifft, – die Ansichtseinstellungen – erfolgt über `SF.Preferences`; über globale Objekte wird nichts weiter geteilt. |

Vertikal: [Zusammenstellungen](/de/guide/smart-components/assemblies/) und [Daten vom Server](/de/guide/smart-components/data/); horizontal: [Rollen und Verbindungen](/de/guide/smart-components/assemblies/#rollen-und-verknüpfungen) und [Interfaceteile](/de/guide/layouts/building/interface-fragments/); Ansichtseinstellungen: [Persönliche Ansicht](/de/guide/smart-components/view-preferences/).

## Markup, Ressourcen und Geometrie

| Vorgabe | Stufe | Die Essenz |
| :--- | :--- | :--- |
| `repeats-are-light-markup` | pflichtgemäß | Das, was häufig wiederholt wird – Zellen, Zeilen einer Liste, Markierungen in Zellen – wird durch die Layout-Struktur mit Framework-Komponenten-Klassen dargestellt, nicht durch einen Smart-Element pro Wert; Smart-Elemente dienen der Interaktivität und dem, was ein Zustand hat. |
| `assets-asked-together` | pflichtgemäß | Die Styles und Skripte, die der Seite benötigt werden, werden zusammen und einmal angefordert; der Code des Komponenten erkennt seine Teile nicht während der Darstellung einzeln, und ein bereits auf der Seite vorhandener Ressource wird nicht erneut angefordert. |
| `stable-geometry` | pflichtgemäß | Kein Element wird beim Mauszeiger verschoben: die Leiste hält ihre Breite unabhängig vom Inhalt, die Liste hält die Höhe der Zeilen während der Ladung, und das Kasten-Modell passt sich der geladenen Höhe innerhalb einer Stufe der Treppe an. |
| `motion-respects-the-person` | pflichtgemäß | Bei `prefers-reduced-motion` werden Animation und Pulsation gestoppt: der Skelett ist immers, der Übergang wird übersprungen. |

Normaler Komponente neben einem smarten Komponente – [Komponente und ihr smartes Duplikat](/de/guide/components/smart-twin/); wie der Loader die Ladenabwicklung erzeugt – [Wie der Loader funktioniert](/de/guide/connection/loader/); Geometrie – [Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/); Bewegung – [Bewegung](/de/guide/size-and-type/motion/).

## Fehlerfälle und Prüfungen

| Vorgabe | Stufe | Die Essenz |
| :--- | :--- | :--- |
| `failure-is-contained` | pflichtgemäß | Der beim Zeichnen abstürzende Komponente meldet `sf-component-error` und ihre Grenzen zeigen den Fehlerzustand mit Wiederholung; der Rest der Seite ist davon betroffen. |
| `work-runs-without-a-frame` | pflichtgemäß | Die Arbeit, die vom Komponenten- oder Loaderkomponente geplant ist, wird dort ausgeführt, wo keine Kaderanimation vorliegt (Framen außerhalb der sichtbaren Zone, verborgene Registerkarte) – über einen kurzen Not-Timer. |
| `enforced-by-checks` | pflichtgemäß | Jedem Regel gibt es eine Prüfung in der Assembly – der Darstellung auf die Aktion, fünf Zustände, keine Abfragen über DOM an andere Komponenten, Geometrie des Skeletts, Elemente pro Zelle, Verringerung der Bewegung; die Komponente, die diese nicht erfüllt, wird vom Gate abgelehnt. |

Verhalten bei Fehlern – [Fehlverhalten](/de/guide/smart-components/quality/#verhalten-bei-fehlern) und [Fragmentgrenze](/de/guide/layouts/building/interface-fragments/#abgrenzung-eines-fragments); Browser-Tests, die die Regeln messen – [Browser-Tests](/de/guide/standards/framework-checks/#prüfungen-im-browser).

Manuelle Prüfung: Der Autor des Komponenten zeigt, wie jedes Anforderung erfüllt ist, während die Browser-Tests des Frameworks das Messbare ermitteln – die Anzahl der Renderungen pro Aktion, die ersten Frames ohne Styles, das Gewicht einer Tabellenzeile, die konstante Breite der Leiste.

## Siehe auch

- [Karte der Standards ](/de/guide/standards/map/) – Position des Standards unter den anderen.
- [Daten vom Server](/de/guide/smart-components/data/) – Zustände, Skelette und leere Zustände.
- [Sammelungen ](/de/guide/smart-components/assemblies/) – Verbindungen in vertikaler und horizontaler Richtung.
- [Qualität ](/de/guide/smart-components/quality/) – Verhalten bei Fehlern und Prüfungen von Smart-Componenten.
