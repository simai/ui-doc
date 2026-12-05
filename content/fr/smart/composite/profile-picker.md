---
title: "Sélecteur de profil"
description: "Sélectionnez, créez, renommez, supprimez ou réinitialisez un profil dans un même panneau. Le site conserve les profils et gère les droits."
---

# Sélecteur de profil

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.3]{variant=outline scheme=on-surface size=1/2}

Le sélecteur regroupe les actions disponibles sur les profils, qu’il s’agisse d’une configuration de menu ou d’une vue de fiche. Fermé, il ressemble à un champ et affiche par exemple « Profil : Standard ». Ouvrez-le pour gérer les profils directement dans le panneau. Le menu d’administration et la vue des propriétés de Larena l’utilisent.

## Exemple

:::example {id="smart-components/profile-picker/overview" label="Profils"}
:::

## Balisage

Indiquez le libellé et le profil actif dans le balisage. Le code du site fournit les profils et les droits.

```html
<sf-profile-picker label="Profil" current="regular" resettable></sf-profile-picker>
```

`label` nomme le profil dans ce contexte, par exemple « Profil » ou « Vue ». Par défaut, le composant utilise « Profil » dans la langue de la page. `current` désigne le profil actif par son identifiant. Avec `resettable`, l’action « Revenir à la vue de tous » apparaît au bas du panneau. Si le site refuse une action, transmettez le motif dans `message` pour l’afficher dans le panneau.

Deux propriétés se renseignent depuis le code :

- `profiles` contient des objets `{id, label, shared, builtin, editable}`. Un profil avec `editable: false` peut être sélectionné, mais sa modification est verrouillée. Le profil standard (`builtin`) ne peut être ni renommé ni supprimé.
- `rights.create` indique les types de profils que l’utilisateur peut créer avec `{personal, shared}`. Une personne dispose au plus d’un profil personnel. Si elle en possède déjà un, le site transmet `personal: false`.

## Variantes

### Taille

`size` accepte `1` (valeur par défaut) ou `1/2`.

:::example {id="smart-components/profile-picker/sizes" label="Tailles"}
:::

## États

### Désactivé

`disabled` désactive le sélecteur de profil.

:::example {id="smart-components/profile-picker/state-disabled" label="Sélecteur désactivé"}
:::

## Comportement

### Contenu du panneau

- Chaque ligne affiche le nom du profil, une icône (une personne ou un groupe) et la mention « Personnel » ou « Pour tous ». Une coche indique le profil actif.
- Les actions « Renommer » et « Supprimer » se trouvent sur la ligne. La confirmation de suppression s’affiche au même endroit. Un cadenas signale un profil verrouillé ; le profil standard ne propose pas ces actions.
- « Nouveau profil… » ouvre dans la liste un formulaire où saisir le nom et choisir « Personnel » ou « Pour tous ». Le nouveau profil est une copie du profil actif.
- « Revenir à la vue de tous » apparaît en bas du panneau si `resettable` est présent.

Appelez `open()`, `close()` ou `toggle()` pour ouvrir, fermer ou basculer le panneau depuis un script.

### Gestion des profils et des droits par le site

Le composant envoie une demande au site. Le site applique la modification et lui transmet la nouvelle liste `profiles` et le nouvel attribut `current`, ou indique dans `message` pourquoi il refuse l’action.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: 'Standard', shared: true, builtin: true},
  {id: 'editors', label: 'Équipe éditoriale', shared: true},
  {id: 'mine', label: 'Mon profil', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| Événement | `detail` | Action demandée |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | Sélectionner le profil. |
| `sf-profile-picker-create` | `{label, shared, from}` | Créer un profil à partir du profil `from`. |
| `sf-profile-picker-rename` | `{id, label}` | Renommer le profil. |
| `sf-profile-picker-delete` | `{id}` | Supprimer le profil. |
| `sf-profile-picker-reset` | `{id}` | Revenir au profil standard. |

Les anciens noms des événements figurent dans le guide [Anciens noms](/fr/guide/smart-components/names/).

## Accessibilité

- Les touches fléchées, `Home` et `End` déplacent le focus entre les lignes. `Enter` sélectionne un profil, `F2` le renomme et `Delete` lance sa suppression.
- `Escape` ferme d’abord le formulaire, puis le panneau.
- Les libellés par défaut suivent la langue de la page.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `label` | chaîne | — | — | Nom utilisé ici pour le profil, par exemple « Profil » ou « Vue ». Par défaut, « Profil » dans la langue de la page. |
| `size` | chaîne | `1` | `1/2`, `1` | Taille du déclencheur, des lignes et du panneau. La densité définie par `data-sf-density` adapte la taille dans une interface compacte, et l’échelle de tailles l’adapte sur téléphone. On peut aussi demander explicitement `1/2`. |
| `resettable` | booléen | faux | — | Affiche « Revenir à la vue de tous » en bas du panneau. |
| `message` | chaîne | vide | — | Motif du refus de la dernière action, affiché dans le panneau. |
| `disabled` | booléen | faux | — | Désactive le sélecteur. |
| `current` | chaîne | vide | — | Identifiant du profil actif. |
| `profiles` | liste | — | — | Profils fournis par le site, sous la forme `[{id, label, shared, builtin, editable}]`. Un profil standard (`builtin`) ne peut être ni renommé ni supprimé. Avec `editable: false`, seule la sélection est possible. Le site met à jour la liste. |
| `rights` | objet | — | — | Droits de création sous la forme `{create: {personal, shared}}`. Si les deux droits sont désactivés, la création n’est pas proposée. L’action de réinitialisation dépend de `resettable`. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne | vide | — | Classes CSS à appliquer à l’élément rendu. |
| `root-style` | chaîne | vide | — | Styles à appliquer à l’élément rendu, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase. Ainsi, `icon-start` correspond à `iconStart`. La propriété de l’attribut `template` se nomme `templateName`.

### Méthodes

| Méthode | Retour | Description |
|:---|:---|:---|
| `open()` | objet | Ouvre le panneau. |
| `close()` | objet | Ferme le panneau. |
| `toggle()` | objet | Ouvre le panneau s’il est fermé et le ferme s’il est ouvert. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes suivent le [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements de l’élément de base, consultez le [modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | Demande de sélection. |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | Demande de création. |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | Demande de changement de nom. |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | Demande de suppression. |
| `sf-profile-picker-reset` | `{ id: string }` | Demande de réinitialisation. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-profile-picker>`, contrat `smart.profile-picker`, version `1.9.3` |
| Distribution | Version `ui-22467e65a6a9` de SIMAI Framework. |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio et peut évoluer dans les prochaines versions. Son utilisation dans des produits reste à valider. |
| Avant le chargement du code | Le serveur ajoute `data-sf-skeleton="block"` pour réserver un bloc. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Annoncé comme un menu. Donnez-lui de préférence un libellé ou `aria-label`. Commandes : `↑`, `↓`, `Home`, `End`, `Enter`, `Espace`, `F2`, `Delete`, `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/profile-picker` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-profile-picker` |

## Voir aussi

- [Vue des propriétés](/fr/sets/view/properties/)
- [Menu d’administration](/fr/sets/admin/admin-menu/)
