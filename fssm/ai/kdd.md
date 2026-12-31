---
layout: sujet
nav: fssm
sujet: kdd
title: "Data mining et processus KDD"
permalink: /fssm/ai/kdd/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Même fonctionnement que evaluation.md : blocs « repere », réponses dans <details>, une partie par langue.
---
<div data-l="fr" lang="fr" markdown="1">

La question : comment passer de données brutes à une connaissance utile ?

## 1. Définition du data mining

<div class="repere picture" markdown="1">

**Image :** j'ai une petite épicerie. Je note chaque vente dans un cahier. Après un an, j'ai 10 000 lignes, impossible de tout lire. L'ordinateur fouille le cahier et me dit : « Ceux qui achètent du café achètent souvent du sucre. »

</div>

**Définition :** le data mining (fouille de données) consiste à extraire des informations **utiles et cachées** à partir de beaucoup de données, pour aider à décider.

- **Motif (pattern)** : quelque chose qui se répète dans les données. Exemple : café puis sucre.
- Il se trouve au croisement de 3 domaines : l'**IA** (les algorithmes), la **statistique** (les outils mathématiques) et les **bases de données** (la matière première).

<div class="repere trap" markdown="1">

**Piège :** le data mining ne sert pas à stocker les données. C'est le rôle des bases de données.

</div>

## 2. Les 3 objectifs

| Objectif | Dans mon épicerie |
|---|---|
| Détecter des motifs cachés | Café et sucre vont ensemble |
| Prédire | Je vendrai sûrement plus de dattes le mois prochain |
| Aider à la décision | Je mets le sucre à côté du café |

<div class="repere example" markdown="1">

**Exemple de domaines :** marketing, détection de fraude bancaire, santé.

</div>

## 3. Les 2 familles de méthodes

| | Descriptive | Prédictive |
|---|---|---|
| But | Comprendre ce qui existe | Prévoir |
| Méthodes | Règles d'association, clustering | Classification, régression |
| Supervision | Non supervisée | Supervisée |

## 4. Les mots du dataset

Une banque veut savoir si un client va rembourser son crédit.

| Client | Âge | Revenu | Profession | Bon client ? |
|---|---|---|---|---|
| Ali | 35 | 25 000 | enseignant | oui |
| Sara | 22 | 4 000 | étudiante | non |

| Mot | Sens | Dans le tableau |
|---|---|---|
| Dataset | Tout le jeu de données | Le tableau entier |
| Instance | Une ligne | Ali |
| Attribut | Une colonne qui décrit | Âge, revenu, profession |
| Label | Ce qu'on veut prédire | « Bon client ? » |
| Classe | Une valeur possible du label | Oui ou non |

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** instance = ligne, attribut = colonne, label = la réponse.

</div>

## 5. Data mining et KDD : la différence

**KDD** (Knowledge Discovery in Databases) = découverte de connaissances dans les bases de données.

<div class="repere picture" markdown="1">

**Image :** le KDD, c'est préparer tout le repas. Le data mining, c'est seulement la cuisson.

</div>

| | KDD | Data mining |
|---|---|---|
| C'est quoi ? | Tout le processus | Une étape, au cœur du processus |
| Commence avec | Les données brutes | Les données préparées |
| Donne | Des connaissances vérifiées | Des motifs ou des modèles |

**La relation :** sans préparation, le data mining donne de mauvais résultats. Sans data mining, le KDD ne découvre rien.

<div class="repere trap" markdown="1">

**Piège :** le KDD n'est pas un algorithme. C'est un processus.

</div>

## 6. Les 5 étapes du KDD et leurs rôles

<div class="repere example" markdown="1">

**Exemple :** un éditeur de magazines se demande : « Ceux qui lisent des BD aiment-ils aussi le sport ? »

| Étape | Rôle | Chez l'éditeur |
|---|---|---|
| 1. Sélection | Choisir les données pertinentes | Prendre la liste des abonnements |
| 2. Prétraitement | Nettoyer | Bemol et Bemolle, même adresse : sûrement la même personne |
| 3. Transformation | Changer la forme | Date de naissance en âge, magazine en 0 ou 1 |
| 4. Data mining | Chercher les motifs avec un algorithme | Découvrir « BD donc sport » |
| 5. Évaluation | Vérifier que c'est fiable et utile | Est-ce vrai ? Est-ce que ça aide à vendre ? |

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** S-P-T-D-E, « Sara Prépare Toujours Des Éclairs ».

</div>

<div class="repere trap" markdown="1">

**Piège :** je répare une donnée fausse ou vide, c'est le prétraitement. La donnée est juste mais je change sa forme, c'est la transformation.

</div>

## 7. Les caractéristiques du KDD

- **Itératif** : si le résultat est mauvais, je reviens en arrière.
- **« Garbage in, garbage out »** : de mauvaises données donnent de mauvais résultats.
- **Homme et machine** : l'algorithme trouve, l'humain valide.
- **Multidisciplinaire** : statistique, bases de données, IA, visualisation.

## 8. Exercices

### Exercice 1 : quelle étape du KDD ?

a. Remplacer un âge vide par la moyenne \\
b. Changer l'âge 27 en « 19-35 ans » \\
c. Garder seulement les clients de cette année \\
d. Vérifier si la règle trouvée est utile au magasin \\
e. Lancer l'algorithme de clustering

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- a. Prétraitement
- b. Transformation
- c. Sélection
- d. Évaluation
- e. Data mining

</details>

### Exercice 2 : les mots du dataset

200 étudiants, avec heures de révision, absences, âge, et la colonne à prédire « réussite » (réussi ou échoué).

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** 200 instances, 3 attributs, label = réussite, classes = réussi et échoué.

