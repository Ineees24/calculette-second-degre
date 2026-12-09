# Calculette du second degré

Application React qui résout les équations ax² + bx + c = 0 (a, b, c entiers).
TP1 – Master 1 EADL – Bloc 03 : revue de code, GitHub et pratiques DevOps.

## Technologies
React, Vite, Vitest (tests), GitHub Actions (CI/CD)

## Lancer le projet
npm install
npm run dev      # lancer l'application
npm test         # lancer les tests
npm run build    # construire l'application

## Répartition des rôles
| Élève | Rôle | Branche | Fichiers |
|---|---|---|---|
| Élève 1 | Interface graphique | feature/interface-eleve1 | src/components/ |
| Élève 2 | Calcul et logique métier | feature/calcul-eleve2 | src/logic/ |

## Décisions de cahier des charges
- a, b, c : entiers uniquement
- a = 0 : refusé (ce n'est pas une équation du second degré)
- x1 = (-b + √Δ) / 2a, x2 = (-b - √Δ) / 2a
- Δ < 0 : « Pas de solution réelle »

## Consignes de revue de code (checklist)
- [ ] Nommage clair (variables, fonctions, composants)
- [ ] Pas de duplication
- [ ] Exceptions et cas limites gérés (a = 0, champs vides, non-entiers)
- [ ] Commentaires utiles, pas de code mort
- [ ] Séparation interface / logique respectée
- [ ] Tests présents et lisibles
- [ ] Commits clairs, PR avec description