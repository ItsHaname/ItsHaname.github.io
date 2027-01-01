---
layout: sujet
nav: fssm
sujet: preprocessing
title: "Qualité des données et prétraitement"
permalink: /fssm/ai/preprocessing/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Même fonctionnement que evaluation.md : blocs « repere », réponses dans <details>, une partie par langue.
---
<div data-l="fr" lang="fr" markdown="1">

La question : comment rendre mes données propres avant de les analyser ?

## 1. Pourquoi prétraiter ?

<div class="repere picture" markdown="1">

**Image :** avant de cuisiner, je lave les légumes et je jette ce qui est abîmé.

</div>

- De mauvaises données donnent de mauvais résultats.
- Le prétraitement prend souvent 60 à 70 % du temps d'un projet.

## 2. Les problèmes dans les données

| ID | Nom | Âge | Salaire |
|---|---|---|---|
| 1 | Ali | 25 | 3 000 |
| 2 | Salma | (vide) | 4 500 |
| 3 | Omar | 250 | 7 000 |
| 4 | Sara | 30 | 5 000 |
| 5 | Sara | 30 | 5 000 |
| 6 | Youssef | 40 | 90 000 |

| Problème | Définition | Dans le tableau |
|---|---|---|
| Valeur manquante | Une case vide | Âge de Salma |
| Incohérence | Impossible dans la vraie vie | Âge 250 |
| Valeur aberrante | Très loin des autres, mais possible | Salaire 90 000 |
| Doublon | La même personne 2 fois | Sara |
| Échelles différentes | Des grandeurs très éloignées | Âge et salaire |
| Variable inutile | N'aide pas à l'analyse | ID |

<div class="repere trap" markdown="1">

**Piège :** incohérente = impossible. Aberrante = rare mais possible.

</div>

## 3. Les valeurs manquantes

J'ai 2 solutions : supprimer ou remplacer (imputer).

- **Supprimer la ligne** si c'est rare : moins de 5 % des lignes.
- **Supprimer la colonne** si elle a plus de 50 % de vides.

| Je remplace par | Quand ? |
|---|---|
| Moyenne | Nombres, sans valeur extrême |
| Médiane | Nombres, avec une valeur extrême |
| Mode | Du texte |

## 4. Calculer moyenne, médiane et mode

| | Comment calculer | Exemple |
|---|---|---|
| Moyenne | Somme / nombre de valeurs | 2, 4, 9 : 15 / 3 = 5 |
| Médiane, n impair | Je range, je prends celui du milieu | 1, 3, 5, 7, 9 : 5 |
| Médiane, n pair | Je range, moyenne des deux du milieu | 1, 3, 4, 7, 9, 12 : (4 + 7) / 2 = 5,5 |
| Mode | La valeur la plus répétée | 3, 5, 5, 8 : 5 |
| Mode, rien ne se répète | Aucun mode | 1, 4, 7, 8 : aucun |

<div class="repere example" markdown="1">

**Exemple :** salaires 3, 4, 4, 5, 34. Moyenne = 50 / 5 = 10. Médiane = 4. Le 34 tire la moyenne vers le haut, donc je choisis la médiane.

</div>

<div class="repere trap" markdown="1">

**Piège :** pour la médiane, il faut d'abord ranger les nombres.

</div>

## 5. Aberrantes, incohérences et doublons

<div class="repere picture" markdown="1">

**Image :** je contrôle les entrées d'une salle.

</div>

| Problème | Dans la salle | Ce que je fais |
|---|---|---|
| Aberrante | Une personne de 2,10 m | J'analyse le contexte, puis je garde ou je supprime |
| Incohérente | Un billet daté de 2090 | Je corrige |
| Doublon | Le même billet 2 fois | J'en garde un seul |

Corriger une incohérence :

1. Remplacer par une valeur logique. Âges 20, 30, 250, 40 : 250 devient (20 + 30 + 40) / 3 = 30.
2. Borner. Limite de 100 000 : 5 000 000 devient 100 000.
3. Supprimer la ligne si l'erreur est trop grave.

