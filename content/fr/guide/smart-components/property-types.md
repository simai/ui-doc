---
title: "Galerie des types de propriétés"
description: "Comparez côte à côte tous les types de propriétés et leurs variantes en mode affichage et modification avec SF.fieldRenderers."
---

# Galerie des types de propriétés

Les fiches, tableaux, réglages de site de Larena et formulaires des autres applications utilisent les mêmes [les rendus de champ](/fr/guide/smart-components/field-renderers/) pour afficher les propriétés. La galerie présente chaque type et chaque variante en lecture et en modification. Elle construit sa liste à partir de `SF.fieldRenderers.registry` : les types ajoutés dans une nouvelle version y apparaissent automatiquement.

## Tous types

Activez **Read-only** pour voir comment un champ est visible lorsque l'édition est désactivée. Les éditions atteignent la page hôte par le biais de `setFieldValue`. La ligne ci-dessous montre ce que l'hôte a reçu.

:::example {id="guide/property-types/gallery" label="Tous types"}
:::

## Comment lire la galerie

- **Type** montre le nom et le code `propertyType`, suivi d'une période et du `variant` lorsqu'il est présent.
- **View** utilise `renderViewField` pour afficher la valeur telle qu'elle apparaît sur une carte d'enregistrement. Un tiret marque une valeur vide.
- **Edit** utilise `renderEditField` à la taille `1/2` pour afficher le contrôle du champ. Les picteurs d'enregistrement (`user`, `record`, et `relation`) reçoivent une courte liste de l'hôte. Le type `lookup` obtient ses choix de `options`.
- La galerie affiche les fichiers existants. Pour permettre les téléchargements, l'hôte fournit `startFieldUpload` et `getFieldUploads`.

Pour les valeurs acceptées et retournées par chaque type, voir [Valeurs par type](/fr/guide/smart-components/field-renderers/#valeurs-par-type) et [Hôte et modifications](/fr/guide/smart-components/field-renderers/#hôte-et-modifications).
