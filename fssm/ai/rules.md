---
layout: sujet
nav: fssm
sujet: rules
title: "Règles d'association et motifs fréquents"
permalink: /fssm/ai/rules/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Même fonctionnement que evaluation.md : blocs « repere », réponses dans <details>, une partie par langue.
---
<div data-l="fr" lang="fr" markdown="1">

La question : quels éléments apparaissent souvent ensemble ?

## 1. Le principe

Une règle s'écrit **A → B** : « si A est présent, alors B l'est souvent aussi ».

- **Transaction** : une ligne de données, par exemple un ticket de caisse.
- **Itemset** : un ensemble d'éléments, par exemple {Café, Sucre}.
- **A** est l'antécédent (la condition), **B** est le conséquent (le résultat).
- La méthode est **descriptive et non supervisée**.

## 2. Les 4 mesures

<div class="repere example" markdown="1">

**Exemple :** 10 tickets. Café dans 5, Sucre dans 6, les deux ensemble dans 4. Règle Café → Sucre.

| Mesure | Question | Formule | Calcul |
|---|---|---|---|
| Support | La règle est-elle fréquente ? | nombre(A et B) / total | 4 / 10 = 0,4 |
| Confiance | La règle est-elle fiable ? | support(A et B) / support(A) | 0,4 / 0,5 = 0,8 |
| Lift | B est-il plus fréquent avec A ? | confiance / support(B) | 0,8 / 0,6 = environ 1,33 |
| Conviction | La règle se trompe-t-elle rarement ? | (1 − support(B)) / (1 − confiance) | 0,4 / 0,2 = 2 |

</div>

- Confiance de 0,8 : 80 % des tickets qui contiennent Café contiennent aussi Sucre.
- Lift de 1,33 : Sucre est 1,33 fois plus fréquent quand il y a Café.
- Conviction de 2 : sans lien entre les deux, la règle échouerait 2 fois plus souvent.

<div class="repere trap" markdown="1">

**Piège :** la confiance divise par A. Le lift divise ensuite par B.

</div>

## 3. Lire le lift et la conviction

| Valeur | Lift | Conviction |
|---|---|---|
| < 1 | A et B s'évitent | Mauvaise règle |
| = 1 | Indépendants | Indépendants |
| > 1 | A favorise B | Règle fiable, plus c'est grand mieux c'est |
| Infinie | Impossible | Confiance de 100 % |

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** le lift est symétrique, A → B et B → A ont le même. La confiance et la conviction dépendent du sens. La conviction mesure l'asymétrie et la force de l'implication.

</div>

## 4. Apriori

**But :** trouver tous les itemsets fréquents, ceux qui atteignent le **support minimum**.

**L'idée fondamentale (antimonotonie) :** tout sous-ensemble d'un itemset fréquent est aussi fréquent. Donc si un élément est rare, toutes les combinaisons qui le contiennent sont rares, et on les élimine sans les compter.

<div class="repere example" markdown="1">

**Exemple :** 5 tickets, support minimum = 3.

| Ticket | Produits |
|---|---|
| 1 | Lait, Pain, Beurre |
| 2 | Pain, Lait |
| 3 | Beurre, Pain |
| 4 | Jus, Lait, Pain |
| 5 | Pain, Beurre, Lait |

1. Éléments seuls : Pain 5, Lait 4, Beurre 3, Jus 1. Jus est éliminé.
2. Paires : {Pain, Lait} 4, {Pain, Beurre} 3, {Lait, Beurre} 2. La dernière est éliminée.
3. Groupe de trois : {Pain, Lait, Beurre} contient {Lait, Beurre}, qui est rare. Il est éliminé sans compter.

Résultat : {Pain, Lait} et {Pain, Beurre}.

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**À retenir :** compter, éliminer, combiner, recommencer.

</div>

<div class="repere trap" markdown="1">

**Piège :** si A et B sont fréquents séparément, {A, B} ne l'est pas forcément.

</div>

## 5. FP-Growth

**But :** le même qu'Apriori, mais sans générer de candidats.

