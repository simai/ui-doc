---
title: "Schreibrichtung"
description: "Das Framework unterstützt Schriften von links nach rechts (LTR) und von rechts nach links (RTL)."
---

# Schreibrichtung

Das Framework unterstützt die Schreibrichtung von links nach rechts (LTR) und von rechts nach links (RTL). In diesem Kapitel wird erklärt, wie Seiten festgelegt werden können, sodass der Interface korrekt gespiegelt wird, ohne dass eine separate Layout-Struktur erforderlich ist.

## Zeilenanfang und Zeilenende

Bei RTL wird nicht nur der Text, sondern auch Abstände, Symbole, Menüs und Navigation gespiegelt. Deshalb weist das Framework für Seiten, die von der Schriftrichtung abhängen, nicht auf „links“ und „rechts“, sondern auf **„Anfang“ (`start`)** und **„Ende“ (`end`)** der Zeile. Bei RTL befindet sich der Anfang rechts.

Die Richtung wird durch den Attribut `dir` des Dokuments oder des Containers festgelegt. Die Komponenten bestimmen sie über CSS und DOM: Die Daten werden nicht umgeordnet.

```html
<div dir="rtl" class="p-inline-start-4">Beginn der Zeile rechts</div>
```

### Beispiel

Das Beispiel verwendet denselben Abstand am Zeilenanfang für beide Schreibrichtungen. Vergleichen Sie die Position der Beschriftung in den beiden Bereichen.

:::example {id="guide/directions" label="Ein Abstand"}
:::

Was wichtig ist:

- **`dir` folgt nicht aus `lang`.** Die Sprache und die Richtung werden separat festgelegt: Eine Seite in arabischer oder hebräischer Sprache benötigt beide Attribute, `<html lang="ar" dir="rtl">`. Das Kernsystem setzt `dir` auf `<html>`, sofern es dort nicht bereits vorhanden ist, und nimmt den Wert aus dem berechneten CSS-Richtung, nicht aus der Sprache. Das Attribut `lang` wird das Kernsystem niemals setzen: Es wird von der Seite selbst geschrieben.
- **Komponenteneigene Pfeile werden automatisch gespiegelt**, etwa in der Seitennavigation, in Menüs und in der Brotkrumennavigation. **Vom Projekt gesetzte Symbole** (`icon-start`, `icon-end` an einer Schaltfläche oder ein Symbol im Markup) bleiben unverändert. Wählen Sie für RTL ein passendes Symbol oder spiegeln Sie es mit einer eigenen Regel, zum Beispiel `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`. Die Symbolschrift spiegelt keine Zeichen, auch nicht `arrow_*`, `chevron_*` oder `keyboard_arrow_*`.
- **Wechsel von `dir` während der Seite-Arbeit.** Die Stile nach `[dir="rtl"]` und `:dir()` werden sofort angewendet. Komponenten, die die Position über ein Skript bestimmen (Kalender, Popup-Fenster), lesen die Richtung beim nächsten Öffnen.
- **Ausgeklappte Panels.** Die Liste `sf-dropdown`, der Kalender `sf-input-date`, das ausklappbare Panel und die Hinweise folgen der Richtung, in der sich der Komponente oder ihr Trigger (der nächstgelegene Vorfahre mit `dir`, andernfalls `html`) befindet, und nicht der Richtung, in die das Panel ausgeklappt ist. Daher reicht es, `dir` auf der Umhüllung der Komponente zu platzieren: Eine Anordnung auf `body` ist nicht erforderlich.

## Regeln

- Abstande und Positionierung innerhalb der Zeile werden durch **logische Eigenschaften** definiert: `padding-inline-start`, `margin-inline-end`, `inset-inline-start`. Die Hilfsfunktionen für horizontalen Abstand sind logisch: `p-inline-start-N`, `p-inline-end-N`, `p-x-N`, `m-inline-start-N`. Physikalische `left`/`right` existieren bei ihnen nicht.
- Die vertikalen Seiten (`top`, `bottom`) hängen von der Schriftrichtung nicht ab.
- Die Koordinaten des Fensters, die Position beim Ziehen und die Geometrie des Schiebereglers sowie der Code von externen Bibliotheken bleiben physisch: es handelt sich um ein Maß, kein Seitenwert der Zeile.
- Der Richtungsabhängige Versatz `translateX` erfordert eine explizite Zweigstruktur für RTL: Die Änderung des Positionsattributs allein ist nicht ausreichend.
- Die Assembly fügt vor dem logischen Eigenschaftsdeklaration einen physischen Sicherungsvarianten für alte Browser hinzu; die logische Deklaration bleibt die Hauptversion.

## Namen der Komponentenoptionen

Bei Smart-Componenten werden die Seiten ebenfalls bezeichnet als `icon-start` und `icon-end` bei der Schaltfläche und dem Badge, `icon-start` und `text-end` beim Feld. Die Position der ausklappbaren Leiste wird als `inline-start` oder `inline-end` festgelegt. Weitere Details finden Sie auf den Seiten zu den Komponenten im Handbuch.

- Empfohlen ist, die russische Seite im Spiegelmodus zu überprüfen: so werden Stellen sichtbar, an denen versehentlich physische Personen genannt wurden.

## Siehe auch

- [Arten von Werten](/de/guide/size-and-type/scales/#arten-von-werten) – Werte für Richtungen und Ausrichtungen.
- [Wie das Namen der nützlichen Anwendung ](/de/guide/utilities/naming/) structuriert ist und [Werte ](/de/guide/utilities/values/) – Syntax logischer nützlicher Anwendungen.
- [Komponenten](/de/components/) und [Smart-Komponenten](/de/smart/) – Richtungsoptionen der einzelnen Komponenten.
- [Sprache des Interfaces](/de/guide/size-and-type/language/) – die Sprache der Seite, die separat vom Richtung angegeben wird.
