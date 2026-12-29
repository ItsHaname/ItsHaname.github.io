---
layout: sujet
nav: fssm
sujet: evaluation
title: "Évaluation des modèles"
permalink: /fssm/ai/evaluation/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Bloc : <div class="repere picture" markdown="1"> … </div>  (picture, example, trap, check ou remember)
# Réponse cachée : <details markdown="1"><summary>Show answer</summary> … </details>
# Deux langues : <div data-l="fr" lang="fr" markdown="1"> … </div> puis la même chose avec "en". Sans ces blocs, le texte s'affiche dans les deux langues.
---
<div data-l="fr" lang="fr" markdown="1">

La question : est-ce que mon modèle marche sur des données qu'il n'a jamais vues ?

Un modèle est utile seulement s'il donne de bonnes réponses sur de **nouvelles** données. Évaluer un modèle, c'est donc le tester sur des cas qu'il ne connaît pas, puis mesurer ses erreurs avec des chiffres.

## 1. Données d'entraînement et données de test

<div class="repere picture" markdown="1">

**Image :** tu t'entraînes avec des exercices, puis l'examen te donne de nouvelles questions. Si l'examen reprenait les mêmes exercices, ta note ne prouverait rien : tu pourrais avoir appris les réponses par cœur.

</div>

Avant de commencer, on coupe les données en deux parties :

- **Données d'entraînement (training set) :** les données avec lesquelles le modèle apprend (souvent 80 %).
- **Données de test (test set) :** les données mises de côté pour noter le modèle (souvent 20 %). Le modèle ne les voit jamais pendant l'apprentissage.

<div class="repere example" markdown="1">

**Exemple :** avec 1000 emails, le modèle apprend sur 800 emails, puis il est noté sur les 200 autres.

1. On met 200 emails de côté.
2. Le modèle apprend avec les 800 emails restants.
3. On lui montre les 200 emails mis de côté et on compare ses réponses avec la réalité.

</div>

## 2. Le surapprentissage (overfitting)

<div class="repere picture" markdown="1">

**Image :** un étudiant apprend les réponses par cœur sans comprendre. Il est parfait sur les exercices connus, mais perdu devant une nouvelle question.

</div>

Un modèle en surapprentissage fait la même chose : il retient les détails des données d'entraînement au lieu d'apprendre la règle générale. Pour le repérer, on compare ses deux scores :

| Modèle | Score à l'entraînement | Score au test | Conclusion |
|---|---|---|---|
| A | 99 % | 70 % | Surapprentissage |
| B | 88 % | 86 % | A appris la règle générale |

- **Modèle A :** il perd 29 points entre l'entraînement et le test. Ce grand écart montre qu'il a appris par cœur.
- **Modèle B :** il perd seulement 2 points. Il est presque aussi bon sur des données nouvelles, donc c'est le meilleur des deux.

**Conséquence :** un modèle en surapprentissage n'est pas fiable sur de nouvelles données.

<div class="repere trap" markdown="1">

**Piège :** un score très élevé à l'entraînement ne prouve pas que le modèle est bon. Regarde toujours le score au test.

</div>

## 3. MAE et RMSE : les erreurs quand on prédit un nombre

Quand le modèle prédit un nombre (un prix, une température), on ne dit pas seulement « juste » ou « faux ». On mesure **de combien** il se trompe. L'erreur est l'écart entre la vraie valeur et la valeur prédite.

<div class="repere example" markdown="1">

**Exemple :** un modèle prédit le prix de deux maisons.

| Maison | Vrai prix | Prix prédit | Erreur |
|---|---|---|---|
| 1 | 10 | 11 | 1 |
| 2 | 20 | 13 | 7 |

</div>

**MAE** (erreur absolue moyenne) : la moyenne simple des erreurs, sans tenir compte des signes moins.

1. Additionner les erreurs : 1 + 7 = 8
2. Diviser par le nombre de maisons : 8 / 2 = **4**

En moyenne, le modèle se trompe donc de 4.

