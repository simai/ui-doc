---
title: "Sprache"
description: "Die Dateien lang/&lt;Sprache&gt;.json enthalten die Beschriftungen einer Smart-Komponente. Dieses Kapitel behandelt Texte für Regeln und feste Listen, Sprachwahl, Sprachwechsel, fehlende Übersetzungen und Pluralformen."
---

# Sprache

Alle Texte, die eine Komponente anzeigt oder vorliest, gehören in ihre Sprachdateien `lang/<Sprache>.json`. Diese Dateien werden mit der Komponente ausgeliefert. Das Manifest enthält die technischen Namen. Hier erfahren Sie, wie Textschlüssel, feste Listen, Sprachwahl, fehlende Übersetzungen und Pluralformen behandelt werden.

## Sprachdatei

```json
{
  "title": "Liste der Einträge",
  "settings": {"collection": "Abschnitt"},
  "values": {"selected": "Ausgewählt", "total": "Einträge"},
  "events": {"open": {"label": "Die Aufzeichnung ist geöffnet", "carries": {"id": "Code zur Aufzeichnung"}}},
  "actions": {"refresh": {"label": "Aktualisieren"}, "delete": {"label": "Eintrag löschen", "with": {"ids": "Aufzeichnungsnummern"}}},
  "keys": {"chosen": "Ausgewählte Eintrag"},
  "roles": {
    "search": {"title": "Suche", "settings": {"label": "Eintrag suchen"}},
    "confirm": {"title": "Bestätigung", "words": {
      "delete": {"one": "{n} Eintrag löschen?", "other": "{n} Einträge löschen?"}}},
    "toast": {"words": {"delete-failed": "Löschen fehlgeschlagen"}}
  },
  "rules": {"r-open": "Datensatz öffnen"},
  "runtime": {
    "decrement": "Wert verringern",
    "inherited": "geerbt",
    "close": "Schließen",
    "total": {"one": "{n} Eintrag", "other": "{n} Einträge"}
  }
}
```

| Abschnitt | Beschriftete Inhalte |
| :--- | :--- |
| `title` | Die Komponente selbst |
| `settings`, `values`, `events`, `actions` | Die Schnittstelle für Studio, Dokumentation und Protokoll |
| `keys` | Schlüssel der Komposition mit dem Eigentümer `logic` |
| `roles` | Name und Texte der Rolle: feste Einstellungen unter `roles.<Rolle>.settings.<Konfiguration>`, Regelcodes unter `roles.<Rolle>.words.<Code>`, feste Listen unter `roles.<Rolle>.items.<Wert>` und `roles.<Rolle>.columns.<Schlüssel>` |
| `rules` | Name der Regel anhand ihrer `id` |
| `runtime` | Eigene Texte der Komponente, die auf der Seite erscheinen |

- Übertragbare Felder und Parameter verwenden Begriffe aus dem gemeinsamen Glossar. Das Studio wählt anhand desselben Begriffs das passende Feld für einen Parameter aus und kennzeichnet die Zuordnung.
- Bei einer fehlenden Beschriftung meldet die Prüfung einen Hinweis.
- Namen, die im Studio eingegeben werden, landen in der Sprachdatei der Komposition. Unter `roles` stehen Rollenname und Texte fester Einstellungen, unter `rules` der Regelname.
- Die Bezeichnung für ein komponenteneigenes Verb (`"own-verb": true`) steht unter `events.<Name>.label` in der Sprachdatei.

## Texte einer Komponente

Texte wie „Wert verringern“, „geerbt“ oder „Schließen“ werden im Abschnitt `runtime` gepflegt.

- Der Build registriert diese Texte in `SF.language`.
- Eine Einstellung kann einen solchen Text als Standardwert verwenden: `"default-from": "runtime.decrement"`.
- Eine Einstellung kann der Seitensprache folgen: `"from-page": "lang"`. Die Sprache beeinflusst die Darstellung einer Zahl. Der Formularwert selbst bleibt sprachunabhängig.

## Text zu einem Code aus einer Regel

