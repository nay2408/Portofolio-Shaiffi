# Tests d'API — Restful Booker

Application publique de pratique : `https://restful-booker.herokuapp.com` (Restful Booker).

## Contenu
- `RestfulBooker.postman_collection.json` — collection Postman avec 12 requêtes et assertions
- `RestfulBooker.postman_environment.json` — environnement avec `baseUrl`

## Prérequis
- Postman (Desktop ou web) ou Node.js pour Newman
- Aucune donnée personnelle : la collection utilise uniquement les identifiants de démonstration publics (`admin` / `password123`) et des données de test fictives (`QA`, `Practice`).

## Exécution dans Postman
1. Importer la collection et l'environnement.
2. Sélectionner l'environnement **Restful Booker — Practice**.
3. Ouvrir **Collection Runner**, choisir la collection complète et lancer les requêtes **dans l'ordre**.
4. Vérifier les assertions vertes/rouges réelles et ne noter que les résultats réellement obtenus.

## Exécution avec Newman (optionnel)
Depuis ce dossier :

```bash
npx newman run RestfulBooker.postman_collection.json -e RestfulBooker.postman_environment.json
```

Pour garder une preuve réelle :

```bash
npx newman run RestfulBooker.postman_collection.json -e RestfulBooker.postman_environment.json --reporters cli,html,json --reporter-html-export newman-report.html --reporter-json-export newman-report.json
```

## Captures réelles à faire (16:10, 1200×750 WebP)
- Capture de la vue **Collection Runner** avec les requêtes et assertions visibles (masquer tout jeton personnel ; ici seuls des identifiants publics de démo sont utilisés).
- Ou capture du résumé **Newman** dans le terminal + extrait du rapport HTML.
- Ne publier aucun en-tête Authorization personnel ni aucune donnée d'employeur/client.

## Résultats à me transmettre (réels uniquement)
- Date d'exécution :
- Nombre de requêtes exécutées :
- Assertions passées / échouées :
- Anomalies ou comportements notables observés sur l'API réelle :
- Chemin ou nom des captures réalisées :
