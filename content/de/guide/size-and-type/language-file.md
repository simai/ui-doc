---
title: "Standard für Sprachdateien"
description: "Sprachdateien bündeln Texte je Sprache und Paket. Erfahren Sie, wie Sie fehlende Übersetzungen finden, wie der englische Ersatztext funktioniert und wie Sie Sprachen oder einzelne Bezeichnungen registrieren."
---

# Standard für Sprachdateien

Die Sprachdatei ist eine Liste von Wörtern: Sie kann von der Framework-Command, vom Produkt oder von jedem Entwickler erstellt werden, ohne einen einzelnen Komponente zu ändern. Diese Seite beschreibt, wie die Datei aufgebaut ist, von wo ein Komponente ein Wort übernimmt und wie ein eigener Sprachspeicher hinzugefügt oder ein Wort korrigiert werden kann.

Wie ein Komponente die Sprache anhand der Seitenmarkierung bestimmt, wird in dem Kapitel [Schnittstelle-Sprache](/de/guide/size-and-type/language/) beschrieben.

## Überblick

- **Nur Englisch ist in die Komponenten integriert.** Er ist in jeder Ausführung enthalten und erfordert keine Anfrage; die Komponente wird daraufhin zurückgesetzt.
- **Sprache – ein Datei pro Sprache und Lieferung:** ein für das Framework, ein für das Paket `pro`, ein für das eigene Produkt. Ein gemeinsamer Wörterbuch existiert nicht: jeder Komponente trägt ihre eigenen Wörter. Russisch ist ein solcher Sprachdatei des Framework, wie die anderen.
- Die Sprache kann teilweise auftreten. Ein Wort, das im Datei nicht enthalten ist, wird vom Komponenten auf Englisch ausgegeben, während die Prüfung angibt, welche Wörter fehlen.
- **Ihr Sprache oder ein Wort – in einer Zeile** in Ihrem Code, genauso wie das Framework seine Dateien einbindet.

## Beispiel

Kein deutscher Text in den Komponenten: die Seite registriert Wörter aus einer Datei in einer einzigen Zeile. Die Datei ist absichtlich unvollständig: das Wort „aus 12“ fehlt in der Pagination, es bleibt daher englisch – „of 12“. Die Schaltfläche ändert ein Wort direkt über der Datei: der Name der nächsten Seiten schaltfläche.

:::example {id="guide/language-file" label="Eigene Sprache"}
:::

```js
SF.language.registerAll(pack.lang, pack.words);                       // vollständige Sprachdatei
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // ein Wort
```

`registerAll(Code, Wörter)` nimmt einen Teil der `words`-Datei wie gewünscht auf: Wörter pro Komponente, dann pro Schlüsseln. Wörter ergänzen bereits registrierte, weshalb ein Wort korrigiert werden kann, ohne die übrigen zu wiederholen.

## Dateiformat

Sprachdatei – JSON-Format `simai.language-pack`:

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "Entwurf, wartet auf der Prüfung durch den Sprachträger.",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| Feld | Pflichtiges | Was bedeutet das? |
| :--- | :--- | :--- |
| `schema` | ja | Immer `simai.language-pack`. |
| `schema_version` | ja | `1`. Eine Version, die der Komponente unbekannt ist, wird nicht gelesen. |
| `lang` | ja | Sprachcode in Kleinbuchstaben: `de`, `es`, `pt-br`. Die Sprachdatei mit Region wird vor der Datei des Sprachpakets überprüft. |
| `words` | ja | Wörter: je nach Komponente, dann nach Schlüsseln. |
| `delivery` | nein | Whose words: `framework` (default), `pro`, `chart` oder der Name seines Produkts. Die Worte „Framework“ werden den Wörtern einer anderen Lieferung untergeordnet. |
| `name` | nein | Der Sprachname auf dem Sprach selbst: `Deutsch`, `Español`. |
| `dir` | nein | Richtung des Schreibens: `ltr` (Standard) oder `rtl`. |
| `status` | nein | `draft`, solange der Sprachträger die ganze Datei nicht vollständig gelesen hat, dann `reviewed`. |
| `review` | nein | Wer hat die Datei überprüft oder was bleibt noch zu überprüfen? |
| `coverage` | nein | Wie viele Lieferdateien werden übertragen; die Assembly speichert. |

