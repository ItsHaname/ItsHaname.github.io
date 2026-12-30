---
layout: sujet
nav: fssm
sujet: classification
title: "Classification"
permalink: /fssm/ai/classification/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Même fonctionnement que evaluation.md : blocs « repere », réponses dans <details>, une partie par langue.
---
<div data-l="fr" lang="fr" markdown="1">

La question : dans quelle catégorie ranger une nouvelle donnée ?

## 1. Le contexte

J'ai un dataset d'emails déjà étiquetés.

| Email | Nombre de liens | Contient « gagnez » | Classe |
|---|---|---|---|
| 1 | 9 | oui | spam |
| 2 | 0 | non | normal |
| 3 | 7 | oui | spam |

La machine étudie ces exemples. Quand un nouvel email arrive, elle répond : spam ou normal.

- **Classification** = prédire une **catégorie** (une classe).
- Elle est **supervisée** : on apprend avec des exemples dont on connaît la réponse.

| | Je prédis | Exemple | Réponses connues ? |
|---|---|---|---|
| Classification | une catégorie | spam ou normal | Oui |
| Régression | un nombre | un prix | Oui |
| Clustering | rien, je forme des groupes | groupes de clients | Non |

## 2. Binaire ou multiclasse ?

- **Binaire** : 2 classes. Exemple : malade ou sain.
- **Multiclasse** : 3 classes ou plus. Exemple : chat, chien ou oiseau.

<div class="repere trap" markdown="1">

**Piège :** « réussi ou échoué » est une classification. « La note sur 20 » est une régression.

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** Classification = Catégorie.

</div>

## 3. La régression logistique

<div class="repere picture" markdown="1">

**Image :** la météo ne dit pas « il va pleuvoir », elle dit « 80 % de pluie ». Ensuite, je décide si je prends mon parapluie.

</div>

**Le chemin :** information, puis score z, puis probabilité, puis décision.

1. Score : z = w × x + b. L'exercice donne w et b.
2. Probabilité : P = 1 / (1 + e⁻ᶻ). C'est la fonction **sigmoïde**. Elle ramène tout entre 0 et 1.
3. Décision : 0,5 ou plus, oui. Moins de 0,5, non. Cette limite s'appelle le **seuil**.

<div class="repere example" markdown="1">

**Exemple :** un étudiant réussit-il, avec z = 1,5 × heures − 4 ?

| Étudiant | Heures | z | Probabilité | Décision |
|---|---|---|---|---|
| A | 1 | −2,5 | 0,08 | échec |
| B | 2 | −1 | 0,27 | échec |
| C | 3 | 0,5 | 0,62 | réussite |
| D | 4 | 2 | 0,88 | réussite |

</div>

<div class="repere check" markdown="1">

**Vérifier :** avec le seuil 0,5, le signe de z suffit. z positif donne oui, z négatif donne non.

</div>

<div class="repere trap" markdown="1">

**Piège :** malgré son nom, la régression logistique fait de la classification.

</div>

<div class="repere trap" markdown="1">

**Piège :** le score z n'est pas le z-score. Le z-score sert à normaliser : (valeur − moyenne) / écart-type.

</div>

## 4. L'arbre de décision

<div class="repere picture" markdown="1">

**Image :** un médecin pose des questions, une par une, jusqu'au diagnostic.

</div>

