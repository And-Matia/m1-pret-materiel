# Journal de la séance 1 : HTML, CSS et Bootstrap

| | |
|---|---|
| **Numéro ETU** | ETU003250 |
| **Nom et prénom** | ANDRIANARISON Randy Herinala Matia |
| **Date** | 21/12/2026 |
| **Durée réelle** | 1 h 50 |
| **Dépôt public** | https://github.com/And-Matia/m1-pret-materiel |
| **Chemin de ce journal** | `journal/seance-01/journal-seance-01.md` |
| **Dernier commit** | `1bc1b4d` (captures), suivi du commit de ce journal |


---

## 1. Avant de commencer

| Compétence | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Structure d'une page HTML | ☐ | ☐ | ☑ | ☐ |
| Formulaire HTML | ☐ | ☐ | ☑ | ☐ |
| CSS (sélecteurs, boîte, priorité) | ☐ | ☑ | ☐ | ☐ |
| Grille Bootstrap | ☐ | ☑ | ☐ | ☐ |
| Tests responsive | ☑ | ☐ | ☐ | ☐ |

---

## 2. Journal des étapes

Temps compté depuis le début de la séance.

| Temps | Partie | Actions réalisées | Difficulté rencontrée | Solution trouvée |
|---|---|---|---|---|
| 21:00 | Mise en place | Dossiers, fichiers vides (premier commit, le README, à 22:08) | Git n'enregistre pas le dossier `captures` vide | Ajout d'un fichier `.gitkeep` |
| 21:25 | 1 | Trous de `liste.html` remplis, trois équipements ajoutés | Hésitation entre `header` et `head` | `head` contient les réglages, `header` est le haut de page visible |
| 21:40 | 2 | Formulaire, essai avec un champ vide et un e-mail sans @ | Aucune | Le navigateur bloque l'envoi tout seul grâce à `required` et `type="email"` |
| 21:55 | 3 | Navbar, tableau et pastilles sur `liste.html`, petite page d'accueil | Le bouton de repli ne faisait rien | `data-bs-target` doit reprendre l'`id` du menu |
| 22:05 | 3 | Formulaire avec `form-control` et `form-select` | Les deux dates restaient l'une sous l'autre | Classe `row g-3` ajoutée sur `form`, parent des `col-md-6` |
| 22:20 | 4 | Tests à 360, 768 et 1280 px | Le tableau dépasse à 360 px | Tableau placé dans une `div` `table-responsive` |
| 22:30 | 5 | Page détail avec une `card` et un `list-group` | La pastille passe sous le titre à 360 px | Laissé ainsi, ça reste lisible |
| 22:40 | 6 | Défi A : bouton de thème et `js/theme.js` | Le thème revient en clair quand on change de page | Choix enregistré dans `localStorage` |
| 22:50 | Fin | Validation HTML, auto-évaluation et relecture du journal | Aucune | |
| 23:43 | Captures | Première série enregistrée à 360, 768 et 1280 px | Le bouton de thème manque sur les captures claires | Série refaite à 00:27 |
| 00:04 (22/12) | Rendu | Commits créés à la suite, une fois tous les fichiers terminés | Leurs heures ne correspondent pas aux étapes ci-dessus | Dates réelles gardées, écart noté ici |
| 00:27 (22/12) | Captures | Toute la série refaite avec le bouton de thème | Aucune | |

### Questions posées par le TP

**Partie 1 : à quoi sert `meta viewport` ? Pourquoi séparer `thead` et `tbody` ?**

> `meta viewport` dit au téléphone d'utiliser sa vraie largeur. Sans elle, la page est affichée comme sur un grand écran puis réduite. `thead` contient les titres et `tbody` les données, ce qui aide aussi les lecteurs d'écran.

**Partie 2 : quelle différence entre `id` et `name` ? Laquelle servira à PHP ?**

> `id` identifie l'élément dans la page, par exemple pour le `for` du label. `name` est le nom envoyé au serveur avec la valeur. PHP utilisera `name`.

**Partie 4 : à quelle largeur la navigation se replie-t-elle ? Quelle classe commande ce seuil ?**