An der oberen Ebene gibt es keine weiteren Felder: Datumsangaben, Monate, Zahlenformate oder Regeln für die Mehrzahl im Datei (vgl. [Zahlen und Datumsangaben](#zahlen-und-datumsangaben)).

### Komponenten und Schlüssel

`words` ist nach dem Namen aufgeteilt, unter dem der Komponente ihre Wörter registriert: dem Smart-Component-Tags (`sf-pagination`, `sf-input-date`) oder dem Namen der Komponente in Klassen aus ihrer Dokumentation (`sf-modal`, `sf-toast`). Die Schlüssel sind dieselben wie im englischen Komponentendatei `lang/en.json`, im Abschnitt `runtime`, mit Bindestrich: `next-label`, `nothing-found-title`.

- Ein Schlüssel, der im englischen Datei nicht vorkommt, kann nicht existieren – es handelt sich um einen Fehler der Datei.
- Ein Schlüssel, der in Ihrer Datei nicht vorkommt, ist kein Fehler: Das Wort wird englisch ausgesprochen.
- Ausdrücke für Studio und Dokumentation (`title`, `events`, `settings`) sind keine Benutzeroberflächenwörter, sie werden in der Sprachdatei nicht enthalten.

### Platzhalter und Satzzeichen

Wort – Zeichenkette. Klammern werden vom Komponenten ausgefüllt:

- `{n}` — Zahl, die mit Ziffern und Trennzeichnen der Seite geschrieben ist;
- `{name}`, `{count}`, `{page}`, `{total}` und andere – Text, der der Komponente übergeben wird.

Das Wort verwendet die gleichen Substitutionen wie das russische Wort, wobei die Länge nicht kleiner und nicht größer ist und die Platzierung beliebig ist: „Laden von {name}“ auf Deutsch – „{name} wird geladen“. Anführungszeichen, Dezimalpunkt und Leerzeichen vor `%` folgen den Regeln der Sprache.

### Pluralformen

Das Wort, das von der Zahl abhängt, ist ein Objekt mit Formen für jede Sprachkategorie aus `Intl.PluralRules`; die Form `other` ist immer vorhanden.

| Sprache | Kategorien | Beispiel |
| :--- | :--- | :--- |
| englisch `en`, deutsch `de` | `one`, `other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| spanisch `es`, französisch `fr`, italienisch `it`, portugiesisch `pt-BR` | `one`, `many`, `other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}` — `many` nur für runde Millionen |
| `ru` | `one`, `few`, `many`, `other` | `{"one": "{n} Ergebnis", "few": "{n} Ergebnis", "many": "{n} Ergebnisse", "other": "{n} Ergebnis"}` |
| arabisch `ar` | `zero`, `one`, `two`, `few`, `many`, `other` |  |
| chinesisch `zh-Hans`, japanisch `ja`, koreanisch `ko` | `other` | `{"other": "{n} 个结果"}` |

Der Browser bestimmt selbst die Kategorien eines beliebigen Sprachens: `new Intl.PluralRules('de').resolvedOptions().pluralCategories`.

### Zahlen und Datumsangaben

In der Datei finden sie sie nicht. Zahlen, Datumsangaben, Namen der Monate und der Tage der Woche, „5 Minuten vor“, Namen von Sprachen und Ländern der Komponente werden im Sprachkontext durch `Intl` dargestellt. Wörter, die ein Datum oder eine Uhrzeit enthalten, erhalten diese durch Einfügen bereits vorher festgelegter Werte: `"saved": "Projekt um {time} gespeichert"`.

Nicht alle Browser kennen alle Sprachen gleich: Wenn der Browser keine Daten zu einer Sprache besitzt, werden Monate als `M01` angezeigt. Prüfen Sie die Datumsformate Ihrer Sprache in den Browsern, in denen Ihre Benutzer aktiv sind.

## Wie das Framework den Anzeigetext auswählt

Auf der Seite auf der Sprache `de` nimmt der Komponente das erstmals gefundenene:

1. Attribut des eigenen Komponenten (`next-label="…"`) – dieser Name wurde vom Seitenautor vergeben;
2. Wort, das durch das Produkt registriert wurde: als Datei oder als ein Wort;
3. Wort aus der Datei des Framework-Sprachdateis;
4. In der Komponente selbst hinterlegter Text. Eingebaut sind nur die englischen Texte.
5. Das gilt auch für die Sprache ohne Region: für `de-AT` — `de`;
6. das englische Wort – die Prüfung markiert es als fehlend;
7. Der selbstähnliche Schlüssel ist sichtbar, wird aber nicht in einen leeren Platz umgewandelt.

## Sprachdatei für eine Seite laden

Die Seite in einem Sprachumgebung, für die ein Datei „Framework“ vorhanden ist, lädt diese selbst. Der Kernel lädt die Kernwörter (`core/lang/<Code>/core.json`) sowie Teile der Komponentenfamilien, die auf der Seite vorhanden sind (`core/lang/<Code>/<Familie>.json`, Liste befindet sich in `core/lang/index.json`). Der Teil der Seite mit eigener `[lang]` erhält seine Sprache, sobald der entsprechende Komponententeil das erste Mal ein Wort sucht. Eine englische Seite lädt nichts.

| Aufruf | Funktion |
| :--- | :--- |
| `SF.language.load(Code)` | Lädt alle Sprachteile gleichzeitig. |
| `SF.language.addPack(Code, Adresse)` | Verbindet die Produkt-Sprachdatei – eine Datei. |
| `SF_BOOT_CONFIG.languages = {Code: Adresse}` | Das gilt auch beim Start des Kerns. |

### Russischsprachige Website: Sprachdatei vor dem Framework-Kern laden

```html
<html lang="ru">
<head>
  <script src="/assets/simai/distr/core/lang/ru.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

`core/lang/ru.js` ist ein gewöhnliches Skript mit dem vollständigen russischen Sprachpaket. Wird es vor dem Framework-Kern geladen, stehen die Texte schon bei der ersten Anzeige bereit. Das Skript benötigt weder einen Server noch `fetch`. Es funktioniert offline und bei direkt vom Datenträger geöffneten Seiten. Für eine Ein-Datei-Version setzen Sie den Inhalt vor den Framework-Kern in dasselbe `<script>`. Sie können die Sprachdatei auch später laden. Die Komponenten aktualisieren sich dann einmal.

Ohne diese Zeile funktioniert die russische Seite wie eine Seite auf einem beliebigen Sprachkonto mit der Datei: das Kernsystem lädt die erforderlichen Teile.

### Auf die Seitensprache warten

Während die Seiteninhalte des jeweiligen Sprachs aufgeladen werden, hält der Loader die Skripte der Komponenten, die hinzugefügt wurden, und lädt sie bereits vorab, sodass nichts später eintritt als ohne Wartezeit. Die Wartezeit beträgt nicht mehr als 800 ms; danach wird die Komponente in englischer Sprache angezeigt und wird neu gezeichnet, sobald die Wörter eingetroffen sind. Dies gilt für jede Sprache mit einer Datei und einer Produktdatei aus `SF_BOOT_CONFIG.languages`.

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script>  <!-- ms; 0 — Warten Sie nicht. -->
```

Wenn `ru.js` vor dem Kernel angeschlossen ist, gibt es nichts zu warten.

## Eigene Sprache mit einem Aufruf registrieren

Liegt die Sprachdatei bereits im Speicher (etwa als Teil des Produktbundles oder weil der Server sie mitgeliefert hat), genügt ein Aufruf zur Registrierung:

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

Geben Sie im Feld `"delivery"` den Namen Ihres Produkts an. Dadurch haben Ihre Bezeichnungen Vorrang vor den Framework-Texten derselben Sprache.

## Einzelne Bezeichnung überschreiben

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null);   // Eigene Einträge für diese Komponente entfernen
```

Auf dieselbe Weise können Sie eingebaute Bezeichnungen ersetzen. Soll die Änderung nur für ein einzelnes Element gelten, verwenden Sie dessen Attribut, zum Beispiel `<sf-pagination next-label="Weiter">`.

## Fehlende Übersetzungen

Fehlt ein Eintrag in der Sprachdatei, verwendet die Komponente den englischen Text. Die Seite bleibt nutzbar, sodass sich ein Sprachpaket schrittweise ergänzen lässt.

## Hinweise zum Übersetzen

Die Datei wird für Menschen erstellt, die diesen Sprach täglich lesen: Der Übersetzung ist nicht wörtlich, sondern natürlicher.

- **Anruf.** Die Form, in der Programme in dieser Sprache einem unbekannten Menschen begegnen: das deutsche `Sie` (`Wählen Sie eine Datei`), das französische `vous`, die höfliche Form des japanischen.
- **Direktheit.** Schaltflächen – kurze Verben in der üblichen Form der Sprache (deutscher Infinitiv: `Schließen`, `Speichern`); der Fehler sagt, dass etwas gemacht werden soll, nicht dass es kaputt gegangen ist.
- **Gewöhne Wörter.** Wörter von Betriebssystemen und großen Diensten in diesem Sprach, nicht ein Wort für Wort Übersetzung aus Russisch oder Englisch.
- **Reihenfolge und Zahlen.** Die Substitution steht dort, wo die Sprache sie einfügt; ordinalen Zahlen entsprechend der Schreibweise der Sprache (`3. Schritt`, `Seite {page}`).
- **Keine Zusammenfügung.** Eine Phrase aus Teilen kann nicht übersetzt werden. Falls ein Komponente ein Wort mit einer Zahl oder einem Namen im Code verklebt, handelt es sich um einen Defekt der Komponente: Es muss ein einziges Wort mit Platzhalter sein.
- **Status.** Maschinelles oder unüberprüfter Übersetzung – `"status": "draft"`; `reviewed` legt nur den Muttersprachler, der jedes Wort gelesen hat, fest und bezeichnet sich in `review`.

## Siehe auch

- [Sprache des Interfaces](/de/guide/size-and-type/language/) – wie der Komponente die Sprache auswählt und welche Wörter der Komponenten zur Verfügung stehen.
- [Schriftrichtung ](/de/guide/size-and-type/directions/) – Rechtsauflehnung.
