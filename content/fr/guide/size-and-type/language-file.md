---
title: "Format des fichiers de langue"
description: "Créez un fichier de langue, remplacez un libellé et repérez les messages pour lesquels le composant utilise l’anglais de secours."
---

# Format des fichiers de langue

Un fichier de langue contient les traductions des messages des composants. L’équipe d’un produit, les responsables du framework ou un développeur indépendant peuvent fournir ce fichier sans modifier les composants. Cette page explique son format, l’ordre de recherche des messages et la façon d’enregistrer une langue ou de remplacer un seul libellé.

Pour la sélection de la langue à partir de la balise de page, voir [Langue de l’interface](/fr/guide/size-and-type/language/).

## Vue d’ensemble

- **L’anglais est intégré.** Chaque distribution inclut les messages anglais. Ils servent de traduction de secours et ne nécessitent aucune requête réseau.
- **Chaque distribution fournit un fichier par langue.** Le framework, le paquet `pro` et votre produit peuvent chacun fournir le leur. Chaque composant possède ses propres messages.
- **Un fichier de langue peut être incomplet.** Si une traduction manque, le composant affiche le message anglais. La vérification de couverture indique les clés manquantes.
- **Un seul appel suffit pour enregistrer une langue entière ou remplacer un message.** Le projet utilise le même mécanisme que le framework.

## Exemple

L’exemple enregistre un fichier de langue allemand. Le message de pagination « of 12 » en est volontairement absent et reste en anglais. Cochez la case pour remplacer uniquement le nom accessible du bouton de page suivante.

:::example {id="guide/language-file" label="Paquet de langue personnalisé"}
:::

```js
SF.language.registerAll(pack.lang, pack.words);                       // fichier entier
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // un mot
```

Passez l'objet `words` du pack directement à `registerAll(code, words)`. Il regroupe les messages par composant et ensuite par clé. Les enregistrements fusionnent avec les entrées existantes, donc changer un message ne nécessite pas de répéter le reste.

## Format du fichier

Un fichier linguistique est un document JSON au format `simai.language-pack` :

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "Version provisoire, en attente de relecture par une personne de langue maternelle allemande.",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| Zone | Obligatoire | Signification |
|:---|:---|:---|
| `schema` | Oui | Toujours `simai.language-pack`. |
| `schema_version` | Oui | `1`. Les composants sautent les versions qu'ils ne reconnaissent pas. |
| `lang` | Oui | Code de langue minuscule, comme `de`, `es`, ou `pt-br`. Recherches vérifiez le pack régional avant le pack de langue de base. |
| `words` | Oui | Les messages sont regroupés d'abord par composante, puis par clé. |
| `delivery` | Non | Distribution fournissant les messages: `framework` (par défaut), `pro`, `chart`, ou votre nom de produit. D'autres distributions ont priorité sur le framework. |
| `name` | Non | Nom de langue dans cette langue, comme `Deutsch` ou `Español`. |
| `dir` | Non | Direction d'écriture : `ltr` (par défaut) ou `rtl`. |
| `status` | Non | Utilisez `draft` jusqu'à ce qu'un locuteur natif examine le fichier entier, puis `reviewed`. |
| `review` | Non | Nom de la personne qui a relu le fichier ou précisions sur la relecture à effectuer. |
| `coverage` | Non | Nombre de messages dans la distribution traduite par ce pack. Ecrit par la compilation. |

