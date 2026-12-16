---
title: "Langue"
description: "Placez les libellés, messages d’exécution, codes de message des règles et listes fixes dans les fichiers de langue. Découvrez comment le framework choisit la langue et les pluriels, réagit à un changement de langue et traite les traductions manquantes."
---

# Langue

Un composant fournit ses textes d’interface dans des fichiers `lang/<language>.json`. Son manifeste contient les noms techniques. Cette page présente les fichiers de langue, le choix de la langue, les changements de langue, les mécanismes de repli et les formes du pluriel.

## Fichier linguistique

```json
{
  "title": "Liste des enregistrements",
  "settings": {"collection": "Section"},
  "values": {"selected": "Sélection", "total": "Enregistrements"},
  "events": {"open": {"label": "Enregistrement ouvert", "carries": {"id": "identifiant de l’enregistrement"}}},
  "actions": {"refresh": {"label": "Actualiser"}, "delete": {"label": "Supprimer l’enregistrement", "with": {"ids": "identifiants des enregistrements"}}},
  "keys": {"chosen": "Enregistrement sélectionné"},
  "roles": {
    "search": {"title": "Rechercher", "settings": {"label": "Rechercher un enregistrement"}},
    "confirm": {"title": "Confirmation", "words": {
      "delete": {"one": "Supprimer {n} enregistrement ?", "other": "Supprimer {n} enregistrements ?"}}},
    "toast": {"words": {"delete-failed": "Échec de la suppression"}}
  },
  "rules": {"r-open": "Ouvrir l’enregistrement"},
  "runtime": {
    "decrement": "Diminuer la valeur",
    "inherited": "hérité",
    "close": "Fermer",
    "total": {"one": "{n} enregistrement", "other": "{n} enregistrements"}
  }
}
```

| Chapitre | Ce qu'il étiquete |
|:---|:---|
| `title` | Le composant lui-même |
| `settings`, `values`, `events`, `actions` | Les membres de l'interface affichés dans Studio, la documentation et le journal |
| `keys` | Les clés d’assemblage appartiennent à `logic` |
| `roles` | Titres de rôle, étiquettes de configuration fixe dans `roles.<role>.settings.<setting>`, messages de règles dans `roles.<role>.words.<code>`, et étiquettes de liste fixe dans `roles.<role>.items.<value>` et `roles.<role>.columns.<key>` |
| `rules` | Chaque règle, par son `id` |
| `runtime` | Texte des éléments affichés sur la page |

- Étiquetez les champs de charge utile d'événements et les paramètres d'action avec des termes du glossaire partagé. Studio correspond à un paramètre à un champ de charge utile avec le même terme et le marque comme correspond.
- La validation signale l'absence d'étiquettes.
- Les noms entrés dans Studio vont dans le fichier de langue de l'assemblage. Les titres de rôle et les étiquettes de paramètres fixes vont sous `roles`. Les noms de règles vont sous `rules`.
- Pour un verbe spécifique à un composant (`"own-verb": true`), stockez son étiquette dans `events.<name>.label` dans le fichier de langue.

## Chaînes d'exécution des composants

Stocker des chaînes telles que .Valeur réduite, .Hérédité, et .Fermer sous `runtime`.

- La compilation enregistre les chaînes avec `SF.language`.
- Un paramètre peut utiliser une chaîne d'exécution par défaut, par exemple `"default-from": "runtime.decrement"`.
- Un paramètre peut suivre la langue de la page avec `"from-page": "lang"`. Utilisez le formatage spécifique à la locale pour afficher les numéros. Les valeurs du formulaire soumis utilisent toujours un format indépendant de la locale.

## Messages sélectionnés par des codes de règles

Une règle passe un code et un compte à une partie. Le fichier de langue de l'assemblage fournit le message pour ce code. Voir [Règles](/fr/guide/smart-components/rules/#codes-de-passage-des-règles).

- Une entrée `words.<code>` de rôle peut contenir une seule chaîne ou des formes plurielles avec `{n}` comme marqueur de numéro. Les catégories proviennent de `Intl.PluralRules` : `zero`, `one`, `two`, `few`, `many`, et `other`. Inclure `other`. Chaque formulaire sauf `zero` doit contenir `{n}`.
- Lorsqu'une pièce reçoit `code` et `count`, il recherche `roles.<role>.words.<code>` dans son fichier de langue d’assemblage et sélectionne la forme plurielle pour le compte dans la langue d'élément.
- Utilisez un identifiant technique en kebab-case pour le code. Pour un code inconnu, la partie revient à l'hôte `message`, puis à son propre texte, et enregistre un avertissement.
- Check 12 nécessite une traduction dans chaque fichier linguistique expédié pour chaque code fourni en constante dans une règle, comme `{"value": "delete-failed"}`. L'hôte possède des codes lus à partir de sa réponse, comme `{"from": "reason"}` sur un événement `failed` ou `{"outcome": "reason"}` dans une branche de repli. Fournissez des messages pour les raisons que l'assemblage attend.

