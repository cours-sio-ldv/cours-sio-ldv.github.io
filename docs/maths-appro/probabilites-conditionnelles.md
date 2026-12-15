# Probabilités conditionnelles et indépendance

Une probabilité mesure **les chances qu'un événement se produise**. Mais souvent, on possède **une information supplémentaire** : « sachant que la personne joue au tennis, quelle est la probabilité qu'elle fasse aussi de la natation ? ». Cette information **change** la probabilité. C'est ce qu'on appelle une **probabilité conditionnelle**.

En informatique, on s'en sert pour les filtres anti-spam (« sachant que le mail contient le mot *gratuit*, quelle est la probabilité que ce soit un spam ? »), les tests de fiabilité, les diagnostics de pannes, l'apprentissage automatique...

!!! tip "L'idée à retenir pour tout le chapitre"
    Connaître une information **réduit l'ensemble des possibilités**. « Sachant B » veut dire : **on se place uniquement dans le cas où B est réalisé**, et on regarde la part de ce cas où A se réalise aussi. Pour tout organiser, on utilise un **tableau** ou un **arbre pondéré**.

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 0 | Rappels : probabilité, événement contraire, réunion, intersection | Exercice 1 |
| 1 | Probabilités conditionnelles | Exercices 1, 2 et 3 |
| 2 | Arbres pondérés | Exercices 2 et 3 |
| 3 | Événements indépendants | Exercice 3 |
| 4 | Les probabilités en programmation | (dans le cours) |

---

## 0. Rappels

| Notion | Notation | Signification |
|---|---|---|
| Probabilité d'un événement | `p(A)` | un nombre **entre 0 et 1** |
| Événement contraire | `Ā` | « A ne se réalise **pas** » |
| Intersection | `A ∩ B` | « A **et** B se réalisent **tous les deux** » |
| Réunion | `A ∪ B` | « A **ou** B (ou les deux) se réalise » |

Quand tous les cas sont **équiprobables** :

```text
p(A) = nombre de cas favorables à A / nombre de cas possibles
```

Formules à connaître :

```text
p(Ā) = 1 − p(A)
p(A ∪ B) = p(A) + p(B) − p(A ∩ B)
```

On **retire** `p(A ∩ B)` car les cas où A et B sont réalisés ensemble sont comptés **deux fois** si on additionne simplement.

---

## 1. Probabilités conditionnelles

### Le problème de départ

On choisit un élève au hasard dans une classe de 12 garçons et 18 filles. Parmi eux, 14 ont plus de 18 ans (6 garçons et 8 filles). On note :

- `G` : « l'élève est un garçon »
- `A` : « l'élève a plus de 18 ans »

| | Garçon `G` | Fille `Ḡ` | Total |
|---|---|---|---|
| **Plus de 18 ans** `A` | 6 | 8 | 14 |
| **Moins de 18 ans** `Ā` | 6 | 10 | 16 |
| **Total** | 12 | 18 | 30 |

**Question 1.** Quelle est la probabilité de choisir **un garçon de plus de 18 ans** ? C'est `p(G ∩ A) = 6/30` (6 élèves sur 30).

**Question 2.** Sachant que l'élève choisi a **plus de 18 ans**, quelle est la probabilité que ce soit un garçon ? On ne regarde plus les 30 élèves, mais **seulement les 14** de plus de 18 ans. Parmi eux, 6 sont des garçons : **6/14**. On note cette probabilité `p_A(G)`.

La **condition** « sachant que l'élève a plus de 18 ans » **change l'ensemble de référence** : on passe de 30 élèves à 14.

### Définition

La **probabilité de A sachant B**, notée `p_B(A)`, est :

```text
p_B(A) = p(A ∩ B) / p(B)       (avec p(B) ≠ 0)
```

On divise par `p(B)` parce que l'**univers** de l'expérience n'est plus `Ω` (tous les cas possibles) mais **B**.

**Vérification avec l'exemple :** `p_A(G) = p(G ∩ A) / p(A) = (6/30) / (14/30) = 6/14` ✓.

### Les propriétés

