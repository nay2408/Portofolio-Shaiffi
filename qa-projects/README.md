# Études de cas QA — projets de pratique

Ce dossier contient les supports de 3 études de cas réalisables sur des **applications publiques de pratique**. Aucun contenu ne provient d'un employeur ou d'un client.

## Règles
- Ne rien publier venant de l'employeur (nom, capture, ticket, document, donnée).
- Utiliser uniquement les données de démonstration des applications publiques.
- Ne remplir les résultats et captures qu'après une exécution réelle.
- Les captures finales pour le portfolio sont en **16:10**, cible **1200×750 px WebP**.
- Ne supprimer aucun jeton/identifiant personnel dans les captures : ici seuls les comptes de démo publics sont utilisés.

## Les 3 études de cas
| Catégorie | Cible | Dossier | Support prêt |
|---|---|---|---|
| Tests manuels | Practice Software Testing | `manual-practice-software-testing/` | Plan de test, checklist, modèle de rapport de bug |
| Tests d'API | Restful Booker | `api-restful-booker/` | Collection Postman + guide d'exécution |
| Automatisation | SauceDemo avec Cypress | `cypress-saucedemo/` | Projet Cypress (login, tri, panier, checkout) |

## Déroulé conseillé
1. Exécuter la checklist manuelle sur Practice Software Testing et remplir les colonnes résultat/preuve.
2. Importer et exécuter la collection Postman sur Restful Booker (ou avec Newman).
3. Installer et exécuter le projet Cypress sur SauceDemo.
4. Capturer les preuves réelles (16:10, 1200×750).
5. Donner les résultats et captures pour remplacer les « À compléter » dans la section Projets du portfolio.

## Captures attendues (une principale par étude de cas)
- **Manuel** : capture réelle de la checklist exécutée et/ou d'un rapport de bug rempli. Un visuel peut être une composition de deux captures réelles.
- **API** : capture réelle du Collection Runner Postman ou du rapport Newman avec les assertions visibles.
- **Automatisation** : capture réelle du résultat `cypress run` ou du Cypress runner, avec le nombre de tests réellement passés/échoués.

## Important
Les fichiers sont prêts mais **aucun test n'a été exécuté à ta place** : les statuts et résultats doivent venir de tes propres exécutions.