1. Compter chaque produit (1re lecture de la base).
2. Éliminer ceux sous le support minimum.
3. Trier chaque ticket par **support décroissant** : Pain, Lait, Beurre.
4. Construire le **FP-Tree** (2e lecture). Le produit est déjà là : j'ajoute 1. Il n'est pas là : je crée une branche à 1.
5. Lire l'arbre de bas en haut pour trouver les itemsets.

<div class="repere example" markdown="1">

**Exemple :** l'arbre des 5 tickets.

<figure style="margin:16px 0 0">
<svg viewBox="0 0 300 308" role="img" aria-labelledby="arbre-fr-titre arbre-fr-desc" style="display:block;width:100%;max-width:400px;height:auto;font-size:16px;font-weight:600;text-anchor:middle;fill:var(--encre)">
<title id="arbre-fr-titre">FP-Tree des 5 tickets</title>
<desc id="arbre-fr-desc">Sous la racine : Pain, 5. Pain a deux branches. Première branche : Lait, 4, puis en dessous Beurre, 2. Deuxième branche : Beurre, 1.</desc>
<path d="M150 44V90M150 132 72 178M150 132 228 178M72 220V264" style="fill:none;stroke:var(--encre);stroke-width:1.7"/>
<rect x="94" y="2" width="112" height="42" rx="8" style="fill:var(--carte);stroke:var(--encre);stroke-width:1.5"/><text x="150" y="28">racine</text>
<rect x="94" y="90" width="112" height="42" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="150" y="116">Pain:5</text>
<rect x="16" y="178" width="112" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="72" y="204">Lait:4</text>
<rect x="172" y="178" width="112" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="228" y="204">Beurre:1</text>
<rect x="16" y="264" width="112" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="72" y="290">Beurre:2</text>
</svg>
</figure>

</div>

<div class="repere check" markdown="1">

**Vérifier :** Beurre = 2 + 1 = 3, comme dans le comptage.

</div>

Au-dessus de Beurre, je trouve Pain 3 fois et Lait 2 fois. Donc {Pain, Beurre} est fréquent, mais pas {Lait, Beurre}. C'est le même résultat qu'Apriori.

## 6. Apriori ou FP-Growth ?

| | Apriori | FP-Growth |
|---|---|---|
| Candidats | Il en génère | Aucun |
| Lectures de la base | Une par niveau | 2 seulement |
| Structure | Listes | FP-Tree |
| Vitesse | Lent sur de grandes bases | Plus rapide |
| Limite | Beaucoup de candidats | L'arbre peut prendre beaucoup de mémoire |
| Résultat | Les mêmes itemsets | Les mêmes itemsets |

## 7. Exercices

### Exercice 1 : les mesures

100 tickets : A dans 50, B dans 40, les deux dans 30. Calcule support, confiance et lift de A → B.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** support = 0,3. Confiance = 0,3 / 0,5 = 0,6. Lift = 0,6 / 0,4 = 1,5 : A favorise B.

</details>

### Exercice 2 : lift et conviction

support(B) = 0,5 et confiance(A → B) = 0,9.

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** lift = 0,9 / 0,5 = 1,8. Conviction = 0,5 / 0,1 = 5.

</details>

### Exercice 3 : Apriori

Support minimum = 3, avec A = 5, B = 4, C = 2, D = 3. Quelles paires faut-il tester ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** C est éliminé. Je teste AB, AD et BD.

</details>

### Exercice 4 : FP-Growth

Un 6e ticket contient Lait et Pain. Que devient l'arbre ?

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** je trie : Pain, Lait. Pain passe à 6, Lait passe à 5.

</details>

### Exercice 5 : mini-QCM

1. Confiance de Pain → Lait = 0,7 : A. 70 % des tickets ont du lait, B. 70 % des tickets avec Pain ont aussi Lait
2. Dans le FP-Tree, les items sont triés par : A. confiance, B. support décroissant

<details markdown="1"><summary>Voir la réponse</summary>