<div class="repere trap" markdown="1">

**Piège :** une valeur aberrante ne se supprime pas automatiquement.

</div>

## 6. La normalisation

<div class="repere picture" markdown="1">

**Image :** un salaire de 9 000 écrase un âge de 30. Je les mets à la même échelle pour comparer honnêtement.

</div>

| | Min-Max | Z-score |
|---|---|---|
| Formule | (x − min) / (max − min) | (x − moyenne) / écart-type |
| Résultat | Entre 0 et 1 | Peut être négatif ou plus grand que 1 |
| Sens | Ma place entre le plus petit et le plus grand | Ma distance à la moyenne |

<div class="repere example" markdown="1">

**Exemple :** notes 4, 8, 10, 12, 16. Min 4, max 16, moyenne 10, écart-type 4.

| Élève | Min-Max | Z-score |
|---|---|---|
| Sara (4) | 0 / 12 = 0 | −6 / 4 = −1,5 |
| Omar (10) | 6 / 12 = 0,5 | 0 / 4 = 0 |
| Ali (16) | 12 / 12 = 1 | 6 / 4 = 1,5 |

</div>

<div class="repere check" markdown="1">

**Vérifier :** avec Min-Max, le minimum donne 0 et le maximum donne 1. Avec le Z-score, la moyenne donne 0.

</div>

<div class="repere trap" markdown="1">

**Piège :** normaliser ne supprime pas les valeurs aberrantes. Ça met à la même échelle.

</div>

## 7. La discrétisation

<div class="repere picture" markdown="1">

**Image :** les tailles de vêtements. Au lieu de 172 cm, je dis « M ».

</div>

**Définition :** transformer un nombre en catégorie.

<div class="repere example" markdown="1">

**Exemple :** âges 20, 22, 25, 45, 65, 80 en 3 groupes.

| Méthode | Idée | Résultat |
|---|---|---|
| Intervalles égaux | Même largeur : (80 − 20) / 3 = 20 | 20 à 40, 40 à 60, 60 à 80 |
| Effectifs égaux | Même nombre de personnes : 6 / 3 = 2 | 20 et 22, 25 et 45, 65 et 80 |
| Règles métier | Je décide avec la logique | Jeune 0-25, Adulte 26-50, Senior 51-100 |

</div>

**Formule :** largeur = (max − min) / nombre de groupes

## 8. Imputation, normalisation ou discrétisation ?

| Mot | Ce que je fais | Avant | Après |
|---|---|---|---|
| Imputation | Je remplis une case vide | (vide) | 9 000 |
| Normalisation | Je change l'échelle | 9 000 | 0,4 |
| Discrétisation | Je change le nombre en catégorie | 9 000 | élevé |

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** nombre vers nombre, c'est la normalisation. Nombre vers mot, c'est la discrétisation.

</div>

## 9. Choisir les colonnes

| Je supprime | Exemple |
|---|---|
| Une colonne inutile | ID, numéro de ligne |
| Une colonne très corrélée à une autre | Poids et IMC : j'en garde une |
| Une colonne peu liée à la réponse | La pointure, pour prédire une note |

Résultat : plus simple, plus rapide, moins de surapprentissage.

## 10. Exercices

### Exercice 1 : quel problème ?

a. Un salaire de −500 DH \\
b. Un client de 98 ans parmi des clients de 20 à 40 ans \\
c. Le même e-mail enregistré deux fois \\
d. Un code postal vide

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** a. incohérence, b. aberrante, c. doublon, d. valeur manquante.

</details>

### Exercice 2 : moyenne, médiane, mode

Notes : 12, 10, 14, 10, 4.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** moyenne = 50 / 5 = 10. Rangées : 4, 10, 10, 12, 14, médiane = 10. Mode = 10.

</details>

### Exercice 3 : normaliser