Ce sont les seuls champs de haut niveau. Pour les dates, les noms de mois, les formats de nombres et les règles plurielles, voir [Nombres et dates](#nombres-et-dates).

### Composants et clés

Dans `words`, utilisez le nom sous lequel le composant enregistre ses messages : sa balise pour un composant intelligent (par exemple `sf-pagination` ou `sf-input-date`), son nom documenté pour un composant à classes (par exemple `sf-modal` ou `sf-toast`). Les clés sont celles de la section `runtime` du fichier anglais `lang/en.json` du composant. Elles comportent des traits d’union, comme `next-label` et `nothing-found-title`.

- Une clé absente de la source anglaise est une erreur de pack.
- Une traduction manquante est valide. Le composant affiche le message en anglais.
- Les entrées Studio et documentation comme `title`, `events`, et `settings` sont en dehors du pack d'exécution.

### Paramètres de substitution et ponctuation

Un message simple est une chaîne. Le composant remplit les placeholders dans les bretelles :

- `{n}` est un numéro formaté avec les chiffres et les séparateurs de la langue de la page.
- `{name}`, `{count}`, `{page}`, `{total}`, et autres placeholders reçoivent le texte fourni par le composant.

Conservez exactement les marqueurs de places du message source. Récommandez-les comme la langue l'exige :.Loading {name}. devient. {name} wird geladen. Utilisez les conventions locales pour les guillemets, les séparateurs décimales, et l’espacement avant `%`.

### Formes du pluriel

Pour les messages qui dépendent d'un compte, fournir un objet avec un formulaire pour chaque catégorie retournée par `Intl.PluralRules` pour cette langue. Toujours inclure `other`.

| Langue | Catégories | Exemple |
|:---|:---|:---|
| Anglais `en`, allemand `de` | `one`, `other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| `es` espagnol, `fr` français, `it` italien, `pt-BR` portugais | `one`, `many`, `other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}`. Le formulaire `many` s'applique aux multiples exacts d'un million dans cet exemple. |
| `pl` polonais | `one`, `few`, `many`, `other` | `{"one": "{n} wynik", "few": "{n} wyniki", "many": "{n} wyników", "other": "{n} wyniku"}` |
| Arabe `ar` | `zero`, `one`, `two`, `few`, `many`, `other` | |
| `zh-Hans` chinois, `ja` japonais, `ko` coréen | `other` | `{"other": "{n} 个结果"}` |

Demandez au navigateur les catégories de toute langue avec `new Intl.PluralRules('de').resolvedOptions().pluralCategories`.

### Nombres et dates

Les paquets ne contiennent pas de données de formatage. Les composants utilisent `Intl` dans la langue de la page pour les nombres, les dates, les noms du mois et de la semaine, les heures relatives comme il y a 5 minutes, et les noms de langue et de pays. Un message reçoit une date ou une heure déjà formatée, par exemple `"saved": "Projekt um {time} gespeichert"`.

Les données locales varient d'un navigateur à l'autre. Un navigateur sans les données pertinentes peut s'afficher un mois comme `M01`. Vérifiez la date de sortie dans les navigateurs que votre public utilise.

## Ordre de recherche des messages

Sur une page utilisant `de`, le composant utilise le premier message disponible :

1. Un attribut fourni sur cette instance, comme `next-label="…"`.
2. Une traduction de produit enregistrée par l'intermédiaire d'un paquet ou d’un contrôle individuelle.
3. Une traduction du pack linguistique cadre.
4. Un message de composant intégré pour la langue. Seul l'anglais est intégré.
5. Pour une localisation régionale telle que `de-AT`, répétez la recherche de la langue de base (`de`).
6. Retour à l'anglais. Le contrôle de couverture marque la traduction comme manquante.
7. Afficher la clé elle-même afin que le message manquant soit visible.

## Chargement du fichier de langue par la page

Core charge automatiquement les messages lorsqu’un dictionnaire du framework existe pour la langue de la page. Il récupère ceux du noyau dans `core/lang/<code>/core.json` et ceux des familles de composants présentes sur la page dans `core/lang/<code>/<family>.json`. L’index se trouve dans `core/lang/index.json`. Dans une zone ayant son propre `[lang]`, les fichiers sont chargés dès qu’un composant demande un message. Une page anglaise ne nécessite aucune requête de langue.

| Appel ou réglage | Décision |
|:---|:---|
| `SF.language.load(code)` | Chargez toutes les parties de la langue en même temps. |
| `SF.language.addPack(code, url)` | Enregistrer un pack de produits à partir d'un seul fichier. |
| `SF_BOOT_CONFIG.languages = {code: url}` | Configurer un pack de produits avant le démarrage de Core. |

### Charger le fichier avant Core

```html
<html lang="fr">
<head>
  <script src="/assets/simai/distr/core/lang/fr.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

