# Plan de test — Tests manuels

## 1. Informations générales
- **Étude de cas** : Tests manuels sur une application publique de pratique
- **Cible** : Practice Software Testing — URL à confirmer avant exécution : `https://practice.expandtesting.com/`
- **Type** : Tests manuels fonctionnels, exploration et validation
- **Environnement** : navigateur à renseigner (ex. Chrome version)
- **Testeur** : NAY Shaiffi
- **Date d'exécution** : À COMPLÉTER
- **Build / version de l'application** : À COMPLÉTER (si visible)

## 2. Objectif
Vérifier les parcours principaux et les cas limites de l'application, documenter les anomalies avec des preuves reproductibles et produire une synthèse vérifiable.

## 3. Périmètre
### Dans le périmètre
- Connexion / comptes de démonstration
- Formulaires et validation des saisies
- Navigation, menus, liens et états (listes vides, filtres, pagination si présents)
- Comportement responsive et menu mobile
- Messages d'erreur, états de chargement et états vides
- Accessibilité de base (clavier, contrastes, titres) et SEO de base

### Hors périmètre
- Tests de charge, tests d'intrusion, données réelles
- Toute application de l'employeur ou d'un client
- Navigateurs ou appareils non listés dans l'environnement ci-dessus

## 4. Stratégie
- Tests boîte noire basés sur les risques
- Priorité au parcours nominal, puis aux cas limites, aux états et aux erreurs
- Chaque anomalie est documentée avec : titre, étapes, observé, attendu, sévérité, preuve
- Statuts autorisés : `À exécuter`, `OK`, `KO`, `Bloqué`, `Non applicable`

## 5. Critères d'entrée / sortie
- **Entrée** : application accessible et compte de démonstration fonctionnel
- **Sortie** : checklist exécutée, anomalies réelles documentées, synthèse remplie

## 6. Livrables
- `CHECKLIST.md` ou `CHECKLIST.csv` rempli avec les résultats réels
- Rapports de bug réels via `BUG_REPORT_TEMPLATE.md`
- Captures réelles (16:10, 1200×750 WebP) pour le portfolio
- Synthèse finale :
  - Nombre de cas exécutés : À COMPLÉTER
  - OK : À COMPLÉTER
  - KO : À COMPLÉTER
  - Bloqués : À COMPLÉTER
  - Anomalies réelles documentées : À COMPLÉTER (aucune invention)

## 7. Risques / précautions
- Ne saisir aucune donnée personnelle réelle.
- Adapter les cas à l'application réelle et retirer/marquer `Non applicable` ceux qui ne correspondent à aucune fonctionnalité existante.
