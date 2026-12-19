# Résultats réels — Session manuelle Practice Software Testing

Applications publiques uniquement — aucune donnée employeur/client.
Session exécutée le 19/12/2026 sur `https://practice.expandtesting.com/`.

## Synthèse réelle
- Cas exécutés : 8
- OK : 7
- KO : 1
- Anomalies constatées : 1 anomalie d'affichage mobile à 390 px (M8)

## Détail des cas

| ID | Page / action réelle | Résultat observé | Statut | Preuve |
|---|---|---|---|---|
| M1 | Login : `practice` / `SuperSecretPassword!` → Login | Message « You logged into a secure area! », accès Secure Area, boutons View Profile / Logout | OK | `manual-login-valid.png` |
| M2 | Login : `practice` + mauvais mot de passe | Message rouge « Your password is invalid! », champs vidés, pas d'accès | OK | `manual-login-wrong-password.png` |
| M3 | Login : champs vides | Message rouge « Your username is invalid! », pas d'accès (message générique, pas de mention explicite de champ requis) | OK | `manual-login-empty.png` |
| M4 | Form Validation : cliquer Register sans rien remplir | Tous les champs en rouge avec messages « Please enter your Contact name. », « Please provide your Contact number. », « Please provide valid Date. », « Please select the Paymeny Method. » | OK | `manual-form-validation-empty.png` |
| M5 | Form Validation : Contact Name `Test QA`, Contact number `012-3456789`, date choisie, Payment Method `card` → Register | Page de confirmation : « Thank you for validating your ticket » | OK | `manual-form-validation-valid.png` |
| M6 | Web inputs : saisir nombre/texte/mot de passe/date → Display Inputs → Clear Inputs | Les valeurs sont réaffichées correctement dans Output; après Clear Inputs, les champs et Output sont vidés | OK | `manual-inputs-display.png`, `manual-inputs-clear.png` |
| M7 | URL inexistante `/page-inexistante-qa` | Page 404 « Sorry ... The requested page is not available » avec bouton « Back to homepage » | OK | `manual-404.png` |
| M8 | Login en affichage mobile 390 px | Espace vide à droite dans le header au niveau de la barre de navigation : le header sombre ne couvre pas toute la largeur visible | KO | `manual-mobile-390.png` |

## Anomalie réelle observée
- **M8 — Header mobile incomplet à 390 px** : sur la page login en largeur 390 px, le header sombre s'arrête avant le bord droit et laisse une zone blanche vide à côté du bouton de navigation. Sévérité proposée : mineure (affichage). Preuve : `manual-mobile-390.png`.

Aucun autre défaut n'est inventé.
