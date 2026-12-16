---
title: "JavaScript API"
description: "Verzeichnis von window.SF: öffentliche Funktionen und Objekte des Frameworks nach Ebene, mit Links zur jeweiligen Referenz."
---

# JavaScript API

Das Framework stellt seine Funktionen und Objekte in `window.SF` bereit. Dieses Verzeichnis ordnet die öffentlichen Namen nach dem Teil des Frameworks, der sie auf die Seite bringt. Jeder Name verweist auf den Eintrag unter [Funktionen](/de/guide/functions/) oder auf die Seite mit seiner Beschreibung. Die Skript-API einer Komponente (`SF.Input`, `SF.Tabs` usw.) finden Sie auf der jeweiligen Komponentenseite.

Öffentliche Namen behalten ihre Bedeutung. Wie bei Attributen muss jede Umbenennung oder Entfernung das Änderungsjournal durchlaufen (siehe [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/)). Interne Namen unter `SF.__internal` können sich mit jedem Release ändern. Rufen Sie sie im Seitencode nicht auf. Frühere Namen direkt auf `SF` (`SF.send`, `SF.litHtml` und ähnliche) funktionieren bis zum im Journal angegebenen Datum und werden in `SF.deprecations` erfasst.

Komponentenpakete (pro, view, chat, mail, editor, effects, chart) stellen ihre Funktionen unter `SF.package('<Paket>')` bereit. Die Dokumentation des jeweiligen Pakets beschreibt sie (siehe [Paket-API](/de/guide/functions/loading/package/)).

## Namen nach Ebene

Diese Übersicht folgt dem Vertrag des Releases `ui-87018fb0417e` (`core/contracts/public-js-api.json`) und wird mit jedem Release aktualisiert.

### Kern

Unmittelbar nach der Ausführung von `core.js` verfügbar.