!!! tip "Propriétés"
    1. `0 ≤ p_B(A) ≤ 1` (c'est une probabilité).
    2. `p_B(Ā) = 1 − p_B(A)` (le contraire, **dans le même univers B**).
    3. **Formule des probabilités composées** : `p(A ∩ B) = p(B) × p_B(A)`, et aussi `p(A ∩ B) = p(A) × p_A(B)`.

La 3ᵉ propriété est simplement la définition « multipliée par `p(B)` ». C'est **la formule la plus utile** du chapitre : elle permet de calculer l'intersection de deux événements à partir d'une probabilité conditionnelle.

!!! warning "Ne pas confondre `p_A(B)` et `p_B(A)`"
    En général, **`p_A(B) ≠ p_B(A)`**. Exemple : la probabilité qu'une personne soit un garçon sachant qu'elle a plus de 18 ans (6/14) n'est pas la probabilité qu'elle ait plus de 18 ans sachant que c'est un garçon (6/12). **L'événement après « sachant » est la condition (le dénominateur).**

**À toi de t'entraîner :** exercices 1, 2 et 3.

---

## 2. Les arbres pondérés

Un **arbre pondéré** est un schéma qui organise une expérience en **plusieurs étapes**. Chaque **branche** porte une **probabilité**.

```text
                       p_A(B)        B      →  p(A ∩ B)
              A  ───────────────────
        p(A) /       p_A(B̄)         B̄      →  p(A ∩ B̄)
   ────────
        \            p_Ā(B)         B      →  p(Ā ∩ B)
   p(Ā)  \   Ā  ───────────────────
                       p_Ā(B̄)         B̄      →  p(Ā ∩ B̄)
```

### Les trois règles de l'arbre

!!! tip "Règles"
    1. **La somme des probabilités des branches qui partent d'un même nœud vaut toujours 1.**
    2. **La probabilité d'une intersection** (un chemin complet) est **le produit des probabilités rencontrées sur le chemin** : `p(A ∩ B) = p(A) × p_A(B)`.
    3. **Pour connaître `p(B)`**, on **additionne les probabilités de tous les chemins** qui mènent à B : `p(B) = p(A ∩ B) + p(Ā ∩ B)`. C'est la **formule des probabilités totales**.

!!! note "Pourquoi on multiplie et pourquoi on additionne ?"
    - **Le long d'un chemin** (« A **et ensuite** B »), on **multiplie** : si 1/3 des personnes ont la phobie des araignées, et 1/4 de celles-ci ont aussi celle des serpents, alors 1/3 × 1/4 = 1/12 des personnes ont les deux.
    - **Entre deux chemins différents** (« B par le chemin 1 **ou** par le chemin 2 »), on **additionne**, car ce sont des cas qui s'excluent.

### Exemple complet : les phobies

Une personne sur 3 a la phobie des araignées (`A`). Parmi celles-ci, une sur quatre a aussi la phobie des serpents (`S`). Sinon, une sur dix ne craint pas les serpents. On rencontre au hasard une personne de cette population.

```text
                  1/4          S      p(A ∩ S) = 1/3 × 1/4 = 1/12
         A  ───────────────
   1/3 /      3/4          S̄      p(A ∩ S̄) = 1/3 × 3/4 = 1/4
  ────
   2/3 \                 9/10        S      p(Ā ∩ S) = 2/3 × 9/10 = 3/5
         Ā  ───────────────
              1/10         S̄      p(Ā ∩ S̄) = 2/3 × 1/10 = 1/15
```

On peut en déduire :

- `p(A ∩ S) = 1/3 × 1/4 = 1/12`
- `p(Ā ∩ S) = 2/3 × 9/10 = 3/5`
- **`p(S)`** = somme des chemins qui mènent à S : `1/12 + 3/5 = 5/60 + 36/60 = 41/60`
- **`p_S(A)`** (la probabilité d'avoir la phobie des araignées sachant qu'on a celle des serpents) : `p(A ∩ S) / p(S) = (1/12) / (41/60) = 5/41 ≈ 0,12`

!!! tip "Cette dernière ligne est importante : elle « remonte » l'arbre"
    L'arbre est construit « dans le sens du temps » (A d'abord, puis S). Pour répondre à `p_S(A)` (le sens inverse), on utilise la **définition** : `p(A ∩ S)` divisé par `p(S)`. `p(S)` s'obtient avec la **formule des probabilités totales**.

**À toi de t'entraîner :** exercices 2 et 3.

---

## 3. Événements indépendants

### Définition

Deux événements `A` et `B` sont **indépendants** si le fait que l'un se réalise **n'influence pas** la probabilité de l'autre :

```text
p(A ∩ B) = p(A) × p(B)       ou encore       p_A(B) = p(B)
```

Cela signifie que la probabilité de `A` ne dépend pas du fait que `B` soit réalisé ou pas. **Exemple :** la couleur d'une voiture ne dépend pas de sa marque (si c'est vrai). Autre exemple : deux lancers successifs d'un dé sont indépendants.

### Comment vérifier