<figure style="margin:16px 0 0">
<svg viewBox="0 0 360 330" role="img" aria-labelledby="arbre-fr-titre arbre-fr-desc" style="display:block;width:100%;max-width:480px;height:auto;font-size:15px;text-anchor:middle;fill:var(--encre)">
<title id="arbre-fr-titre">Arbre de décision : réussit ou échoue</title>
<desc id="arbre-fr-desc">Première question : a-t-il révisé 2 heures ou plus ? Si non : échoue. Si oui, deuxième question : est-il présent en cours ? Si oui : réussit. Si non : échoue.</desc>
<path d="M180 56 110 128M180 56 296 128M110 184 56 272M110 184 180 272" style="fill:none;stroke:var(--encre);stroke-width:1.7"/>
<rect x="80" y="2" width="200" height="56" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="180" y="26" style="font-weight:600">A-t-il révisé</text><text x="180" y="46" style="font-weight:600">2 heures ou plus ?</text>
<rect x="125" y="83" width="40" height="21" style="fill:var(--papier)"/><text x="145" y="98" style="font-weight:500">oui</text><rect x="218" y="83" width="40" height="21" style="fill:var(--papier)"/><text x="238" y="98" style="font-weight:500">non</text>
<rect x="38" y="128" width="144" height="56" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="110" y="152" style="font-weight:600">Est-il présent</text><text x="110" y="172" style="font-weight:600">en cours ?</text>
<rect x="242" y="128" width="108" height="42" rx="8" style="fill:var(--rose-clair);stroke:var(--encre);stroke-width:1.5"/><text x="296" y="154" style="font-weight:600">ÉCHOUE</text>
<rect x="63" y="219" width="40" height="21" style="fill:var(--papier)"/><text x="83" y="234" style="font-weight:500">oui</text><rect x="125" y="219" width="40" height="21" style="fill:var(--papier)"/><text x="145" y="234" style="font-weight:500">non</text>
<rect x="2" y="272" width="108" height="42" rx="8" style="fill:var(--carte);stroke:var(--encre);stroke-width:1.5"/><text x="56" y="298" style="font-weight:600">RÉUSSIT</text>
<rect x="126" y="272" width="108" height="42" rx="8" style="fill:var(--rose-clair);stroke:var(--encre);stroke-width:1.5"/><text x="180" y="298" style="font-weight:600">ÉCHOUE</text>
</svg>
</figure>

- **Racine** : la première question, tout en haut.
- **Nœud** : une question.
- **Branche** : une réponse.
- **Feuille** : la réponse finale.

<div class="repere example" markdown="1">

**Exemple :** Ali a révisé 5 heures et il est présent. Oui, puis oui : Ali réussit.

</div>

## 5. Le Gini : la note de désordre

<div class="repere picture" markdown="1">

**Image :** des boules rouges et bleues. Une boîte avec une seule couleur est bien rangée. Une boîte moitié-moitié est en désordre.

</div>

| Groupe | Gini | Sens |
|---|---|---|
| 10 réussites, 0 échec | 0 | Tous pareils, groupe pur |
| 8 réussites, 2 échecs | 0,32 | Un peu mélangé |
| 5 réussites, 5 échecs | 0,5 | Désordre maximum avec 2 classes |

**Formule :** Gini = 1 − (p₁² + p₂²), où p est la part de chaque classe.

<div class="repere example" markdown="1">

**Exemple :** 4 réussites et 1 échec.

1. Je compte : 4 et 1, sur 5.
2. Je divise : 4 / 5 = 0,8 et 1 / 5 = 0,2.
3. Je multiplie chaque part par elle-même : 0,64 et 0,04.
4. J'additionne, puis je fais 1 moins la somme : 1 − 0,68 = 0,32.

</div>

## 6. Le gain : choisir la meilleure question

<div class="repere picture" markdown="1">

**Image :** je range ma chambre. Le gain, c'est le désordre avant moins le désordre après.

</div>

**Formules :**

- Gini après = (n₁ / n) × Gini₁ + (n₂ / n) × Gini₂
- Gain = Gini avant − Gini après

<div class="repere example" markdown="1">

**Exemple :** 8 élèves, 4 réussites et 4 échecs. Gini avant = 0,5. Question : « A-t-il révisé 2 heures ou plus ? »

1. Oui : 4 réussites, 1 échec. Gini = 0,32.
2. Non : 0 réussite, 3 échecs. Gini = 0.
3. Gini après = (5 / 8) × 0,32 + (3 / 8) × 0 = 0,20.
4. Gain = 0,5 − 0,20 = 0,30.

Une autre question, « Est-il présent ? », donne un gain de 0,125. L'arbre choisit donc la révision.

</div>

<div class="repere trap" markdown="1">

**Piège :** on veut le plus petit Gini, mais le plus grand gain.

</div>

## 7. L'entropie : une autre note de désordre

**Formule :** Entropie = − (p₁ log₂ p₁ + p₂ log₂ p₂)

| Étape | Gini | Entropie |
|---|---|---|
| 1 | Je calcule les parts | Pareil |
| 2 | part × part | part × log₂(part) |
| 3 | J'additionne | J'additionne |
| 4 | 1 moins la somme | Je change le signe |

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** log₂(1) = 0, log₂(0,5) = −1, log₂(0,25) = −2.

</div>

<div class="repere example" markdown="1">

**Exemple :** moitié-moitié. 0,5 × (−1) = −0,5, deux fois. Somme = −1. Entropie = 1.

