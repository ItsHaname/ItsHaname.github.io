---
layout: sujet
nav: fssm
sujet: pca
title: "Extraction et sélection des caractéristiques : ACP"
permalink: /fssm/ai/pca/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Même fonctionnement que evaluation.md : blocs « repere », réponses dans <details>, une partie par langue.
---
<div data-l="fr" lang="fr" markdown="1">

La question : mon dataset a trop de colonnes. Comment en avoir moins sans perdre l'essentiel ?

## 1. Le contexte

Un dataset est un tableau. Une **ligne** = un élève. Une **colonne** = une information sur lui, appelée **caractéristique** ou **variable**.

| Élève | Heures de révision | Absences | Pointure | Couleur préférée |
|---|---|---|---|---|
| Ali | 10 | 1 | 42 | bleu |
| Sara | 2 | 8 | 38 | rouge |
| Omar | 8 | 2 | 44 | vert |

**Dimension** = nombre de colonnes. Ici, 4.

Pour deviner si un élève va réussir, la pointure et la couleur préférée ne servent à rien.

## 2. Pourquoi réduire la dimension ?

- Le calcul est plus rapide.
- Il y a moins de risque de surapprentissage.
- Les données sont plus faciles à dessiner et à comprendre.

<div class="repere trap" markdown="1">

**Piège :** on réduit les colonnes, pas les lignes. Un dataset de 500 lignes et 10 colonnes, réduit à 3 composantes, a toujours 500 lignes, mais 3 colonnes.

</div>

## 3. Sélection ou extraction ?

<div class="repere picture" markdown="1">

**Image :** pour une petite valise, je choisis quelques vêtements et je laisse les autres (sélection). Pour un jus, je mélange 3 fruits dans un seul verre (extraction).

</div>

| | Sélection | Extraction |
|---|---|---|
| Je fais quoi ? | Je garde certaines colonnes | Je fabrique de nouvelles colonnes |
| Les colonnes | Celles d'origine, inchangées | Un mélange des anciennes |
| Facile à interpréter ? | Oui | Moins |
| Méthodes | Filter, Wrapper, Lasso | ACP (PCA) |

<div class="repere example" markdown="1">

**Exemple :** pour des téléphones.

- Je supprime « nom du vendeur » : sélection.
- Avec longueur et largeur, je fabrique « taille de l'écran » : extraction.

</div>

## 4. La variance : l'information dans une colonne

| Élève | Maths | Sport |
|---|---|---|
| Ali | 18 | 14 |
| Sara | 3 | 14 |
| Omar | 10 | 14 |

<div class="repere picture" markdown="1">

**Image :** je donne une note et il faut deviner l'élève. Avec sport = 14, c'est impossible. Avec maths = 18, c'est Ali.

</div>

- Valeurs très différentes : grande variance, beaucoup d'information.
- Valeurs toutes égales : variance 0, aucune information.

## 5. Le principe de l'ACP

**Définition :** l'ACP (Analyse en Composantes Principales, PCA en anglais) est une méthode d'extraction qui crée de nouvelles colonnes en gardant le plus de variance possible.

<div class="repere picture" markdown="1">

**Image :** une seule photo pour montrer une bouteille. Vue du dessus, on voit un rond. Vue de côté, on la reconnaît. L'ACP cherche le meilleur angle.

</div>

- **Composante principale (CP)** = une nouvelle colonne, mélange des anciennes.
- **CP1** garde le plus d'information, puis CP2, puis CP3.

<div class="repere example" markdown="1">

**Exemple :** les notes de maths et de physique racontent presque la même histoire. CP1 devient le « niveau général » et garde presque tout. CP2 ne contient que la petite différence entre les deux.

</div>

<div class="repere trap" markdown="1">

**Piège :** CP1 est une nouvelle colonne, pas la première colonne du tableau.

</div>

## 6. Les étapes de l'ACP

| Étape | Ce qu'on fait | Pourquoi |
|---|---|---|
| 1. Standardiser | Mettre les colonnes à la même échelle | Sinon un salaire de 10 000 écrase un âge de 30 |
| 2. Covariance | Regarder quelles colonnes varient ensemble | Trouver celles qui se répètent |
| 3. Valeurs propres | Donner une note d'importance à chaque composante | Savoir laquelle compte |
| 4. Choisir | Garder les plus grands pourcentages | Réduire les colonnes |
| 5. Projeter | Écrire les données dans les nouvelles colonnes | Obtenir le petit dataset |

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** les vecteurs propres donnent la direction, les valeurs propres (λ) donnent l'importance.

