---
layout: sujet
nav: fssm
sujet: regression
title: "Régression"
permalink: /fssm/ai/regression/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Même fonctionnement que evaluation.md : blocs « repere », réponses dans <details>, une partie par langue.
---
<div data-l="fr" lang="fr" markdown="1">

La question : comment prédire un nombre à partir de ce que je connais ?

## 1. Régression ou classification ?

| | Régression | Classification |
|---|---|---|
| Je prédis | un **nombre** | une **catégorie** |
| Exemple | un prix, une note, une température | spam ou normal |
| Supervisée ? | Oui | Oui |

<div class="repere trap" markdown="1">

**Piège :** « la note sur 20 » est une régression. « Réussi ou échoué » est une classification.

</div>

## 2. La régression linéaire

<div class="repere picture" markdown="1">

**Image :** je monte dans un taxi. Le compteur affiche déjà 7 dirhams, puis chaque kilomètre ajoute 3 dirhams. Pour 2 kilomètres, je paie 3 × 2 + 7 = 13 dirhams.

</div>

**Formule :** f(x) = w × x + b. C'est la même droite que ax + b au lycée.

| Lettre | Dans le taxi | Rôle |
|---|---|---|
| x | 2 kilomètres | ce que je connais |
| w | 3 dirhams par kilomètre | la **pente** : ce qu'on ajoute quand x augmente de 1 |
| b | 7 dirhams | le **départ** : la valeur quand x = 0 |
| f(x) | 13 dirhams | la **prédiction** |

- Au lycée, on me donne a et b. Ici, la machine trouve w et b toute seule : c'est ça, apprendre.
- Elle cherche la droite qui passe le plus près possible des points.
- w positif : la droite monte. w négatif : elle descend.

<div class="repere example" markdown="1">

**Exemple :** Note = 2 × heures + 4.

- Avec 5 heures : 2 × 5 + 4 = 14.
- Une heure de plus ajoute 2 points.
- Avec 0 heure : 4.

</div>

<div class="repere trap" markdown="1">

**Piège :** « Quelle est la note ? » : je calcule tout. « De combien elle augmente pour 1 heure de plus ? » : je donne seulement la pente.

</div>

## 3. L'erreur de prédiction : résidu, SSR et MSE

**Résidu** = vrai − prédit. C'est l'erreur d'un seul point.

- Résidu positif : j'ai prédit trop bas.
- Résidu négatif : j'ai prédit trop haut.

<div class="repere example" markdown="1">

**Exemple :**

| Trajet | Vrai | Prédit | Résidu | Au carré |
|---|---|---|---|---|
| A | 10 | 8 | +2 | 4 |
| B | 5 | 9 | −4 | 16 |

1. **SSR** = somme des carrés = 4 + 16 = 20.
2. **MSE** = SSR / nombre de points = 20 / 2 = 10.

</div>

Le nombre de points, c'est le nombre de lignes du tableau.

**Pourquoi au carré ?** Avec les résidus 1, −2 et 1, la somme fait 0. On croirait que la droite est parfaite. Au carré, rien ne s'annule : 1 + 4 + 1 = 6.

<div class="repere trap" markdown="1">

**Piège :** (−4)² = 16, jamais −16.

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** plus la MSE est petite, meilleure est la droite.

</div>

## 4. Comment la machine trouve la meilleure droite

<div class="repere picture" markdown="1">

**Image :** je suis en montagne dans le brouillard et je veux descendre. Je sens la pente sous mes pieds, je fais un petit pas vers le bas, et je recommence jusqu'en bas.

</div>

- La hauteur, c'est l'**erreur**.
- Descendre, c'est changer un peu w et b pour réduire l'erreur.
- Cette méthode s'appelle la **descente de gradient**.
- La taille des pas dépend du **taux d'apprentissage** (α).

**Formule :** nouvelle valeur = ancienne valeur − α × gradient

<div class="repere example" markdown="1">

**Exemple :** ancienne valeur = 5, gradient = 4, α = 0,1. Nouvelle valeur = 5 − 0,1 × 4 = 4,6.

</div>

<div class="repere trap" markdown="1">

**Piège :** un α trop grand fait des pas trop longs et on peut rater le bas. Un α trop petit rend l'apprentissage très lent.

</div>

## 5. L'arbre de régression (CART)

<div class="repere picture" markdown="1">

**Image :** le même jeu de questions que l'arbre de classification, mais la feuille donne un nombre.

</div>

<div class="repere example" markdown="1">

**Exemple du cours :** prédire le prix d'une maison, en milliers de dirhams.