</div>

- Groupe pur : entropie 0.
- Moitié-moitié avec 2 classes : entropie 1, alors que le Gini vaut 0,5.
- Gain d'information = entropie avant − entropie après.

<div class="repere trap" markdown="1">

**Piège :** l'entropie n'est pas le log du Gini. Le log s'applique sur les parts.

</div>

## 8. Random Forest

<div class="repere picture" markdown="1">

**Image :** un restaurant est-il bon ? Je demande à 5 amis au lieu d'un seul, et je suis la majorité.

</div>

- **Définition** : une **méthode d'ensemble** qui réunit plusieurs arbres de décision.
- **Classification** : les arbres votent. **Régression** : on fait la moyenne.
- **Random** : chaque arbre reçoit des lignes et des colonnes choisies au hasard.
- **Avantages** : plus stable, moins de surapprentissage qu'un seul arbre.
- **Inconvénients** : plus lent, plus difficile à expliquer.

<div class="repere example" markdown="1">

**Exemple :** spam, spam, normal. La forêt répond spam, par 2 votes contre 1.

</div>

<div class="repere trap" markdown="1">

**Piège :** on ne garde pas le meilleur arbre. Tous les arbres votent.

</div>

## 9. Exercices

### Exercice 1 : régression logistique

Avec z = 1,5 × heures − 4, un étudiant révise 6 heures. Réussit-il ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** z = 9 − 4 = 5. z est positif, donc il réussit.

</details>

### Exercice 2 : Gini

Un groupe contient 3 réussites et 2 échecs. Calcule le Gini.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** parts 0,6 et 0,4. Carrés 0,36 et 0,16. Gini = 1 − 0,52 = 0,48.

</details>

### Exercice 3 : gain

10 élèves, 5 réussites et 5 échecs. Une question donne deux groupes de 5, avec un Gini de 0,32 chacun. Calcule le gain.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** Gini après = 0,5 × 0,32 + 0,5 × 0,32 = 0,32. Gain = 0,5 − 0,32 = 0,18.

</details>

### Exercice 4 : Random Forest

a. 5 arbres répondent : chat, chien, chat, chat, chien. \\
b. 3 arbres prédisent un prix : 100, 120 et 110.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :**

- a. Chat, par 3 votes contre 2.
- b. La moyenne : 330 / 3 = 110.

</details>

<div class="repere remember" markdown="1">

## 10. À retenir

| Formule | À quoi elle sert |
|---|---|
| z = w × x + b | Calculer le score |
| P = 1 / (1 + e⁻ᶻ) | Transformer le score en probabilité |
| Gini = 1 − (p₁² + p₂²) | Mesurer le désordre |
| Entropie = − (p₁ log₂ p₁ + p₂ log₂ p₂) | Mesurer le désordre autrement |
| Gain = désordre avant − désordre après | Choisir la meilleure question |

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: which category does a new piece of data belong to?

## 1. The context

I have a dataset of emails that are already labelled.

| Email | Number of links | Contains "win" | Class |
|---|---|---|---|
| 1 | 9 | yes | spam |
| 2 | 0 | no | normal |
| 3 | 7 | yes | spam |

The machine studies these examples. When a new email arrives, it answers: spam or normal.

- **Classification** = predicting a **category** (a class).
- It is **supervised**: we learn from examples whose answer we know.

| | I predict | Example | Known answers? |
|---|---|---|---|
| Classification | a category | spam or normal | Yes |
| Regression | a number | a price | Yes |
| Clustering | nothing, I form groups | groups of customers | No |

## 2. Binary or multiclass?

- **Binary**: 2 classes. Example: sick or healthy.
- **Multiclass**: 3 classes or more. Example: cat, dog or bird.

<div class="repere trap" markdown="1">

**Trap:** "passed or failed" is a classification. "The grade out of 20" is a regression.

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** Classification = Category.

</div>

## 3. Logistic regression

<div class="repere picture" markdown="1">

**Picture it:** the weather forecast does not say "it will rain", it says "80% chance of rain". Then I decide whether to take my umbrella.

</div>

**The path:** information, then score z, then probability, then decision.

1. Score: z = w × x + b. The exercise gives w and b.
2. Probability: P = 1 / (1 + e⁻ᶻ). This is the **sigmoid** function. It brings everything between 0 and 1.
3. Decision: 0.5 or more, yes. Less than 0.5, no. This limit is called the **threshold**.