a. Min-Max : note 15, min 5, max 25. \\
b. Z-score : salaire 7 000, moyenne 5 000, écart-type 1 000.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** a. 10 / 20 = 0,5. b. 2 000 / 1 000 = 2.

</details>

### Exercice 4 : discrétiser

Des notes vont de 0 à 20. Je fais 4 intervalles égaux. Quelle largeur ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** 20 / 4 = 5.

</details>

<div class="repere remember" markdown="1">

## 11. À retenir

- Je vérifie le contexte avant de toucher à une valeur aberrante.
- Valeur extrême : médiane. Texte : mode.
- Min-Max donne entre 0 et 1. Le Z-score peut être négatif.
- Discrétiser = nombre vers catégorie.

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: how do I make my data clean before analysing it?

## 1. Why preprocess?

<div class="repere picture" markdown="1">

**Picture it:** before cooking, I wash the vegetables and throw away what is damaged.

</div>

- Bad data gives bad results.
- Preprocessing often takes 60 to 70% of the time of a project.

## 2. Problems in the data

| ID | Name | Age | Salary |
|---|---|---|---|
| 1 | Ali | 25 | 3,000 |
| 2 | Salma | (empty) | 4,500 |
| 3 | Omar | 250 | 7,000 |
| 4 | Sara | 30 | 5,000 |
| 5 | Sara | 30 | 5,000 |
| 6 | Youssef | 40 | 90,000 |

| Problem | Definition | In the table |
|---|---|---|
| Missing value | An empty cell | Salma's age |
| Inconsistency | Impossible in real life | Age 250 |
| Outlier | Very far from the others, but possible | Salary 90,000 |
| Duplicate | The same person 2 times | Sara |
| Different scales | Magnitudes that are very far apart | Age and salary |
| Useless variable | Does not help the analysis | ID |

<div class="repere trap" markdown="1">

**Trap:** inconsistent = impossible. Outlier = rare but possible.

</div>

## 3. Missing values

I have 2 solutions: delete or replace (impute).

- **Delete the row** if it is rare: less than 5% of the rows.
- **Delete the column** if it is more than 50% empty.

| I replace with | When? |
|---|---|
| Mean | Numbers, without an extreme value |
| Median | Numbers, with an extreme value |
| Mode | Text |

## 4. Calculating mean, median and mode

| | How to calculate | Example |
|---|---|---|
| Mean | Sum / number of values | 2, 4, 9: 15 / 3 = 5 |
| Median, odd n | I sort, I take the middle one | 1, 3, 5, 7, 9: 5 |
| Median, even n | I sort, mean of the two in the middle | 1, 3, 4, 7, 9, 12: (4 + 7) / 2 = 5.5 |
| Mode | The most repeated value | 3, 5, 5, 8: 5 |
| Mode, nothing repeats | No mode | 1, 4, 7, 8: none |

<div class="repere example" markdown="1">

**Example:** salaries 3, 4, 4, 5, 34. Mean = 50 / 5 = 10. Median = 4. The 34 pulls the mean upwards, so I choose the median.

</div>

<div class="repere trap" markdown="1">

**Trap:** for the median, you must sort the numbers first.

</div>

## 5. Outliers, inconsistencies and duplicates

<div class="repere picture" markdown="1">

**Picture it:** I check the entrances of a venue.

</div>

| Problem | In the venue | What I do |
|---|---|---|
| Outlier | A person who is 2.10 m tall | I analyse the context, then I keep or delete |
| Inconsistent | A ticket dated 2090 | I correct it |
| Duplicate | The same ticket 2 times | I keep only one |

Correcting an inconsistency:

1. Replace with a logical value. Ages 20, 30, 250, 40: 250 becomes (20 + 30 + 40) / 3 = 30.
2. Cap. Limit of 100,000: 5,000,000 becomes 100,000.
3. Delete the row if the error is too serious.

<div class="repere trap" markdown="1">

**Trap:** an outlier is not deleted automatically.

</div>

## 6. Normalisation

<div class="repere picture" markdown="1">

