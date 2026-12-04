:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# Was können Sie mit SIMAI Framework bauen?

Von Design-Tokens bis zu Smart-Komponenten: Laden Sie die fertigen Bausteine von SIMAI Framework direkt vom CDN. Sie brauchen weder npm noch einen Build-Schritt.

[In fünf Minuten starten](/de/guide/introduction/quick-start/)

[Komponenten](/de/components/)
:::

## Beispiele zum Ausprobieren

Verwaltung, Chat und Editor lassen sich direkt bedienen. Klicken Sie auf die Bedienelemente oder geben Sie Text ein. Jeder Tab lädt erst beim Öffnen.

:::internal_preview {size=tall title="Verwaltung, Chat und Editor"}
[Demo öffnen](/de/demos/home/showcase/)
:::

[Verwaltung auf einer eigenen Seite öffnen](/de/demos/home/admin/). Verwaltung, Chat und Editor gehören zu den unten aufgeführten Komponentensets mit Pro-Lizenz. SIMAI Framework steht unter der Apache-2.0-Lizenz.

## In drei Schritten starten

1. Binden Sie das Stylesheet und das Skript vom CDN ein.
2. Fügen Sie die gewünschten Klassen oder das Tag der Komponente in Ihr HTML ein.
3. Öffnen Sie die Seite. Der Loader erkennt die verwendeten Komponenten und lädt sie automatisch.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js"></script>

<sf-button text="Speichern"></sf-button>
```

[Schnellstart: vollständige Beispielseite und Einbindung prüfen](/de/guide/introduction/quick-start/)

## Der passende Einstieg für Ihre Aufgabe

:::features
- **[Einbindung](/de/guide/connection/project-setup/)** Dateien vom CDN oder vom eigenen Server laden.
- **[Komponenten](/de/components/)** Schaltflächen, Eingabefelder und Karten mit CSS-Klassen gestalten.
- **[Smart-Komponenten](/de/smart/)** Eigene HTML-Elemente mit integriertem Verhalten für Tabellen, Menüs und Formulare.
- **[Layouts](/de/guide/layouts/)** Seiten aus Abschnitten und Blöcken zusammensetzen.
:::

:::features
- **[Farbschemata](/de/guide/colour/themes/)** Helle, dunkle und eigene Farbschemata aus einer einzigen Farbe ableiten.
- **[Aktualisierung](/de/guide/connection/updating/)** Eine Version festschreiben und Änderungen nachlesen.
- **[Komponentensets](/de/sets/)** Aufbau, Einbindung, Versionen und Lizenzen.
- **[Mit KI arbeiten](/de/guide/standards/ai/)** Der Index `ai.json` und eine Textfassung jeder Seite.
:::

## Komponentensets

Ein Set bündelt fertige Smart-Komponenten für eine bestimmte Aufgabe und baut auf SIMAI Framework auf. Das Verzeichnis der [Komponentensets](/de/sets/) zeigt alle Sets mit ihren Versionen und enthaltenen Komponenten.

:::features
- **[Verwaltung – admin](/de/sets/admin/)** Administrationsmenü, Seitenrahmen und Benachrichtigungen. Pro · [admin.simai.io](https://admin.simai.io/).
- **[Datenansichten – view](/de/sets/view/)** Tabellen, Datensatzansichten, Boards, Karten und Kalender. Pro.
- **[Chat – chat](/de/sets/chat/)** Chatfenster, Nachrichten, Eingabefeld und Gesprächsliste. Pro.
:::

:::features
- **[Editor – editor](/de/sets/editor/)** Einheitlicher Editor für die Blöcke einer Seite. Pro.
- **[E-Mails – mail](/de/sets/mail/)** E-Mail-Liste, Blöcke, Strukturansicht, Arbeitsfläche und Eigenschaftenbereich. Pro.
- **[Diagramme – chart](/de/sets/chart/)** Diagramme und Datenvisualisierungen. Pro.
- **[Effekte – effects](/de/sets/effects/)** Animierte Hintergründe. Kostenlos · [effects.simai.io](https://effects.simai.io/).
:::

Das bisherige Paket `pro` bleibt für Projekte mit festgeschriebener Version bis zum 1. März 2027 verfügbar. Einzelheiten finden Sie unter [Pro](/de/pro/).

---

**SIMAI Framework** · Version `ui-da57c86bfa12` · [GitHub](https://github.com/simai/ui-source) · [Problem melden](https://github.com/simai/ui-source/issues) · [Versionen](/de/guide/connection/versions/) · [Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