Eine Regel übergibt dem Baustein einen Code und eine Zahl (siehe [Regeln](/de/guide/smart-components/rules/#codes-als-ausgaben-von-regeln)). Den zugehörigen Text liefert die Sprachdatei der Komposition.

- Die Texte einer Rolle können `words.<Code>` enthalten: entweder einen Text oder ein Objekt mit Pluralformen und dem Platzhalter `{n}`. `Intl.PluralRules` kennt die Kategorien `zero`, `one`, `two`, `few`, `many` und `other`. `other` ist Pflicht. Jede Form außer `zero` enthält `{n}`.
- Wird ein Baustein mit `code` und `count` angefordert, verwendet er für `roles.<Rolle>.words.<Code>` das Wörterbuch seiner Komposition. Die passende Wortform bestimmt er anhand der Zahl und der Sprache des Elements.
- Ein Code ist ein technischer Name in kebab-case. Bei einem unbekannten Code verwendet der Baustein zuerst `message` des Hosts und anschließend seinen eigenen Text. Er protokolliert eine Warnung.
- Im Code, der im Regel als konstantes Wert (`{"value": "delete-failed"}`) festgelegt ist, sind die Wörter in jedem übergebenen Datei-Objekt enthalten – dies ist Prüfung 12. Der von dem Host gelesene Code – `{"from": "reason"}` Fakt `failed` oder `{"outcome": "reason"}` in der „anderen“ Verzweigung – gehört dem Host: Die Wörter nennen die Gründe, die die Komposition erwartet.

Auf dem Teststand der Administrationsoberfläche übergaben die Regeln drei Codes mit Pluralformen an den Bestätigungsdialog, fünf Codes an die Benachrichtigung auf der Seite und einen an eine kurz eingeblendete Meldung.

## Texte für feste Auswahllisten

Über eine Rolle kann ein Baustein eine feste Liste erhalten, etwa Auswahloptionen, Registerkarten, Schaltflächen einer Gruppe oder Tabellenspalten. Das Manifest enthält die Werte für Regeln und Host. Die angezeigten Texte stehen in der Sprachdatei.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "Status", "items": {"open": "Offen", "won": "Gewonnen", "lost": "Verloren"}},
  "table":  {"title": "Verkaufschancen", "columns": {"title": "Verkaufschance", "amount": "Betrag"}}
}
```

- Ein fester Listeneintrag enthält im Manifest ausschließlich seinen Wert und technische Felder. Einträge in `items` und `options` verwenden `value` oder, wenn sie wie bei `sf-tabs` kein `value` besitzen, `id`. Spalten verwenden `key`. Prüfung 12 lehnt Textfelder (`label`, `text`, `title`, `hint`, `placeholder`, `description`) in festen Einträgen ebenso ab wie einfache Zeichenfolgen als Einträge.
- Die Beschriftungen stehen in der Sprachdatei unter `roles.<Rolle>.items.<Wert>` und `roles.<Rolle>.columns.<Schlüssel>`. Jeder Schlüssel benennt einen Eintrag der festen Liste einer Rolle. Für jeden Eintrag muss in jeder ausgelieferten Sprachdatei eine Beschriftung vorhanden sein.
- Der Baustein erhält die Liste mit Beschriftungen in der Sprache des Elements. Welches Feld die Beschriftung enthält, bestimmt das Eintragsformat: `label` oder `text`.
- Bei einer an einen Schlüssel gebundenen Liste liefert der Host sowohl die Daten als auch die Beschriftungen. Für solche Einträge gibt es keine Schlüssel in der Sprachdatei.

## Welche Sprache verwendet wird

Seit dem Beschluss vom 26. Oktober 2026 gilt: **Die Sprache eines Seitenabschnitts hat Vorrang vor der Sprache der gesamten Seite.** Die Reihenfolge lautet:

1. Text, der direkt am Element als Attribut oder Einstellung gesetzt ist.
2. Das nächste umschließende Element mit `[lang]` unterhalb von `<html>`.
3. Die mit `SF.language.use(<Sprache>)` gewählte Seitensprache. Der Aufruf setzt zugleich `<html lang>`.
4. `<html lang>`;
5. `en`.

Regionale Sprachvarianten werden auf ihre Basissprache zurückgeführt, zum Beispiel `de-DE` → `de`.

```html
<html lang="de">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- verwendet deutsche Beschriftungen -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- verwendet englische Beschriftungen,
                                                      auch nach SF.language.use('de') -->
    </section>
  </body>
</html>
```

## Sprache zur Laufzeit wechseln

Ein einzelner Observer überwacht die `lang`-Attribute des Dokuments. Ändert sich eines davon, aktualisiert das SIMAI Framework die betroffenen Elemente darunter. Komponenten folgen `[lang]` ohne Neuladen und ohne einen zusätzlichen Aufruf von `SF.language.use`.

## Fehlende Übersetzungen

Fehlt ein Text, verwendet die Laufzeit zuerst den englischen Text, danach die Ausgangssprache der Komponente und schließlich den Schlüssel selbst. Bei den beiden letzten Ausweichstufen protokolliert sie eine Warnung. Ein Schlüssel gilt nie als lesbarer Ersatztext.

## Pluralformen

Ein Text in `runtime`, der eine Zahl entgegennimmt, enthält ein Objekt mit Pluralformen. `Intl.PluralRules` wählt anhand der Sprache des Elements die passende Form. Für Deutsch ergibt sich:

| Zahl | Pluralkategorie | Text |
| :--- | :--- | :--- |
| 1 | `one` | 1 Eintrag |
| 3 | `other` | 3 Einträge |
| 25 | `other` | 25 Einträge |
| 1,5 | `other` | 1,5 Einträge |

## Sprachdateien mit der Komponente ausliefern

- Der Build liefert für jede Komponente `lang/<Sprache>.json` aus und registriert daraus die Texte des Sets. Jeder Text des Sets lässt sich so in den Sprachdateien finden.
- Statisches Markup wird für jede ausgelieferte Sprache erzeugt: `static/<Vorlage>/<Beispiel>.<Sprache>.html`.
- Jede ausgelieferte Sprachdatei muss die gesamte Schnittstelle und alle zu `logic` gehörenden Schlüssel beschriften. Sie muss außerdem jeden Text aus `runtime` der Ausgangssprache sowie Beschriftungen für jeden festen Regelcode und jeden festen Listeneintrag enthalten. Der Build prüft diese Bedingungen.

## Siehe auch

- [Barrierefreiheit](/de/guide/smart-components/accessibility/) – Ansagen für Screenreader.
- [Fenster und Panels](/de/guide/smart-components/layers/) – die Sprache einer über ein Portal dargestellten Ebene.
- [Namen und gemeinsamer Wortschatz](/de/guide/smart-components/names/) – das Glossar der Datenbegriffe.
