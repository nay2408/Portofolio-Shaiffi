# Checklist d'exécution — Practice Software Testing

Remplir `Statut` uniquement après exécution réelle. Statuts : `À exécuter`, `OK`, `KO`, `Bloqué`, `N/A`.
Ne pas inventer de résultat. Si l'écran/fonctionnalité n'existe pas, mettre `N/A` et l'indiquer dans `Observations`.

| ID | Module | Cas de test | Étapes résumées | Résultat attendu | Statut | Résultat observé | Preuve |
|---|---|---|---|---|---|---|---|
| AUTH-01 | Connexion | Connexion avec un compte de démo valide | Ouvrir la page de connexion, saisir le compte de démo, valider | Accès au compte, message ou redirection cohérente | À exécuter | | |
| AUTH-02 | Connexion | Mot de passe incorrect | Saisir un email/identifiant valide et un mauvais mot de passe | Message d'erreur clair, pas d'accès | À exécuter | | |
| AUTH-03 | Connexion | Champs vides | Valider le formulaire sans identifiant ni mot de passe | Validation des champs obligatoires | À exécuter | | |
| AUTH-04 | Connexion | Accès protégé sans session | Ouvrir directement l'URL d'une page protégée sans être connecté | Redirection ou refus d'accès | À exécuter | | |
| AUTH-05 | Connexion | Déconnexion | Se connecter puis se déconnecter, puis tenter de revenir en arrière | Session terminée, contenu protégé inaccessible | À exécuter | | |
| FORM-01 | Formulaires | Soumission à vide | Ouvrir un formulaire et valider sans saisie | Champs obligatoires signalés | À exécuter | | |
| FORM-02 | Formulaires | Valeurs limites | Saisir les longueurs min/max ou nombres limites pertinents | Comportement conforme aux règles affichées | À exécuter | | |
| FORM-03 | Formulaires | Caractères spéciaux | Saisir accents, symboles, `<script>` dans des champs texte | Saisie gérée sans erreur serveur ni exécution de script | À exécuter | | |
| FORM-04 | Formulaires | Formats de dates | Saisir des dates valides puis inversées/invalides si le formulaire en contient | Validation claire des formats et de la cohérence début/fin | À exécuter | | |
| FORM-05 | Formulaires | Email invalide | Saisir des emails invalides (`test`, `a@`, etc.) | Message de validation explicite | À exécuter | | |
| NAV-01 | Navigation | Liens et menu principal | Parcourir les liens du menu et du footer | Liens valides, pas de page morte ni 404 inattendu | À exécuter | | |
| NAV-02 | Navigation | Bouton retour navigateur | Enchaîner 2–3 écrans puis utiliser le bouton précédent | État cohérent, pas d'écran cassé | À exécuter | | |
| NAV-03 | Navigation | Rafraîchissement (F5) | Rafraîchir une page avec formulaire ou état en cours | Comportement prévisible, pas de perte silencieuse | À exécuter | | |
| NAV-04 | Navigation | Double clic sur action | Double-cliquer sur un bouton de soumission | Une seule action, pas de doublon | À exécuter | | |
| NAV-05 | Navigation | Liste vide / filtre sans résultat | Utiliser une recherche ou un filtre ne retournant rien | État vide compréhensible | À exécuter | | |
| NAV-06 | Navigation | Pagination / filtres | Utiliser la pagination ou les filtres si présents | Résultats cohérents et nombre d'éléments attendu | À exécuter | | |
| NAV-07 | Navigation | Page inexistante (404) | Ouvrir une URL inexistante | Page 404 propre avec retour possible | À exécuter | | |
| RESP-01 | Responsive | Affichage mobile | Tester à largeur mobile (ex. 390 px) | Pas de débordement horizontal, contenu lisible | À exécuter | | |
| RESP-02 | Responsive | Menu mobile | Ouvrir/fermer le menu mobile, naviguer vers une page | Menu utilisable, fermeture correcte | À exécuter | | |
| RESP-03 | Responsive | Images et textes | Parcourir les pages avec images et textes longs | Images chargées/alt pertinents, pas de texte tronqué anormal | À exécuter | | |
| I18N-01 | Langues | Traductions | Changer de langue si l'application le permet | Textes traduits de façon complète | À exécuter | | |
| I18N-02 | Langues | Formats de dates / devises | Vérifier dates et montants affichés | Formats cohérents avec la langue | À exécuter | | |
| A11Y-01 | Accessibilité | Navigation clavier | Parcourir les liens/boutons/formulaires avec Tab et Entrée | Focus visible, ordre logique, actions réalisables | À exécuter | | |
| A11Y-02 | Accessibilité | Contrastes et titres | Vérifier lisibilité et hiérarchie des titres | Textes lisibles, hiérarchie h1/h2 cohérente | À exécuter | | |
| A11Y-03 | SEO | Titres de page et métadonnées | Inspecter le titre d'onglet et la meta description de plusieurs pages | Titres uniques et descriptifs, description présente | À exécuter | | |
| BUG-01 | Rapports de bug | Qualité d'un rapport | Rédiger une fiche pour une anomalie réelle trouvée | Titre clair, étapes, observé/attendu, sévérité, preuve | À exécuter | | |

## Synthèse (à remplir après exécution réelle)
- Date d'exécution :
- Navigateur / OS :
- Cas exécutés :
- OK :
- KO :
- Bloqués :
- N/A :
- Anomalies documentées :
- Captures réelles réalisées (noms de fichiers) :
