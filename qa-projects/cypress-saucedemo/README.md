# Automatisation E2E — SauceDemo avec Cypress

Application publique de pratique : `https://www.saucedemo.com` — comptes de démonstration publics (`standard_user` / `secret_sauce`, `locked_out_user`).

## Contenu
- `cypress/e2e/login.cy.js` — connexion valide, identifiants invalides, utilisateur bloqué, champs vides
- `cypress/e2e/inventory.cy.js` — catalogue, tris A-Z / Z-A / prix, ajout au panier
- `cypress/e2e/cart-checkout.cy.js` — panier, suppression, validation checkout, commande complète
- `cypress/support/commands.js` — commandes personnalisées `login` et `addProductToCart`
- `cypress/fixtures/checkout.json` — données fictives pour le formulaire (aucune donnée personnelle)

## Installation et exécution
Depuis ce dossier :

```bash
npm install
npm test
```

Pour lancer en mode interactif :

```bash
npm run test:open
```

Cypress crée automatiquement les captures d'échec dans `cypress/screenshots/` (ignoré par Git).

## Captures réelles à faire (16:10, 1200×750 WebP)
- Capture réelle du terminal après `npm test` montrant le résumé Cypress (tests passés/échoués).
- Ou capture du Cypress Runner avec les tests visibles et leur statut réel.
- Éventuellement capture de l'application SauceDemo sur le parcours testé.
- Ne publier aucune donnée personnelle ni aucun élément d'employeur/client.

## Résultats à me transmettre (réels uniquement)
- Date d'exécution :
- Version Cypress / Node :
- Total tests :
- Passés :
- Échoués :
- Durée réelle :
- Anomalies ou échecs observés :
- Chemin ou nom des captures réalisées :

## Statut
Exécuté une première fois sur SauceDemo : **16 tests sur 16 passés en 33 s, 0 échec** (Cypress 14.5.4) — voir `RESULTS.md` et la sortie source `resultat.txt`. Il reste à fournir la capture réelle 16:10 pour le portfolio.