| Maison | Surface (m²) | Prix |
|---|---|---|
| A | 50 | 400 |
| B | 60 | 450 |
| C | 80 | 500 |
| D | 120 | 800 |
| E | 140 | 850 |
| F | 160 | 900 |

<figure style="margin:16px 0 0">
<svg viewBox="0 0 300 186" role="img" aria-labelledby="arbre-fr-titre arbre-fr-desc" style="display:block;width:100%;max-width:400px;height:auto;font-size:15px;text-anchor:middle;fill:var(--encre)">
<title id="arbre-fr-titre">Arbre de régression : prix d'une maison, en milliers de dirhams</title>
<desc id="arbre-fr-desc">Question : surface de 100 m² ou moins ? Si oui : 450. Si non : 850.</desc>
<path d="M150 58 62 142M150 58 238 142" style="fill:none;stroke:var(--encre);stroke-width:1.7"/>
<rect x="50" y="2" width="200" height="56" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="150" y="26" style="font-weight:600">Surface de</text><text x="150" y="46" style="font-weight:600">100 m² ou moins ?</text>
<rect x="86" y="90" width="40" height="21" style="fill:var(--carte)"/><text x="106" y="105" style="font-weight:500">oui</text><rect x="174" y="90" width="40" height="21" style="fill:var(--carte)"/><text x="194" y="105" style="font-weight:500">non</text>
<rect x="8" y="142" width="108" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="62" y="168" style="font-weight:600">450</text>
<rect x="184" y="142" width="108" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="238" y="168" style="font-weight:600">850</text>
</svg>
</figure>

- Feuille de gauche : (400 + 450 + 500) / 3 = 450.
- Feuille de droite : (800 + 850 + 900) / 3 = 850.
- Une nouvelle maison de 130 m² va à droite : l'arbre prédit 850, donc 850 000 dirhams.

</div>

| | Arbre de classification | Arbre de régression |
|---|---|---|
| La feuille donne | la classe majoritaire | la **moyenne** |
| Pour choisir la question | Gini ou entropie | **MSE** |

## 6. Comment l'arbre choisit sa question

1. Il essaie plusieurs seuils, au milieu entre deux valeurs. Entre 80 et 120, le seuil est 100.
2. Chaque seuil crée 2 groupes. Dans chaque groupe, il calcule la moyenne, puis la MSE.
3. Il calcule la MSE pondérée : (n₁ × MSE₁ + n₂ × MSE₂) / (n₁ + n₂).
4. Il garde le seuil avec la **plus petite** MSE pondérée.

<div class="repere example" markdown="1">

**Exemple :** pour le seuil 100, groupe de gauche 400, 450, 500 et moyenne 450.

- Écarts : −50, 0, 50. Carrés : 2500, 0, 2500.
- MSE = 5000 / 3 = environ 1667.
- À droite, on trouve aussi environ 1667. MSE pondérée = environ 1667.
- Le seuil 70 donne environ 16 354 : c'est beaucoup moins bon. L'arbre garde 100.

</div>

## 7. Surapprentissage et élagage

<div class="repere picture" markdown="1">

**Image :** un élève apprend les réponses par cœur au lieu de comprendre.

</div>

- Un arbre trop profond apprend les données par cœur : c'est le **surapprentissage**.
- Solutions : limiter la profondeur, ou couper des branches inutiles. Couper des branches s'appelle l'**élagage**.

## 8. Exercices

### Exercice 1 : le taxi

Le compteur commence à 5 dirhams et chaque kilomètre ajoute 2 dirhams. Combien coûtent 3 kilomètres ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** 2 × 3 + 5 = 11 dirhams.

</details>

### Exercice 2 : la pente

Salaire = 500 × années + 4000. \\
a. Quel salaire prédit-on pour 2 ans ? \\
b. De combien le salaire augmente-t-il par année ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- a. 500 × 2 + 4000 = 5000.
- b. 500, la pente.

</details>

### Exercice 3 : la MSE

Trois maisons ont les résidus 1, −2 et 4. Calcule la SSR et la MSE.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** carrés 1, 4 et 16. SSR = 21. MSE = 21 / 3 = 7.

</details>

### Exercice 4 : la feuille

Une feuille contient les notes 10, 12 et 14. Que prédit l'arbre ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** la moyenne : 36 / 3 = 12.

</details>

### Exercice 5 : la MSE pondérée

Une question donne deux groupes : 2 et 4, puis 8 et 10. Calcule la MSE pondérée.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- Groupe 1 : moyenne 3, écarts −1 et 1, MSE = 1.
- Groupe 2 : moyenne 9, écarts −1 et 1, MSE = 1.
- MSE pondérée = (2 × 1 + 2 × 1) / 4 = 1.

