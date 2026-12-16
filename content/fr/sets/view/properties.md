---
title: "Fiche d’enregistrement"
description: "Consultez et modifiez les champs d’un enregistrement par rubrique dans sf-view-properties. L’application enregistre toute une zone en une révision."
---

# Fiche d’enregistrement

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.2]{variant=outline scheme=on-surface size=1/2}

Une fiche de propriétés présente un objet : commande, produit, profil ou paramètres du site. Les champs sont regroupés en zones, puis les zones en sections. L’utilisateur consulte la fiche et modifie une zone à la fois. L’application enregistre toute la zone en une opération. Pour une collection d’enregistrements, utilisez [vue de données](/fr/sets/view/table/).

**Composant du kit `view`.** Il est distribué avec [SIMAI View](/fr/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Vues de données](/fr/sets/view/#version-du-kit).

## Exemple

:::example {id="smart-components/property-view/overview" label="Fiche de la solution"}
:::

## Utilisation

### Charger le kit

Chargez l’élément depuis le kit `view` en ajoutant `data-sf-sets="view"` au script du noyau (voir [Charger le kit](/fr/sets/connect/)). Les projets qui utilisent une version figée de l’ancien paquet `pro` chargent leur copie comme indiqué dans [Pro](/fr/pro/).

### Port d’enregistrement et de propriété

Le composant délègue les données à l’application. Dans le balisage, `record-id` identifie l’objet à lire et `collection` son type dans le vocabulaire de l’application. Le port `simai.property-view-port` fournit les valeurs, la révision, les droits et les adresses. Modifier `record-id` relit l’objet sans conserver les valeurs de l’objet précédent.

Le port est un objet avec `version`, `capabilities` et une méthode `raise(intent, payload, {signal})` retournant la réponse de l’application. Le composant accepte les versions de port `1.0.0` à `1.22.1`. Passer le port à `setHostPort` ou le fournir en réponse à `sf-host-port-request`, qui s’allume sur la connexion si aucun port n’est défini.

L’exemple ci-dessus agit comme l’application: `record.load` fournit un enregistrement et `group.save` accepte les champs modifiés et retourne la prochaine révision. Sélectionnez le crayon à côté d’une zone, changez de valeur et enregistrez. Le panneau reste en mode édition jusqu’à ce qu’il reçoive la réponse.

### Capacités et intentions

`capabilities` liste ce que l’application supporte. Le composant affiche des contrôles uniquement pour les capacités supportées. Lorsque l’application manque de capacité, le champ correspondant reste en lecture seule.

| Objet | Fonction | Déclencheur | `applied` réponse |
|:---|:---|:---|:---|
| `record.load` | — | Sur la connexion et quand `record-id` change | `{answer, record}` |
| `group.save` | — | Sauver une zone | Enregistrement à la prochaine révision |
| `record.save` | — | Enregistrement de l’objet entier en mode `edit` | Enregistrement à la prochaine révision |
| `record.create` | — | Création d’un objet en mode `create` | Enregistrement créé |
| `record.delete` | — | Suppression, si `record.actions` comprend `record.delete` | La confirmation de suppression |
| `field.options` | `field-options` | Un champ de référence ouvre sa liste de candidats | Une page d’options |
| `field.upload` | `field-upload` | L’utilisateur sélectionne un fichier, une intention par fichier | Fichier sauvegardé |
| `record.open` | `record-open` | L’utilisateur active une valeur de référence | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | L’utilisateur modifie la mise en page ou réinitialise un calque | Mise en page de la nouvelle révision |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | Gestion des vues nommées | Enregistrez dans la vue sélectionnée |

La réponse a un champ `answer` contenant `applied`, `conflict`, `refused` ou `unavailable`. En sauvegardant, `conflict` conserve le projet et affiche le message d’application (ou `conflict-text`). `refused` avec une carte `errors` place les erreurs à côté des champs correspondants. `unavailable` met la carte dans son état d’erreur. Si la révision d’enregistrement a changé, l’application peut rejeter une sauvegarde avec `refused` ou `conflict`, à la fois avec la raison `revision_moved` et la révision actuelle. La carte gère les deux réponses.

### Affichage, modification et création de modes

La même surface fonctionne pour tout objet. Ses commandes dépendent du mode `mode` et des permissions dans l’enregistrement.

- `view` affiche l’objet sans édition, un pied de page, suppression ou personnalisation de la mise en page, indépendamment des permissions.
- `auto` (par défaut) affiche l’objet et offre les opérations autorisées: l’édition si `record.actions` inclut `record.edit`, les actions du cycle de vie et les couches de vue en écriture.
- `edit` ouvre chaque zone pour l’édition et enregistre l’objet entier dans une seule intention `record.save` contre une seule révision.
- `create`: `record.load` en mode `create` renvoie un objet vide disposé selon la disposition de la collection. Tous les champs sont ouverts. Une intention `record.create` crée l’objet. Le composant l’affiche alors en mode `auto`. L’application peut naviguer vers la page nouvel objet.

Annuler dans les modes `edit` et `create` émet `sf-property-view-cancel`. Une carte en ligne rejette le brouillon. Un panneau (`panel`) demande la fermeture de la même manière que son bouton de fermeture et `Escape`: il émet `sf-property-view-close` avec raison `cancelled` et le nombre de champs non enregistrés. Il conserve le brouillon jusqu’à ce que l’application supprime le panneau, donc en déclinant la confirmation de l’application , conserve toutes les entrées. Ces modes nécessitent la version de port `1.12.0`.

L’exemple utilise le mode `edit`. Toutes les zones sont ouvertes et Enregistrer envoie l’ordre entier dans une seule intention `record.save`.

:::example {id="smart-components/property-view/edit" label="Commande en mode Édition" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### Enregistrer une zone

Modifier et enregistrer une zone entière ensemble. Un clic envoie une intention `group.save` contre une révision. Déplacer la focalisation ou changer un seul champ ne la soumet pas. L’intention ne porte que des champs modifiés et la révision lue au moment de la charge. L’application compare les révisions.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: 'Nouveau nom' },
  revision: 4
}
```

#### Enregistrer avec confirmation

Une application peut exiger une confirmation avant d’enregistrer, par exemple lorsque des modifications affectent d’autres objets. Elle refuse `group.save` ou `save` avec raison `confirm_required` et un objet `confirm` contenant `summary`, une explication orientée vers l’utilisateur, et `digest`, une empreinte digitale pour cette sauvegarde exacte. Aucun écrit n’est arrivé. Le composant affiche `summary` et conserve le brouillon. Après confirmation il répète la même sauvegarde avec `confirm` défini à `digest`. L’application vérifie l’empreinte digitale contre la sauvegarde décrite. Si elle est expirée, l’application demande une nouvelle confirmation.

```js
// Réponse de l’annexe au premier enregistrement
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: 'Le type de contrat changera 12 Enregistrements', digest: 'c41f…' } }
```

Changez le type de produit et enregistrez. L’application demande confirmation avant d’appliquer le changement.

:::example {id="smart-components/property-view/confirm" label="Enregistrer avec confirmation" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Structure des enregistrements

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: 'Général', groups: [
      { key: 'main', label: 'Informations principales', columns: 2, fields: [
        { key: 'title', label: 'Nom', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections` est nécessaire même pour une seule section. Une seule section apparaît sans liste de section. Un champ couvre la moitié ou la totalité de la zone (`width`), et une zone utilise une ou deux colonnes (`columns`). `propertyType` détermine le rendu indépendamment du nom du composant. Voir [Champs par type de propriété](/fr/guide/smart-components/field-renderers/) pour les types de propriétés, les valeurs et les éditeurs. Un champ multivaleurs (`choices`) enveloppe ses étiquettes en mode lecture, chaque dimensionné à son texte. En mode édition, 13 options ou plus utilisent une liste de cases à cocher.