Le script `core/lang/fr.js` contient le dictionnaire complet. Chargé avant Core, il enregistre les messages avant le premier rendu des composants : ils apparaissent directement dans la langue choisie sans requête supplémentaire. Il fonctionne hors ligne, y compris depuis une page ouverte directement sur disque ou dans une distribution en un seul fichier, si son contenu précède Core dans le même `<script>`. Le charger après Core fonctionne aussi et déclenche une mise à jour.

Si vous omettez ce script, Core charge les pièces requises sur demande, tout comme pour d'autres langues avec des packs.

### Attendre la langue de la page

Pendant le chargement des fichiers de langue, le Loader précharge les scripts des composants et diffère leur exécution. Les téléchargements progressent ainsi en parallèle. Par défaut, il attend au maximum 800 ms. Passé ce délai, les composants s’affichent en anglais puis se mettent à jour à la réception des messages. Ce comportement vaut aussi bien pour les dictionnaires du framework que pour ceux du produit configurés via `SF_BOOT_CONFIG.languages`.

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script>  <!-- en ms ; 0 désactive l’attente -->
```

Un pack enregistré par `ru.js` avant Core n'a pas besoin d'attendre.

## Enregistrer une langue en un seul appel

Si un fichier linguistique est déjà en mémoire, qu'il soit livré avec le code du produit ou fourni par le serveur, enregistrez-le comme suit :

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

Définissez `delivery` dans le pack sur votre nom de produit afin que les messages de produit aient priorité sur les messages de framework dans la même langue.

## Remplacer un message

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null);   // supprimer les entrées personnalisées pour ce composant
```

La même API peut surpasser les messages intégrés. Pour modifier une seule instance, définissez son attribut, par exemple `<sf-pagination next-label="Weiter">`.

## Messages manquants

Lorsqu'un paquet omet une clé, le composant utilise l'anglais. Les paquets partiels peuvent donc expédier sans casser la page.

## Consignes de traduction

Écrivez pour les personnes qui utilisent le logiciel dans la langue cible chaque jour.

- **Forme de l'adresse.** Utilisez le formulaire approprié pour s'adresser à un utilisateur inconnu, tel que l'allemand `Sie` (`Wählen Sie eine Datei`), le français `vous`, ou le formulaire poli en japonais.
- **Texte direct.** Utiliser des verbes courts et idiomatiques pour les boutons, tels que les infinitifs allemands `Schließen` et `Speichern`. Un message d'erreur devrait indiquer à l'utilisateur ce qu'il faut faire ensuite.
- **Termes familiers** Suivez la terminologie utilisée par les systèmes d'exploitation et les services largement utilisés dans cette langue.
- **Ordre et numéros de mots.** Placez chaque marqueur de place dans la phrase. Suivez les conventions locales pour les ordinaux et les numéros de page, tels que `3. Schritt` et `Seite {page}`.
- **Messages complets.** Une phrase assemblée à partir de fragments peut être impossible à traduire. Si un composant concatene un mot et un nombre ou un nom, changez le composant pour utiliser un message avec un marqueur de place.
- **Statut de l'examen.** Utilisez `"status": "draft"` pour les traductions automatiques et les traductions non revues. Seul un locuteur natif qui a lu chaque message devrait définir `reviewed` et s'identifier dans `review`.

## Voir aussi

- [Langue de l’interface](/fr/guide/size-and-type/language/) — comment les composants choisissent une langue et quels messages ils fournissent.
- [Sens de l’écriture](/fr/guide/size-and-type/directions/) — écriture de droite à gauche.
