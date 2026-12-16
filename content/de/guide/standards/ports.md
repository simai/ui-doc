---
title: "Ports und Prüfsuiten"
description: "Aufbau der Host-Port-Deklaration, zugehörige Prüfsuite, Referenzhost und Übersicht der veröffentlichten Ports."
---

# Ports und Prüfsuiten

Ein **Host-Port** ist die deklarierte Schnittstelle zwischen einer dynamischen zusammengesetzten Komponente und der Anwendung. Er legt fest, welche Daten die Komponente entgegennimmt und welche Anfragen sie stellen kann. Jede Anwendung kann die Einhaltung mit der Prüfsuite nachweisen, unabhängig von ihrer Programmiersprache.

## Deklaration eines Ports

Jeder Host-Port wird durch eine eigene Datei `port.json` in den Core-Verträgen beschrieben. Jede Version liegt zusammen mit ihrer Prüfsuite in einem eigenen Ordner, im Framework-Quellcode unter `src/core/contracts/ports/<Port>/<Version>/` und in der Auslieferung `ui` unter `distr/core/contracts/ports/<Port>/<Version>/`. Auch die von Produktkomponenten genutzten Ports und Prüfsuiten gehören zum Framework. Die Portdatei enthält folgende Angaben:

- **Fähigkeiten** sind optionale Funktionen, die der Host für eine bestimmte Instanz bereitstellen kann.
- **Daten** legen mit geschlossenen Schemata fest, welche Werte die Komponente annimmt.
- **Ziele** – das Komponentenfordert mit Liste möglicher Antworten des Hosts: angewendet, Konflikt mit der aktuellen Revision, abgelehnt mit Grund, nicht verfügbar;
- **Einstellungen** – welche Schichten gespeichert werden;
- **Prüfungsset** (`conformance`) — Verweis auf das Prüfungsset, seinen Hash und die Anzahl der Fälle;
- **Kompatibilität** – mit welchen Port-Versionen ist diese Version kompatibel?

Das Formular des Benachrichtigungsvermerks ist einerseits durch eine spezielle Schema definiert – das Portschema (Format `simai.composite.host-port`). In der Nähe von `port.json` befindet sich eine Reihe von Prüfungen: ihre Beschreibung `kit/manifest.json` und Fälle in `kit/cases/`. Zum Beispiel ist die aktuelle Version des Port-Formats für Datenpräsentation – `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` und `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`.

## Prüfsuite

**Konformitätskit** (conformance kit) – Beispiele für Daten und Absichten, die ein Komponenten-Modul erzeugt, sowie erwartete Antworten des Hosts, einschließlich Konflikts, Abbruch und Verbot.

Der Satz ist **unabhängig von dem Transport**: Er beschreibt Daten und Antworten, nicht Adressen und Übertragungsformate. Daraus folgt, dass ein Host auf jeder Sprache – z. B. PHP-Anwendung, Node-Server, Test-Stub – ihn verwenden kann.

Regeln für die Anwendung:

- Pflicht: Die Unterstützung einer Portversion muss nur nach Abschluss des Testens dieser Version angegeben werden;
- Pflicht: Die Version der Menge, Ihre Revision und das Ergebnis der Durchführung aufzeichnen.

## Referenzhost

**Standardhost** – eine kleine Host-Implementierung im Test eines Komponenten, auf der der Komponentenbesitzer – Framework oder Produkt – selbst die Prüfungen durchführt. So wird ein Fehlverhalten am Schnittstelle vom Besitzer erkannt, nicht vom Produkt. Ein Fall, der den Standardhost nicht bestehen lässt, ist nicht erforderlich und wird vom Produkt nicht erwartet.

Außerdem prüft der Gate des Komponentenbesitzers:

- Port-Ausschreibung – mit Portschema;
- Bytes des Ports – das, was im Manifest festgelegt ist;
- Jedes Ziel ist ein Ereignis, das ein Komponenten ausgibt;
- Hash der Menge – mit der Menge selbst.

## Verfügbare Ports

Die Datenanzeige-Ports (`simai.dataview-port`), die Eigenschaftsansicht-Ports (`simai.property-view-port`), der Administrator-Navigations-Port (`simai.admin-navigation-port`), der Chat-Port (`simai.chat-port`) und der Such-Port (`simai.search-port`) wurden veröffentlicht. Die ersten vier Ports werden von komplexen Smart-Component-Produkten (vgl. [Produktkomponentenpaket](/de/guide/introduction/structure/#komponentenpakete-für-produkte)) genutzt, während der Such-Port [`sf-search`](/de/smart/composite/search/#eigene-suchquelle) aus der Framework-Ausgabe dient. Die Ports selbst sowie die entsprechenden Prüfungssets sind Bestandteil des Frameworks, wodurch eine Anwendung entsprechend dem offenen Vertrag hostbasiert implementieren und überprüfen kann. Jeder Portversion gehört eine eigene Menge von Prüfungen an. Die aktuellen Versionen der Ports finden sich in der Standardskarte (vgl. [Standardschichten](/de/guide/standards/map/#ebenen-der-standards)); alle veröffentlichten Versionen sind im Paket `ui`: `distr/core/contracts/ports/<Port>/<Version>/`.

Der Host-Port ist ein Datenadapter. Verwenden Sie ihn nicht mit den Routing-Ports der Komposition, entlang derer typisierte Werte zwischen Komponenten übertragen werden (siehe [Rollen und Bindungen](/de/guide/smart-components/assemblies/#rollen-und-verknüpfungen) und [Komponierter Komponente im Sketch](/de/guide/layouts/building/composite-smart-component/)).

## Siehe auch

- [Host-Port (`simai.composite-host-port`)](/de/guide/standards/map/#host-port-simai-composite-host-port) — Anforderungen des Host-Ports-Standard.
- [Daten vom Server](/de/guide/smart-components/data/) — Host-Ports in Smart-Componenten.
- [Wie der Projekt das Nutzungsmuster des Framework](/de/guide/standards/project-checks/) überprüft – wie das Projekt die Unterstützung des Ports bestätigt.