On calcule les deux membres de `p(A ∩ B) = p(A) × p(B)` et on compare.

**Exemple (la classe de 30 élèves) :** les événements `A` (plus de 18 ans) et `G` (garçon) sont-ils indépendants ?

```text
p(A) × p(G) = 14/30 × 12/30 = 168/900 = 14/75
p(A ∩ G)    = 6/30 = 1/5 = 15/75
```

`14/75 ≠ 15/75` : les événements ne sont **pas indépendants**. Ils sont **dépendants**. Il y a plus de chances d'avoir un garçon de plus de 18 ans que ce qu'on aurait si les deux étaient indépendants.

!!! warning "Ne pas confondre « indépendants » et « incompatibles »"
    - **Incompatibles** : `A ∩ B = ∅` (ils ne peuvent **pas** se produire en même temps).
    - **Indépendants** : `p(A ∩ B) = p(A) × p(B)`.

    Ce sont deux notions **différentes**. Deux événements incompatibles (de probabilités non nulles) sont même **toujours dépendants** : si l'un se réalise, l'autre ne peut pas.

---

## 4. Les probabilités en programmation

On peut **simuler** une expérience aléatoire et estimer les probabilités par la **fréquence** observée (loi des grands nombres).

```python
import random

N = 100_000
nb_A = nb_S = nb_A_et_S = 0

for _ in range(N):
    A = random.random() < 1/3            # phobie des araignées : p(A) = 1/3
    if A:
        S = random.random() < 1/4        # p_A(S) = 1/4
    else:
        S = random.random() < 9/10       # p_Ā(S) = 9/10
    nb_A += A
    nb_S += S
    nb_A_et_S += (A and S)

print("p(S)    ≈", nb_S / N)             # proche de 41/60 ≈ 0,683
print("p_S(A)  ≈", nb_A_et_S / nb_S)     # proche de 5/41 ≈ 0,122
```

On retrouve les valeurs calculées avec l'arbre. La probabilité conditionnelle `p_S(A)` se calcule comme dans le cours : **parmi les cas où S est réalisé, la part où A l'est aussi**.

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Essaie d'abord seul, puis compare avec le corrigé.

## Exercice 1 : le camp de vacances

**Cours associé : parties 0 et 1 (tableau, intersection, réunion, probabilité conditionnelle).**

Dans un camp de vacances hébergeant 80 personnes, on nous indique que 55 pratiquent la natation, 33 le tennis et 16 ne pratiquent aucun sport. On note :

- `N` : « La personne pratique la natation » ; `N̄` : « La personne ne pratique pas la natation »
- `T` : « La personne pratique le tennis » ; `T̄` : « La personne ne pratique pas le tennis »

1. Compléter le tableau ci-joint.

| | `N` | `N̄` | Total |
|---|---|---|---|
| `T` | | | |
| `T̄` | | | |
| Total | | | |

2. Calculer les probabilités suivantes : `p(N)`, `p(T)`, `p(N ∩ T)`, `p(N ∪ T)`.
3. Calculer la probabilité qu'une personne joue au tennis mais ne pratique pas la natation.
4. Calculer la probabilité qu'une personne ne pratique pas la natation sachant qu'elle joue au tennis.

!!! success "Corrigé"
    **1. Le tableau.** On commence par ce que l'on connaît : `N` = 55, `T` = 33, total = 80, et 16 personnes ne pratiquent aucun sport (case `N̄ ∩ T̄` = 16).

    - Au moins un sport : 80 − 16 = 64 personnes, donc `|N ∪ T| = 64`.
    - Personnes qui font **les deux** : 55 + 33 − 64 = **24** (on a compté deux fois ces 24 personnes en additionnant 55 et 33).
    - Natation seulement : 55 − 24 = 31. Tennis seulement : 33 − 24 = 9.

    | | `N` | `N̄` | Total |
    |---|---|---|---|
    | `T` | 24 | 9 | 33 |
    | `T̄` | 31 | 16 | 47 |
    | **Total** | 55 | 25 | 80 |

    Vérification : 24 + 9 + 31 + 16 = 80 ✓.

    **2. Les probabilités** (cas favorables ÷ 80) :

    - `p(N) = 55/80 = 11/16 ≈ 0,6875`
    - `p(T) = 33/80 = 0,4125`
    - `p(N ∩ T) = 24/80 = 0,3`
    - `p(N ∪ T) = 64/80 = 0,8`

    (On vérifie la formule : `p(N ∪ T) = p(N) + p(T) − p(N ∩ T) = 0,6875 + 0,4125 − 0,3 = 0,8` ✓.)

    **3. Tennis mais pas natation** : c'est `T ∩ N̄`, donc `9/80 = 0,1125`.

    **4. Pas de natation sachant tennis** : on se place **parmi les 33 joueurs de tennis**. Parmi eux, 9 ne font pas de natation.

    ```text
    p_T(N̄) = p(T ∩ N̄) / p(T) = (9/80) / (33/80) = 9/33 = 3/11 ≈ 0,27
    ```

