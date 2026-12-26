---
title: "Geometrie: Standard und Prüfung"
description: "Der Geometriestandard fasst die Regeln dieses Kapitels zusammen und zeigt, wie sie sich im Browser nachmessen lassen."
---

# Geometrie: Standard und Prüfung

Geometrie – Übereinkunft über Abmessungen und Ausrichtung, die durch Maßnahme überprüft werden kann. Hier – Standard der Geometrie, wie er überprüft wird und wie er mit den anderen Regeln verbunden ist.

## Geometrie: Standard und Prüfung

Der Geometriestandard fasst die Regeln dieser Komponente in einen überprüfbaren Satz zusammen und bestätigt sie durch Messungen im Browser. Er beseitigt geringe Abweichungen in Abmessungen und Ausrichtung, die ein unprofessionelles Erscheinungsbild verursachen würden.

### Zweck des Standards

Ein um 2 px kleineres Symbol oder eine um 3 px versetzte Beschriftung fällt auf, auch wenn die Ursache nicht sofort erkennbar ist. Der Geometriestandard vermeidet solche Abweichungen durch gemeinsame Maße und überprüft sie durch Messungen. Er gilt bei jeder Änderung an einer Komponente.

Der Standard fasst die Regeln dieses Teils in vier Punkte zusammen:

