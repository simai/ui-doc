---
title: "Actualiser un bloc"
description: "Avec SF.FragmentRefresh, les liens et les formulaires d’un graphique, d’un tableau ou d’un compteur actualisent uniquement ce bloc. Les liens fonctionnent aussi sans JavaScript."
---

# Actualiser un bloc

Un bloc sur une page d'application a souvent ses propres contrôles, comme un sélecteur de semaine ou de mois sur un graphique ou un filtre sur une table. Lorsque l'utilisateur suit l'un de ces liens, `SF.FragmentRefresh` peut mettre à jour juste ce bloc. L'API expédie avec Core et implémente le [interface fragment standard](/fr/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1, contrat 1).

Déclarez le bloc dans le balisage. Aucun code d'application par bloc n'est requis. Utilisez les liens ordinaires `<a href>` et les formulaires `<form method="get">`. Sans JavaScript, ils chargent la page avec les paramètres URL demandés.

## Activer le rafraîchissement du bloc

Activer le rafraîchissement du bloc une fois dans la coque de page :

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| Option | Objet | Par défaut |
|:---|:---|:---|
| `scope` | Préfixe de chemin où le bloc de rafraîchissement s'applique | `/` |
| `onFullLoad` | Fonction appelée avec `(url, reason)` à la place d'une charge de page complète | — |
| `timeoutMs` | Temps de réponse en millisecondes | `10000` |

| Membre | Comportement |
|:---|:---|
| `enable(options)` | Active le rafraîchissement du bloc sur la page. Un appel ultérieur remplace les paramètres. |
| `disable()` | Désactiver le rafraîchissement et avorter les demandes en attente. |
| `refresh(element, url, {history})` | Restaure le bloc à l'URL spécifiée à partir d'un script. Utilisez `push` (par défaut), `replace` ou `none` pour `history`. |
| `contract` | `1`, la version contractuelle que Core prend en charge. |
| `enabled` | `true` pendant que le rafraîchissement du bloc est activé. |

L'objet est disponible dès que `core.js` est exécuté, en commençant par `core.runtime` 1.69.0. Appelez `enable()` pour l'activer.

## Bloc de balisage

```html
<section data-sf-fragment="env.load-history"
         données-sf-fragment-keys="échelle de période"
         data-sf-fragment-mode="données"
         Data-sf-fragment-contract="1">
  <nav aria-label="Période">
    <a href="?period=7d">Semaine</a>
    <a href="?period=30d">Mois</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="Échelle">
    <a href="?scale=linear">Ligne</a>
    <a href="?scale=log">Logarithmique</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| Attribut ou élément | Objet |
|:---|:---|
| `data-sf-fragment` | Nom de bloc, unique sur la page et contenant une période, comme `env.load-history`. |
| `data-sf-fragment-keys` | Jusqu'à 16 noms de paramètres d'URL séparés par l'espace appartenant à ce bloc. |
| `data-sf-fragment-mode` | Dans le mode `data`, le serveur retourne les données pour les différentes parties. Dans le mode `html`, il retourne le markup pour l'ensemble du bloc. |
| `data-sf-fragment-contract` | Version contractuelle, `1`. |
| `data-sf-fragment-reads` | Paramètres optionnels appartenant à un autre bloc dont ce bloc dépend. |
| `data-sf-fragment-port` | Port de données de bloc optionnel dans le formulaire `<standard>@<major version>`. |
| `data-sf-fragment-part` | Identifie une partie dont les champs peuvent être mis à jour en mode `data`. |
| `<script type="application/json" data-sf-fragment-data>` | Les données initiales de bloc en mode `data`, dans le même format que la réponse du serveur. |
| `data-sf-fragment-history="replace"` | Liens dans le groupe remplacent l'historique courant. |
| `data-sf-fragment-sets` | Paramètres définis par un lien ou un groupe lorsqu'ils ne peuvent être déduits des liens du groupe. |
| `data-full-load` | Force un lien ou un formulaire à l'intérieur du bloc pour charger la page complète. |

Chaque paramètre URL a un propriétaire. Si deux blocs déclarent le même paramètre ou le même nom de bloc, les deux reviennent aux liens ordinaires de pleine page. Core enregistre une erreur de console unique et expédie `sf-fragment-conflict` sur le document.

## Quels liens sont admissibles?

Core ne gère le lien d'un bloc ou le formulaire `GET` que lorsque son URL partage l'origine et le chemin de la page et diffère uniquement dans les paramètres appartenant à des blocs. Le fragment d'URL est ignoré pour cette comparaison. Paramètres qu'aucun bloc ne déclare appartiennent à la page. Le navigateur ou [navigation régionale](/fr/guide/layouts/building/region-navigation/) gère les changements aux paramètres de la page, autres chemins, formulaires `POST`, clics avec Ctrl, Cmd, Shift, ou Alt, et liens avec `target`, `download`, ou `data-full-load`.

## Demande et réponse du serveur

Core envoie un `GET` vers l'URL du lien, préservant les valeurs courantes des paramètres des autres blocs. Il envoie `X-SIMAI-Fragment: <block name>`, `X-SIMAI-Fragment-Mode: data` ou `html`, et `X-SIMAI-Fragment-Contract: 1`. Le serveur retourne HTTP 200 sans rediriger, écho `X-SIMAI-Fragment` et `X-SIMAI-Fragment-Contract`, comprend les deux en-têtes de requête dans `Vary`, et définit `Cache-Control: private, no-store`.

En mode `data`, retour jusqu'à 256 KB de JSON :

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` est `populated`, `empty`, ou `no-access`. Le bloc reçoit `data-sf-fragment-state`. Les pièces sans leur propre état reçoivent `data-state`.
- `url` et `keys` identifient l'URL du serveur appliqué. Core l'écrit dans la barre d'adresses.
- `parts` contient uniquement des parties appartenant à ce bloc et leurs champs, qui peuvent être des propriétés d'éléments ou des attributs `data-*`.