Les sections, les zones et les champs avec `rare: true` restent cachés jusqu’à ce que `show-rare` soit défini. L’application les envoie toujours, ce qui révèle les champs rarement utilisés ne nécessite aucun rechargement et laisse leurs valeurs intactes. Les champs avec `hidden: true` sont omis.

### Sections et présentation

Utilisez `sections-as="list"` pour une liste de sections à côté des champs sur un écran de paramètres avec de nombreuses sections. Utilisez `sections-as="tabs"` pour les onglets au-dessus des champs sur un enregistrement avec quelques sections. Sur des écrans étroits, une section s’ouvre sur son propre écran avec un bouton de retour pour revenir à la liste (`back-label`).

L’en-tête et le pied de page restent fixes. Seules les colonnes de section et de champ défilent.

L’exemple affiche des sections comme onglets. Le champ appartement sous Livraison et la zone Interne sous Historique sont rarement utilisés. Sélectionnez Afficher les champs peu utilisés pour les révéler.

:::example {id="smart-components/property-view/sections" label="Séparation d’onglets et champs rares" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Panneau à côté de la liste

`panel` affiche la carte dans un panneau non modal à côté de la liste qui l’a ouverte. La liste reste visible et interactive. `panel-label` fournit le titre et le nom accessible. Définissez la largeur avec `panel-size` (`1/2`, `1`, `2`, `full`) ou une longueur exacte dans `panel-width`.

Le panneau réserve sa largeur complète (44, 52 ou 64 caractères pour `1/2`, `1` ou `2`) pour les champs. La colonne de section ajoute de la largeur à côté. Sur un écran large, un panneau `1` avec une colonne de section utilise 416 + 240 px, laissant les 416 px pour les champs. Si la largeur combinée dépasse 60% du port de vue, les sections deviennent des onglets au-dessus des champs et le panneau conserve son pas de largeur. Les mises à jour de la mise en page sur le redimensionnement. Sur les téléphones, le panneau remplit l’écran. Les onglets horizontaux n’apparaissent jamais à l’intérieur de la colonne de section.

:::example {id="smart-components/property-view/record-panel" label="Barre d’entrée avec les sections" preview=sandbox log_console=true log_open=false}
:::

L’en-tête du panneau offre des actions autorisées par l’application.

- Fermer émet `sf-property-view-close` avec `{reason, record_id, unsaved_fields}`. L’application ferme le panneau (voir Fermeture du panneau ci-dessous).
- L’étoile préférée émet `sf-property-view-favourite` avec `{record_id, collection, favourite}`. Elle se met à jour lorsque l’application définit `favourite`. Lorsqu’elle est pressée, ce bouton bascule a un fond primaire doux et une bordure mince. L’étoile reste tracée directement après le titre d’enregistrement monoligne.
- Copier le lien, disponible lorsque l’enregistrement a `address`, émet `sf-property-view-address-copy` avec `{address, url, copied, record_id}`.
- Ouvrir sur une page séparée, disponible avec `address` et la capacité `record-open`, émet `sf-property-view-open-full` avec `{address, record_id}`.
- La suppression est disponible lorsque `record.actions` comprend `record.delete`. Après la réponse, la carte émet `sf-property-view-delete` avec `{record_id, collection, revision, answer}`. L’application décide de demander la confirmation. L’événement historique `sf-property-view-delete-record` suit jusqu’au 2026-12-01.

#### Clôture du débat

L’application gère toutes les fermetures de panneaux. Chaque chemin de sortie émet `sf-property-view-close`, et `reason` identifie le déclencheur.

| `reason` | Quand |
|:---|:---|
| `close` | L’utilisateur clique sur le bouton de fermeture dans l’en-tête |
| `escape` | L’utilisateur presse `Escape` sans calendrier ni liste ouvert dans le panneau |
| `cancelled` | L’utilisateur sélectionne Annuler en mode `edit` ou `create` |
| `deleted` | L’utilisateur supprime l’enregistrement du menu panneau |

Tous les chemins de sortie calculent `unsaved_fields` de la même manière. Il inclut les champs modifiés et les valeurs partiellement entrées, comme la partie date d’un champ date-heure sans temps. Le champ focalisé engage son entrée d’abord, donc un temps tapé sans laisser le champ compte aussi. L’application décide alors si elle demande confirmation : « Fermer ? Vos modifications seront perdues. »

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

L’activation d’une référence soulève `record.open` et émet `sf-property-view-open` avec `{field, value, answer}`. Les changements d’état de la carte (chargement, prêt, édition, erreur) émettent `sf-property-view-state` avec `{state, message}`.

Fermez le panneau avec le bouton de fermeture ou `Escape`. Le journal affiche la raison et le nombre de champs non enregistrés, et la page masque le panneau.

:::example {id="smart-components/property-view/panel" label="Barre de commande et fermeture" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### Vues nommées

Chaque vue est une mise en page complète avec un identifiant stable. L’utilisateur sélectionne dans une liste plate comme Standard, Expert, Ventes et Personnel. Les couches partagées et personnelles se résolvent à l’intérieur de la vue sélectionnée. L’enregistrement inclut la liste des vues.

```js
view: {
  profiles: [
    {id: 'default', label: 'Standard', shared: true},
    {id: 'expert', label: 'Expert', shared: true},
    {id: 'mine', label: 'Personnel', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- Renaming d’une vue ne change son étiquette que. Son ID et toutes les références restent valides.
- `shared` identifie le propriétaire. Chacun peut voir des vues partagées, tandis que les vues personnelles ne sont visibles que pour ses propriétaires. `editable` spécifie qui peut écrire le calque partagé.
- La vue sélectionnée est une préférence de l’utilisateur (port 1.13.0). L’application la stocke par utilisateur et collection et l’utilise pour les réponses `record.load` et `record.open` jusqu’à ce que l’utilisateur choisisse une autre vue ou que la vue soit supprimée.
- Lorsqu’une seule vue est disponible, le composant omet le sélecteur.
- La dernière vue partagée ne peut pas être supprimée. Le composant cache Supprimer et l’application rejette une requête directe.

Les décisions suivantes ne relèvent pas de le composant.

- Vue par défaut : l’application choisit la vue initiale ou un retour après suppression, par exemple en fonction du groupe user.
- La persistance de la sélection : l’application stocke la sélection de l’utilisateur pour qu’elle fonctionne sur les navigateurs.
- Affichage héritage : chaque vue définit sa mise en page complète.

| Objet | Quand | Réponse de la demande |
|:---|:---|:---|
| `view.profile` | L’utilisateur sélectionne une vue différente | Enregistrement lu dans cette vue. L’application se souvient de la sélection par utilisateur et de la collection. |
| `view.create` | L’utilisateur crée une vue | Enregistrement lu dans la nouvelle vue. L’application attribue son ID. |
| `view.rename` | L’utilisateur change l’étiquette | Enregistrement avec la même vue ID |
| `view.delete` | L’utilisateur supprime une vue | Enregistrement lu dans la nouvelle vue actuelle |

L’exemple a trois vues de produit partagées. Standard cache coût et fournisseur, Vente met prix et stock d’abord, et Expert affiche tous les champs. Utilisez Personnaliser vue pour créer, renommer, ou supprimer des vues. Le journal affiche les intentions résultantes.

:::example {id="smart-components/property-view/views" label="Types de cartes de marchandises" preview=sandbox log_console=true log_open=false}
:::

### Personnaliser la disposition de la vue

Si l’application déclare `view-settings` et que l’utilisateur peut écrire au moins un calque, l’en-tête offre Personnaliser la vue (`configure-text`).

- Faites glisser les champs entre les groupes ou sur une section de la liste à gauche. Dans un panneau étroit où la liste de sections occupe son propre écran, les déplacements sont limités aux groupes.
- Réorganiser les groupes en faisant glisser ou en utilisant Déplacer vers le haut et descendre.
- Utilisez les commandes à côté des groupes et des champs pour ajouter, renommer ou supprimer une zone ou supprimer une zone d’une. Renommer une section, modifier son icône ou la supprimer pour déplacer ses zones dans une section restante.
- Les champs absents de la vue apparaissent sous Non placé. Enlever un champ le déplace là et conserve sa valeur.
- Paramètres de champ définissez la largeur du champ (pleine ou demi-ligne), le nom d’affichage dans cette vue, le modèle et l’indice.

Chaque modification envoie immédiatement `view.save` avec le calque cible (partagé ou personnel) et sa révision. Le mode de mise en page est terminé. Annuler restaure la mise en page depuis le début de la session. Réinitialiser demande confirmation, puis utilise `view.reset` pour supprimer le calque entier et révéler le calque ci-dessous. Si un autre utilisateur a changé le calque, le composant recharge la mise en page et signale la modification (`view-conflict-text`).

Dans l’exemple, la vue partagée départemental , masque le champ Avocat et est en lecture seule pour l’utilisateur actuel. Sélectionnez Personnaliser la vue pour déplacer un champ, renommer une zone ou déplacer un champ vers Unplaced. Chaque changement enregistre sur le calque personnel via `view.save`. Réinitialiser supprime ce calque.

:::example {id="smart-components/property-view/layout" label="Organiser la fiche d’un contrat" preview=sandbox log_console=true log_open=false}
:::

### Champs de recherche

Une valeur `lookup` provient d’un répertoire géré par une application : `{value, label}`, ou d’une liste de valeurs avec `multiple`. Pour un petit répertoire, `options` fournit des options avec le champ de sélection locale. Pour un grand répertoire, le champ l’identifie dans `source`. Le composant demande des options via `field.options` avec `source` et `limit`. Les pages d’application et recherche l’ensemble du répertoire. En mode lecture, le champ affiche les étiquettes de valeurs sans ouvrir un sélecteur.

```js
{ key: 'region', label: 'Région', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'Bretagne' } }
```

Dans cet exemple, le type entrepôt utilise une liste locale courte. La région utilise un répertoire plus grand avec cinq options par page de l’application.

:::example {id="smart-components/property-view/lookup" label="Listes de référence locales ou fournies par l’application" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Champs conditionnels

Un champ `when` contrôle la visibilité, l’état requis et la disponibilité. Les touches `visible`, `required` et `enabled` spécifient chacune une condition sur d’autres valeurs visibles de forme. Une condition est `{field, op, value}` avec les opérateurs `eq`, `ne`, `in`, `not_in`, `empty` et `not_empty`. Combinez les conditions avec `all`, `any` et `not`. Le composant les réévalue lors de l’édition. Un champ caché conditionnellement garde sa valeur mais est omis du rendu et de l’enregistrement. `required` marque le champ requis. L’application valide la valeur. `enabled: false` désactive le champ comme `readonly`.

```js
{ key: 'valid_until', label: 'Jusqu &apos; à', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

Commencez à éditer et changer le type d’achat au détail. Le numéro du contrat et la date d’expiration disparaissent, et le champ de réduction devient désactivé.

:::example {id="smart-components/property-view/when" label="Champs du contrat selon la clause" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Conseils de champ

Un champ `hint` apparaît à côté de son étiquette comme un [sf-help-mark](/fr/smart/feedback/help-mark/). Activez le point d’interrogation par clic, touche, `Enter`, ou Espace pour afficher l’indice et l’annoncer dans une région polie en direct. L’indice est également le nom accessible de marque, donc les lecteurs d’écran annoncent le même texte sur focus. Le paquet charge `sf-help-mark` automatiquement.

Activez « ? » à côté du libellé d’un champ pour afficher son aide.

:::example {id="smart-components/property-view/hints" label="Indiquez les champs de configuration" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Date et heure

Les champs `date`, `datetime` et `time` utilisent un seul contrôle `sf-input-date` dans le mode correspondant. En mode `datetime`, saisissez la date et l’heure ensemble, par exemple « 15.11.2026 10:30 ». Dans le calendrier, la ligne de saisie de l’heure apparaît sous le sélecteur de jour. Le mode `time` affiche uniquement la saisie de l’heure. Le nom accessible vient du libellé du champ.

L’application fournit la valeur au format ISO 8601. Modifier la date seule conserve l’heure et le fuseau horaire de la fiche. Modifier l’heure conserve le fuseau. Une nouvelle valeur sans fuseau est enregistrée sans fuseau. Les champs dont la valeur reste ou redevient identique à celle d’origine sont omis de l’enregistrement. Le contrôle émet uniquement des valeurs complètes. Un champ `datetime` avec `readonly` s’affiche en lecture seule.

En lecture, SIMAI Framework affiche la valeur dans la langue de la page avec `format-date`, sauf si l’application la met en forme via `formatFieldValue`. Modifiez la période de promotion pour voir le champ de date et d’heure combiné.

:::example {id="smart-components/property-view/datetime" label="Début et fin de la promotion" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Libellés

Le composant utilise le langage de page pour les boutons, les conseils et les états. Excéder les attributs `*-text` et `*-label` tels que `edit-text`, `save-text`, `empty-text` et `close-label` de la référence ci-dessous, par exemple pour fournir un libellé spécifique au domaine.

## Accessibilité

- La carte est une région `region`. Nommez-la avec `aria-label`. Pour un panneau, utilisez `panel-label`, qui apparaît également dans l’en-tête afin que les utilisateurs puissent identifier l’enregistrement actif dans une pile de panneaux.
- Les champs et boutons utilisent des commandes natives et des composants Smart pour enfants dans l’ordre normal `Tab`. Chaque champ a une étiquette visible de `label`. Le panneau rend l’étiquette et la transmet à ce jour, téléphone, et oui/non commandes via `aria-label` pour éviter une étiquette dupliquée.
- Recharger l’enregistrement préserve la focalisation.
- Les erreurs spécifiques à un champ d’un sauvegarde rejeté apparaissent à côté des champs. La barre d’action montre leur nombre (`errors-text`).
- Les boutons sans texte (fermeture, copie du lien, favori ou menu « ⋯ ») ont un nom accessible dans la langue de la page. Personnalisez-les avec `close-label`, `copy-link-label`, `favourite-label` et `menu-label`.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `view`, version `view-b3726e054f88`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-view-properties>` |
| Objet | Affiche un objet par section, groupe et champ. Chaque champ utilise ses rendus de type . Les données sont fournies par un port d’application dédié. Un groupe est édité et sauvegardé comme une révision sur demande. Les candidats de champ de référence sont paginés. Ce composant affiche un objet et complète la vue des données, qui affiche une collection. |
| Contrat | `smart.view-properties`, version `1.33.2` |
| Distribution | paquet `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur écrit `data-sf-skeleton="record"` et rend son propre squelette pendant les chargements de données (voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

### Attributs

- `template` — `string`. Par défaut: `default`. Modèle pour le rendu de la vue.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `add-field-text` — `string`. Ouvre une liste de champs disponibles pour le groupe, y compris les champs non placés et les champs dans un autre groupe.
- `add-group-text` — `string`. Étiquette pour le bouton qui crée une zone à la fin de la mise en page.
- `add-section-text` — `string`. Étiquette pour le bouton qui crée une section.
- `back-label` — `string`. Bouton de retour d’une section à la liste de section sur les écrans étroits. Sur les écrans larges, les sections apparaissent en bordure des groupes.
- `cancel-configuring-text` — `string`. Étiquette pour le bouton qui quitte le mode de mise en page et restaure la mise en page depuis le début de la session. La réinitialisation supprime le calque à la place.
- `cancel-name-text` — `string`. Nom du bouton de fermeture qui laisse le nom inchangé.
- `cancel-text` — `string`. Étiquette pour la suppression des entrées avant que quelque chose ne soit écrit.
- `changed-text` — `string`. Étiquette précédant le nombre de champs modifiés dans la barre d’action.
- `close-label` — `string`. Nom accessible pour le panneau fermer le contrôle. Par défaut dans le langage de la page et peut être dépassé.
- `collection` — `string`. Vide par défaut. Type d’objet dans le vocabulaire de l’application. Le composant le renvoie sans l’interpréter.
- `collection-icon` — `string`. Vide par défaut. Icône à côté du nom de la collection, à partir de la police de l’icône Framework.
- `collection-label` — `string`. Vide par défaut. Nom de la collection sur une ligne séparée au-dessus du titre de l’enregistrement. Le port fournit la clé de collection. L’application fournit son nom lisible ici.
- `configure-hint-narrow-text` — `string`. Texte de bannière en mode mise en page pour un panneau étroit, où la liste de sections occupe son propre écran et ne peut pas recevoir les champs traînés.
- `configure-hint-text` — `string`. Banderole en mode mise en page expliquant comment le dragage fonctionne et que les modifications s’appliquent immédiatement.
- `configure-text` — `string`. Étiquette pour le bouton de personnalisation. Disponible uniquement lorsque l’application supporte la personnalisation de la mise en page et que l’utilisateur peut modifier au moins un calque.
- `conflict-text` — `string`. Message de conflit de repli lorsque l’application ne fournit aucun.
- `copy-link-label` — `string`. Nom accessible de Copie. Disponible uniquement lorsque l’application fournit une URL.
- `delete-text` — `string`. Étiquette pour le bouton qui demande la suppression d’enregistrement. Disponible seulement si les actions d’enregistrement incluent `record.delete`.
- `done-configuring-text` — `string`. Mode de mise en page des sorties. Les modifications sont déjà enregistrées, donc aucune confirmation n’est requise.
- `edit-text` — `string`. Étiquette pour éditer un groupe. Surpasse la valeur par défaut dans la langue de la page.
- `empty-record-text` — `string`. État vide lorsque l’application renvoie un enregistrement sans contenu visible. Sans cela, le cadre vide peut ressembler à un état de chargement.
- `empty-text` — `string`. Texte pour une valeur vide. Surpasse la valeur par défaut dans la langue de la page.
- `errors-text` — `string`. Étiquette avant le compte d’erreur de champ après que l’application rejette un sauvegarde.
- `favourite` — `boolean`. Par défaut: `false`. Indique si cet enregistrement est un favori de l’utilisateur. L’étoile signale le clic et met à jour lorsque l’application retourne cette valeur. L’application persiste.
- `favourite-label` — `string`. Nom accessible pour l’étoile à côté du titre du disque.
- `field-label-text` — `string`. Étiquette dans les paramètres de champ pour le nom de champ dans cette vue. La collection conserve son nom d’origine, restauré sur la réinitialisation du calque.
- `field-settings-text` — `string`. Nom du panneau pour personnaliser la largeur du champ, le gabarit et la pointe en mode mise en page.
- `hidden-text` — `string`. Cache un élément dans ce calque. Désactivé si un calque supérieur le cache déjà. L’application le spécifie par élément.
- `hide-rare-text` — `string`. Étiquette pour cacher des objets peu fréquemment utilisés à nouveau.
- `hint-text` — `string`. Conseil stocké pour le champ dans ce calque.
- `in-this-group-text` — `string`. En-tête dans la liste Ajouter des champs pour les champs déjà dans cette zone. Chaque emplacement apparaît une fois au-dessus de ses champs.
- `inherited-text` — `string`. Marque une valeur héritée du paquet ou du thème. Comme l’enregistrement n’a pas de préséance, les modifications apportées à la source modifient également cette valeur.
- `link-copied-label` — `string`. Copier l’étiquette du bouton pendant qu’il affiche une marque de contrôle, par exemple « Copié ». Le bouton retourne ensuite à son état habituel.
- `menu-label` — `string`. Nom accessible pour le menu d’en-tête --.
- `move-down-text` — `string`. Déplace un groupe vers le bas d’une position.
- `move-up-text` — `string`. Déplace un groupe dans une position dans sa section comme une alternative au glisser.
- `new-group-title` — `string`. Nom initial d’une nouvelle zone avant que l’utilisateur n’en entre une.
- `new-section-title` — `string`. Nom initial d’une nouvelle section avant que l’utilisateur n’en entre une.
- `no-match-text` — `string`. Message affiché au lieu de la liste quand aucun champ ne correspond à la recherche.
- `open-full-label` — `string`. Nom accessible pour ouvrir la page complète. Disponible uniquement si l’application fournit une URL.
- `panel` — `boolean`. Par défaut: `false`. Affichez l’enregistrement dans un panneau non modal à côté de la liste d’origine. La liste reste visible et interactive.
- `panel-label` — `string`. Vide par défaut. Enregistrer le titre dans l’en-tête du panneau et son nom accessible. Une rubrique visible identifie l’enregistrement, en particulier dans une pile de panneaux. L’en-tête complet avec collection et étoile préférée est configuré séparément.
- `panel-size` — `string`. Par défaut: `2`. Valeurs: `1/2`, `1`, `2`, `full`. Largeur du panneau. `1/2`, `1`, et `2` correspondent à des mesures de texte de 44, 52 et 64 caractères. À densité normale, les largeurs du panneau sont 352, 416 et 512 px, laissant 320, 384, et 480 px à l’intérieur du rembourrage. Une colonne de section gauche ajoute à la largeur. `full` remplit l’écran. Les cartes d’enregistrement par défaut à 64 caractères.
- `size` — `string`. Par défaut: `1`. Valeurs: `1`, `1/2`. Taille du texte, étiquettes de champ, rubriques et boutons. `1/2` correspond à la taille du tableau `1/2`.
- `mode` — `string`. Par défaut: `auto`. Valeurs: `view`, `auto`, `edit`, `create`. Mode de surface. view affiche l’objet sans modification, pied de page, suppression ou personnalisation de la mise en page, indépendamment des permissions. auto offre l’utilisateur , actions autorisées (enregistrement.edit, actions du cycle de vie, couches en écriture). édit ouvre tous les groupes pour un enregistrement.save. create charge un objet de collection vide via record.load en mode create, ouvre tous les champs et soumet un enregistrement.create.
- `personal-layer-text` — `string`. Nom du calque visible uniquement pour l’utilisateur actuel. Il apparaît parmi les vues nommées aux côtés de Standard et Expert, donc utilisez une étiquette qui identifie la vue.
- `rare-text` — `string`. Étiquette à côté du nom d’un objet les marques de collection comme étant peu utilisées.
- `record-id` — `string`. Vide par défaut. Objet à lire. La modification de celui-ci recharge les données via le port et efface l’état de l’objet précédent.
- `remove-field-text` — `string`. Étiquette pour enlever un champ d’une zone. Le champ se déplace vers Unplaced, où il peut être restauré.
- `remove-group-text` — `string`. Étiquette pour enlever une zone. Ses champs se déplacent vers Unplaced et restent disponibles.
- `remove-section-text` — `string`. Étiquette pour enlever une section. Ses zones se déplacent vers une section restante.
- `rename-text` — `string`. Nom pour le crayon à côté d’une zone ou d’une section en mode mise en page et pour l’entrée qu’il ouvre.
- `reset-view-ask-text` — `string`. Confirmation avant de réinitialiser un calque. La réinitialisation supprime chaque personnalisation de ce calque et nécessite une confirmation au-delà d’un seul clic à côté de Done.
- `reset-view-text` — `string`. Restaure le calque sélectionné dans la disposition sous-jacente.
- `save-name-text` — `string`. Nom de la marque de contrôle qui enregistre le nom entré dans le calque.
- `save-text` — `string`. Étiquette pour enregistrer le groupe ouvert. Une presse enregistre une révision.
- `section-icon-text` — `string`. Nom du sélecteur d’icônes de section en mode mise en page.
- `section-icons` — `string`, vide par défaut. Noms d’icônes autorisées pour une rubrique, séparés par des espaces ou des virgules, par exemple `star flag`. Sans liste explicite, la fiche propose 120 icônes courantes. Une liste personnalisée remplace cette sélection.
- `sections-as` — `string`, valeur par défaut `list`. Valeurs : `list`, `tabs`. Affiche les sections dans une liste à gauche des groupes ou dans des onglets au-dessus des champs. La liste convient aux nombreuses sections et les onglets aux sections peu nombreuses. Par défaut, le panneau latéral (`panel`) utilise une liste et la page des onglets. Une valeur explicite est prioritaire. Le panneau latéral avec liste s’élargit d’une colonne pour conserver la largeur des champs définie par `panel-size`. Les éléments s’y empilent verticalement. Le panneau `full` conserve la colonne. Sur téléphone, les sections s’affichent sous forme de liste.
- `sections-label` — `string`. Nom accessible de la liste de section. Surpasse la valeur par défaut dans la langue de la page.
- `shared-layer-text` — `string`. Nom du calque visible pour tout le monde. Si un utilisateur ne peut pas le modifier, affichez-le comme désactivé avec la raison de l’application.
- `show-rare` — `boolean`. Par défaut: `false`. Affiche les sections, les groupes et les champs marqués peu fréquemment par l’application. Cette option d’affichage n’écrit aucune donnée et laisse les valeurs inchangées.
- `show-rare-text` — `string`. Offre de montrer des objets peu utilisés. Disponible uniquement pour les enregistrements qui en contiennent un.
- `shown-text` — `string`. Étiquette pour afficher ou cacher un objet dans ce calque.
- `unplaced-title` — `string`. Nom de la zone contenant des champs attribués à aucun groupe. Visible uniquement en mode mise en page.
- `variant-text` — `string`. Sélectionne une variante de modèle parmi celles que l’application offre pour ce champ.
- `view-conflict-text` — `string`. Message affiché lorsque l’autre utilisateur change de calque et que la mise en page se recharge.
- `view-denied-text` — `string`. Raison de l’échec d’une couche de lecture seule lorsque l’application ne fournit aucune.
- `width-text` — `string`. Nom du basculement qui fait que le champ s’étend une ligne complète au lieu de la moitié.
- `view-profile-label` — `string`. Nom accessible pour le sélecteur de vue nommé. Par défaut dans la langue de la page.
- `add-view-text` — `string`. Étiquette pour enregistrer la mise en page actuelle comme nouvelle vue. Par défaut dans la langue de la page.
- `new-view-text` — `string`. Nom initial d’une nouvelle vue. Le nom s’ouvre immédiatement pour l’édition afin qu’il puisse être distingué des vues existantes.
- `delete-view-text` — `string`. Nom accessible pour le bouton de vue Supprimer.
- `last-shared-view-text` — `string`. Raison affichée sur le bouton désactivé Supprimer pour la dernière vue partagée. Les utilisateurs sans vue personnelle ont besoin d’une vue partagée.
- `full` — `boolean`. Par défaut: `false`. Affiche l’enregistrement en tant que page, avec le panneau en ligne (composant.json settings.full).
- `open` — `boolean`. Par défaut: `true`. Le panneau est visible pendant qu’il est ouvert et affiché. `open=false` ou `hidden` ferme le tiroir et le retire de la pile, ou le ramène (composant.json settings.open, simai/ui-pro#4).
- `edit` — `string`, valeur par défaut : `group+quick`. Valeurs acceptées : `group`, `group+quick` et `none`. `group` permet de modifier un groupe à la fois avec son bouton « Enregistrer ». `group+quick` (par défaut lorsque la fiche est modifiable) permet aussi de modifier un champ court directement à côté de sa valeur : choix unique, date, heure, booléen, personne ou nombre. Le champ peut déclarer cette possibilité via `quick`. L’enregistrement utilise `group.save` avec cette seule valeur, la même révision et la même confirmation. `none` ouvre la fiche en lecture seule. « Tout modifier » dans le menu « ⋯ » ouvre tous les groupes à la fois.
- `history` — `string`. Par défaut: `auto`. Valeurs: `auto`, `off`. Historique des changements d’enregistrement. `auto` offre l’historique lorsque l’hôte gère `record.history` (capacité `record-history`). Sélectionner - → Changer l’historique pour l’ouvrir un niveau plus profond dans le même panneau. Sur un écran plein au moins 80rem large, il a une colonne dédiée. `off` n’offre jamais l’histoire.
- `modal` — `string`. Par défaut: `auto`. Valeurs: `auto`, `true`. Placement du panneau. A partir de 64rem, `auto` le place à côté de la liste (`sf-drawer` dans le dock, liste marquée par `data-sf-drawer-dock-host`). La liste reste active et d’autres enregistrements ouverts dans le même panneau. Sur les écrans plus étroits et les téléphones, il s’ouvre sur un fond. `true` utilise toujours un fond. Un panneau plein écran recouvre toujours la page.
- `aria-label` — `string`. Vide par défaut.

### Propriétés du document de mise en page

Un nœud de type `smart.view-properties` dans le [document de mise en page](/fr/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepte les éléments suivants :

- propriétés : `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

Les propriétés reprennent les valeurs et les types des attributs correspondants. Fournissez une chaîne pour un attribut de type chaîne (`"size": "1"` et non `1` ; un nombre est rejeté avec le diagnostic `schema_enum` ou `schema_type`). Utilisez `true` ou `false` pour un booléen.

### Méthodes

- `refresh()` — Retourne `object`. L’action de rafraîchissement.
- `load(args?: object|string)` — Retourne `object`. Recharge l’objet par le port.
- `editGroup(args: object)` — Retourne `object`. Ouvre un groupe pour l’édition.
- `cancelEdit()` — Retourne `object`. Ferme le groupe ouvert et rejette son projet sans sauvegarder.
- `saveGroup(args?: object)` — Retourne `object`. Enregistre les champs modifiés par le groupe ouvert.
- `selectSection(args: object|string)` — Retourne `object`. Ouvre une section.
- `closePanel(args?: object|string)` — Retours `object`. Demande la fermeture du panneau. La demande décide si elle doit être close.
- `copyAddress()` — Retourne `object`. Copie l’URL fournie par l’application et indique si le navigateur l’a autorisée.
- `openFullPage()` — Retourne `object`. Demande d’ouverture de l’objet sur une page séparée.
- `confirmSave()` — Retourne `object`. Répéte une sauvegarde après confirmation avec l’empreinte digitale fournie par l’application (port 1.14.0).
- `cancelConfirmation()` — Retourne `object`. Retourne d’une confirmation demandée à l’édition, en conservant chaque valeur de projet et en n’envoyant rien.
- `openHistory()` — Retourne `object`. Ouvre l’historique des enregistrements à un niveau plus profond dans le panneau. Renvoie `unavailable` si l’hôte ne gère pas `record.history`.
- `editField(args: object)` — Retourne `object`. Modifie un champ. Un champ court ouvre un popover à côté de sa valeur. Tout autre champ ouvre son groupe et reçoit un focus.
- `step(args: object)` — Retourne `object`. Demande l’enregistrement suivant ou précédent dans la vue (`sf-view-properties-step`).
- `setHostPort(host: object)` — Retourne `object`. Connecte un adaptateur d’application fournissant `raise(intent, payload, {signal})`, `version` et `capabilities`.
- `changeField(field: object, value: any)` — Retourne `object`. Enregistre un changement de champ. `undefined` le retourne donc un sauvegarde omet ce champ. Appelé par le modèle d’édition et inutile pour le code d’application.
- `getFieldOptionsPage(field: object)` renvoie `object` ou `null`. Dernière page d’options transmise par l’application pour un champ.
- `getFieldOptionSearch(field: object)` — Retourne `string`. Texte entré dans un sélecteur de champ.
- `setFieldOptionSearch(field: object, text: string)` — Retourne `object`. Conserve le texte d’entrée sans contacter l’application.
- `loadFieldOptions(field: object, options?: object)` — Retours `object`. Demande une page de candidats pour un seul champ.
- `getFieldUploads(field: object)` — Retourne `array`. Fichiers actuellement en téléchargement pour un champ dans le format sf-file-upload lit.
- `startFieldUpload(field: object, items: array)` — Retourne `object`. Passe les fichiers sélectionnés à l’application, une intention par fichier.
- `retryFieldUpload(field: object, index: number)` — Retourne `object`. Récupère un téléchargement pour un fichier échoué.
- `openReference(field: object, value: any)` — Retourne `object`. Demande d’ouverture de la référence activée par l’utilisateur.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-view-properties-close` — `detail`: `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. Demande la fermeture du panneau par le bouton Fermer, la touche Échap, un clic sur l’arrière-plan ou Annuler. L’événement indique combien de valeurs seraient perdues, qu’il s’agisse de changements non enregistrés ou de saisies incomplètes. La fiche demande d’abord confirmation si des modifications sont en cours. `asked` vaut `true` si la personne a déjà choisi Fermer sans enregistrer.
- `sf-view-properties-open-full` — `detail`: `{ id: any, address: string, record_id: any }`. L’utilisateur a demandé l’objet sur une page complète à l’URL fournie par l’application.
- `sf-view-properties-saved` — `detail`: `{ id: any, revision?: string }`. Notification après un enregistrement réussi (`group.save` ou `record.save`): `{id, revision}`.
- `sf-view-properties-failed` — `detail`: `{ reason: string, message?: string }`. Notification après un enregistrement non chargé, `{reason, message}`: le code d’application (enregistrement inconnu pour une référence statique) et son message.
- `sf-view-properties-open` — `detail` : `{ field: string, value: object, answer: string }`. Demande d’ouverture d’un enregistrement lié. Le vocabulaire au paragraphe 5 de `open` définit `{field, value, answer}`. L’ancien événement `sf-property-view-open-record` est émis une fois jusqu’au 1er janvier 2027 (aliases.json).
- `sf-view-properties-delete` — `detail` : `{ collection: string, revision: string, answer: string, record_id: any }`. La suppression de l’enregistrement a été demandée et l’application a répondu. Le vocabulaire au paragraphe 5 de `delete` définit `{record_id, collection, revision, answer}`. L’ancien événement `sf-property-view-delete-record` est émis une fois jusqu’au 1er janvier 2027 (aliases.json).
- `sf-view-properties-created` — `detail`: `{ collection: string|null, record_id: any }`. Le formulaire de création a créé un objet. L’application peut y naviguer. Le composant affiche le nouvel objet en mode automatique.
- `sf-view-properties-cancel` — `detail`: `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. L’édition a été annulée et l’entrée supprimée. Un formulaire complet (`edit`, `create`) omet `scope`. L’application décide de ce qui se passe ensuite, par exemple fermer le panneau. L’annulation d’un groupe comprend `scope` `group` avec sa section et son groupe afin que l’application puisse suivre les modifications rejetées.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` — Aucune charge utile. L’URL de la fenêtre a été copiée ou le navigateur a refusé l’accès au presse-papiers.
- `sf-view-properties-favourite` — `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`. L’utilisateur a sélectionné l’étoile. Rendre compte de l’enregistrement, de la collecte et de l’état demandé. Le composant attend que l’application réécrive son favori.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+▼ / Alt+↑ (ou `step()`) demande l’enregistrement suivant ou précédent de la vue qui a ouvert le panneau. Un hôte déclarant `record-neighbours` identifie le voisin dans sa vue actuelle (`record.neighbours {record_id, collection}` retour `{listed, previous: {record_id}, next: {record_id}}`). L’événement le porte comme `next_record_id` et la carte l’ouvre à moins que la page annule l’événement. Sinon la page ouvre le voisin (`recordBeside` sur `sf-view`) dans le même panneau par `record-id`.
- `sf-view-properties-history` — `detail`: `{ record_id: any }`. Le niveau d’historique s’est ouvert. La carte lit l’historique via le port (`record.history`). L’événement notifie la page.
- `sf-view-properties-structure` — `detail`: `{ collection: string|null, section: string|null, group: string|null }`. Un nouveau champ en mode mise en page demande un changement de la structure des données. La carte fournit la collecte et le placement, et l’hôte ouvre l’éditeur de champ propriétaire de données.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Demande le port de l’application une fois par connexion alors que l’élément n’a pas. S’applique à tous les composants acceptant `setHostPort`. Appelez `setHostPort` sur la cible d’événement immédiatement ou ultérieurement pour répondre.

### Accessibilité

- Rôle: région (`region`).
- Un nom accessible est obligatoire.
- Clés : contrôles standard des formulaires et composants imbriqués.
- Focus: Recharger préserve la focalisation.

### Balisage minimal

```html
<sf-view-properties collection="storage" record-id="42" aria-label="Notation"></sf-view-properties>
```

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-properties`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## Voir aussi

- [Communication des données](/fr/sets/view/table/) — La collection qui ouvre une carte d’enregistrement.
- [Menu d’administration](/fr/sets/admin/admin-menu/) — Navigation administrative depuis le jeu `admin`.
