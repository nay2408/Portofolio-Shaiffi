# Résultat réel — Exécution Cypress SauceDemo

Source : `resultat.txt` fourni par NAY Shaiffi (sortie réelle de `npm test` dans `qa-projects/cypress-saucedemo`).

- **Date du fichier de résultat** : 17/12/2026 18:13
- **Outil** : Cypress 14.5.4 (`cypress run`)
- **Commande** : `npm test`
- **Cible** : `https://www.saucedemo.com`

## Résultats réels observés

| Spec | Tests | Passing | Failing | Durée |
|---|---:|---:|---:|---:|
| `cart-checkout.cy.js` | 4 | 4 | 0 | 13 s |
| `inventory.cy.js` | 7 | 7 | 0 | 12 s |
| `login.cy.js` | 5 | 5 | 0 | 7 s |
| **Total affiché par Cypress** | **16** | **16** | **0** | **33 s** |

- `All specs passed! 00:33 16 16`
- Screenshots : 0 ; Vidéo : false
- Aucun test échoué ou en attente lors de cette exécution.

## Détail par scénario réellement exécuté
- **Panier / checkout** : 2 produits dans le panier, retrait d'un produit, blocage sans prénom, parcours complet jusqu'à la confirmation.
- **Catalogue** : 6 produits affichés, tris A-Z, Z-A, prix croissant, prix décroissant, ajout au panier et badge.
- **Connexion** : `standard_user` valide, mauvais mot de passe, `locked_out_user`, champs identifiant/mot de passe vides.

## Visuel portfolio
- `public/projects/saucedemo-cypress.webp` (1200×750, 16:10) — capture réelle `all.png` intégrée dans un cadre de présentation, sans modification du contenu des résultats.

## Non vérifié
- Version de Node.js non présente dans la sortie.