</details>

### Exercice 3 : mini-QCM

1. Un « pattern » désigne : A. une erreur, B. un motif récurrent, C. une base de données
2. A. Le KDD est une étape du data mining, B. Le data mining est une étape du KDD
3. Le clustering est : A. descriptif, B. prédictif

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** 1B, 2B, 3A.

</details>

<div class="repere remember" markdown="1">

## 9. À retenir

- Data mining = trouver des informations utiles et cachées.
- KDD = tout le processus. Data mining = une étape.
- Ordre : sélection, prétraitement, transformation, data mining, évaluation.
- Bonnes données = bons résultats.

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: how do we go from raw data to useful knowledge?

## 1. Definition of data mining

<div class="repere picture" markdown="1">

**Picture it:** I have a small grocery shop. I write down every sale in a notebook. After a year, I have 10,000 lines, impossible to read them all. The computer digs through the notebook and tells me: "People who buy coffee often buy sugar."

</div>

**Definition:** data mining consists of extracting **useful and hidden** information from a lot of data, to help make decisions.

- **Pattern**: something that repeats in the data. Example: coffee then sugar.
- It sits where 3 fields meet: **AI** (the algorithms), **statistics** (the mathematical tools) and **databases** (the raw material).

<div class="repere trap" markdown="1">

**Trap:** data mining is not for storing data. That is the role of databases.

</div>

## 2. The 3 goals

| Goal | In my grocery shop |
|---|---|
| Detect hidden patterns | Coffee and sugar go together |
| Predict | I will probably sell more dates next month |
| Support decisions | I put the sugar next to the coffee |

<div class="repere example" markdown="1">

**Example fields:** marketing, bank fraud detection, health.

</div>

## 3. The 2 families of methods

| | Descriptive | Predictive |
|---|---|---|
| Goal | Understand what exists | Forecast |
| Methods | Association rules, clustering | Classification, regression |
| Supervision | Unsupervised | Supervised |

## 4. The words of the dataset

A bank wants to know whether a customer will repay their loan.

| Customer | Age | Income | Occupation | Good customer? |
|---|---|---|---|---|
| Ali | 35 | 25,000 | teacher | yes |
| Sara | 22 | 4,000 | student | no |

| Word | Meaning | In the table |
|---|---|---|
| Dataset | The whole set of data | The entire table |
| Instance | A row | Ali |
| Attribute | A column that describes | Age, income, occupation |
| Label | What we want to predict | "Good customer?" |
| Class | A possible value of the label | Yes or no |

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** instance = row, attribute = column, label = the answer.

</div>

## 5. Data mining and KDD: the difference

**KDD** (Knowledge Discovery in Databases) = discovering knowledge in databases.

<div class="repere picture" markdown="1">

**Picture it:** KDD is preparing the whole meal. Data mining is only the cooking.

</div>

| | KDD | Data mining |
|---|---|---|
| What is it? | The whole process | One step, at the heart of the process |
| Starts with | Raw data | Prepared data |
| Gives | Verified knowledge | Patterns or models |

**The relationship:** without preparation, data mining gives bad results. Without data mining, KDD discovers nothing.

<div class="repere trap" markdown="1">

**Trap:** KDD is not an algorithm. It is a process.

</div>

## 6. The 5 steps of KDD and their roles

<div class="repere example" markdown="1">

**Example:** a magazine publisher wonders: "Do people who read comics also like sport?"

| Step | Role | At the publisher |
|---|---|---|
| 1. Selection | Choose the relevant data | Take the list of subscriptions |
| 2. Preprocessing | Clean | Bemol and Bemolle, same address: probably the same person |
| 3. Transformation | Change the form | Date of birth into age, magazine into 0 or 1 |
| 4. Data mining | Look for patterns with an algorithm | Discover "comics so sport" |
| 5. Evaluation | Check that it is reliable and useful | Is it true? Does it help to sell? |

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** S-P-T-D-E, "Sara Prepares The Delicious Éclairs".

</div>

<div class="repere trap" markdown="1">

**Trap:** I repair wrong or empty data: that is preprocessing. The data is right but I change its form: that is transformation.

</div>

## 7. The characteristics of KDD

- **Iterative**: if the result is bad, I go back.
- **"Garbage in, garbage out"**: bad data gives bad results.
- **Human and machine**: the algorithm finds, the human validates.
- **Multidisciplinary**: statistics, databases, AI, visualisation.

## 8. Practice

### Exercise 1: which step of KDD?

a. Replace an empty age with the average \\
b. Change the age 27 into "19-35 years old" \\
c. Keep only this year's customers \\
d. Check whether the rule found is useful to the shop \\
e. Run the clustering algorithm

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- a. Preprocessing
- b. Transformation
- c. Selection
- d. Evaluation
- e. Data mining

</details>

### Exercise 2: the words of the dataset

200 students, with hours of revision, absences, age, and the column to predict "success" (passed or failed).

<details markdown="1"><summary>Show answer</summary>

**Answer:** 200 instances, 3 attributes, label = success, classes = passed and failed.

</details>

### Exercise 3: mini quiz

1. A "pattern" means: A. an error, B. a recurring motif, C. a database
2. A. KDD is a step of data mining, B. Data mining is a step of KDD
3. Clustering is: A. descriptive, B. predictive

<details markdown="1"><summary>Show answer</summary>

**Answer:** 1B, 2B, 3A.

</details>

<div class="repere remember" markdown="1">

## 9. Remember

- Data mining = finding useful and hidden information.
- KDD = the whole process. Data mining = one step.
- Order: selection, preprocessing, transformation, data mining, evaluation.
- Good data = good results.

</div>

</div>