**Réponse :** 1B, 2B.

</details>

<div class="repere remember" markdown="1">

## 8. À retenir

- Support = fréquent. Confiance = fiable. Lift = comparé à 1. Conviction = peu d'échecs.
- Apriori : antimonotonie et candidats.
- FP-Growth : 2 lectures, un arbre, aucun candidat.

</div>

</div>

<div data-l="en" lang="en" markdown="1">

The question: which items often appear together?

## 1. The principle

A rule is written **A → B**: "if A is present, then B often is too".

- **Transaction**: a row of data, for example a till receipt.
- **Itemset**: a set of items, for example {Coffee, Sugar}.
- **A** is the antecedent (the condition), **B** is the consequent (the result).
- The method is **descriptive and unsupervised**.

## 2. The 4 measures

<div class="repere example" markdown="1">

**Example:** 10 receipts. Coffee in 5, Sugar in 6, both together in 4. Rule Coffee → Sugar.

| Measure | Question | Formula | Calculation |
|---|---|---|---|
| Support | Is the rule frequent? | count(A and B) / total | 4 / 10 = 0.4 |
| Confidence | Is the rule reliable? | support(A and B) / support(A) | 0.4 / 0.5 = 0.8 |
| Lift | Is B more frequent with A? | confidence / support(B) | 0.8 / 0.6 = about 1.33 |
| Conviction | Is the rule rarely wrong? | (1 − support(B)) / (1 − confidence) | 0.4 / 0.2 = 2 |

</div>

- Confidence of 0.8: 80% of the receipts that contain Coffee also contain Sugar.
- Lift of 1.33: Sugar is 1.33 times more frequent when there is Coffee.
- Conviction of 2: with no link between the two, the rule would fail 2 times more often.

<div class="repere trap" markdown="1">

**Trap:** confidence divides by A. Lift then divides by B.

</div>

## 3. Reading lift and conviction

| Value | Lift | Conviction |
|---|---|---|
| < 1 | A and B avoid each other | Bad rule |
| = 1 | Independent | Independent |
| > 1 | A favours B | Reliable rule, the larger the better |
| Infinite | Impossible | Confidence of 100% |

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** lift is symmetric, A → B and B → A have the same one. Confidence and conviction depend on the direction. Conviction measures the asymmetry and the strength of the implication.

</div>

## 4. Apriori

**Goal:** find all the frequent itemsets, those that reach the **minimum support**.

**The core idea (antimonotonicity):** every subset of a frequent itemset is also frequent. So if an item is rare, all the combinations that contain it are rare, and we eliminate them without counting them.

<div class="repere example" markdown="1">

**Example:** 5 receipts, minimum support = 3.

| Receipt | Products |
|---|---|
| 1 | Milk, Bread, Butter |
| 2 | Bread, Milk |
| 3 | Butter, Bread |
| 4 | Juice, Milk, Bread |
| 5 | Bread, Butter, Milk |

1. Single items: Bread 5, Milk 4, Butter 3, Juice 1. Juice is eliminated.
2. Pairs: {Bread, Milk} 4, {Bread, Butter} 3, {Milk, Butter} 2. The last one is eliminated.
3. Group of three: {Bread, Milk, Butter} contains {Milk, Butter}, which is rare. It is eliminated without counting.

Result: {Bread, Milk} and {Bread, Butter}.

</div>

<div class="repere remember" style="margin-top:16px" markdown="1">

**Remember:** count, eliminate, combine, start again.

</div>

<div class="repere trap" markdown="1">

**Trap:** if A and B are frequent separately, {A, B} is not necessarily frequent.

</div>

## 5. FP-Growth

**Goal:** the same as Apriori, but without generating candidates.

1. Count each product (1st read of the database).
2. Eliminate those below the minimum support.
3. Sort each receipt by **decreasing support**: Bread, Milk, Butter.
4. Build the **FP-Tree** (2nd read). The product is already there: I add 1. It is not there: I create a branch at 1.
5. Read the tree from bottom to top to find the itemsets.

<div class="repere example" markdown="1">

