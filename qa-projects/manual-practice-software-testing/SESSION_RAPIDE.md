# Session manuelle rapide — Practice Software Testing

Tu n'as pas besoin de chercher dans le menu du site. Ouvre directement les adresses ci-dessous.

## Cas 1 à 3 — Page de connexion
Ouvre : `https://practice.expandtesting.com/login`

Identifiants de démonstration affichés sur la page :
- Username : `practice`
- Password : `SuperSecretPassword!`

| ID | Action réelle | Résultat attendu de référence | Ce que je réponds |
|---|---|---|---|
| M1 | Saisir `practice` / `SuperSecretPassword!` puis cliquer **Login** | Message de bienvenue / accès à la zone connectée | Statut + message vu |
| M2 | Saisir `practice` + un mauvais mot de passe puis **Login** | Message d'erreur, pas d'accès | Statut + message vu |
| M3 | Laisser les deux champs vides puis cliquer **Login** | Message de validation / champ requis | Statut + message vu |

## Cas 4 et 5 — Formulaire de validation
Ouvre : `https://practice.expandtesting.com/form-validation`

| ID | Action réelle | Résultat attendu de référence | Ce que je réponds |
|---|---|---|---|
| M4 | Cliquer **Register** sans rien remplir | Des messages de validation apparaissent | Statut + message vu |
| M5 | Remplir Contact Name `Test QA`, Contact number `012-3456789`, choisir une date et un Payment Method, cliquer **Register** | Formulaire accepté ou comportement cohérent | Statut + message vu |

## Cas 6 — Web inputs
Ouvre : `https://practice.expandtesting.com/inputs`

| ID | Action réelle | Résultat attendu de référence | Ce que je réponds |
|---|---|---|---|
| M6 | Saisir un nombre, un texte, un mot de passe et une date, cliquer **Display Inputs**, puis cliquer **Clear Inputs** | Les valeurs s'affichent puis se vident | Statut + ce que tu vois |

## Cas 7 — Page 404
Ouvre : `https://practice.expandtesting.com/page-inexistante-qa`

| ID | Action réelle | Résultat attendu de référence | Ce que je réponds |
|---|---|---|---|
| M7 | Ouvrir l'URL | Page 404 propre et compréhensible | Statut + texte vu |

## Cas 8 — Mobile 390 px
Ouvre `https://practice.expandtesting.com/login`, appuie sur **F12**, active le mode mobile et choisis une largeur **390 px**.

| ID | Action réelle | Résultat attendu de référence | Ce que je réponds |
|---|---|---|---|
| M8 | Regarder la page et essayer de défiler horizontalement | Pas de débordement horizontal, contenu lisible | Statut + remarque |

## Réponse simple à me faire
Tu peux me répondre comme ça :

```text
M1 : OK — message vu : ...
M2 : OK — message vu : ...
M3 : KO — j'ai vu : ...
...
```

Pour une anomalie réelle (`KO`), ajoute : page, étapes, observé, attendu, sévérité.

## Capture réelle pour le portfolio
- Prends au moins une capture réelle (par ex. le message d'erreur ou la page testée) avec `Win + Shift + S`.
- Enregistre-la dans `qa-projects\captures\manual-01.png`.
- Optionnel : capture de la session remplie `manual-checklist.png`.

Je compose ensuite le visuel 1200×750 à partir de ta capture réelle et je mets à jour la carte Practice Software Testing avec tes vrais résultats uniquement.