**Picture it:** a salary of 9,000 crushes an age of 30. I put them on the same scale to compare them honestly.

</div>

| | Min-Max | Z-score |
|---|---|---|
| Formula | (x − min) / (max − min) | (x − mean) / standard deviation |
| Result | Between 0 and 1 | Can be negative or greater than 1 |
| Meaning | My place between the smallest and the largest | My distance from the mean |

<div class="repere example" markdown="1">

**Example:** grades 4, 8, 10, 12, 16. Min 4, max 16, mean 10, standard deviation 4.

| Student | Min-Max | Z-score |
|---|---|---|
| Sara (4) | 0 / 12 = 0 | −6 / 4 = −1.5 |
| Omar (10) | 6 / 12 = 0.5 | 0 / 4 = 0 |
| Ali (16) | 12 / 12 = 1 | 6 / 4 = 1.5 |

</div>

<div class="repere check" markdown="1">

**Check:** with Min-Max, the minimum gives 0 and the maximum gives 1. With the Z-score, the mean gives 0.

</div>

<div class="repere trap" markdown="1">

**Trap:** normalising does not remove outliers. It puts everything on the same scale.

</div>

## 7. Discretisation

<div class="repere picture" markdown="1">

**Picture it:** clothing sizes. Instead of 172 cm, I say "M".

</div>

**Definition:** turning a number into a category.

<div class="repere example" markdown="1">

**Example:** ages 20, 22, 25, 45, 65, 80 in 3 groups.

| Method | Idea | Result |
|---|---|---|
| Equal intervals | Same width: (80 − 20) / 3 = 20 | 20 to 40, 40 to 60, 60 to 80 |
| Equal frequencies | Same number of people: 6 / 3 = 2 | 20 and 22, 25 and 45, 65 and 80 |
| Business rules | I decide with logic | Young 0-25, Adult 26-50, Senior 51-100 |

</div>

**Formula:** width = (max − min) / number of groups

## 8. Imputation, normalisation or discretisation?

| Word | What I do | Before | After |
|---|---|---|---|
| Imputation | I fill an empty cell | (empty) | 9,000 |
| Normalisation | I change the scale | 9,000 | 0.4 |
| Discretisation | I change the number into a category | 9,000 | high |

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** number to number is normalisation. Number to word is discretisation.

</div>

## 9. Choosing the columns

| I delete | Example |
|---|---|
| A useless column | ID, row number |
| A column highly correlated with another | Weight and BMI: I keep one |
| A column weakly related to the answer | Shoe size, to predict a grade |

Result: simpler, faster, less overfitting.

## 10. Practice

### Exercise 1: which problem?

a. A salary of −500 DH \\
b. A 98-year-old customer among customers aged 20 to 40 \\
c. The same email recorded twice \\
d. An empty postcode

<details markdown="1"><summary>Show answer</summary>

**Answer:** a. inconsistency, b. outlier, c. duplicate, d. missing value.

</details>

### Exercise 2: mean, median, mode

Grades: 12, 10, 14, 10, 4.

<details markdown="1"><summary>Show answer</summary>

**Answer:** mean = 50 / 5 = 10. Sorted: 4, 10, 10, 12, 14, median = 10. Mode = 10.

</details>

### Exercise 3: normalise

a. Min-Max: grade 15, min 5, max 25. \\
b. Z-score: salary 7,000, mean 5,000, standard deviation 1,000.

<details markdown="1"><summary>Show answer</summary>

**Answer:** a. 10 / 20 = 0.5. b. 2,000 / 1,000 = 2.

</details>

### Exercise 4: discretise

Grades go from 0 to 20. I make 4 equal intervals. What width?

<details markdown="1"><summary>Show answer</summary>

**Answer:** 20 / 4 = 5.

</details>

<div class="repere remember" markdown="1">

## 11. Remember

- I check the context before touching an outlier.
- Extreme value: median. Text: mode.
- Min-Max gives between 0 and 1. The Z-score can be negative.
- Discretising = number to category.

</div>

</div>