**Example:** the tree of the 5 receipts.

<figure style="margin:16px 0 0">
<svg viewBox="0 0 300 308" role="img" aria-labelledby="arbre-en-titre arbre-en-desc" style="display:block;width:100%;max-width:400px;height:auto;font-size:16px;font-weight:600;text-anchor:middle;fill:var(--encre)">
<title id="arbre-en-titre">FP-Tree of the 5 receipts</title>
<desc id="arbre-en-desc">Under the root: Bread, 5. Bread has two branches. First branch: Milk, 4, then below it Butter, 2. Second branch: Butter, 1.</desc>
<path d="M150 44V90M150 132 72 178M150 132 228 178M72 220V264" style="fill:none;stroke:var(--encre);stroke-width:1.7"/>
<rect x="94" y="2" width="112" height="42" rx="8" style="fill:var(--carte);stroke:var(--encre);stroke-width:1.5"/><text x="150" y="28">root</text>
<rect x="94" y="90" width="112" height="42" rx="8" style="fill:var(--ciel);stroke:var(--encre);stroke-width:1.5"/><text x="150" y="116">Bread:5</text>
<rect x="16" y="178" width="112" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="72" y="204">Milk:4</text>
<rect x="172" y="178" width="112" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="228" y="204">Butter:1</text>
<rect x="16" y="264" width="112" height="42" rx="8" style="fill:var(--ciel-clair);stroke:var(--encre);stroke-width:1.5"/><text x="72" y="290">Butter:2</text>
</svg>
</figure>

</div>

<div class="repere check" markdown="1">

**Check:** Butter = 2 + 1 = 3, as in the count.

</div>

Above Butter, I find Bread 3 times and Milk 2 times. So {Bread, Butter} is frequent, but not {Milk, Butter}. It is the same result as Apriori.

## 6. Apriori or FP-Growth?

| | Apriori | FP-Growth |
|---|---|---|
| Candidates | It generates some | None |
| Reads of the database | One per level | Only 2 |
| Structure | Lists | FP-Tree |
| Speed | Slow on large databases | Faster |
| Limit | Many candidates | The tree can take a lot of memory |
| Result | The same itemsets | The same itemsets |

## 7. Practice

### Exercise 1: the measures

100 receipts: A in 50, B in 40, both in 30. Calculate the support, confidence and lift of A → B.

<details markdown="1"><summary>Show answer</summary>

**Answer:** support = 0.3. Confidence = 0.3 / 0.5 = 0.6. Lift = 0.6 / 0.4 = 1.5: A favours B.

</details>

### Exercise 2: lift and conviction

support(B) = 0.5 and confidence(A → B) = 0.9.

<details markdown="1"><summary>Show answer</summary>

**Answer:** lift = 0.9 / 0.5 = 1.8. Conviction = 0.5 / 0.1 = 5.

</details>

### Exercise 3: Apriori

Minimum support = 3, with A = 5, B = 4, C = 2, D = 3. Which pairs should be tested?

<details markdown="1"><summary>Show answer</summary>

**Answer:** C is eliminated. I test AB, AD and BD.

</details>

### Exercise 4: FP-Growth

A 6th receipt contains Milk and Bread. What does the tree become?

<details markdown="1"><summary>Show answer</summary>

**Answer:** I sort: Bread, Milk. Bread goes to 6, Milk goes to 5.

</details>

### Exercise 5: mini quiz

1. Confidence of Bread → Milk = 0.7: A. 70% of the receipts have milk, B. 70% of the receipts with Bread also have Milk
2. In the FP-Tree, the items are sorted by: A. confidence, B. decreasing support

<details markdown="1"><summary>Show answer</summary>

**Answer:** 1B, 2B.

</details>

<div class="repere remember" markdown="1">

## 8. Remember

- Support = frequent. Confidence = reliable. Lift = compared with 1. Conviction = few failures.
- Apriori: antimonotonicity and candidates.
- FP-Growth: 2 reads, one tree, no candidates.

</div>

</div>
