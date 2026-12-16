---
title: "Sprache der Benutzeroberfläche"
description: "Komponenten stellen eigene zugängliche Namen, Standardbeschriftungen und Meldungen bereit."
---

# Sprache der Benutzeroberfläche

Die Komponenten des Frameworks ersetzen automatisch Teile von Wörtern: die verfügbaren Schaltflächennamen, Standardbezeichnungen und Meldungen. Dieser Abschnitt beschreibt, wie eine Komponente die Sprache dieser Wörter anhand der Seitenstruktur auswählt.

## Grundregel

Komponenten des Frameworks sprechen **auf der Sprache der Seite**, wenn sie Wörter dieser Sprache verwenden, und **auf Englisch** in allen anderen Fällen. Es handelt sich um ihre eigenen Wörter: um verfügbare Schaltflächenbezeichnungen, Standardunterschriften, Tastaturhinweisen, Nachrichten.

Die Sprache wird durch eine Regel für alle Komponenten festgelegt:

> Das nächste `lang` unterhalb von `<html>` → die mit `SF.language.use()` gewählte Sprache → das `lang` des Dokuments → Englisch.

Die Komponente sucht nach dem nächsten Attribut `lang`. Dabei überschreitet sie bei Bedarf Shadow-DOM-Grenzen und berücksichtigt auch umgebende Hostelemente. Ein Abschnitt mit eigenem `lang` verwendet deshalb seine eigene Sprache. Ohne ein solches Attribut gilt zuerst die über `SF.language.use()` gewählte Sprache, danach `lang` am Dokument und schließlich Englisch. Alle Komponenten folgen derselben Reihenfolge.

```html
<html lang="de">
  …
  <sf-tag closable text="Bericht"></sf-tag>
  <!-- Mit registriertem deutschem Sprachpaket: „Entfernen“ -->
</html>
```

Bei `sf-tag` ist `kind="checkbox"` voreingestellt. Mit dem Attribut `closable` erhält das Tag eine Schaltfläche zum Entfernen.

Die Sprache kann auch für einen Teil der Seite festgelegt werden:

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- Feld und Ländernamen auf Englisch -->
</section>
```

## Wie das Framework den Anzeigetext auswählt

Für jede Bezeichnung verwendet die Komponente den ersten Treffer in dieser Reihenfolge:

1. Explizites Attribut an der Komponente: Die angegebene Beschriftung erscheint unverändert, unabhängig von der gewählten Sprache;
2. Vom Projekt für diese Sprache registrierter Text (siehe [Eigene Sprachen und explizite Sprachauswahl](#eigene-sprachen-und-explizite-sprachauswahl));
3. Text aus der Sprachdatei des Frameworks. Für Englisch wird der eingebaute Text der Komponente verwendet. Russisch wird ebenfalls als Sprachdatei bereitgestellt (siehe [Standard für Sprachdateien](/de/guide/size-and-type/language-file/));
4. Schritte 2–3 für eine Sprache ohne Region: für `pt-BR` — `pt`;
5. Schritte 2–3 für Englisch;
6. Zuletzt der Schlüssel selbst. So bleibt der fehlende Text erkennbar und es entsteht keine leere Stelle.

Fehlt eine Übersetzung im Projekt, bleibt die Anzeige auf Englisch.

## Eigene Sprachen und explizite Sprachauswahl

Die von der Komponente nicht vorhandenen Wörter fügt das Projekt selbst hinzu, ohne Änderungen am Framework vorzunehmen:

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // Die Sprache für die ganze Seite eindeutig auswählen
SF.language.use(null);   // Die explizite Auswahl entfernen und erneut dem Attribut folgen lang
```

