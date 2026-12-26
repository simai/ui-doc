---
title: "Schnellstart"
description: "Für Ihre erste Seite brauchen Sie weder eine Paketinstallation noch einen Bundler oder ein Backend."
---

# Schnellstart

Für Ihre erste Seite genügen ein Browser, ein Editor und ein lokaler HTTP-Server. Die Framework-Dateien kommen vom CDN. Sie müssen keine Pakete installieren, keinen Build starten und kein Backend einrichten. Die Seite muss in UTF-8 kodiert sein: SIMAI Framework unterstützt nur diese Kodierung, andere (etwa windows-1251) werden nicht unterstützt.

## Eine Seite mit dem Framework-Kern erstellen

Diese minimale Seite zeigt die Basisstile, Tokens, Hilfsklassen und eine klassenbasierte Komponente.

Erstellen Sie einen leeren Ordner und speichern Sie darin `index.html`. Das CDN liefert das Framework aus dem npm-Paket `@simai-studio/ui`. Das Beispiel verwendet den Release `ui-87018fb0417e`; alle drei URLs enthalten die zugehörige Paketversion `5.20261213.2224`. Für einen anderen Release ersetzen Sie die Version in allen drei URLs. Siehe [Versionen festschreiben](/de/guide/connection/versions/):

```html
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Erste Seite mit SIMAI Framework</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework ist eingebunden</h1>
      <p class="sf-body-medium color-on-surface">
        Stile, Tokens und Hilfsklassen funktionieren.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">Schaltfläche mit CSS-Klassen</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

Starten Sie in diesem Ordner einen Server:

```bash
python3 -m http.server 8080
```

Öffnen Sie `http://localhost:8080`. Die Seite sollte eine Karte mit Abständen, Hintergrund, abgerundeten Ecken, Framework-Typografie und einer Schaltfläche anzeigen.

Die Klassen entsprechen den [Ebenen des Frameworks](/de/guide/introduction/levels/#ebenen-des-frameworks): `p-4`, `radius-2` und `bg-surface-container` sind Hilfsklassen, `sf-h-2` und `sf-body-medium` gehören zur Core-Typografie, `sf-button` ist eine Komponente. Die Schaltfläche benötigt vier Klassen: die Wurzelklasse `sf-button`, die Darstellungsvariante (`sf-button--default` oder `tonal`, `outline`, `ghost`; siehe [Schaltflächen: Darstellung](/de/components/actions/buttons/#darstellung)), das **Farbschema** (`sf-button--primary`) und die Größe (`sf-button--size-1`). Die Beschriftung steht in `<span class="sf-button-text-container">`. Ohne Schemaklasse erhält die Schaltfläche keine Farben. Die Core-Typografie ist im Stylesheet des Kerns enthalten. Die Hilfsklassen und die Komponente erkennt der Loader anhand ihrer Klassen und lädt die benötigten Module.

Die Zeile mit `window.sfPath` ist optional. Fehlt sie, ermittelt der Kern den Ordner `distr/` aus der eigenen Skriptadresse und verwendet damit dieselbe Paketversion. Hier zeigt die explizite Angabe, von wo die Module geladen werden. Siehe [Globale Einstellungen](/de/guide/connection/project-setup/#globale-einstellungen).

Die Seite bindet die lesbaren Dateien `core.css` und `core.js` ein. Der Loader lädt die Module der Hilfsklassen und Komponenten in minifizierter Form. Das npm-Paket enthält diese Module nur minifiziert, auch im Debugmodus (`?sf-debug`). Die lesbaren Moduldateien stehen in einer eigenen Kopie der Distribution zur Verfügung. Siehe [Minifizierte Dateien](/de/guide/connection/loader/#minifizierte-dateien). Die Zeile `<link rel="icon" href="data:,">` verhindert lediglich eine `404`-Meldung in der Konsole bei der Anfrage nach dem Website-Symbol.

Die Zeile `window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` deaktiviert die Ladeanzeige nur für dieses Beispiel. So erscheint die Karte sofort und ohne Anzeige zwischen Seitenaufruf und `sf-loader-ready`. Im regulären Projekt lassen Sie diese Einstellung weg. Standardmäßig erscheint die Anzeige bei Ladezeiten über 300 ms. Siehe [Beim Öffnen der Seite](/de/guide/connection/loader/#beim-öffnen-der-seite).

## Einbindung prüfen

Prüfen Sie in den Entwicklerwerkzeugen des Browsers:

- Im Netzwerk-Tab gibt es keine Antworten mit Status `404`. Alle Framework-Dateien stammen von `cdn.jsdelivr.net/npm/@simai-studio/ui@<Version>`.
- Die Konsole meldet weder Ladefehler noch eine Warnung zum nicht festgeschriebenen Branch `main`.
- Der Ausdruck `window.SF?.Loader` liefert den Loader anstelle von `undefined`.

## Erster Aufruf über das CDN

Beim ersten Aufruf lädt der Browser viele kleine Dateien vom CDN. Es kann einige Sekunden dauern, bis die Smart-Komponenten erscheinen. Beim nächsten Aufruf verwendet der Browser seinen Cache, sodass die Verzögerung kaum noch spürbar ist. Für den Produktivbetrieb können Sie die Framework-Dateien selbst bereitstellen. Siehe [CDN oder eigene Kopie](/de/guide/connection/project-setup/#cdn-oder-eigene-kopie).

## Smart-Komponenten hinzufügen

Die Smart-Komponenten befinden sich in derselben Distribution unter `distr/smart/`. Der Loader findet sie über `window.sfPath`. Ergänzen Sie auf der [Beispielseite mit Core](#eine-seite-mit-dem-framework-kern-erstellen) einfach das folgende Element:

```html
<sf-button text="Speichern" scheme="primary" size="1"></sf-button>
```

Erkennt der Loader `<sf-button>`, lädt er die Smart-Schaltfläche, die zugrunde liegende Schaltflächenkomponente für die Darstellung und die gemeinsame Basis aller Smart-Komponenten. Die Basis wird nur einmal pro Seite geladen. Siehe [Gemeinsame Basis der Smart-Komponenten](/de/guide/connection/loader/#gemeinsame-basis-der-smart-komponenten). Weitere Informationen: [Reihenfolge der Einbindung](/de/guide/connection/project-setup/#reihenfolge-der-einbindung), [CDN oder eigene Kopie](/de/guide/connection/project-setup/#cdn-oder-eigene-kopie), [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete), [Release festschreiben](/de/guide/connection/versions/) und [Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren).

## Ohne eigenes Projekt ausprobieren

Im [SIMAI Playground](https://play.simai.io/) können Sie ein fertiges Beispiel öffnen, Klassen ändern und das Ergebnis direkt im Browser ansehen. Dieser Schritt ist optional. Um das Framework in Ihr Projekt einzubinden, genügt die oben gezeigte Seite.