**RMSE** (racine de l'erreur quadratique moyenne), en 3 étapes :

1. Mettre chaque erreur au carré : 1 x 1 = 1 et 7 x 7 = 49
2. Faire la moyenne : (1 + 49) / 2 = 25
3. Prendre la racine carrée : **5**

**Pourquoi deux mesures ?** La MAE traite toutes les erreurs de la même façon. La RMSE fait ressortir les grandes erreurs, car le carré les agrandit beaucoup : 1 reste 1, mais 7 devient 49. Pour une dose de médicament, une grande erreur est dangereuse, donc on utilise la RMSE.

<div class="repere trap" markdown="1">

**Piège :** 7 au carré, c'est 7 x 7 = 49, et non 7 x 2 = 14.

</div>

<div class="repere check" markdown="1">

**Vérification :** la RMSE n'est jamais plus petite que la MAE. Ici, 5 est bien plus grand que 4. Si tu trouves le contraire, refais le calcul.

</div>

## 4. La matrice de confusion : les 4 cas possibles

Quand le modèle répond par oui ou par non, il y a seulement 4 cas possibles : il peut dire oui ou non, et avoir raison ou tort.

<div class="repere picture" markdown="1">

**Image :** un détecteur de fumée.

| | Il sonne | Il reste silencieux |
|---|---|---|
| **Feu** | TP : bien joué | FN : feu raté |
| **Pas de feu** | FP : fausse alarme | TN : tout va bien |

</div>

Les 4 noms en français :

- **TP (vrai positif) :** le modèle dit oui, et c'est vrai.
- **TN (vrai négatif) :** le modèle dit non, et c'est vrai.
- **FP (faux positif) :** le modèle dit oui, mais c'est faux. C'est une fausse alarme.
- **FN (faux négatif) :** le modèle dit non, mais c'est faux. C'est un cas raté.

**Comment nommer n'importe quel cas :**

1. Qu'a dit le modèle ? Oui = Positif (P), non = Négatif (N). Cela donne la deuxième lettre.
2. Avait-il raison ? Oui = Vrai (T, pour « True »), non = Faux (F). Cela donne la première lettre.

<div class="repere example" markdown="1">

**Exemple :** un filtre anti-spam. Ici, « positif » veut dire « spam ».

| Email | Le modèle dit | Réalité | Nom |
|---|---|---|---|
| « Vous avez gagné 1 million ! » | spam | spam | TP |
| « Votre colis est bloqué, payez maintenant » | normal | spam | FN |
| Message de ma mère | normal | normal | TN |
| Message de mon professeur | spam | normal | FP |

Pour le message du professeur : le modèle dit « spam », donc P. Il a tort, donc F. Le cas s'appelle FP.

</div>

<div class="repere trap" markdown="1">

**Piège :** « positif » ne veut pas dire « bien ». Cela veut dire « ce que l'on cherche » : un spam, une maladie, une fraude, un feu.

</div>

## 5. La précision : le point de vue du modèle

**Question :** quand le modèle dit oui, a-t-il raison ?

<div class="repere picture" markdown="1">

**Image :** le dossier spam contient 10 emails. 8 sont de vrais spams et 2 sont normaux. Précision = 8 / 10 = 80 %.

</div>

**Formule :** Précision = TP / (TP + FP)

- **En haut (TP) :** les « oui » qui sont justes, ici 8.
- **En bas (TP + FP) :** tous les « oui » du modèle, justes ou faux, ici 8 + 2 = 10.

**Quand est-elle la plus importante ?** Quand les fausses alarmes coûtent cher, par exemple un email important perdu dans le dossier spam.

## 6. Le rappel (recall) : le point de vue de la réalité

**Question :** le modèle a-t-il trouvé tous les vrais cas ?

<div class="repere picture" markdown="1">

**Image :** j'ai perdu 6 clés et j'en ai retrouvé 3. Rappel = 3 / 6 = 50 %.

</div>

**Formule :** Rappel = TP / (TP + FN), c'est-à-dire trouvés / (trouvés + ratés)

- **En haut (TP) :** les vrais cas trouvés, ici 3 clés.
- **En bas (TP + FN) :** tous les vrais cas, trouvés ou ratés, ici 3 + 3 = 6 clés.

**Quand est-il le plus important ?** Quand rater un cas est grave, par exemple un patient malade qui n'est pas détecté.

<div class="repere trap" markdown="1">

**Piège :** n'utilise pas les TN ici. Un email normal n'est pas un spam, donc il n'a pas sa place parmi les vrais spams. Les spams ratés sont les FN.

</div>

**La différence avec la précision :** le haut est le même (TP), seul le bas change. La précision regarde tous les « oui » du modèle. Le rappel regarde tous les vrais cas.

## 7. L'exactitude (accuracy) : la note globale

<div class="repere picture" markdown="1">

**Image :** la note d'un quiz, c'est-à-dire les bonnes réponses divisées par toutes les questions.

</div>

**Formule :** Exactitude = (TP + TN) / (TP + TN + FP + FN)

- **En haut (TP + TN) :** toutes les bonnes réponses, les « oui » justes et les « non » justes.
- **En bas :** tous les cas, donc les 4 cases de la matrice.

<div class="repere example" markdown="1">

**Exemple :** TP = 40, TN = 45, FP = 10, FN = 5.

1. Bonnes réponses : 40 + 45 = 85
2. Tous les cas : 40 + 45 + 10 + 5 = 100
3. Exactitude = 85 / 100 = **85 %**

</div>

<div class="repere trap" markdown="1">

**Piège :** avec 95 emails normaux et 5 spams, un filtre qui dit toujours « normal » obtient 95 % d'exactitude, mais il ne trouve aucun spam. Son rappel est de 0 / 5 = 0 %. Quand un cas est beaucoup plus fréquent que l'autre, l'exactitude seule est trompeuse.

</div>

## 8. Le F1-score : une seule note pour la précision et le rappel

<div class="repere picture" markdown="1">

**Image :** une moyenne sévère. Si l'une des deux notes est très basse, le F1 chute.

</div>

| Modèle | Précision | Rappel | Moyenne normale | F1 |
|---|---|---|---|---|
| A | 100 % | 10 % | 55 % | environ 18 % |
| B | 60 % | 60 % | 60 % | 60 % |

Le modèle A ne trouve que 10 % des vrais cas. La moyenne normale (55 %) cache ce problème, mais le F1 (environ 18 %) le montre. Le modèle B est plus équilibré, donc son F1 est bien meilleur.

**Formule :** F1 = 2 x P x R / (P + R), avec P = précision et R = rappel. On multiplie en haut, on additionne en bas.

<div class="repere example" markdown="1">

**Exemple** avec P = 0,75 et R = 0,50 :

1. En haut : 2 x 0,75 x 0,50 = 0,75
2. En bas : 0,75 + 0,50 = 1,25
3. F1 = 0,75 / 1,25 = 0,60 = **60 %**

</div>

<div class="repere check" markdown="1">

**Vérification :** le F1 est toujours entre P et R. Ici, 60 % est bien entre 50 % et 75 %. Si P = R, le F1 a la même valeur.

</div>

## 9. Exercices

Essaie d'abord sur papier, puis ouvre la réponse.

### Exercice 1 : MAE et RMSE

Trois prédictions ont des erreurs de 1, 5 et 7. Calcule la MAE et la RMSE.

<details markdown="1"><summary>Afficher la réponse</summary>

**MAE :**

1. Additionner les erreurs : 1 + 5 + 7 = 13
2. Diviser par 3 : 13 / 3 = **environ 4,33**

**RMSE :**

1. Mettre au carré : 1, 25 et 49
2. Faire la moyenne : (1 + 25 + 49) / 3 = 75 / 3 = 25
3. Prendre la racine carrée de 25 : **5**

La RMSE (5) est plus grande que la MAE (4,33), donc le résultat est cohérent.

</details>

### Exercice 2 : nommer le cas

a. Une banque cherche les fraudes. Un voleur utilise une carte et le système dit « tout est normal ». \\
b. Une personne en bonne santé reçoit un résultat de test « malade ». \\
c. Un spam va dans le dossier spam.

<details markdown="1"><summary>Afficher la réponse</summary>

- **a. FN :** le système a dit non (N), et il avait tort (F). La fraude est ratée.
- **b. FP :** le test a dit oui (P), et il avait tort (F). C'est une fausse alarme.
- **c. TP :** le filtre a dit oui (P), et il avait raison (T). Le spam est trouvé.

</details>

### Exercice 3 : test d'une maladie

1000 personnes sont testées : TP = 90, FN = 10, FP = 30, TN = 870. Calcule la précision, le rappel, le F1 et l'exactitude.

<details markdown="1"><summary>Afficher la réponse</summary>

- **Précision** = 90 / (90 + 30) = 90 / 120 = **75 %**
- **Rappel** = 90 / (90 + 10) = 90 / 100 = **90 %**
- **F1** = (2 x 0,75 x 0,90) / (0,75 + 0,90) = 1,35 / 1,65 = **environ 82 %**
- **Exactitude** = (90 + 870) / 1000 = 960 / 1000 = **96 %**

**Conclusion :** le test trouve 90 des 100 personnes malades, mais 1 alarme sur 4 est fausse (30 sur 120).

</details>

### Exercice 4 : ce filtre est-il bon ?

Un filtre anti-spam est testé sur 100 emails : TP = 6, FN = 14, FP = 4, TN = 76.

<details markdown="1"><summary>Afficher la réponse</summary>

- **Précision** = 6 / (6 + 4) = 6 / 10 = **60 %**
- **Rappel** = 6 / (6 + 14) = 6 / 20 = **30 %**
- **F1** = (2 x 0,60 x 0,30) / (0,60 + 0,30) = 0,36 / 0,90 = **40 %**
- **Exactitude** = (6 + 76) / 100 = 82 / 100 = **82 %**

**Conclusion :** non, il n'est pas bon, car il rate 14 spams sur 20. Les 82 % sont trompeurs, parce que la plupart des emails sont normaux.

</details>

<div class="repere remember" markdown="1">

## 10. À retenir

| Mesure | En haut | En bas | Ce qu'elle regarde |
|---|---|---|---|
| Précision | TP | TP + FP | les fausses alarmes |
| Rappel | TP | TP + FN | les cas ratés |
| Exactitude | TP + TN | les 4 cases | tout le monde |
| F1 | 2 x P x R | P + R | la précision et le rappel ensemble |

Pour prédire un **nombre**, utilise la MAE et la RMSE. Pour répondre par **oui ou non**, utilise la précision, le rappel, l'exactitude et le F1.

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: does my model work on data it has never seen?

## 1. Train and test sets

<div class="repere picture" markdown="1">

**Picture it:** you practise with exercises, then the exam gives you new questions. If the exam reused the same exercises, your grade would prove nothing.

</div>

- **Training set:** the data the model learns from (often 80%).
- **Test set:** data kept aside to grade the model (often 20%).

<div class="repere example" markdown="1">

**Example:** with 1000 emails, the model learns from 800 and is graded on the other 200.

</div>

## 2. Overfitting

<div class="repere picture" markdown="1">

**Picture it:** a student memorises the answers without understanding. Perfect on the known exercises, lost on a new question.

</div>

| Model | Score on training data | Score on test data | Conclusion |
|---|---|---|---|
| A | 99% | 70% | Overfitting |
| B | 88% | 86% | Learned the general rule |

**Consequence:** an overfitted model is unreliable on new data.

<div class="repere trap" markdown="1">

**Trap:** a very high score on training data is not proof of a good model. Always look at the test score.

</div>

## 3. MAE and RMSE: errors when predicting a number

<div class="repere example" markdown="1">

**Example:** a model predicts the price of two houses.

| House | True | Predicted | Error |
|---|---|---|---|
| 1 | 10 | 11 | 1 |
| 2 | 20 | 13 | 7 |

</div>

**MAE**, the simple average of the errors (ignore the minus signs):

- (1 + 7) / 2 = **4**

**RMSE**, in 3 steps:

1. Square each error: 1 x 1 = 1 and 7 x 7 = 49
2. Take the average: (1 + 49) / 2 = 25
3. Take the square root: **5**

**Why two measures?** MAE treats all errors the same way. RMSE makes large errors stand out. For a medicine dose, a large error is dangerous, so use RMSE.

<div class="repere trap" markdown="1">

**Trap:** 7 squared is 7 x 7 = 49, not 7 x 2 = 14.

</div>

<div class="repere check" markdown="1">

**Check:** RMSE is never smaller than MAE.

</div>

## 4. Confusion matrix: the 4 possible cases

<div class="repere picture" markdown="1">

**Picture it:** a smoke detector.

| | It rings | It stays silent |
|---|---|---|
| **Fire** | TP: well done | FN: missed fire |
| **No fire** | FP: false alarm | TN: all good |

</div>

**How to name any case:**

1. What did the model say? Yes = Positive, no = Negative. This gives the second letter.
2. Was it right? Yes = True, no = False. This gives the first letter.

<div class="repere example" markdown="1">

**Example:** a spam filter.

| Email | Model says | Reality | Name |
|---|---|---|---|
| "You won 1 million!" | spam | spam | TP |
| "Your parcel is blocked, pay now" | normal | spam | FN |
| Message from my mother | normal | normal | TN |
| Message from my teacher | spam | normal | FP |

</div>

<div class="repere trap" markdown="1">

**Trap:** "positive" does not mean "good". It means "what we are looking for": spam, disease, fraud, fire.

</div>

## 5. Precision: the model's point of view

**Question:** when it says yes, is it right?

<div class="repere picture" markdown="1">

**Picture it:** the spam folder holds 10 emails. 8 are real spam and 2 are normal. Precision = 8 / 10 = 80%.

</div>

**Formula:** Precision = TP / (TP + FP)

**When it matters most:** when false alarms are costly, for example an important email lost in the spam folder.

## 6. Recall: reality's point of view

**Question:** did it find all the real cases?

<div class="repere picture" markdown="1">

**Picture it:** I lost 6 keys and found 3. Recall = 3 / 6 = 50%.

</div>

**Formula:** Recall = TP / (TP + FN), which means found / (found + missed)

**When it matters most:** when missing a case is serious, for example a sick patient who is not detected.

<div class="repere trap" markdown="1">

**Trap:** do not use TN here. A normal email is not a spam, so it has no place among the real spams. The missed spams are the FN.

</div>

## 7. Accuracy: the overall grade

<div class="repere picture" markdown="1">

**Picture it:** a quiz grade, right answers divided by all questions.

</div>

**Formula:** Accuracy = (TP + TN) / (TP + TN + FP + FN)

<div class="repere example" markdown="1">

**Example:** TP = 40, TN = 45, FP = 10, FN = 5. Accuracy = 85 / 100 = 85%.

</div>

<div class="repere trap" markdown="1">

**Trap:** with 95 normal emails and 5 spams, a filter that always says "normal" gets 95% accuracy but finds no spam at all. Its recall is 0%.

</div>

## 8. F1-score: one grade for precision and recall

<div class="repere picture" markdown="1">

**Picture it:** a strict average. If one of the two grades is very low, F1 drops.

</div>

| Model | Precision | Recall | Normal average | F1 |
|---|---|---|---|---|
| A | 100% | 10% | 55% | about 18% |
| B | 60% | 60% | 60% | 60% |

**Formula:** F1 = 2 x P x R / (P + R). Multiply on top, add at the bottom.

<div class="repere example" markdown="1">

**Example** with P = 0.75 and R = 0.50:

1. Top: 2 x 0.75 x 0.50 = 0.75
2. Bottom: 0.75 + 0.50 = 1.25
3. F1 = 0.75 / 1.25 = 0.60 = **60%**

</div>

<div class="repere check" markdown="1">

**Check:** F1 is always between P and R. If P = R, F1 has the same value.

</div>

## 9. Practice

### Exercise 1: MAE and RMSE

Three predictions have errors of 1, 5 and 7. Find MAE and RMSE.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- MAE = (1 + 5 + 7) / 3 = 13 / 3 = about 4.33
- RMSE = square root of (1 + 25 + 49) / 3 = square root of 25 = 5

</details>

### Exercise 2: name the case

a. A bank looks for fraud. A thief uses a card and the system says "all normal". \\
b. A healthy person gets a "sick" test result. \\
c. A spam goes to the spam folder.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- a. FN: it said no, and it was wrong.
- b. FP: it said yes, and it was wrong.
- c. TP: it said yes, and it was right.

</details>

### Exercise 3: disease test

1000 people are tested: TP = 90, FN = 10, FP = 30, TN = 870.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- Precision = 90 / 120 = 75%
- Recall = 90 / 100 = 90%
- F1 = 1.35 / 1.65 = about 82%
- Accuracy = 960 / 1000 = 96%
- The test finds 90 of the 100 sick people, but 1 alarm out of 4 is false.

</details>

### Exercise 4: is this filter good?

A spam filter is tested on 100 emails: TP = 6, FN = 14, FP = 4, TN = 76.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- Precision = 6 / 10 = 60%
- Recall = 6 / 20 = 30%
- F1 = 0.36 / 0.90 = 40%
- Accuracy = 82 / 100 = 82%
- No: it misses 14 spams out of 20. The 82% is misleading because most emails are normal.

</details>

<div class="repere remember" markdown="1">

## 10. Remember

| Metric | Top | Bottom | Looks at |
|---|---|---|---|
| Precision | TP | TP + FP | false alarms |
| Recall | TP | TP + FN | missed cases |
| Accuracy | TP + TN | all 4 boxes | everyone |
| F1 | 2 x P x R | P + R | precision and recall together |

</div>

</div>