</div>

## 7. La variance expliquée : le calcul

<div class="repere picture" markdown="1">

**Image :** j'ai 10 dirhams dans 3 poches : 6, 3 et 1. La poche 1 contient 6 / 10 = 60 % de mon argent. Une poche est une composante, et les dirhams dedans sont sa valeur propre λ.

</div>

**Formule :** variance expliquée = λ de la composante / somme de tous les λ

<div class="repere example" markdown="1">

**Exemple :** λ1 = 5, λ2 = 3, λ3 = 2

1. Somme : 5 + 3 + 2 = 10
2. CP1 = 5 / 10 = 50 %
3. CP2 = 3 / 10 = 30 %
4. CP3 = 2 / 10 = 20 %

**Décision :** pour garder au moins 80 %, j'additionne dans l'ordre : 50, puis 50 + 30 = 80. Je garde 2 composantes.

</div>

<div class="repere check" markdown="1">

**Vérifier :** le total des pourcentages fait toujours 100 %.

</div>

<div class="repere trap" markdown="1">

**Piège :** on divise par la somme des λ, pas par le nombre de composantes.

</div>

## 8. La place de l'ACP

Sélection, Prétraitement, **Transformation (l'ACP est ici)**, Data Mining, Évaluation.

- L'ACP prépare les données avant le modèle. Elle ne prédit rien.
- C'est une méthode de machine learning **non supervisée** : elle n'utilise pas la réponse à prédire.

## 9. Exercices

### Exercice 1 : sélection ou extraction ?

a. Je garde 3 colonnes sur 10 sans les modifier. \\
b. Je combine taille et poids en une colonne « corpulence ».

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- a. Sélection
- b. Extraction

</details>

### Exercice 2 : quelle colonne garder ?

CP1 a la note 9 et CP2 a la note 1. Je veux une seule colonne.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- Total = 10. CP1 = 90 %, CP2 = 10 %.
- Je garde CP1, avec 90 % de l'information.

</details>

### Exercice 3 : combien de composantes ?

λ1 = 7, λ2 = 2, λ3 = 1. Je veux garder au moins 90 %.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- CP1 = 70 %, CP2 = 20 %, CP3 = 10 %.
- 70 + 20 = 90, donc 2 composantes.

</details>

### Exercice 4 : mini-QCM

1. La première étape de l'ACP : A. choisir, B. projeter, C. standardiser
2. λ1 = 6, λ2 = 2, λ3 = 2. CP1 garde : A. 60 %, B. 33 %, C. 6 %

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- 1C
- 2A, car 6 / 10 = 60 %

</details>

<div class="repere remember" markdown="1">

## 10. À retenir

- Sélection = garder. Extraction = fabriquer.
- Grande variance = beaucoup d'information.
- L'ACP est une extraction, non supervisée.
- CP1 garde toujours le plus d'information.
- Variance expliquée = λ / somme des λ.

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: my dataset has too many columns. How can I have fewer without losing what matters?

## 1. The context

A dataset is a table. A **row** = a student. A **column** = a piece of information about them, called a **feature** or **variable**.

| Student | Hours of revision | Absences | Shoe size | Favourite colour |
|---|---|---|---|---|
| Ali | 10 | 1 | 42 | blue |
| Sara | 2 | 8 | 38 | red |
| Omar | 8 | 2 | 44 | green |

**Dimension** = number of columns. Here, 4.

To guess whether a student will pass, shoe size and favourite colour are useless.

## 2. Why reduce the dimension?

- The computation is faster.
- There is less risk of overfitting.
- The data is easier to plot and to understand.

<div class="repere trap" markdown="1">

**Trap:** we reduce the columns, not the rows. A dataset of 500 rows and 10 columns, reduced to 3 components, still has 500 rows, but 3 columns.

</div>

## 3. Selection or extraction?

<div class="repere picture" markdown="1">

**Picture it:** for a small suitcase, I choose a few clothes and leave the others (selection). For a juice, I mix 3 fruits in a single glass (extraction).

</div>

| | Selection | Extraction |
|---|---|---|
| What do I do? | I keep some columns | I make new columns |
| The columns | The original ones, unchanged | A mix of the old ones |
| Easy to interpret? | Yes | Less |
| Methods | Filter, Wrapper, Lasso | PCA |

<div class="repere example" markdown="1">

**Example:** for phones.

- I remove "seller name": selection.
- From length and width, I make "screen size": extraction.

</div>

## 4. Variance: the information in a column

| Student | Maths | Sport |
|---|---|---|
| Ali | 18 | 14 |
| Sara | 3 | 14 |
| Omar | 10 | 14 |

<div class="repere picture" markdown="1">

**Picture it:** I give a grade and you have to guess the student. With sport = 14, it is impossible. With maths = 18, it is Ali.

</div>

- Very different values: high variance, a lot of information.
- All values equal: variance 0, no information.

## 5. How PCA works

**Definition:** PCA (Principal Component Analysis, ACP in French) is an extraction method that creates new columns while keeping as much variance as possible.

<div class="repere picture" markdown="1">

**Picture it:** a single photo to show a bottle. Seen from above, it is a circle. Seen from the side, we recognise it. PCA looks for the best angle.

</div>

- **Principal component (PC)** = a new column, a mix of the old ones.
- **PC1** keeps the most information, then PC2, then PC3.

<div class="repere example" markdown="1">

**Example:** maths and physics grades tell almost the same story. PC1 becomes the "general level" and keeps almost everything. PC2 only contains the small difference between the two.

</div>

<div class="repere trap" markdown="1">

**Trap:** PC1 is a new column, not the first column of the table.

</div>

## 6. The steps of PCA

| Step | What we do | Why |
|---|---|---|
| 1. Standardise | Put the columns on the same scale | Otherwise a salary of 10,000 crushes an age of 30 |
| 2. Covariance | Look at which columns vary together | Find the ones that repeat each other |
| 3. Eigenvalues | Give each component an importance score | Know which one matters |
| 4. Choose | Keep the largest percentages | Reduce the columns |
| 5. Project | Write the data in the new columns | Get the small dataset |

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** eigenvectors give the direction, eigenvalues (λ) give the importance.

</div>

## 7. Explained variance: the calculation

<div class="repere picture" markdown="1">

**Picture it:** I have 10 dirhams in 3 pockets: 6, 3 and 1. Pocket 1 holds 6 / 10 = 60% of my money. A pocket is a component, and the dirhams inside are its eigenvalue λ.

</div>

**Formula:** explained variance = λ of the component / sum of all the λ

<div class="repere example" markdown="1">

**Example:** λ1 = 5, λ2 = 3, λ3 = 2

1. Sum: 5 + 3 + 2 = 10
2. PC1 = 5 / 10 = 50%
3. PC2 = 3 / 10 = 30%
4. PC3 = 2 / 10 = 20%

**Decision:** to keep at least 80%, I add them up in order: 50, then 50 + 30 = 80. I keep 2 components.

</div>

<div class="repere check" markdown="1">

**Check:** the percentages always add up to 100%.

</div>

<div class="repere trap" markdown="1">

**Trap:** we divide by the sum of the λ, not by the number of components.

</div>

## 8. Where PCA fits

Selection, Preprocessing, **Transformation (PCA is here)**, Data Mining, Evaluation.

- PCA prepares the data before the model. It predicts nothing.
- It is an **unsupervised** machine learning method: it does not use the answer to be predicted.

## 9. Practice

### Exercise 1: selection or extraction?

a. I keep 3 columns out of 10 without changing them. \\
b. I combine height and weight into one "build" column.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- a. Selection
- b. Extraction

</details>

### Exercise 2: which column should I keep?

PC1 has a score of 9 and PC2 has a score of 1. I want a single column.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- Total = 10. PC1 = 90%, PC2 = 10%.
- I keep PC1, with 90% of the information.

</details>

### Exercise 3: how many components?

λ1 = 7, λ2 = 2, λ3 = 1. I want to keep at least 90%.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- PC1 = 70%, PC2 = 20%, PC3 = 10%.
- 70 + 20 = 90, so 2 components.

</details>

### Exercise 4: mini quiz

1. The first step of PCA: A. choose, B. project, C. standardise
2. λ1 = 6, λ2 = 2, λ3 = 2. PC1 keeps: A. 60%, B. 33%, C. 6%

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- 1C
- 2A, because 6 / 10 = 60%

</details>

<div class="repere remember" markdown="1">

## 10. Remember

- Selection = keep. Extraction = make.
- High variance = a lot of information.
- PCA is an extraction method, unsupervised.
- PC1 always keeps the most information.
- Explained variance = λ / sum of the λ.

</div>

</div>
