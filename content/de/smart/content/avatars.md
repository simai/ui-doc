---
title: "Avatargruppe"
description: "Bietet fertige Avatar-Kombinationen für Personen mit Quellenlink, Gruppen, Beschriftungen und Profile."
---

# Avatargruppe

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

Die Avatargruppe bietet fertige Kombinationen für Personen mit Quellenangabe, Gruppen mit einer Anzeige für weitere Personen, Avatare mit zweizeiliger Beschriftung und Profilavatare. Für einen einzelnen Avatar, einen Avatar mit Beschriftung oder eine Visitenkarte verwenden Sie [Avatar](/de/smart/content/avatar/). Diese Komponente hat einen zugänglichen Namen und unterstützt alle Größen.

Die statische Variante finden Sie unter [Avatare](/de/components/content/avatars/). Dort erstellen Sie Avatare, Gruppen, Beschriftungen und Visitenkarten mit CSS-Klassen ohne JavaScript.

## Beispiel

:::example {id="smart-components/avatars/overview" label="Person und Quelle"}
:::

## Markup

Mit `template` wählen Sie die Kombination. Die übrigen Attribute richten sich nach der Vorlage:

```html
<sf-avatar-group template="user" name="Anna Berger" source="simai.ru"></sf-avatar-group>
```

- `user` zeigt das Bild aus `image-url`, den Namen aus `name` und die Quelle aus `source` mit einem Linksymbol.
- `group` zeigt eine Reihe von Avataren aus `avatars` und die Anzeige für weitere Personen aus `avatars-more`.
- `label` zeigt den Avatar aus `avatar-url` und die beiden Zeilen `label-text` und `label-second-text`.
- `profile` zeigt ein Profilbild mit einem Prüfzeichen.
- `default` zeigt einen einzelnen Avatar aus `image-url`. `active` ergänzt einen Anwesenheitspunkt und `check` ein Prüfzeichen.

Die Vorlagen verwenden dieselben Klassen und Größen wie `<sf-avatar>`. Für einzelne Avatare können Sie `<sf-avatar>` direkt verwenden.

## Verhalten

### Mehrere Werte in einem Attribut

Werte können Sie einzeln als Attribute oder gemeinsam als JSON übergeben. `fields` akzeptiert dieselben Felder in camelCase oder snake_case
(`imageUrl`, `label_text`, `avatars`). `property` nimmt Größenangaben als JSON an
(`roundSize`, `labelSize`, `profileSize`). Ein Attribut hat Vorrang vor dem gleichnamigen Feld in JSON.
Für Größen gelten die Stufen `1/4`, `1/3`, `1/2`, `2` und `3`.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg", "name": "Anna Berger"}, {"imageUrl": "/team/ivan.jpg", "name": "Ivan Orlow"}]'
  avatars-more="5"></sf-avatar-group>
```

## Barrierefreiheit

- Die Bilder in allen Vorlagen sind dekorativ (`alt=""`). Der sichtbare Text benennt die Person: `name` in der Vorlage `user` und `label-text` in `label`.
- In Gruppen erhält das Bild jeder Person seinen zugänglichen Namen aus `name` oder den Initialen. Wenn sich darüber ein Profil öffnen soll, ergänzen Sie einen Link mit aussagekräftigem Namen.
- Der zugängliche Name der Gruppe enthält die Gesamtzahl der Personen. Enthält `avatars` mehr als vier Einträge, öffnet die Schaltfläche „+N“ die Liste der übergebenen Personen in einem `sf-popover`. Wird die Zahl weiterer Personen nur über `avatars-more` angegeben, erscheint „+N“ als Text.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `fields` | Zeichenfolge | leer | — | JSON mit den Daten für die unten aufgeführten Attribute (`imageUrl`, `avatarUrl`, `avatarSize`, `active`, `check`, `name`, `source`, `labelText`, `labelSecondText`, `avatars`, `avatarsMore`). Das jeweilige Attribut hat Vorrang vor dem Feld. |
| `property` | Zeichenfolge | leer | — | JSON mit den Größenangaben für die Attribute `round-size`, `label-size` und `profile-size`. |
| `image-url` | Zeichenfolge | leer | — | Bild für die Vorlagen `default`, `user` und `profile`. |
| `avatar-url` | Zeichenfolge | leer | — | Bild für die Vorlage `label`. |
| `avatar-size` | Zeichenfolge | leer | — | Größenstufe des Avatars in `default` und `user` (`1/4` bis `3`). Die früheren Werte `tiny`, `small`, `big` und `extra_big` funktionieren weiterhin. |
| `check` | Ja/Nein | nein | — | Markiert den Avatar der Standardvorlage als geprüft. |
| `name` | Zeichenfolge | leer | — | Name der Person in der Vorlage `user`. |
| `source` | Zeichenfolge | leer | — | Quelle unter dem Namen in der Vorlage `user`, mit einem Linksymbol. |
| `label-text` | Zeichenfolge | leer | — | Hauptzeile der Vorlage `label`. |
| `label-second-text` | Zeichenfolge | leer | — | Zeile unter der Hauptzeile der Vorlage `label`. |
| `avatars-more` | Zeichenfolge | leer | — | Weitere Personen, die nicht in der Avatarliste stehen. Die Zahl geht in „+N“ und den zugänglichen Gruppennamen „Teilnehmende: N“ ein. Ohne Liste erscheint „+N“ als Text. Anstelle einer Zahl ist auch ein kurzer Text möglich. |
| `round-size` | Zeichenfolge | leer | — | Größenstufe für die Vorlage `group`. |
| `label-size` | Zeichenfolge | leer | — | Größenstufe für die Vorlage `label`. |
| `profile-size` | Zeichenfolge | leer | — | Größenstufe für die Vorlage `profile`: `2` oder `3`. Die früheren Werte `small` und `big` funktionieren weiterhin. |
| `active` | Ja/Nein | nein | — | Markiert den Avatar der Standardvorlage als online. Wenn beide Markierungen gesetzt sind, hat `check` Vorrang. |
| `avatars` | Liste | `[]` | — | Personen in der Gruppe (C152 (6)). Pro Person sind ein Bild (vor den Initialen), Initialen (`text`), ein Name, ein Anwesenheitsstatus (`online`, `away`) und eine benannte Farbe möglich. Der Name benennt den Avatar, liefert Initialen und Farbe und erscheint im Tooltip. Die Gruppe zeigt bis zu vier Avatare. Bei mehr Personen steht an fünfter Stelle die Schaltfläche „+N“, die die vollständige Liste öffnet. Das Attribut akzeptiert die Liste auch als JSON-Text. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Komponente löst keine eigenen Ereignisse aus. Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-avatar-group>`, Vertrag `smart.avatar-group`, Version `1.5.3` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Kann sich in folgenden Ausgaben ändern. Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft, in Produkten steht die Prüfung noch aus. |
| Vor dem Laden | Ohne Ladeplatzhalter. Details unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Gruppe vorgelesen. Die Komponente vergibt den Namen selbst. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/avatar-group` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-avatar-group` |

## Siehe auch

- [Avatar](/de/smart/content/avatar/) – Einzelner Avatar mit Name, Status und Beschriftung.
- [Avatare](/de/components/content/avatars/) – Avatare mit CSS-Klassen.
