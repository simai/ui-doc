---
title: "Document"
description: "Mettez en forme les exemples, leur code source, les paragraphes introductifs et les fonds de vos pages de documentation."
profile: reference
---

# Document

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Ce composant met en forme les éléments d’une documentation : zone d’exemple, code source, paragraphe introductif et fonds qui rendent la transparence visible. Utilisez-le sur les pages de documentation et dans les galeries de composants. Pour présenter un document sous forme de carte dans une application, utilisez les surfaces et les composants d’action habituels.

## Exemple

:::example {id="components/doc/overview" label="Zone d’exemple"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : un bloc `sf-doc-example` contenant l'exemple. Chaque classe fonctionne indépendamment sur son propre élément.

- `sf-doc-example` délimite une zone d’exemple avec un fond, une bordure, les angles arrondis d’une surface et un espacement intérieur. Une marge supérieure s’ajoute lorsque la zone suit un autre contenu.
- `sf-doc-pair` enveloppe un exemple et sa source, en gardant les deux dans la largeur de la colonne.
- `sf-doc-source` affiche le code source défilé sur sa propre surface.
- `sf-doc-lead` façonne un paragraphe de tête.
- `sf-doc-checkerboard` et `sf-doc-stripes` fournissent des fonds d'utilité.
- `sf-doc-code` applique une police monospace au code en ligne sans le fond, le espacement intérieur ou la taille réduite de `code`.
- La feuille de style de sortie prend toujours en charge `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue` et `.bg-checkered`. Utilisez les classes `sf-doc-*` pour un nouveau balisage.

Ce composant n'a pas de JavaScript propre. [Mise en valeur](/fr/components/content/highlight/) fournit la mise en évidence syntaxique et [Tableau d'envoi](/fr/components/actions/clipboard/) manipule la copie.

## Variantes

### Texte d’introduction

`sf-doc-lead` utilise un texte plus large dans une couleur secondaire pour introduire une section avant son contenu détaillé.

:::example {id="components/doc/lead" label="Paragraphe introductif"}
:::

### Résultat et source

Placez `<pre class="sf-doc-source">` après `sf-doc-example` à l'intérieur de `sf-doc-pair`. L'exemple perd ses rayons d'angle inférieur et la source perd ses rayons d'angle supérieur afin que les deux apparaissent comme un seul bloc.

:::example {id="components/doc/source-pair" label="Exemple et source"}
:::

### Arrière-plan de la zone technique

`sf-doc-checkerboard` utilise un tableau de contrôle pour montrer la transparence dans une image ou une couleur. `sf-doc-stripes` utilise des rayures pour marquer une utilitaire ou une zone vide. Les deux modèles utilisent des tons de surface qui restent lisibles dans l'un ou l'autre des thèmes.

:::example {id="components/doc/patterns" label="Fonds à damier et à rayures"}
:::

## Accessibilité

- Le composant ne traite que la présentation. Utilisez le balisage de page pour définir les titres, les étiquettes et l'ordre de lecture.
- Les listes de sources longues défilent dans le bloc. Fournissez une étiquette ou un titre visible lorsqu'une page contient plusieurs exemples.
- Un fond utilitaire est décoratif. Communiquer toute information que les utilisateurs doivent lire dans le texte.
- En mode haute contraste, les zones et les fonds ont une bordure dans la couleur du texte du système et le motif devient un fond solide du système.

## Classes

| Élément | Classes |
|:---|:---|

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-doc`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-doc-pattern-color` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-doc-stripes` : `var(--sf-surface-area)` | `background-image` |

## Voir aussi

- [Coloration syntaxique](/fr/components/content/highlight/)
- [Copie dans le presse-papiers](/fr/components/actions/clipboard/)