<div class="repere example" markdown="1">

**Example:** does a student pass, with z = 1.5 × hours − 4?

| Student | Hours | z | Probability | Decision |
|---|---|---|---|---|
| A | 1 | −2.5 | 0.08 | fail |
| B | 2 | −1 | 0.27 | fail |
| C | 3 | 0.5 | 0.62 | pass |
| D | 4 | 2 | 0.88 | pass |

</div>

<div class="repere check" markdown="1">

**Check:** with the threshold 0.5, the sign of z is enough. Positive z gives yes, negative z gives no.

</div>

<div class="repere trap" markdown="1">

**Trap:** despite its name, logistic regression does classification.

</div>

<div class="repere trap" markdown="1">

**Trap:** the score z is not the z-score. The z-score is used to normalise: (value − mean) / standard deviation.

</div>

## 4. The decision tree

<div class="repere picture" markdown="1">

**Picture it:** a doctor asks questions, one by one, until the diagnosis.

</div>

<figure style="margin:16px 0 0">
<svg viewBox="0 0 360 330" role="img" aria-labelledby="arbre-en-titre arbre-en-desc" style="display:block;width:100%;max-width:480px;height:auto;font-size:15px;text-anchor:middle;fill:var(--encre)">
<title id="arbre-en-titre">Decision tree: passes or fails</title>
<desc id="arbre-en-desc">First question: did they study for 2 hours or more? If no: fails. If yes, second question: do they attend class? If yes: passes. If no: fails.</desc>
<path d="M180 56 110 128M180 56 296 128M110 184 56 272M110 184 180 272" style="fill:none;stroke:var(--encre);stroke-width:1.7"/>
<rect x="80" y="2" width="200" height="56" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="180" y="26" style="font-weight:600">Did they study for</text><text x="180" y="46" style="font-weight:600">2 hours or more?</text>
<rect x="125" y="83" width="40" height="21" style="fill:var(--papier)"/><text x="145" y="98" style="font-weight:500">yes</text><rect x="218" y="83" width="40" height="21" style="fill:var(--papier)"/><text x="238" y="98" style="font-weight:500">no</text>
<rect x="38" y="128" width="144" height="56" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="110" y="152" style="font-weight:600">Do they</text><text x="110" y="172" style="font-weight:600">attend class?</text>
<rect x="242" y="128" width="108" height="42" rx="8" style="fill:var(--rose-clair);stroke:var(--encre);stroke-width:1.5"/><text x="296" y="154" style="font-weight:600">FAILS</text>
<rect x="63" y="219" width="40" height="21" style="fill:var(--papier)"/><text x="83" y="234" style="font-weight:500">yes</text><rect x="125" y="219" width="40" height="21" style="fill:var(--papier)"/><text x="145" y="234" style="font-weight:500">no</text>
<rect x="2" y="272" width="108" height="42" rx="8" style="fill:var(--carte);stroke:var(--encre);stroke-width:1.5"/><text x="56" y="298" style="font-weight:600">PASSES</text>
<rect x="126" y="272" width="108" height="42" rx="8" style="fill:var(--rose-clair);stroke:var(--encre);stroke-width:1.5"/><text x="180" y="298" style="font-weight:600">FAILS</text>
</svg>
</figure>

- **Root**: the first question, at the very top.
- **Node**: a question.
- **Branch**: an answer.
- **Leaf**: the final answer.

<div class="repere example" markdown="1">

**Example:** Ali studied for 5 hours and attends class. Yes, then yes: Ali passes.

</div>

## 5. Gini: the disorder score

<div class="repere picture" markdown="1">

**Picture it:** red and blue balls. A box with a single colour is tidy. A half-and-half box is in disorder.

</div>

| Group | Gini | Meaning |
|---|---|---|
| 10 passes, 0 fails | 0 | All the same, pure group |
| 8 passes, 2 fails | 0.32 | Slightly mixed |
| 5 passes, 5 fails | 0.5 | Maximum disorder with 2 classes |

**Formula:** Gini = 1 − (p₁² + p₂²), where p is the share of each class.

<div class="repere example" markdown="1">

**Example:** 4 passes and 1 fail.

1. I count: 4 and 1, out of 5.
2. I divide: 4 / 5 = 0.8 and 1 / 5 = 0.2.
3. I multiply each share by itself: 0.64 and 0.04.
4. I add them up, then I do 1 minus the sum: 1 − 0.68 = 0.32.