## Exercice 2 : l'eau magnésienne

**Cours associé : parties 1 et 2 (probabilités conditionnelles, arbre pondéré, probabilités totales, probabilité inversée).**

Une eau minérale est dite « magnésienne » lorsqu'elle contient plus de 50 mg de magnésium par litre. Une usine produit de l'eau minérale qu'elle vend en bouteilles de 1 litre. L'eau provient de deux sources, notées « source A » et « source B ». La « source A » fournit 70 % de la production totale des bouteilles d'eau et la « source B » le reste de cette production. Les contrôles de qualité ont montré que 20 % des bouteilles produites par la « source A » et 10 % des bouteilles produites par la « source B » ont un taux de magnésium qui dépasse 50 mg par litre.

On prélève au hasard une bouteille d'eau parmi la production totale de la journée. Toutes les bouteilles d'eau ont la même probabilité d'être prélevées. On définit les événements suivants :

- `A` : « la bouteille d'eau provient de la source A »
- `B` : « la bouteille d'eau provient de la source B »
- `M` : « l'eau contenue dans la bouteille est magnésienne »

1. Déduire des informations de l'énoncé les probabilités suivantes : a) `p(A)`, `p(B)` ; b) la probabilité de M sachant A notée `p_A(M)` et la probabilité de M sachant B notée `p_B(M)`.
2. Construire un arbre pondéré décrivant la situation.
3. a) Calculer la probabilité `p(A ∩ M)` que la bouteille d'eau provienne de la « source A » et que son eau soit magnésienne. b) Calculer `p(B ∩ M)`.
4. Montrer que `p(M) = 0,17`.
5. Calculer la probabilité que l'eau contenue dans une bouteille provienne de la « source A » sachant qu'elle est magnésienne. On arrondira le résultat au centième.

!!! success "Corrigé"
    **1. a)** La source A fournit 70 % de la production : **`p(A) = 0,7`**. La source B fournit « le reste » : **`p(B) = 1 − 0,7 = 0,3`**.

    **b)** « 20 % des bouteilles produites par la source A sont magnésiennes » est une information **sachant A** : **`p_A(M) = 0,2`**. De même **`p_B(M) = 0,1`**.

    **2. L'arbre pondéré.**

    ```text
                       0,2         M      p(A ∩ M) = 0,7 × 0,2 = 0,14
              A ───────────────
        0,7 /          0,8         M̄      p(A ∩ M̄) = 0,7 × 0,8 = 0,56
    ────────
        0,3 \          0,1         M      p(B ∩ M) = 0,3 × 0,1 = 0,03
              B ───────────────
                       0,9         M̄      p(B ∩ M̄) = 0,3 × 0,9 = 0,27
    ```

    Les branches qui partent d'un même nœud ont une somme égale à 1 (0,7 + 0,3 = 1 ; 0,2 + 0,8 = 1 ; 0,1 + 0,9 = 1).

    **3. a)** `p(A ∩ M) = p(A) × p_A(M) = 0,7 × 0,2 =` **0,14**.

    **b)** `p(B ∩ M) = p(B) × p_B(M) = 0,3 × 0,1 =` **0,03**.

    **4.** `M` peut se réaliser par **deux chemins** : en venant de A **ou** en venant de B. On additionne (formule des probabilités totales) :

    ```text
    p(M) = p(A ∩ M) + p(B ∩ M) = 0,14 + 0,03 = 0,17
    ```

    **5.** On cherche `p_M(A)` : « sachant que l'eau est magnésienne, quelle est la probabilité qu'elle vienne de A ? »

    ```text
    p_M(A) = p(A ∩ M) / p(M) = 0,14 / 0,17 = 14/17 ≈ 0,82
    ```

    Environ **82 %** des bouteilles magnésiennes viennent de la source A. (Ce n'est pas `p_A(M) = 0,2` : on a **inversé** la condition.)

## Exercice 3 : les achats avec carte de fidélité

**Cours associé : parties 1, 2 et 3 (arbre, intersection, probabilités totales, indépendance).**

Le service comptable d'un magasin réalise une étude sur le fichier des clients qui ont fait des achats le premier samedi du mois de novembre 2006. Il constate que 15 % des clients ont effectué leurs achats avec une carte de fidélité. Parmi ceux-ci, 80 % ont réalisé des achats d'un montant total supérieur à 50 €. Parmi les clients qui n'ont pas effectué leurs achats avec une carte de fidélité, 60 % ont réalisé des achats d'un montant total supérieur à 50 €. On choisit au hasard une fiche de ce fichier. On admet que toutes les fiches ont la même probabilité d'être choisies. On considère les événements suivants :

- `F` : « la fiche choisie indique que le client a effectué ses achats avec une carte de fidélité »
- `S` : « la fiche choisie indique que le client a réalisé des achats d'un montant total supérieur à 50 € »

Pour répondre aux questions suivantes, on pourra construire un arbre.

1. a) Donner la probabilité `p(F)` de l'événement F. b) Donner `p_F(S)`, la probabilité, sachant F, de l'événement S.
2. Décrire par une phrase l'événement `F ∩ S`. Calculer la probabilité `p(F ∩ S)`.
3. Montrer que la probabilité de l'événement S est égale à 0,63.
4. Les événements F et S sont-ils indépendants ? Justifier la réponse.

