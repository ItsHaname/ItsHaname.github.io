---
layout: sujet
nav: fssm
sujet: evaluation
title: "Évaluation des modèles"
permalink: /fssm/ai/evaluation/
# Notes en Markdown sous la ligne « --- ». Tant que c'est vide, la page affiche « Notes à venir ».
# Bloc : <div class="repere picture" markdown="1"> … </div>  (picture, example, trap, check ou remember)
# Réponse cachée : <details markdown="1"><summary>Show answer</summary> … </details>
---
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