> Sous 768 px, à cause de `navbar-expand-md`.

---

## 3. Journal IA

### Échange n° 1

- **Partie / niveau** : partie 4, niveau 2
- **Essai seul avant le prompt** : 10 min, avec `table-sm`. Le tableau dépassait encore.
- **Prompt envoyé** : « Mon tableau Bootstrap dépasse de l'écran à 360 px, quelles sont les solutions ? »
- **Réponse retenue** : entourer le tableau d'une `div` `table-responsive`.
- **Réponse rejetée** : masquer la colonne Référence sur mobile, car elle sert à identifier l'équipement.
- **Vérification** : documentation Bootstrap, puis test à 360 px. La page ne déborde plus, seul le tableau défile.
- **Apprentissage** : le tableau n'est pas réduit, c'est la `div` qui défile.

### Échange n° 2

- **Partie / niveau** : partie 6, niveau 3
- **Essai seul avant le prompt** : le bouton marchait, mais pas après un changement de page.
- **Prompt envoyé** : « Comment garder le thème choisi quand je change de page ? »
- **Réponse retenue** : enregistrer le choix dans `localStorage` et le relire au chargement.
- **Réponse rejetée** : suivre aussi le thème du système, pas demandé par le TP.
- **Vérification** : rechargement de la page en mode sombre, le thème reste.
- **Apprentissage** : `localStorage` garde du texte même après la fermeture du navigateur.

---

## 4. Erreurs et corrections

| Symptôme | Cause trouvée | Correction | Comment l'éviter |
|---|---|---|---|
| Dates l'une sous l'autre sur grand écran | Pas de `row` autour des `col-md-6` | `class="row g-3"` sur `form` | Toujours mettre les `col` dans une `row` |
| La page défile sur le côté à 360 px | Le tableau est plus large que l'écran | `table-responsive` autour du tableau | Tester à 360 px dès que la page est finie |
| Thème clair à chaque changement de page | Le script repart de zéro à chaque chargement | Choix gardé dans `localStorage` | Tester aussi en changeant de page |

---

## 5. Défi de niveau 3

- **Défi choisi** : A, thème sombre
- **Démarche suivie** : un bouton dans la navbar et `js/theme.js`, qui change `data-bs-theme` sur `html` et garde le choix dans `localStorage`.
- **Résultat** : `captures/liste-1280-sombre.png`. Les autres captures sont en thème clair. À 360 px, le bouton est rangé dans le menu replié.
- **Limite constatée** : le script est en fin de page, donc la page peut apparaître en clair un court instant.

---

## 6. Auto-évaluation finale

1. **Quatre balises sémantiques** : `header` pour le haut de page, `nav` pour les liens, `main` pour le contenu principal, `footer` pour le bas de page.
2. **`label` avec `for` et `id`** : cliquer sur le texte place le curseur dans le champ, et un lecteur d'écran annonce le bon nom.
3. **`col-md-6`** : à 500 px, toute la largeur. À 900 px, la moitié, car on dépasse 768 px.
4. **`container` et `container-fluid`** : le premier a une largeur maximale et reste centré, le second prend toujours toute la largeur.
5. **`style.css` ou Bootstrap** : à sélecteurs de même poids, `style.css` gagne car il est chargé après. Un sélecteur plus précis ou un `!important` dans Bootstrap peut quand même l'emporter.
6. **Framework CSS** : on va plus vite et le responsive est prévu, mais il faut charger un gros fichier et le HTML contient beaucoup de classes.

---

## 7. Bilan

- **Une notion maintenant claire** : le lien entre `row` et `col`
- **Une notion encore floue** : la priorité entre deux règles CSS quand les sélecteurs sont différents
- **Part assistée par l'IA** : environ 30 %
- **Question pour la séance 2** : comment afficher le bon équipement sur `detail.html` selon la ligne cliquée ?

---

## 8. Liste de contrôle

- [x] Pages validées sans erreur
- [x] Même navigation et même pied de page partout
- [x] Un `label` pour chaque champ
- [x] Captures à 360, 768 et 1280 px
- [x] `style.css` vide : Bootstrap a suffi
- [x] Push et tag `seance-01`