Dans l'environnement de test d'écran d'administrateur, les règles ont passé trois codes avec des formulaires pluriels à la boîte de dialogue de confirmation, cinq codes à une notification de page, et un toast.

## Étiquettes pour les listes fixes

Un rôle peut fournir une liste fixe d'options, d'onglets, d'éléments de groupe de boutons ou de colonnes de table. Gardez les valeurs que les règles de comparaison et les stockages de l'hôte dans le manifeste. Placez leurs étiquettes d'affichage dans le fichier de langue.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "Statut", "items": {"open": "Ouverte", "won": "Gagnée", "lost": "Perdue"}},
  "table":  {"title": "Affaires", "columns": {"title": "Affaire", "amount": "Montant"}}
}
```

- Dans le manifeste, une entrée de liste contient sa valeur d'identification et ses champs techniques. Les entrées dans `items` et `options` utilisent `value`, ou `id` si les entrées de la partie n'ont pas de `value`, comme pour `sf-tabs`. Les colonnes utilisent `key`. Vérifier 12 rejette les entrées fixes contenant du texte d'affichage dans `label`, `text`, `title`, `hint`, `placeholder`, ou `description`. Elle rejette également les chaînes de texte simples utilisées comme entrées.
- Enregistrez les étiquettes dans `roles.<role>.items.<value>` et `roles.<role>.columns.<key>`. Chaque étiquette doit faire référence à une entrée fixe dans ce rôle, et chaque entrée doit avoir une étiquette dans chaque fichier de langue expédiée.
- La partie reçoit la liste avec des étiquettes dans la langue de l'élément. Son format d'entrée détermine si l'étiquette apparaît dans `label` ou `text`.
- Une liste liée à une clé de données vient de l'hôte, avec ses étiquettes. Ces étiquettes sont en dehors du fichier de langue composant.

## Antécédent linguistique

La décision du projet du 26 octobre 2026 donne **la langue d'une région de page préséance sur la langue de toute la page**. L'ordre de recherche est :

1. Texte fourni directement à l'élément par un attribut ou un paramètre.
2. Le `[lang]` le plus proche sous `<html>`.
3. La langue sélectionnée avec `SF.language.use(<language>)`, qui définit également `<html lang>`.
4. `<html lang>`.
5. `en`.

Les variantes régionales se ramènent à la langue de base, par exemple `fr-FR` à `fr`.

```html
<html lang="fr">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- utilise le français -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- utilise l’anglais,
                                                      même après SF.language.use('fr') -->
    </section>
  </body>
</html>
```

## Changement de langue à l'exécution

SIMAI Framework utilise un observateur pour regarder les attributs `lang` tout au long du document. Lorsqu'un attribut change, le Framework replace les éléments sous lui. Les composants suivent `[lang]` change sans recharger de page ou un appel vers `SF.language.use`.

## Traductions manquantes

Lorsqu'une traduction est manquante au moment de l'exécution, le composant essaie l'anglais, puis sa langue source, et affiche finalement la clé. Les deux derniers replis enregistrent un avertissement. Une clé ne compte pas comme texte orienté vers l'utilisateur.

## Formes plurielles

Une entrée `runtime` qui accepte un nombre contient un objet de formes plurielles. `Intl.PluralRules` choisit la catégorie selon la langue de l’élément. Pour le fichier français présenté ci-dessus, on obtient :

| Nombre | Catégorie | Texte affiché |
|:---|:---|:---|
| 1 | `one` | 1 enregistrement |
| 3 | `other` | 3 enregistrements |
| 25 | `other` | 25 enregistrements |
| 1,5 | `one` | 1,5 enregistrement |

## Livrer les chaînes avec le composant

- La construction inclut les fichiers `lang/<language>.json` de chaque composant et les utilise pour enregistrer les chaînes de l’ensemble. Chaque chaîne appartient à un composant.
- La construction génère du balisage statique pour chaque langue fournie dans `static/<template>/<example>.<language>.html`
- Au moment de la compilation, chaque fichier de langue est vérifié pour les étiquettes pour l'ensemble de l'interface et chaque clé appartenant à `logic`, toutes les chaînes `runtime` de la langue source, un message pour chaque code constant dans une règle, et un label pour chaque entrée de liste fixe.

## Voir aussi

- [Accessibilité](/fr/guide/smart-components/accessibility/) couvre les chaînes annoncées par les lecteurs d'écran.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) explique la manipulation du langage pour un calque rendu par un portail.
- [Noms et vocabulaire commun](/fr/guide/smart-components/names/) contient le glossaire des termes de données.