</details>

<div class="repere remember" markdown="1">

## 9. À retenir

| Formule | À quoi elle sert |
|---|---|
| f(x) = w × x + b | Prédire un nombre |
| Résidu = vrai − prédit | Erreur d'un point |
| SSR = somme des résidus au carré | Erreur totale |
| MSE = SSR / nombre de points | Erreur moyenne |
| Nouvelle valeur = ancienne − α × gradient | Améliorer w et b |
| Feuille = moyenne | Prédire avec un arbre de régression |

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: how can I predict a number from what I know?

## 1. Regression or classification?

| | Regression | Classification |
|---|---|---|
| I predict | a **number** | a **category** |
| Example | a price, a grade, a temperature | spam or normal |
| Supervised? | Yes | Yes |

<div class="repere trap" markdown="1">

**Trap:** "the grade out of 20" is a regression. "Passed or failed" is a classification.

</div>

## 2. Linear regression

<div class="repere picture" markdown="1">

**Picture it:** I get into a taxi. The meter already shows 7 dirhams, then each kilometre adds 3 dirhams. For 2 kilometres, I pay 3 × 2 + 7 = 13 dirhams.

</div>

**Formula:** f(x) = w × x + b. It is the same line as ax + b in high school.

| Letter | In the taxi | Role |
|---|---|---|
| x | 2 kilometres | what I know |
| w | 3 dirhams per kilometre | the **slope**: what we add when x increases by 1 |
| b | 7 dirhams | the **start**: the value when x = 0 |
| f(x) | 13 dirhams | the **prediction** |

- In high school, I am given a and b. Here, the machine finds w and b by itself: that is what learning is.
- It looks for the line that passes as close as possible to the points.
- Positive w: the line goes up. Negative w: it goes down.

<div class="repere example" markdown="1">

**Example:** Grade = 2 × hours + 4.

- With 5 hours: 2 × 5 + 4 = 14.
- One more hour adds 2 points.
- With 0 hours: 4.

</div>

<div class="repere trap" markdown="1">

**Trap:** "What is the grade?": I calculate everything. "How much does it increase for 1 more hour?": I only give the slope.

</div>

## 3. Prediction error: residual, SSR and MSE

**Residual** = true − predicted. It is the error of a single point.

- Positive residual: I predicted too low.
- Negative residual: I predicted too high.

<div class="repere example" markdown="1">

**Example:**

| Trip | True | Predicted | Residual | Squared |
|---|---|---|---|---|
| A | 10 | 8 | +2 | 4 |
| B | 5 | 9 | −4 | 16 |

1. **SSR** = sum of the squares = 4 + 16 = 20.
2. **MSE** = SSR / number of points = 20 / 2 = 10.

</div>

The number of points is the number of rows in the table.

**Why squared?** With the residuals 1, −2 and 1, the sum is 0. We would think the line is perfect. Squared, nothing cancels out: 1 + 4 + 1 = 6.

<div class="repere trap" markdown="1">

**Trap:** (−4)² = 16, never −16.

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** the smaller the MSE, the better the line.

</div>

## 4. How the machine finds the best line

<div class="repere picture" markdown="1">

**Picture it:** I am in the mountains in the fog and I want to go down. I feel the slope under my feet, I take a small step downwards, and I start again until I reach the bottom.

</div>

- The height is the **error**.
- Going down means changing w and b a little to reduce the error.
- This method is called **gradient descent**.
- The size of the steps depends on the **learning rate** (α).

**Formula:** new value = old value − α × gradient

<div class="repere example" markdown="1">

**Example:** old value = 5, gradient = 4, α = 0.1. New value = 5 − 0.1 × 4 = 4.6.

</div>

<div class="repere trap" markdown="1">

**Trap:** an α that is too large takes steps that are too long and we can miss the bottom. An α that is too small makes learning very slow.

</div>

## 5. The regression tree (CART)

<div class="repere picture" markdown="1">

**Picture it:** the same game of questions as the classification tree, but the leaf gives a number.

</div>

<div class="repere example" markdown="1">

**Example from the course:** predicting the price of a house, in thousands of dirhams.

| House | Area (m²) | Price |
|---|---|---|
| A | 50 | 400 |
| B | 60 | 450 |
| C | 80 | 500 |
| D | 120 | 800 |
| E | 140 | 850 |
| F | 160 | 900 |