!!! success "Corrigé"
    **L'arbre.**

    ```text
                       0,8          S      p(F ∩ S) = 0,15 × 0,8 = 0,12
              F ───────────────
       0,15 /          0,2          S̄      p(F ∩ S̄) = 0,15 × 0,2 = 0,03
    ─────────
       0,85 \          0,6          S      p(F̄ ∩ S) = 0,85 × 0,6 = 0,51
              F̄ ───────────────
                       0,4          S̄      p(F̄ ∩ S̄) = 0,85 × 0,4 = 0,34
    ```

    **1. a)** `p(F) = 0,15` (15 % des clients ont une carte de fidélité).

    **b)** « Parmi ceux-ci (les clients avec carte), 80 % ont dépensé plus de 50 € » : `p_F(S) = 0,8`.

    **2.** `F ∩ S` : « **la fiche choisie est celle d'un client qui a payé avec sa carte de fidélité ET dont les achats dépassent 50 €** ».

    ```text
    p(F ∩ S) = p(F) × p_F(S) = 0,15 × 0,8 = 0,12
    ```

    **3.** `S` se réalise par deux chemins (client avec carte, client sans carte) :

    ```text
    p(S) = p(F ∩ S) + p(F̄ ∩ S) = 0,12 + 0,85 × 0,6 = 0,12 + 0,51 = 0,63
    ```

    **4.** On compare `p(F ∩ S)` et `p(F) × p(S)` :

    ```text
    p(F) × p(S) = 0,15 × 0,63 = 0,0945
    p(F ∩ S) = 0,12
    ```

    `0,0945 ≠ 0,12` : **F et S ne sont pas indépendants**. (On peut aussi remarquer que `p_F(S) = 0,8 ≠ p(S) = 0,63` : savoir que le client a une carte de fidélité **augmente** la probabilité qu'il dépense plus de 50 €.)

---

# Aide-mémoire

## Les formules en un coup d'œil

| Je veux... | Formule | Partie |
|---|---|---|
| Probabilité conditionnelle | `p_B(A) = p(A ∩ B) / p(B)` | 1 |
| Intersection (produit) | `p(A ∩ B) = p(B) × p_B(A) = p(A) × p_A(B)` | 1 |
| Contraire conditionnel | `p_B(Ā) = 1 − p_B(A)` | 1 |
| Réunion | `p(A ∪ B) = p(A) + p(B) − p(A ∩ B)` | 0 |
| Probabilités totales | `p(B) = p(A ∩ B) + p(Ā ∩ B)` | 2 |
| Indépendance | `p(A ∩ B) = p(A) × p(B)` ou `p_A(B) = p(B)` | 3 |

## Lire un arbre

- **Sur un chemin : on multiplie.**
- **Entre plusieurs chemins : on additionne.**
- **Autour d'un nœud : la somme vaut 1.**

## Erreurs fréquentes

- **Confondre `p_A(B)` et `p_B(A)`** : l'événement après « sachant » est la condition.
- **Additionner au lieu de multiplier** le long d'un chemin de l'arbre.
- **Oublier un chemin** en calculant `p(B)` avec les probabilités totales.
- **Écrire `p(A ∩ B) = p(A) × p(B)` sans avoir vérifié l'indépendance**.
- **Confondre « indépendants » et « incompatibles »**.
- **Oublier de retirer `p(A ∩ B)`** dans la probabilité d'une réunion.