1. **Eine gemeinsame Größenskala.** Für jede Größenstufe sind auch die Maße der einzelnen Teile festgelegt (siehe [Größenstufen für Komponentenbestandteile](/de/guide/size-and-type/size-ladder/#größenstufen-für-die-bestandteile-einer-komponente)).
2. **Abstand gibt den Rahmen gegenüber.** Vertikaler Abstand = (H − L) / 2 − Rahmen ([Abstand innerhalb des Kontrollbereichs und gemeinsame Achsen](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung)).
3. **Verknüpfte Teile auf gemeinsamen Achsen.** Feld und Liste, Beschriftung und Kontrolle, Zeile und Header ([Abstand innerhalb der Kontrolle und gemeinsame Achsen](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung)).
4. **Prüfung anhand des gezeichneten Ergebnisses.**

### Das sichtbare Ergebnis messen

Das richtige Regel in CSS garantiert noch nicht, dass das Bild korrekt dargestellt wird: ein benachbarter Stil, eine Schriftart oder ein Rand kann es verschieben. Deshalb erfolgt die Prüfung doppelte:

- **Vertragstest** verfügt über einen Mechanismus – eine Regel, die die Geometrie erzeugt.
- **Browser-Messung** speichert das Ergebnis: Öffnet die Testseite und misst das für jeden Typ, jede Größe und jede Gestaltung angefertigte Element **auf Desktop- und Mobilbreite** mit einem Null-Toleranzwert. Die Messungen erfolgen nach dem Laden der Schriften und dem Abschluss aller Übergänge.

Maßnahmen vergleichen das Dropdown-Feld mit seiner Liste, Felder verschiedener Arten in einer Spalte, Buttons und Tags neben dem Feld, Felder mit Schaltfläche, Radio- und Schaltfläche neben dem Feld, Registerkarten und Pagination, Zeilen in der Liste und Menüpunkte.

- Prüfen Sie nach einer Änderung, ob die Maße der Komponente zur Größenskala passen und ob die zusammengehörenden Teile zueinander passen. Erst dann ist die Änderung abgeschlossen.

### Mit CSS-Variablen zuverlässig rechnen

Wenn ein Projekt eine Variable festlegen kann und danach eine Regel mit ihr rechnet, sollte die Berechnung nicht durch die Art und Weise, wie das Projekt die Variable speichert, beeinträchtigt werden. Der dimensionslose `0`, der aus der Länge subtrahiert wird, macht den gesamten `calc()` ungültig, und die Deklaration verschwindet.

- Die Nulllänge wird geschrieben als `calc(var(--sf-px) * 0)`.
- Die Variable, in die der nackte `0` geschrieben wird, wird als Länge über `@property` ab `syntax: '<length>'` registriert.

### Vorgehen bei Änderungen an Komponenten

1. Listen Sie für jede Größe die Bestandteile der Komponente auf und vergleichen Sie sie mit der Größenskala.
2. Überprüfen, ob der vertikale Abstand dem Rahmen Platz gibt und die Höhe `H` beträgt.
3. Ermitteln Sie die zusammengehörenden Paare, etwa Eingabefeld und Liste, Beschriftung und Bedienelement oder Schaltfläche und Bedienfeld. Messen Sie ihre gemeinsamen Ausrichtungen sowohl auf dem Desktop als auch bei mobiler Breite.
4. Den Mechanismus in den kontraktbasierten Test aufnehmen und den Browser-Messwert hinzufügen oder erweitern.

### Siehe auch

- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/): Übersicht der Stufen.
- [Innenabstand von Bedienelementen und gemeinsame Ausrichtung](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung)
- [Was halten die Prüfungen ](#was-die-tests-prüfen) – Prüfungen, die die Regeln halten.

## Wie die Vorgaben zusammenhängen

Dieses Kapitel fasst die Werte der Teile in eine Kette zusammen und zeigt, welche Prüfungen sie enthält. Es hilft vorherzusagen, was sich ändert, wenn ein einzelnes Glied verändert wird.

Die Wertkette sieht wie folgt aus:

```text
Primitive (rem)
  └─ Stufe der adaptiven Skala (mob). / nach.)
       ├─ Schriftgröße und Zeilenhöhe → Textrollen
       │     └─ Höhe der Zeile S → Höhe des Bedienelements S → Größen der Kontrollteile
       ├─ Abstand → Rollen für Abstände im Inhaltsfluss
       │     └─ Abstand des Blocks N ─┐
       └─ Radius N ─────────────┴→ Regel der Hierarchie
```

Praktische Folgen:

- Ändert sich die Schriftgröße der Stufe `1`, ändern sich auch Höhe, Symbole und Abstände der Bedienelemente auf Stufe `1`. Die Ausrichtung in der Zeile bleibt erhalten;
- Die Skala der Intervalle wurde geändert – der Textstrom und die eingebetteten Blöcke haben sich neu angeordnet.
- Die Rolle des Fokus, die Grenzen oder der Radius wurde geändert – die Änderung betrifft alle Komponenten, da keiner das eigene Wert speichert.

### Was die Tests prüfen

| Regel | Prüfung der Quellen des Frameworks |
| :--- | :--- |
| Vertikaler Vertrag und generierte Variablen | `adaptive-sizing:check`, `test:adaptive-sizing`, `adaptive-sizing-contract` |
| Textrollen, Header in Core und in den Hilfsprogrammen | `typography-54-contract` |
| Die Unterschrift wächst nicht mit dem Bildschirm. | `label-role` |
| Abstände im Inhaltsfluss und in der Dokumentation | `ui-doc-content-spacing-sync`, `test:public-docs` |
| Drei Feldgrößen | `field-sizes` |
| Zwei Symbolleisten | `icon-size-rule` |
| Die Rollen der Radien unterscheiden sich und werden verwendet. | `radius-roles` |
| Rollen für Rahmen und Kontrast von Bedienelementen | `border-roles`, `control-boundary` (Vertrag und Browser) |
| Höhe – Paar von Oberfläche und Schatten | `elevation-shadow` |
| Fokusschleife und ihr Kontrast | `focus-ring-mechanism`, `focus-ring-contrast` (Browser) |
| Logische Seiten | `ltr-rtl-source-contract`, `logical-icon-aliases` |
| Sprach der Seite | `page-language` (Vertrag und Browser) |
| Geometrie nach Größenstufe | Browser-Messungen `*-composition` |

### Siehe auch

- [Senkrechtlicher Vertrag](/de/guide/size-and-type/adaptive-sizing/#vertikale-maße) — senkrechtlicher Vertrag.
- [Geometrie: Standard und Prüfung](#geometrie-standard-und-prüfung) – Standardgeometrie.
- [Lebenszyklus von Änderungen und Kompatibilität ](/de/guide/connection/change-lifecycle/) – Kompatibilität von Namen bei Updates.