<figure style="margin:16px 0 0">
<svg viewBox="0 0 300 186" role="img" aria-labelledby="arbre-en-titre arbre-en-desc" style="display:block;width:100%;max-width:400px;height:auto;font-size:15px;text-anchor:middle;fill:var(--encre)">
<title id="arbre-en-titre">Regression tree: price of a house, in thousands of dirhams</title>
<desc id="arbre-en-desc">Question: area of 100 m² or less? If yes: 450. If no: 850.</desc>
<path d="M150 58 62 142M150 58 238 142" style="fill:none;stroke:var(--encre);stroke-width:1.7"/>
<rect x="50" y="2" width="200" height="56" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="150" y="26" style="font-weight:600">Area of</text><text x="150" y="46" style="font-weight:600">100 m² or less?</text>
<rect x="86" y="90" width="40" height="21" style="fill:var(--carte)"/><text x="106" y="105" style="font-weight:500">yes</text><rect x="174" y="90" width="40" height="21" style="fill:var(--carte)"/><text x="194" y="105" style="font-weight:500">no</text>
<rect x="8" y="142" width="108" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="62" y="168" style="font-weight:600">450</text>
<rect x="184" y="142" width="108" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="238" y="168" style="font-weight:600">850</text>
</svg>
</figure>

- Left leaf: (400 + 450 + 500) / 3 = 450.
- Right leaf: (800 + 850 + 900) / 3 = 850.
- A new house of 130 m² goes to the right: the tree predicts 850, so 850,000 dirhams.

</div>

| | Classification tree | Regression tree |
|---|---|---|
| The leaf gives | the majority class | the **mean** |
| To choose the question | Gini or entropy | **MSE** |

## 6. How the tree chooses its question

1. It tries several thresholds, halfway between two values. Between 80 and 120, the threshold is 100.
2. Each threshold creates 2 groups. In each group, it calculates the mean, then the MSE.
3. It calculates the weighted MSE: (n₁ × MSE₁ + n₂ × MSE₂) / (n₁ + n₂).
4. It keeps the threshold with the **smallest** weighted MSE.

<div class="repere example" markdown="1">

**Example:** for the threshold 100, left group 400, 450, 500 and mean 450.

- Deviations: −50, 0, 50. Squares: 2500, 0, 2500.
- MSE = 5000 / 3 = about 1667.
- On the right, we also find about 1667. Weighted MSE = about 1667.
- The threshold 70 gives about 16,354: that is much worse. The tree keeps 100.

</div>

## 7. Overfitting and pruning

<div class="repere picture" markdown="1">

**Picture it:** a student learns the answers by heart instead of understanding.

</div>

- A tree that is too deep learns the data by heart: this is **overfitting**.
- Solutions: limit the depth, or cut useless branches. Cutting branches is called **pruning**.

## 8. Practice

### Exercise 1: the taxi

The meter starts at 5 dirhams and each kilometre adds 2 dirhams. How much do 3 kilometres cost?

<details markdown="1"><summary>Show answer</summary>

**Answer:** 2 × 3 + 5 = 11 dirhams.

</details>

### Exercise 2: the slope

Salary = 500 × years + 4000. \\
a. What salary do we predict for 2 years? \\
b. How much does the salary increase per year?

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- a. 500 × 2 + 4000 = 5000.
- b. 500, the slope.

</details>

### Exercise 3: the MSE

Three houses have the residuals 1, −2 and 4. Calculate the SSR and the MSE.

<details markdown="1"><summary>Show answer</summary>

**Answer:** squares 1, 4 and 16. SSR = 21. MSE = 21 / 3 = 7.

</details>

### Exercise 4: the leaf

A leaf contains the grades 10, 12 and 14. What does the tree predict?

<details markdown="1"><summary>Show answer</summary>

**Answer:** the mean: 36 / 3 = 12.

</details>

### Exercise 5: the weighted MSE

A question gives two groups: 2 and 4, then 8 and 10. Calculate the weighted MSE.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- Group 1: mean 3, deviations −1 and 1, MSE = 1.
- Group 2: mean 9, deviations −1 and 1, MSE = 1.
- Weighted MSE = (2 × 1 + 2 × 1) / 4 = 1.

</details>

<div class="repere remember" markdown="1">

## 9. Remember

| Formula | What it is for |
|---|---|
| f(x) = w × x + b | Predicting a number |
| Residual = true − predicted | Error of one point |
| SSR = sum of the squared residuals | Total error |
| MSE = SSR / number of points | Average error |
| New value = old − α × gradient | Improving w and b |
| Leaf = mean | Predicting with a regression tree |

</div>

</div>