En mode `html`, retournez l'élément extérieur entier en une seule racine avec le même nom de bloc.

Core valide la réponse entière avant de l'appliquer en une seule étape. Il enregistre ensuite l'URL dans une nouvelle entrée historique, ou remplace l'entrée actuelle pour un groupe marqué `data-sf-fragment-history="replace"`. La position de défilement reste inchangée, le focus reste sur le lien activé, et `aria-current` se déplace vers les liens correspondant aux valeurs appliquées.

## Demandes et erreurs en attente

- Chaque bloc a une requête active. Une nouvelle requête avorte son prédécesseur, et Core rejette les réponses tardives.
- Après 150 ms, un squelette apparaît à l'intérieur du bloc sans changer de hauteur.
- Une défaillance du réseau, un délai de 10 secondes par défaut, ou une réponse 5xx montre un état d'erreur avec un bouton de re-essai à l'intérieur du bloc (`sf-fragment-error`).
- Core revient à une charge de page complète pour une réponse 4xx, redirection, en-tête de confirmation manquante ou inégalée, nom inégalé, racine, partie, port, ou contrat, type de contenu inattendu, ou JSON invalide. Il émet `sf-fragment-fallback` avec la raison. Le serveur peut alors afficher la page d'accès appropriée, niée par l'accès ou non trouvée. Le bloc n'est jamais partiellement mis à jour.
- Le contrat 1 ne permet pas de rafraîchir le système à temps.

## Blocs associés, arrière et avant

Lorsqu'un bloc change ses paramètres, il émet `sf-fragment-parameters`. Chaque bloc qui liste ces paramètres dans `data-sf-fragment-reads` rafraîchit par sa propre requête. Seul le propriétaire enregistre l'URL, une fois.

Retour et En avant rafraîchissez les blocs affectés sans recharger la page lorsque deux entrées diffèrent seulement en paramètres de bloc. Core marque ses propres entrées d'historique et laisse les entrées créées par le produit seul.

## Événements

| Événement | Quand il s'enflamme | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | Avant la demande. Annulable. | `{fragment, url, mode}` |
| `sf-fragment-load` | Après le bloc se rend. | `{fragment, url, mode, state}` |
| `sf-fragment-error` | Un état d'erreur avec une action de réessai apparaît. | `{fragment, url, reason}` |
| `sf-fragment-fallback` | La page revient à un chargement complet. | `{fragment, url, reason}` |
| `sf-fragment-parameters` | Les paramètres du bloc changent. | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | Deux blocs réclament le même paramètre ou nom. | `{kind, name, ids}` |

## Voir aussi

- [Navigation entre les zones d’une page](/fr/guide/layouts/building/region-navigation/) explique comment remplacer toute la région de contenu.
- [Fragments d’interface](/fr/guide/layouts/building/interface-fragments/) décrit la norme qui définit le rafraîchissement des blocs.