</div>

## 6. Gain: choosing the best question

<div class="repere picture" markdown="1">

**Picture it:** I tidy my room. The gain is the disorder before minus the disorder after.

</div>

**Formulas:**

- Gini after = (n₁ / n) × Gini₁ + (n₂ / n) × Gini₂
- Gain = Gini before − Gini after

<div class="repere example" markdown="1">

**Example:** 8 students, 4 passes and 4 fails. Gini before = 0.5. Question: "Did they study for 2 hours or more?"

1. Yes: 4 passes, 1 fail. Gini = 0.32.
2. No: 0 passes, 3 fails. Gini = 0.
3. Gini after = (5 / 8) × 0.32 + (3 / 8) × 0 = 0.20.
4. Gain = 0.5 − 0.20 = 0.30.

Another question, "Do they attend class?", gives a gain of 0.125. So the tree chooses the study question.

</div>

<div class="repere trap" markdown="1">

**Trap:** we want the smallest Gini, but the largest gain.

</div>

## 7. Entropy: another disorder score

**Formula:** Entropy = − (p₁ log₂ p₁ + p₂ log₂ p₂)

| Step | Gini | Entropy |
|---|---|---|
| 1 | I calculate the shares | Same |
| 2 | share × share | share × log₂(share) |
| 3 | I add them up | I add them up |
| 4 | 1 minus the sum | I change the sign |

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** log₂(1) = 0, log₂(0.5) = −1, log₂(0.25) = −2.

</div>

<div class="repere example" markdown="1">

**Example:** half-and-half. 0.5 × (−1) = −0.5, twice. Sum = −1. Entropy = 1.

</div>

- Pure group: entropy 0.
- Half-and-half with 2 classes: entropy 1, while the Gini is 0.5.
- Information gain = entropy before − entropy after.

<div class="repere trap" markdown="1">

**Trap:** entropy is not the log of the Gini. The log applies to the shares.

</div>

## 8. Random Forest

<div class="repere picture" markdown="1">

**Picture it:** is a restaurant good? I ask 5 friends instead of just one, and I follow the majority.

</div>

- **Definition**: an **ensemble method** that brings together several decision trees.
- **Classification**: the trees vote. **Regression**: we take the average.
- **Random**: each tree receives rows and columns chosen at random.
- **Advantages**: more stable, less overfitting than a single tree.
- **Drawbacks**: slower, harder to explain.

<div class="repere example" markdown="1">

**Example:** spam, spam, normal. The forest answers spam, by 2 votes to 1.

</div>

<div class="repere trap" markdown="1">

**Trap:** we do not keep the best tree. All the trees vote.

</div>

## 9. Practice

### Exercise 1: logistic regression

With z = 1.5 × hours − 4, a student studies for 6 hours. Do they pass?

<details markdown="1"><summary>Show answer</summary>

**Answer:** z = 9 − 4 = 5. z is positive, so they pass.

</details>

### Exercise 2: Gini

A group contains 3 passes and 2 fails. Calculate the Gini.

<details markdown="1"><summary>Show answer</summary>

**Answer:** shares 0.6 and 0.4. Squares 0.36 and 0.16. Gini = 1 − 0.52 = 0.48.

</details>

### Exercise 3: gain

10 students, 5 passes and 5 fails. A question gives two groups of 5, with a Gini of 0.32 each. Calculate the gain.

<details markdown="1"><summary>Show answer</summary>

**Answer:** Gini after = 0.5 × 0.32 + 0.5 × 0.32 = 0.32. Gain = 0.5 − 0.32 = 0.18.

</details>

### Exercise 4: Random Forest

a. 5 trees answer: cat, dog, cat, cat, dog. \\
b. 3 trees predict a price: 100, 120 and 110.

<details markdown="1"><summary>Show answer</summary>

**Answer:**

- a. Cat, by 3 votes to 2.
- b. The average: 330 / 3 = 110.

</details>

<div class="repere remember" markdown="1">

## 10. Remember

| Formula | What it is for |
|---|---|
| z = w × x + b | Calculating the score |
| P = 1 / (1 + e⁻ᶻ) | Turning the score into a probability |
| Gini = 1 − (p₁² + p₂²) | Measuring the disorder |
| Entropy = − (p₁ log₂ p₁ + p₂ log₂ p₂) | Measuring the disorder another way |
| Gain = disorder before − disorder after | Choosing the best question |

</div>

</div>