- `SF.language.register(component, code, words)` fügt Wörter aus einem Komponenten hinzu, `registerAll(code, byComponent)` fügt sofort mehrere hinzu. Die Wörter ergänzen bereits registrierte Einträge, während `words = null` sie für diese Sprache entfernt. Die Schlüssel sind identisch mit denen in den Dateien der Sprachkomponenten, getrennt durch ein Bindestrich: `show-more-text`, `pages-label` (siehe [Komponenten und Schlüssel](/de/guide/size-and-type/language-file/#komponenten-und-schlüssel)).
- `SF.language.use(code)` wechselt die Sprache sofort. Die Smart-Komponenten aktualisieren sich ohne Neuladen der Seite. Die Auswahl setzt auch `lang` am Element `<html>`, sodass Browser, assistive Technologien und Selektoren mit `:lang()` dieselbe Sprache erkennen. Beim ersten Anzeigen gilt `lang` aus dem Markup. Die Auswahl bestimmt außerdem die Formatierung: Komponenten, die über `Intl` Monats- und Wochentagsnamen ermitteln (etwa der Kalender `sf-input-date`), verwenden die gewählte Sprache samt Region (`use('ar-EG')`). Laut den `Intl`-Daten des Browsers schreibt `ar` Jahreszahlen mit lateinischen Ziffern und `ar-EG` mit arabisch-indischen. Bei Codes ohne Region (`use('ru')`, `lang="ru"`) ergänzt `Intl` die für die Sprache vorgesehene Region: `ru` wird wie `ru-RU` formatiert, `en` wie `en-US`. Das eigene Attribut `locale` einer Komponente hat Vorrang.
- `SF.language.use(null)` hebt die explizite Sprachauswahl auf. Das Element `<html>` erhält das ursprüngliche Attribut `lang` aus dem Markup zurück, die Sprache richtet sich wieder nach dem nächstgelegenen `lang`, und die Komponenten aktualisieren ihre Anzeige.
- `SF.language.current(node)` gibt den aktuellen Sprachcode des Knotens mit dem Region-Code (`ru-ru`); ohne Argument – den Sprachcode des Dokuments, `known(component)` – die Sprachen, für die der Projekt-Sprachcode Wörter der Komponente registriert hat, `components()` – die Komponenten, für die Wörter registriert wurden, `onChange(listener)` – die Abonnement-Regel für Sprachänderungen und registrierte Wörter; gibt eine Abmelde-Funktion zurück.
- `SF.language.forget()` entfernt alle registrierten Wörter und entfernt die explizite Sprachauswahl.

Für seine Elemente verwendet das Projekt die gleiche Regel: `SF.pageLanguage(node)` gibt die Sprache des Knotens ohne Region (`ru`) zurück, `SF.pageText(dictionary, key, node, component?)` das Wort aus dem Wörterbuch in dieser Sprache. Das Wörterbuch ist strukturiert wie `{ en: { key: '…' }, ru: { key: '…' } }`. Falls das Wort in der Sprache des Knotens nicht vorhanden ist, wählt `pageText` die Sprache ohne Region, dann `en`, und falls auch diese nicht verfügbar ist, wird der Schlüssel selbst zurückgegeben. Wörter, die über `SF.language` registriert wurden, findet `pageText` nach dem Namen des Knotel-Tags; der vierte Argument `component` legt den Namen explizit fest.

Die Sprachauswahl auf der Seite wählt die Sprache über `SF.language.use()` – sie legt dem Dokument `lang` fest – und setzt selbst `dir`: Die Schriftrichtung wird durch die Sprache nicht bestimmt.

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // Wörter, Formate und lang Dokument
  document.documentElement.dir = direction;   // Richtung des Schreibens
}

switchLanguage('ar', 'rtl');
```

Das Framework speichert die Sprachauswahl weder in einem Cookie noch im Browserspeicher. Anders als bei Farbschemata gibt es dafür kein Gegenstück zu `sf-theme`. Speichern Sie die Auswahl im Projekt und stellen Sie sie vor `core.js` mit einem Inline-Skript wieder her. Setzt es `lang` und `dir` an `<html>`, verwenden die Komponenten die gewählte Sprache schon bei der ersten Anzeige.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

Der Schalter behält die Auswahl in der gleichen Eintrags: `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`. `SF.language.use()` nach der Wiederherstellung ist erforderlich, nur wenn eine Sprache mit Region ausgewählt ist, die dem Kalender und den Zahlen entspricht; `SF.language` ist sofort nach `core.js`.

Ein explizites Attribut hat Vorrang vor dem Wörterbuch (Schritt 1 unter [Auswahl des Anzeigetexts](#wie-das-framework-den-anzeigetext-auswählt)). Beim Sprachwechsel muss die Seite daher `aria-label` und andere selbst gesetzte Beschriftungen aktualisieren.

### Beispiel für einen Sprachumschalter

Die [Sprachauswahl](/de/smart/navigation/language/) (`sf-language`) bietet eine Schaltfläche mit dem Sprachcode und ein Menü mit den Sprachnamen in der jeweiligen Sprache. Sie kann pro Sprache eine URL angeben, fehlende Übersetzungen kennzeichnen und die Auswahl speichern. Sie ruft `SF.language.use()` auf und setzt `dir` bei Schreibrichtungen von rechts nach links. Das folgende Beispiel zeigt diese Schritte einzeln.

Der Umschalter wechselt zwischen Deutsch, Englisch und Arabisch. Das Beispiel registriert deutsche und arabische Bezeichnungen für die Seitennavigation und das Tag. Für Arabisch setzt es `dir="rtl"`. Fehlende Übersetzungen erscheinen auf Englisch. Die Statuszeile zeigt die aktive Sprache und den Namen der Schaltfläche zum Entfernen des Tags, den assistive Technologien ausgeben.

:::example {id="guide/language-switch" label="Sprache wechseln"}
:::

Was wichtig ist:

- **`SF.language`, `SF.pageLanguage` und `SF.pageText` werden mit `core.js` geladen.** Sie stehen unmittelbar nach der Ausführung zur Verfügung, auch auf Seiten ohne Smart-Komponenten (siehe [Verfügbarkeit der einzelnen `SF.*`](/de/guide/connection/loader/#ereignisse-des-loaders)). Sie können Texte auch nach der ersten Anzeige registrieren. Die Komponenten aktualisieren sich automatisch.
- Jeder Smart-Element erhielt eine Sprachumsetzung, darunter auch den Projektbestandteil auf `SF.smart.SfBaseElement`: die Basisklasse bindet ihn an `SF.language.onChange`.
- **Die Komponenten beobachten das Attribut `lang`.** `use()` setzt `lang` an `<html>`. Ändert sich nach dem Laden `lang` auf der Seite oder in einem Teilbereich, aktualisieren sich die darin enthaltenen Komponenten ohne Neuladen. Ein Bereich mit eigenem `lang` hat Vorrang vor der expliziten Sprachauswahl. `SF.pageLanguage()` und `SF.pageText()` berücksichtigen diese Auswahl.
- Die Richtung des Schreibens legt die Sprache nicht fest: `dir` wird separat angegeben (vgl. [Anfang und Ende anstelle von links und rechts](/de/guide/size-and-type/directions/#zeilenanfang-und-zeilenende)).
- **Ein Wörterbuchschlüssel kann anders heißen als das zugehörige Attribut.** Bei `sf-tag` bestimmt `close-label` die Beschriftung der Schaltfläche zum Entfernen. Im Wörterbuch lautet der Schlüssel `remove`. Ein unbekannter Schlüssel hat keine Wirkung. Die Komponente bestimmt ihre Beschriftung weiterhin anhand der [Suchreihenfolge](#wie-das-framework-den-anzeigetext-auswählt).

**Bezeichnungen werden unter dem Tag-Namen registriert.** Das [modale Fenster mit CSS-Klassen](/de/components/overlays-media/modal/) verwendet dasselbe Wörterbuch `sf-modal` wie `<sf-modal>`. Ein einziger Registrierungsschritt übersetzt beide Varianten.

| Komponente | Schlüssel | Das Wort `en` | Bezeichnung im Paket `ru` (deutsche Bedeutung) |
| :--- | :--- | :--- | :--- |
| `sf-alert` | `close-label` | Close alert | Meldung schließen |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | Brotkrumennavigation |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | Ausgeblendete Einträge anzeigen |
| `sf-drawer` | `close-label` | Close drawer | Bedienfeld schließen |
| `sf-drawer` | `handle-label` | Resize the panel | Höhe des Bedienfelds ändern |
| `sf-drawer` | `back-label` | Back | Zurück |
| `sf-file-preview` | `aria-label` | File | Datei |
| `sf-file-preview` | `error-text` | Not uploaded | Laden fehlgeschlagen |
| `sf-file-preview` | `retry-text` | Retry | Erneut versuchen |
| `sf-file-preview` | `delete-text` | Delete | Entfernen |
| `sf-file-preview` | `viewer-previous` | Previous file | Vorherige Datei |
| `sf-file-preview` | `viewer-next` | Next file | Nächste Datei |
| `sf-modal` | `close` | Close | Schließen |
| `sf-modal` | `loading` | Loading… | Wird geladen … |
| `sf-modal` | `minimize` | Minimize | Minimieren |
| `sf-modal` | `title` | Dialog | Fenster |
| `sf-pagination` | `aria-label` | Result pages | Ergebnisseiten |
| `sf-pagination` | `next-label` | Next page | Nächste Seite |
| `sf-pagination` | `pages-label` | Pages: | Seiten: |
| `sf-pagination` | `previous-label` | Previous page | Vorherige Seite |
| `sf-pagination` | `show-more-text` | Show more | Mehr anzeigen |
| `sf-pagination` | `total-label` | Total: | Gesamt: |
| `sf-spinner` | `label` | Loading… | Wird geladen … |
| `sf-tag` | `remove` | Remove | Entfernen |
| `sf-toast` | `close-label` | Close message | Meldung schließen |

Die Tabelle zeigt einen Ausschnitt. Alle Schlüssel der Komponente stehen in ihrer englischen Sprachdatei `lang/en.json` im Abschnitt `runtime` (siehe [Komponenten und Schlüssel](/de/guide/size-and-type/language-file/#komponenten-und-schlüssel)).

Beispiel fügt die arabischen Sprache zum Tag und zur Pagination hinzu:

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## Aufgaben des Projekts

Das Framework übersetzt nur die eigenen Begriffe der Komponenten. Der Projekt ist für:

- Daten: Namen von Einträgen, Abschnitten, Auswahlmöglichkeiten;
- Zahlen- und Datumsformate – sie werden bereits formatiert übermittelt. Ausnahme bilden Komponenten, die ihr Wert selbst anzuzeigen haben: der Kalender `sf-input-date` gibt das Datum nach dem Muster `format` (Ziffern im lateinischen Alphabet, z. B. `DD.MM.YYYY`) aus und nimmt die Monats- und Wochentagsnamen aus `Intl` auf der Sprache der Seite.
- Formen des Mehrzahl in eigenen Texten des Projekts.

## Regeln für neue Komponenten

- Der Komponenten nimmt ihre Worte über `pageText`; das englische Wort befindet sich im Wörterbuch, in der Eintrag `en`.
- Eine explizite Beschriftung hat immer Vorrang vor dem Wörterbuch. Lesen Sie den Text daher so: `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`. Verwenden Sie keinen englischen Standardwert für die Eigenschaft: Bei `'Remove'` könnte die Komponente ein fehlendes Attribut nicht von einer ausdrücklich gesetzten englischen Beschriftung unterscheiden. Auf einer russischsprachigen Seite würde dann der englische Text erscheinen. Verwenden Sie eine leere Zeichenfolge als Standardwert.
- Der Komponente wird die Sprache des Browsers nicht korrekt übermittelt: Wenn die Seite keine Sprache angegeben hat, spricht sie englisch.
- Für die Formatierung von Datum und Zahlen gilt dieselbe Sprachauswahl einschließlich der Region (`ru-RU`). Eine explizite Auswahl über `SF.language.use()` wird berücksichtigt.

## Siehe auch

- [Schriftrichtung](/de/guide/size-and-type/directions/) – Schriftrichtung.
- [Standard der Datei der Sprache](/de/guide/size-and-type/language-file/) – wie die Datei der Wörter für die eigene Sprache aufgebaut ist.
- Unter [Smart-Komponenten](/de/smart/) ist das Sprachverhalten jeder Komponente beschrieben.
