---
title: "Texte structuré"
description: "Les titres et les paragraphes stockent leur contenu dans un petit arbre de segments de texte, de sauts de ligne, de liens et de composants en ligne."
---

# Texte structuré

Une rubrique ou un paragraphe stocke son contenu comme petit arbre avec ces rubriques :

- Un texte exécuté, `{"type": "text", "value": "…"}`, avec option `marks` : `strong`, `em`, `code`, ou `strike`.
- Une rupture de ligne dans un paragraphe, `{"type": "break"}`, avec le même optionnel `marks`.
- Un lien, `{"type": "link", "href": "…", "children": [...]}`, dont les enfants peuvent contenir uniquement des exécutions de texte et des ruptures de ligne.
- Un composant en ligne, `{"type": "component", "name": "…", "props": {…}}`, comme décrit ci-dessous.

L'exemple suivant définit un paragraphe avec un lien en gras :

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "Ouvrez le "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "catalog", "marks": ["strong"]}]}
]}}
```

Le rendereur intégré produit ce HTML :

```html
<p data-sf-composition-id="lead">Ouvrez la <a href="/catalog/"><strong>catalogue</strong></a></p>
```

- Les marques produisent `<strong>`, `<em>`, `<code>`, et `<s>`. Une rupture de ligne produit `<br>`. Les marques nichent dans l'ordre de liste, avec la première marque le plus intime . Par exemple, `"marks": ["strong", "code"]` produit `<code><strong>…</strong></code>`.
- Un lien se traduit par `<a href="…">` sans classes ou attributs supplémentaires.
- Par défaut, les titres et paragraphes utilisent les styles de texte de la page sans ajouter de classes. Seuls les paramètres `align` et `hidden` et les modifications de paragraphe `lead` et `muted` ajoutent des utilitaires. Voir [Types intégrés](/fr/guide/layouts/introduction/levels/#types-intégrés).

Le framework évite le texte avant le rendu, donc l'éditeur n'a pas besoin d'accepter HTML arbitraire.

Les URLs de lien suivent ces règles :

- Les formulaires autorisés sont `http`, `https`, `mailto`, `tel`, les chemins relatifs et relatifs (`/`, `./`, `../`) et les identificateurs de fragments commençant par `#`.
- D'autres formes produisent `unsafe_url`.

La validation rejette les schémas exécutables et de fichiers, les références réseau-path comme `//host`, et les URLs contenant des backslashes.

Utiliser le texte structuré pour les titres et paragraphes édités par un auteur, un CMS ou un outil d'IA. Le render génère HTML à partir de cette source.

## Composants en ligne

À partir de Core 1.10, le texte peut contenir des composants en ligne: `{"type": "component", "name": "…", "props": {…}}`. Choisissez l'un des quatre noms pris en charge et fournissez seulement ses accessoires déclarés:

- `badge` accepte `text`, `icon`, `appearance`, `scheme`, `status`, `size`, et `compact`.
- `kbd` nécessite `text`.
- `icon` nécessite `icon` et accepte également `label`, `size`, et `filled`.
- `button` accepte `text`, `icon`, `appearance`, `scheme`, et `size`.

```json
{"type": "text", "value": "Sélectionnez "},
{"type": "component", "name": "kbd", "props": {"text": "Entrée"}}
```

Chaque composant est rendu comme son élément correspondant (`<sf-badge>`, `<kbd>`, `<sf-icon>`, ou `<sf-button>`). Les valeurs de prop sont échappées comme texte et ne peuvent pas devenir des gestionnaires de balisage ou d'événement. La validation du document rejette les marques sur les composants, les composants à l'intérieur des liens, les noms de composants non supportés, les props non déclarés et les valeurs du mauvais type.

Lors de l'édition en ligne, un composant occupe une position de curseur. Les touches flèches passent par là, et l'espace arrière ou Supprime le retire comme une unité. Son contenu ne peut pas être édité en place. Si l'éditeur rencontre une entrée inconnue, par exemple depuis une source plus récente, il conserve l'entrée inchangée par des modifications. La validation du document le signale sur sauvegarde.

## Contenu en forme longue

Le texte structuré fournit des exécutions de texte, des liens et des composants en ligne. Pour créer des documents plus longs avec des listes, des tables et des notes, assemblez [blocs de contenu](/fr/guide/layouts/content-and-data/content-types/) dans le [page editor](/fr/sets/editor/editor/).