| Name | Funktion | Dokumentation |
| :--- | :--- | :--- |
| `SF.aliases` | Frühere Namen von Ereignissen, Einstellungen und Attributen am Element. | [Namen und gemeinsame Begriffe](/de/guide/smart-components/names/) |
| `SF.Assembly` | Laufzeitumgebung der Builds. | [Builds](/de/guide/smart-components/assemblies/) |
| `SF.breakpoints` | Breiten-Haltepunkte für Skripte. | [Haltepunkte](/de/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | Kopiert Inline-Code beim Anklicken. | [Inline-Code kopieren](/de/guide/functions/actions/code-copy/) |
| `SF.Composition` | Hilfsfunktionen für die Komposition und den Blockeditor. | [Kompositions-API](/de/guide/layouts/reference/api/) |
| `SF.copyFeedback` | Rückmeldung für eigene Kopierschaltflächen: Häkchen, Screenreader-Ansage „Kopiert“ und ein Hinweis bei verweigertem Zugriff. | [Text kopieren](/de/guide/functions/actions/copy-text/) |
| `SF.copyText` | Kopiert Text in die Zwischenablage. | [Text kopieren](/de/guide/functions/actions/copy-text/) |
| `SF.deprecations` | Noch unterstützte frühere Namen und ihre Entsprechungen. | [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/) |
| `SF.device` | Bestimmt den verfügbaren Platz einer Komponente (Mobil- oder Desktop-Layout) und das Zeigegerät der Seite. Filtert Einträge anhand der Gerätekennzeichnung devices. | [Gerät: Layout und Zeigegerät](/de/guide/functions/screen/device/) |
| `SF.displaySettings` | Vom Besucher gewählte Textgröße, Farbschema, Abstände und Bewegung. | [Anzeigeeinstellungen](/de/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | In der Auszeichnung deklarierte Ports: erste Anfrage vor dem Laden des Komponentencodes. | [Serverdaten](/de/guide/smart-components/data/) |
| `SF.Effects` | Früherer Name der Engine für Hintergrundeffekte. Der neue Name lautet `SF.package('effects')`. | [Hintergrundeffekte](/de/guide/layouts/building/background-effects/) |
| `SF.format` | Datumsangaben, Tage, Zahlen und Dateigrößen in der Sprache der Seite. | [Datumsangaben, Zahlen und Größen](/de/guide/functions/text/format/) |
| `SF.FragmentRefresh` | Aktualisiert einen einzelnen Seitenblock anhand seiner Links und Formulare, ohne die gesamte Seite neu zu laden. | [Block aktualisieren](/de/guide/layouts/building/block-refresh/) |
| `SF.icons` | Liste der Symbole, aus denen der Benutzer wählen kann. | [Symbolauswahl](/de/guide/functions/person/icons/) |
| `SF.language` | Sprache der gesamten Seite und zusätzlich registrierte Komponententexte. | [Seitensprache](/de/guide/functions/text/language/) |
| `SF.loadRuntime` | Lädt die gemeinsame Laufzeitumgebung der Smart-Komponenten. Wird vom Loader aufgerufen. | [Laden und gemeinsame Laufzeitumgebung](/de/guide/smart-components/runtime/) |
| `SF.locales` | Liste der SIMAI-Sprachen und Auswahl der Systemsprache daraus. | [Sprache der Seite](/de/guide/functions/text/language/) |
| `SF.longPress` | Einheitliche Erkennung von langem Drücken auf Listen, Karten und Boards. | [Langes Drücken](/de/guide/functions/screen/long-press/) |
| `SF.Mask` | Eingabemaske eines Felds und Formatierung seines Werts anhand der Maske. | [Eingabemaske](/de/guide/functions/text/mask/) |
| `SF.menu` | Öffnet das Aktionsmenü der Seite an einer Schaltfläche oder Position und gibt den gewählten Eintrag zurück. | [Kontextmenü](/de/smart/navigation/context-menu/#ein-menü-für-die-ganze-seite) |
| `SF.newTabLink` | Symbol und Hinweis für Links, die einen neuen Tab öffnen. Wendet beides erneut an. | [Link](/de/components/navigation/link/#neuer-tab) |
| `SF.notifications` | Einstellungen des Benachrichtigungsbereichs und bereits angezeigte Meldungen. | [Benachrichtigungen](/de/guide/functions/actions/notify/) |
| `SF.notify` | Zeigt eine Meldung im Benachrichtigungsbereich der Seite an. | [Benachrichtigungen](/de/guide/functions/actions/notify/) |
| `SF.package` | Liefert die vom Komponentenpaket registrierten Funktionen seiner API. | [Paket-API](/de/guide/functions/loading/package/) |
| `SF.pageLanguage` | Die für einen Knoten der Seite gültige Sprache. | [Komponententext](/de/guide/functions/text/page-text/) |
| `SF.pageText` | Komponententext in der Sprache des Knotens. | [Komponententext](/de/guide/functions/text/page-text/) |
| `SF.Position` | Positioniert ein Popover an seinem Anker. | [Ankerpositionierung](/de/guide/functions/screen/position/) |
| `SF.Preferences` | Speichert die gewählte Ansicht, einschließlich Reihenfolge, Breiten und Sortierung. | [Ansichtseinstellungen](/de/guide/functions/person/preferences/) |
| `SF.readingPosition` | Speichert die Leseposition innerhalb einer scrollbaren Spalte. | [Leseposition](/de/guide/functions/screen/reading-position/) |
| `SF.ready` | Wartet per Promise oder Callback auf den Start des Loaders. | [Bereitschaft des Loaders](/de/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | Wechselt zwischen Seiten, indem der Inhaltsbereich ersetzt wird. | [Navigation über Seitenbereiche](/de/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | Laderegeln und Registrierung von Komponentenpaketen. | [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete) |
| `SF.runtimeModule` | Modul der gemeinsamen Laufzeitumgebung für eine gebaute Smart-Komponente. | [Laden und gemeinsame Laufzeitumgebung](/de/guide/smart-components/runtime/) |
| `SF.safeHref` | Prüft, ob eine Linkadresse beibehalten werden darf. | [HTML aus fremden Quellen](/de/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | Bereinigt externes HTML vor dem Einfügen in die Seite. | [HTML aus fremden Quellen](/de/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | Tastenkürzel der Seite: Registrierung, Konflikte und Aufzeichnung von Tasten. | [Tooltip: Tastenkürzel](/de/smart/feedback/tooltip/) |
| `SF.tags` | Frühere Tags umbenannter Smart-Komponenten. | [Namen und gemeinsame Begriffe](/de/guide/smart-components/names/) |
| `SF.workspace` | Verwaltet den Arbeitsbereich mit Liste, Hauptbereich und Seitenpanel. | [Arbeitsbereich](/de/guide/layouts/building/workspace/) |

### Loader

Diese Namen stehen nach dem Start des Loaders gemeinsam zur Verfügung: nach dem Ereignis `sf-loader-init` oder nach `await SF.ready`.

| Name | Funktion | Dokumentation |
| :--- | :--- | :--- |
| `SF.create` | Erstellt anhand des Namens ein Komponentenelement. | [Element erstellen](/de/guide/functions/loading/create/) |
| `SF.createAsync` | Erstellt ein Element und wartet auf die Definition seines Tags. | [Element erstellen](/de/guide/functions/loading/create/) |
| `SF.Loader` | Lädt Komponenten bei Bedarf und beobachtet neue Seitenbereiche. | [Bei Bedarf laden](/de/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | Lädt die Basis der Smart-Komponenten. | [Basis der Smart-Komponenten laden](/de/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | Promise für die Bereitschaft der gemeinsamen Basis, unabhängig vom Ladeweg. | [Basis der Smart-Komponenten laden](/de/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | Früherer Name von `SF.whenDefined`. | [Auf ein Element warten](/de/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | Wartet auf die Definition des Smart-Elements. | [Auf ein Element warten](/de/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | Lädt die Renderer für die verschiedenen Feldtypen. | [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/) |

### Basis der Smart-Komponenten

Diese Namen stehen mit dem ersten Smart-Element auf der Seite oder nach `await SF.loadSmartBase()` zur Verfügung.

| Name | Funktion | Dokumentation |
| :--- | :--- | :--- |
| `SF.html` | Template-Tag für die Darstellung von Smart-Elementen. | [Eigene Smart-Komponente](/de/guide/functions/loading/smart/) |
| `SF.nothing` | Leerstelle in einem Template. | [Eigene Smart-Komponente](/de/guide/functions/loading/smart/) |
| `SF.render` | Rendert ein Template in einen Knoten. | [Eigene Smart-Komponente](/de/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Basisklasse für Smart-Elemente. | [Eigene Smart-Komponente](/de/guide/functions/loading/smart/) |
| `SF.smart` | Basisklasse und Hilfsfunktionen für eigene Smart-Komponenten. | [Eigene Smart-Komponente](/de/guide/functions/loading/smart/) |

### Komponentenskripte

Das Objekt einer Komponente steht erst zur Verfügung, wenn der Loader die Komponente anhand des Seiten-Markups geladen hat. Die jeweilige Komponentenseite beschreibt ihre Methoden.

| Name | Dokumentation |
| :--- | :--- |
| `SF.AdminMenu` | [Basis des Administrationsmenüs](/de/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [Abzeichen](/de/components/feedback/badges/#badge-am-bezugselement) |
| `SF.ButtonGroup` | [Schaltflächengruppe](/de/components/actions/button-group/#javascript) |
| `SF.Carousel` | [Karussell](/de/components/overlays-media/carousel/) |
| `SF.Checkbox` | [Kontrollkästchen](/de/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [Kopieren](/de/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [Editor-Overlay](/de/smart/editor/composition-overlay/#methoden) |
| `SF.CountryCode` | [Ländervorwahl](/de/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [Dateidownload](/de/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [Datei-Upload](/de/components/forms/file-upload/#javascript) |
| `SF.Flag` | [Flagge](/de/components/content/flag/#javascript) |
| `SF.Gallery` | [Galerie](/de/smart/content/gallery/#dateiansicht-ohne-galerie) |
| `SF.Highlight` | [Syntaxhervorhebung](/de/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [Inline-Editor](/de/smart/editor/inline-editor/#methoden) |
| `SF.Input` | [Textfelder](/de/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [Fortschrittsbalken](/de/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [Fortschrittsskala](/de/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [Optionsfelder](/de/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [Bereichsregler](/de/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [Breitenregler](/de/smart/overlays/resizer/#methoden) |
| `SF.Scrollbar` | [Bildlaufleiste](/de/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [Inhaltskarussell](/de/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [Drag-and-drop](/de/smart/editor/sortable/#methoden) |
| `SF.Spinner` | [Ladeindikator](/de/components/feedback/spinner/#javascript) |
| `SF.Switch` | [Ein-/Ausschalter](/de/components/forms/switch/#javascript) |
| `SF.Tab` | [Registerkarten: frühere Namen](/de/components/navigation/tabs/#frühere-bezeichnungen) |
| `SF.Tabs` | [Registerkarten](/de/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [Mehrzeiliges Textfeld](/de/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [Farbe: Farbschema im Code](/de/smart/forms/color/#farbschema-per-code) |
| `SF.Toast` | [Kurzmeldungen](/de/components/feedback/toast/#javascript) |
| `SF.Tree` | [Baumansicht](/de/components/navigation/tree/#javascript) |
| `SF.Verification` | [Bestätigungscode](/de/components/forms/verification/#javascript) |

## Siehe auch

- [Funktionen](/de/guide/functions/) – Funktionsreferenz mit Beispielen, nach Aufgaben gegliedert.
- [So funktioniert der Loader](/de/guide/connection/loader/) – Ablauf beim Öffnen der Seite und Reihenfolge, in der die Namen verfügbar werden.
- [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/) – Verfahren zur Umbenennung und Entfernung öffentlicher Namen.
