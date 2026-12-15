# Les congruences

Les congruences sont une façon de **ne s'intéresser qu'au reste** d'une division. Elles permettent de répondre à des questions qui paraissent impossibles à la main : « Quel est le reste de 50¹⁰⁰ divisé par 7 ? », « Ce nombre énorme est-il divisible par 8 ? », sans jamais calculer le nombre en entier.

!!! tip "L'idée à retenir pour tout le chapitre"
    Pense à une **horloge**. Sur une horloge de 12 heures, 15 h et 3 h sont à la même position : on dit que 15 et 3 sont **congrus modulo 12**. Dès qu'on tourne en rond, seul le **reste** compte. Et bonne nouvelle : on peut **remplacer** un nombre par un nombre plus petit qui a le même reste, **pour additionner, soustraire, multiplier et mettre à la puissance**, sans changer le résultat final (mais **pas pour diviser**).

!!! note "Ce qu'il faut avoir lu avant"
    Ce chapitre s'appuie sur la **division euclidienne** et les **multiples** vus dans le [cours d'arithmétique](arithmetique.md) (parties 1 et 2).

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Définition : « avoir le même reste » | Exercice 1 |
| 2 | Trouver le plus petit représentant d'un nombre | Exercices 1 et 2 |
| 3 | Deuxième définition : la différence est un multiple | Exercice 3 |
| 4 | Les propriétés : additionner et multiplier | Exercices 4, 5 et 15 |
| 5 | Le tableau de congruence pour démontrer | Exercices 6, 7, 8 et 14 |
| 6 | Calculer le reste d'une grande puissance | Exercices 9, 10, 11 et 14 |
| 7 | Résoudre une équation avec congruences | Exercices 12 et 13 |
| 8 | Les congruences en programmation | (dans le cours) |

---

## 1. Définition : avoir le même reste

Soit un entier `n` (supérieur ou égal à 2) et deux entiers `a` et `b`. On dit que `a` et `b` sont **congrus modulo `n`** s'ils ont **le même reste** dans la division euclidienne par `n`.

On le note :

```text
a ≡ b [n]
```

Cela se lit « `a` est congru à `b` modulo `n` ».

**Exemple 1 :** `21 ≡ 16 [5]`.

```text
21 = 4 × 5 + 1
16 = 3 × 5 + 1
```

Les deux divisions par 5 donnent le **même reste, 1**. Donc 21 et 16 sont congrus modulo 5.

**Exemple 2 :** les heures. 15 h et 3 h sont à la même place sur le cadran : 15 ≡ 3 [12], car 15 = 1 × 12 + 3.

!!! warning "Attention à ne pas confondre `≡` et `=`"
    21 ≡ 16 [5] **ne veut pas dire** que 21 est égal à 16 ! Cela veut dire qu'ils ont le même reste quand on les divise par 5. Le `[5]` est **indispensable** : sans lui, l'écriture n'a pas de sens.

---

## 2. Trouver le plus petit représentant

### Chaque nombre a un « représentant »

Dans la division par `n`, les restes possibles sont **0, 1, 2, ..., n − 1**. Tout entier est donc congru à **un seul** de ces nombres : son **reste**. C'est ce qu'on appelle son **représentant**, ou « le plus petit entier positif » congru à lui.

**Méthode :** pour trouver le représentant de `a` modulo `n`, on **effectue la division euclidienne** de `a` par `n` et on garde **le reste**.

**Exemple 1 : 183 modulo 6**

```text
183 = 30 × 6 + 3
```

Donc **183 ≡ 3 [6]**.

**Exemple 2 : 85 modulo 7**

```text
85 = 12 × 7 + 1       donc      85 ≡ 1 [7]
```

**Exemple 3 : 28 modulo 7**

```text
28 = 4 × 7 + 0        donc      28 ≡ 0 [7]
```

### Les « classes » modulo n

Modulo 5, il n'y a que **5 possibilités** : tous les entiers sont rangés dans 5 familles.

| Famille | Les nombres de cette famille |
|---|---|
| ≡ 0 [5] | ..., −5, 0, 5, 10, 15, 20, ... |
| ≡ 1 [5] | ..., −4, 1, 6, 11, 16, 21, ... |
| ≡ 2 [5] | ..., −3, 2, 7, 12, 17, 22, ... |
| ≡ 3 [5] | ..., −2, 3, 8, 13, 18, 23, ... |
| ≡ 4 [5] | ..., −1, 4, 9, 14, 19, 24, ... |

!!! tip "Pourquoi c'est puissant"
    Au lieu de raisonner sur **une infinité** de nombres, on ne raisonne que sur **5 cas** (modulo 5). C'est le principe du tableau de la partie 5.

### Les nombres négatifs

Pour trouver le représentant d'un nombre négatif, on **ajoute `n`** autant de fois que nécessaire, jusqu'à tomber entre 0 et `n − 1`.

**Exemple :** −3 modulo 5. On ajoute 5 : −3 + 5 = 2. Donc **−3 ≡ 2 [5]**. (Une horloge qui recule de 3 heures à partir de 0 arrive sur la 2ᵉ position avant le tour complet de 5.)

**À toi de t'entraîner :** exercices 1 et 2.

---

## 3. Deuxième définition : la différence est un multiple

Il existe une **autre façon**, souvent bien plus pratique, de vérifier que deux nombres sont congrus.

!!! tip "Définition équivalente"
    `a ≡ b [n]` si et seulement si **`b − a` est divisible par `n`** (c'est un multiple de `n`).

**Exemple :** 21 ≡ 16 [5] car 21 − 16 = 5, qui est bien un multiple de 5.

**Exemple plus utile :** est-ce que 58 ≡ 34 [8] ? On calcule 58 − 34 = 24 = 8 × 3. C'est un multiple de 8, donc **oui**.

!!! note "Pourquoi les deux définitions disent la même chose"
    Si `a = n×q + r` et `b = n×q' + r` (même reste `r`), alors `b − a = n×q' − n×q = n × (q' − q)`. Les restes s'annulent, il ne reste qu'un multiple de `n`. Et inversement.

### Le cas particulier : congru à 0

Dire que **`N ≡ 0 [n]`** revient à dire que `N − 0 = N` est un multiple de `n`. On a donc :

```text
N ≡ 0 [n]    ⟺    N est un multiple de n    ⟺    n divise N
```

C'est exactement le lien avec le cours d'arithmétique : **« divisible par `n` » se dit « congru à 0 modulo `n` »**. (En effet, `N = n × k + 0`.)

### Exemples importants

- Pour tout entier `a` : **`a ≡ 0 [2]` si et seulement si `a` est pair**, et `a ≡ 1 [2]` si `a` est impair.
- **10 ≡ 1 [3]**, car 10 = 3 × 3 + 1 (et 10 − 1 = 9 est un multiple de 3).
- **10 ≡ 1 [9]** aussi, et c'est ce qui explique le critère de divisibilité par 9 (la somme des chiffres).

**À toi de t'entraîner :** exercice 3.

---

## 4. Les propriétés : additionner et multiplier

### Le théorème

!!! tip "Propriétés"
    Si `a ≡ a' [n]` et `b ≡ b' [n]`, alors :

    - **somme** : `a + b ≡ a' + b' [n]`
    - **produit** : `a × b ≡ a' × b' [n]`
    - **puissance** : `aᵏ ≡ a'ᵏ [n]` (pour tout entier `k`)

    (La différence marche aussi : `a − b ≡ a' − b' [n]`.)

**En gros :** les congruences **s'ajoutent, se soustraient et se multiplient sans problème**. On peut **remplacer chaque nombre par un nombre plus petit de même reste**, calculer, puis reprendre le reste à la fin.

### Exemple 1 : le dernier chiffre d'un produit

Quel est le dernier chiffre de 123 × 457 ? Le dernier chiffre d'un nombre, c'est son reste modulo 10.

```text
123 ≡ 3 [10]    et    457 ≡ 7 [10]
donc  123 × 457 ≡ 3 × 7 = 21 ≡ 1 [10]
```

Le dernier chiffre est **1** (vérification : 123 × 457 = 56 211 ✓).

### Exemple 2 : une somme

Quel est le reste de 1 000 + 25 dans la division par 7 ?

```text
1000 = 142 × 7 + 6  →  1000 ≡ 6 [7]
  25 =   3 × 7 + 4  →    25 ≡ 4 [7]
1000 + 25 ≡ 6 + 4 = 10 ≡ 3 [7]
```

### Exemple 3 : une puissance

Quel est le reste de 50¹⁰⁰ dans la division par 7 ?

```text
50 = 7 × 7 + 1  →  50 ≡ 1 [7]
donc  50¹⁰⁰ ≡ 1¹⁰⁰ = 1 [7]
```

Le reste est **1**, sans avoir calculé 50¹⁰⁰ (un nombre de 170 chiffres).

### Les pièges à éviter

!!! warning "Piège 1 : on ne peut pas diviser"
    Si `2a ≡ 2b [6]`, on ne peut **pas** en conclure que `a ≡ b [6]`. Exemple : 2 × 1 = 2 et 2 × 4 = 8, et 2 ≡ 8 [6], pourtant 1 et 4 ne sont pas congrus modulo 6. Pour « défaire » une multiplication, il faut utiliser un **tableau** (partie 7).

!!! warning "Piège 2 : on ne réduit pas l'exposant modulo `n`"
    On peut remplacer la **base** par son reste, mais **pas l'exposant**. Par exemple, 2¹⁰ mod 7 ne vaut pas 2³ mod 7 (même si 10 ≡ 3 [7]). Pour les exposants, on utilise les **cycles** (partie 6).

!!! warning "Piège 3 : une différence de puissances n'est pas la puissance de la différence"
    **58²⁰⁰ − 34²⁰⁰ n'est pas égal à (58 − 34)²⁰⁰.** C'est une erreur très courante. Pour traiter 58²⁰⁰ − 34²⁰⁰, on applique la propriété **à chaque puissance séparément** (voir l'exercice 5).

**À toi de t'entraîner :** exercices 4 et 5.

---

## 5. Le tableau de congruence pour démontrer

### Le problème

On veut démontrer qu'une expression est **vraie pour tout entier `n`**, par exemple « `n(n² + 5)` est divisible par 6 pour tout entier naturel `n` ». On ne peut pas tester tous les entiers... mais **modulo 6, il n'y a que 6 cas** : `n ≡ 0, 1, 2, 3, 4 ou 5 [6]`. Il suffit de tous les vérifier.

### La méthode

1. On choisit le modulo `m` demandé (ici 6) et on liste tous les restes possibles de `n` : de 0 à `m − 1`.
2. On remplit le tableau **ligne par ligne** : à chaque ligne, on calcule la valeur modulo `m`, en réutilisant la ligne précédente (les propriétés de la partie 4).
3. Si la **dernière ligne** vaut 0 **dans toutes les colonnes**, c'est démontré.

**Exemple : montrer que `n(n² + 5)` est divisible par 6 pour tout `n`**

| `n ≡ ... [6]` | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| `n² ≡ ... [6]` | 0 | 1 | 4 | 3 | 4 | 1 |
| `n² + 5 ≡ ... [6]` | 5 | 0 | 3 | 2 | 3 | 0 |
| `n(n² + 5) ≡ ... [6]` | **0** | **0** | **0** | **0** | **0** | **0** |

**Détail de quelques calculs :**

- `n = 3` : `n² = 9 ≡ 3`, puis `n² + 5 ≡ 3 + 5 = 8 ≡ 2`, puis `n(n² + 5) ≡ 3 × 2 = 6 ≡ 0`.
- `n = 4` : `n² = 16 ≡ 4` (car 16 = 2 × 6 + 4), puis `4 + 5 = 9 ≡ 3`, puis `4 × 3 = 12 ≡ 0`.
- `n = 5` : `n² = 25 ≡ 1`, puis `1 + 5 = 6 ≡ 0`, puis `5 × 0 = 0`.

La dernière ligne ne contient que des 0 : **`n(n² + 5)` est toujours un multiple de 6**. ∎

!!! tip "Pourquoi ça prouve quelque chose pour TOUS les entiers ?"
    Parce que tout entier `n` est congru à l'un des restes 0, 1, 2, 3, 4 ou 5. Un entier comme 1 000 007 est congru à 1 (modulo 6), donc il se comporte **exactement comme 1** dans les calculs. Vérifier les 6 cas, c'est donc vérifier **tous** les cas.

**À toi de t'entraîner :** exercices 6, 7 et 8.

---

## 6. Calculer le reste d'une grande puissance

On veut le reste de `aᵏ` dans la division par `n`, avec un exposant `k` énorme. Voici les outils, **du plus simple au plus puissant**.

### Outil 1 : remplacer la base par son reste

On réduit d'abord `a` modulo `n`, puis on regarde si le résultat est simple.

**Exemple : le reste de 12¹⁵ dans la division par 11**

```text
12 ≡ 1 [11]   donc   12¹⁵ ≡ 1¹⁵ = 1 [11]
```

### Outil 2 : utiliser « −1 »

Un nombre congru à **−1** est très pratique : (−1)ᵏ vaut 1 si `k` est pair, −1 si `k` est impair.

**Exemple : le reste de 10⁷ dans la division par 11**

```text
10 ≡ −1 [11]   donc   10⁷ ≡ (−1)⁷ = −1 ≡ 10 [11]
```

(On ramène −1 à un reste positif : −1 + 11 = 10.)

### Outil 3 : le cycle des puissances

Quand le simple remplacement ne suffit pas, on **calcule les premières puissances** modulo `n` : on s'aperçoit que les restes **se répètent en boucle** (on parle de **cycle** ou de **période**).

**Exemple : les puissances de 2 modulo 7**

| `k` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| `2ᵏ` | 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 |
| `2ᵏ mod 7` | 1 | 2 | 4 | **1** | 2 | 4 | **1** | 2 |

À partir de `k = 3`, le reste **vaut 1** et le cycle **recommence** : 1, 2, 4, 1, 2, 4, ... La période est **3**.

On en déduit une formule générale en divisant l'exposant par 3 :

| Exposant | Écriture | Reste de `2ᵏ` modulo 7 |
|---|---|---|
| `3k` | `2³ᵏ = (2³)ᵏ = 8ᵏ ≡ 1ᵏ` | **1** |
| `3k + 1` | `2³ᵏ⁺¹ = 2³ᵏ × 2` | **2** |
| `3k + 2` | `2³ᵏ⁺² = 2³ᵏ × 4` | **4** |

**Application : le reste de 2⁵⁵ dans la division par 7.** On divise l'exposant par la période : 55 = 3 × 18 + 1. Donc 2⁵⁵ = 2³ˣ¹⁸⁺¹ ≡ **2** [7].

!!! tip "La recette du cycle"
    1. Réduire la **base** modulo `n`.
    2. Calculer les puissances successives jusqu'à retomber sur **1** : la période `p` est le nombre d'étapes.
    3. Diviser l'**exposant** par `p` : seul le **reste de cette division** compte.
    4. Lire la réponse dans le tableau du cycle.

**Exemple complet : le reste de 91 234²⁰⁰² dans la division par 7**

- **Étape 1.** 91 234 = 7 × 13 033 + 3, donc 91 234 ≡ 3 [7].
- **Étape 2.** Puissances de 3 modulo 7 : 3, 9 ≡ 2, 6, 18 ≡ 4, 12 ≡ 5, 15 ≡ 1. Le cycle est **3, 2, 6, 4, 5, 1**, de période 6.
- **Étape 3.** 2 002 = 6 × 333 + 4.
- **Étape 4.** 3⁴ ≡ **4** [7].

Le reste est **4**.

**À toi de t'entraîner :** exercices 9, 10 et 11.

---

## 7. Résoudre une équation avec congruences

### Le problème

On cherche les entiers `x` qui vérifient une équation comme `2x + 3 ≡ 4 [5]`. Comme on **ne peut pas diviser** (piège 1), on utilise un **tableau**.

### La méthode du tableau

1. On liste les restes possibles de `x` modulo `n` (de 0 à `n − 1`).
2. On calcule, case par case, la valeur du membre de gauche modulo `n`.
3. On repère la ou les colonnes qui donnent le **résultat voulu**.
4. On **écrit toutes les solutions** sous la forme `x = n × k + (reste trouvé)` avec `k` entier.

**Exemple : résoudre 2x + 3 ≡ 4 [5]**

| `x ≡ ... [5]` | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| `2x ≡ ... [5]` | 0 | 2 | 4 | 1 | 3 |
| `2x + 3 ≡ ... [5]` | 3 | 0 | 2 | **4** | 1 |

La valeur 4 apparaît dans la colonne `x ≡ 3`. Donc `x ≡ 3 [5]` : **les solutions sont les nombres de la forme `x = 5k + 3`** (3, 8, 13, 18, ...).

!!! warning "Donner une valeur ne suffit pas : il faut TOUTES les solutions"
    Trouver `x = 3` seulement, c'est donner **un exemple**, pas **résoudre** l'équation. Il faut écrire la forme générale `x = 5k + 3`, avec `k` entier. Vérification : x = 13 → 2 × 13 + 3 = 29 = 5 × 5 + 4 ≡ 4 ✓.

### Une équation peut avoir plusieurs solutions, ou aucune

**Exemple avec plusieurs solutions : 4t ≡ 2 [6]**

| `t ≡ ... [6]` | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| `4t ≡ ... [6]` | 0 | 4 | 2 | 0 | 4 | 2 |

Le résultat 2 apparaît **deux fois** : pour `t ≡ 2` et `t ≡ 5`. Les solutions sont `t = 6k + 2` ou `t = 6k + 5`.

**Exemple sans solution : 3x ≡ 7 [9]**

| `x ≡ ... [9]` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| `3x ≡ ... [9]` | 0 | 3 | 6 | 0 | 3 | 6 | 0 | 3 | 6 |

Seuls 0, 3 et 6 apparaissent : **7 n'apparaît jamais, il n'y a aucune solution.**

### Pourquoi une seule solution parfois, plusieurs ou aucune ?

Cela dépend du **PGCD du nombre devant `x` et du modulo** (voir la partie 5 du [cours d'arithmétique](arithmetique.md)).

| Équation | PGCD(coefficient ; modulo) | Nombre de cas |
|---|---|---|
| `2x ≡ ... [5]` | PGCD(2 ; 5) = 1 : **premiers entre eux** | une solution modulo 5 |
| `4t ≡ 2 [6]` | PGCD(4 ; 6) = 2 | deux solutions modulo 6 |
| `3x ≡ 7 [9]` | PGCD(3 ; 9) = 3, et 3 ne divise pas 7 | **aucune** solution |

### Raccourci : multiplier par l'inverse

Quand le coefficient de `x` et le modulo sont **premiers entre eux** (PGCD = 1), il existe un **inverse** : un nombre `u` tel que `coefficient × u ≡ 1 [n]`. On multiplie alors **les deux côtés** par `u` pour isoler `x`.

| Modulo 5 | inverse de 1 | de 2 | de 3 | de 4 |
|---|---|---|---|---|
| Inverse | 1 | **3** (2×3 = 6 ≡ 1) | **2** (3×2 = 6 ≡ 1) | **4** (4×4 = 16 ≡ 1) |

| Modulo 7 | inverse de 1 | de 2 | de 3 | de 4 | de 5 | de 6 |
|---|---|---|---|---|---|---|
| Inverse | 1 | **4** | **5** | **2** | **3** | **6** |

**Exemple : 3x ≡ 4 [5].** L'inverse de 3 modulo 5 est 2. On multiplie par 2 : `x ≡ 8 ≡ 3 [5]`.

On cherche ensuite à se ramener à la forme « `coefficient × x ≡ nombre` » en passant les constantes de l'autre côté (on peut ajouter ou soustraire ce qu'on veut des deux côtés).

**À toi de t'entraîner :** exercices 12 et 13.

---

## 8. Les congruences en programmation

L'opérateur **reste** de tous les langages est une congruence : `a % n` donne le **représentant de `a` modulo `n`**.

| Je veux... | Python | Batch |
|---|---|---|
| Le reste de `a` modulo `n` | `a % n` | `set /a r = %a% %% %n%` |
| Tester si `a ≡ 0 [n]` (divisible) | `a % n == 0` | `if %r% equ 0 ...` |
| Tester si `a ≡ b [n]` | `a % n == b % n` | |
| Un nombre aléatoire de 0 à 100 | `random.randint(0, 100)` | `set /a r = %random% %% 101` |
| Le reste d'une grosse puissance | `pow(a, k, n)` | (pas adapté) |

!!! note "Le lien avec le cours de Batch"
    Dans le cours de Batch, `%random% %% 101` donne un nombre entre 0 et 100 : on prend un nombre aléatoire, et on garde son **reste modulo 101**. C'est exactement l'idée des congruences : tout se ramène à l'un des 101 restes possibles.

**Exemple Python : une grande puissance sans la calculer en entier**

```python
print(pow(50, 100, 7))     # 1    (50^100 mod 7, calculé efficacement)
print(pow(2, 55, 7))       # 2    (on retrouve le résultat de la partie 6)
print(pow(91234, 2002, 7)) # 4
```

**Autres usages en informatique :**

- **Savoir si un nombre est pair ou impair** : `n % 2`.
- **Tourner en rond** : l'indice d'un tableau circulaire, les jours de la semaine (modulo 7), les heures (modulo 12 ou 24).
- **Répartir des données** (tables de hachage) : on range une donnée dans la case `valeur % taille_du_tableau`.
- **La cryptographie RSA** utilise des puissances très grandes **modulo** un très grand nombre, avec un calcul de reste comme `pow(a, k, n)`.

!!! warning "Nombres négatifs"
    `-3 % 5` donne `2` en Python (le représentant positif, comme en maths), mais **`-3`** en Batch (`set /a r = -3 %% 5`). Selon le langage, le reste d'un nombre négatif n'est pas toujours positif : on teste avant de s'y fier.

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Relis la partie correspondante **avant** de regarder le corrigé, et essaie d'abord seul sur une feuille.

## Exercice 1 : trouver le plus petit représentant

**Cours associé : parties 1 et 2 (reste d'une division).**

Compléter par le plus petit entier positif :

1. 13 ≡ ... [5]    85 ≡ ... [7]    204 ≡ ... [8]
2. 43 ≡ ... [3]    17 ≡ ... [6]    28 ≡ ... [7]
3. 15 ≡ ... [2]    20 ≡ ... [2]    147 ≡ ... [2]    25 642 ≡ ... [2]
4. 8 ≡ ... [10]    122 ≡ ... [10]    1 453 ≡ ... [10]    1 400 ≡ ... [10]
5. 17 ≡ ... [7]    155 ≡ ... [7]    852 ≡ ... [7]

!!! success "Corrigé"
    On effectue à chaque fois la division euclidienne et on garde le **reste**.

    | Congruence | Calcul | Réponse |
    |---|---|---|
    | 13 [5] | 13 = 2 × 5 + 3 | **3** |
    | 85 [7] | 85 = 12 × 7 + 1 | **1** |
    | 204 [8] | 204 = 25 × 8 + 4 | **4** |
    | 43 [3] | 43 = 14 × 3 + 1 | **1** |
    | 17 [6] | 17 = 2 × 6 + 5 | **5** |
    | 28 [7] | 28 = 4 × 7 + 0 | **0** |
    | 15 [2] | impair | **1** |
    | 20 [2] | pair | **0** |
    | 147 [2] | impair | **1** |
    | 25 642 [2] | pair | **0** |
    | 8 [10] | 8 < 10 | **8** |
    | 122 [10] | dernier chiffre | **2** |
    | 1 453 [10] | dernier chiffre | **3** |
    | 1 400 [10] | dernier chiffre | **0** |
    | 17 [7] | 17 = 2 × 7 + 3 | **3** |
    | 155 [7] | 155 = 22 × 7 + 1 | **1** |
    | 852 [7] | 852 = 121 × 7 + 5 | **5** |

    !!! tip "Deux raccourcis"
        Modulo 2, on regarde si le nombre est **pair ou impair**. Modulo 10, le reste est le **dernier chiffre**.

## Exercice 2 : compléter des tables de congruence

**Cours associé : parties 2 et 4 (calculer de proche en proche).**

1. Compléter la table modulo 5 : `N` de 0 à 4, et `2N²`.
2. Compléter la table modulo 7 : `N` de 0 à 6, et `3N − 5`.
3. Compléter la table modulo 4 : `N` de 0 à 3, et `N² − 2N + 3`.
4. Compléter la table modulo 4 : `a` de 0 à 3, `3a` et `9a²`.

!!! success "Corrigé"
    **1. Modulo 5.** On calcule `N²` d'abord (`3² = 9 ≡ 4`, `4² = 16 ≡ 1`), puis on multiplie par 2.

    | `N` | 0 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|---|
    | `N²` | 0 | 1 | 4 | 4 | 1 |
    | `2N²` | **0** | **2** | **3** (8 ≡ 3) | **3** (8 ≡ 3) | **2** |

    **2. Modulo 7.** On calcule `3N`, puis on retire 5 (en ajoutant 7 si le résultat est négatif).

    | `N` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|---|---|
    | `3N − 5` | −5 | −2 | 1 | 4 | 7 | 10 | 13 |
    | modulo 7 | **2** | **5** | **1** | **4** | **0** | **3** | **6** |

    **3. Modulo 4.**

    | `N` | 0 | 1 | 2 | 3 |
    |---|---|---|---|---|
    | `N²` | 0 | 1 | 4 ≡ 0 | 9 ≡ 1 |
    | `−2N` | 0 | −2 | −4 | −6 |
    | `N² − 2N + 3` | 3 | 1 − 2 + 3 = 2 | 0 − 4 + 3 = −1 | 1 − 6 + 3 = −2 |
    | modulo 4 | **3** | **2** | **3** | **2** |

    **4. Modulo 4.**

    | `a ≡ ... [4]` | 0 | 1 | 2 | 3 |
    |---|---|---|---|---|
    | `3a ≡ ... [4]` | **0** | **3** | **2** (6 ≡ 2) | **1** (9 ≡ 1) |
    | `9a² ≡ ... [4]` | **0** | **1** (9 ≡ 1) | **0** (36 ≡ 0) | **1** (81 ≡ 1) |

    !!! note "Remarque"
        Pour `9a²`, on peut aussi simplifier avant : 9 ≡ 1 [4], donc `9a² ≡ a²`. On retrouve 0, 1, 0, 1.

## Exercice 3 : les deux définitions

**Cours associé : partie 3 (la différence est un multiple).**

1. Déterminer les congruences suivantes : modulo 5 de 12, 45, 87, 104 ; modulo 8 de 12, 204, 36, 48.
2. À quelle condition a-t-on `N ≡ 0 [2]` ? Et `N ≡ 0 [n]` si `N` et `n` sont deux entiers ?
3. Montrer que 58 ≡ 34 [8] sans faire de division.

!!! success "Corrigé"
    **1. Les restes.**

    | Modulo 5 | 12 | 45 | 87 | 104 |
    |---|---|---|---|---|
    | Reste | 2 (12 = 2×5 + 2) | 0 | 2 (87 = 17×5 + 2) | 4 (104 = 20×5 + 4) |

    | Modulo 8 | 12 | 204 | 36 | 48 |
    |---|---|---|---|---|
    | Reste | 4 (12 = 8 + 4) | 4 (204 = 25×8 + 4) | 4 (36 = 4×8 + 4) | 0 |

    **2. Les conditions.**

    - `N ≡ 0 [2]` si et seulement si **`N` est pair**.
    - `N ≡ 0 [n]` si et seulement si **`N` est un multiple de `n`** (ou : `n` divise `N`).

    **3. Avec la différence.** 58 − 34 = 24 = 8 × 3, qui est un multiple de 8. Donc **58 ≡ 34 [8]**. (Et en effet les deux ont pour reste 2 : 58 = 7 × 8 + 2, et 34 = 4 × 8 + 2.)

## Exercice 4 : la forme des nombres

**Cours associé : parties 2 et 4.**

Si `n ≡ 3 [5]` :

1. Donner la forme des nombres `n` possibles.
2. À quoi sont congrus `2n + 4`, `n − 4` et `n² + 4` ? (On donnera des résultats entre 0 et 4.)

!!! success "Corrigé"
    **1.** `n ≡ 3 [5]` signifie que `n` a pour reste 3 dans la division par 5 : **`n = 5k + 3`** avec `k` entier (3, 8, 13, 18, ...).

    **2.** On **remplace `n` par 3** dans chaque expression (c'est permis grâce aux propriétés de la partie 4), puis on réduit modulo 5.

    | Expression | Calcul avec `n ≡ 3` | Réponse |
    |---|---|---|
    | `2n + 4` | 2 × 3 + 4 = 10 ≡ 0 | **0** |
    | `n − 4` | 3 − 4 = −1 ≡ 4 | **4** |
    | `n² + 4` | 3² + 4 = 13 ≡ 3 | **3** |

    Vérification avec `n = 8` : 2×8 + 4 = 20 ≡ 0 ✓ ; 8 − 4 = 4 ✓ ; 64 + 4 = 68 = 13×5 + 3 ≡ 3 ✓.

## Exercice 5 : une différence de puissances

**Cours associé : partie 4 (propriétés), piège 3.**

Montrer que 58²⁰⁰ − 34²⁰⁰ est un multiple de 8.

!!! success "Corrigé"
    **Idée :** on montre que 58²⁰⁰ et 34²⁰⁰ sont **congrus** modulo 8 ; leur différence sera alors congrue à 0.

    ```text
    58 = 7 × 8 + 2   donc  58 ≡ 2 [8]
    34 = 4 × 8 + 2   donc  34 ≡ 2 [8]
    ```

    58 et 34 sont congrus à **2** modulo 8. Par la propriété des puissances :

    ```text
    58²⁰⁰ ≡ 2²⁰⁰ [8]     et     34²⁰⁰ ≡ 2²⁰⁰ [8]
    ```

    Donc `58²⁰⁰ ≡ 34²⁰⁰ [8]`, c'est-à-dire :

    ```text
    58²⁰⁰ − 34²⁰⁰ ≡ 0 [8]
    ```

    **58²⁰⁰ − 34²⁰⁰ est un multiple de 8.** ∎

    !!! warning "L'erreur à ne pas faire"
        Écrire `58²⁰⁰ − 34²⁰⁰ = (58 − 34)²⁰⁰ = 24²⁰⁰` est **faux**. Calculer seulement `58 − 34 = 24 ≡ 0 [8]` montre que **58 ≡ 34 [8]**, mais ce n'est pas encore la démonstration : il faut **ensuite** passer à la puissance 200 avec la propriété `a ≡ b ⟹ aᵏ ≡ bᵏ`.

## Exercice 6 : un produit de la forme n(n² + 5)

**Cours associé : partie 5 (tableau de congruence).**

À l'aide d'un tableau, montrer que pour tout entier naturel `n`, `n(n² + 5)` est divisible par 6.

!!! success "Corrigé"
    On reprend la méthode de la partie 5 : tout entier `n` est congru à 0, 1, 2, 3, 4 ou 5 modulo 6.

    | `n ≡ ... [6]` | 0 | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|---|
    | `n² ≡ ... [6]` | 0 | 1 | 4 | 3 | 4 | 1 |
    | `n² + 5 ≡ ... [6]` | 5 | 0 | 3 | 2 | 3 | 0 |
    | `n(n² + 5) ≡ ... [6]` | **0** | **0** | **0** | **0** | **0** | **0** |

    La dernière ligne est entièrement nulle : **`n(n² + 5)` est divisible par 6 pour tout entier `n`**. ∎

## Exercice 7 : 5n³ + n est divisible par 6

**Cours associé : partie 5 (tableau de congruence).**

Montrer que pour tout entier naturel `n`, `5n³ + n` est divisible par 6.

!!! success "Corrigé"
    On fait un tableau modulo 6.

    | `n ≡ ... [6]` | 0 | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|---|
    | `n³` (brut) | 0 | 1 | 8 | 27 | 64 | 125 |
    | `n³ ≡ ... [6]` | 0 | 1 | 2 | 3 | 4 | 5 |
    | `5n³ ≡ ... [6]` | 0 | 5 | 10 ≡ 4 | 15 ≡ 3 | 20 ≡ 2 | 25 ≡ 1 |
    | `5n³ + n ≡ ... [6]` | **0** | **6 ≡ 0** | **4 + 2 = 6 ≡ 0** | **3 + 3 = 6 ≡ 0** | **2 + 4 = 6 ≡ 0** | **1 + 5 = 6 ≡ 0** |

    Dans chaque cas, le résultat est congru à 0 modulo 6. **`5n³ + n` est un multiple de 6.** ∎

    !!! tip "Remarque"
        Le tableau montre que `n³ ≡ n [6]` pour tout `n`. On a donc `5n³ + n ≡ 5n + n = 6n ≡ 0 [6]`.

## Exercice 8 : n⁶ − 1 et le modulo 7

**Cours associé : parties 4 et 5.**

Montrer que si `n` n'est pas un multiple de 7, alors `n⁶ − 1` est un multiple de 7.

!!! success "Corrigé"
    Si `n` n'est pas un multiple de 7, alors `n ≡ 1, 2, 3, 4, 5 ou 6 [7]`. On calcule `n⁶` pour chacun, **sans calculer de grosses puissances**.

    | `n ≡ ... [7]` | Calcul de `n⁶` | `n⁶ ≡ ... [7]` |
    |---|---|---|
    | 1 | 1⁶ = 1 | **1** |
    | 2 | 2⁶ = 64 = 9 × 7 + 1 | **1** |
    | 3 | 3² = 9 ≡ 2, donc 3⁶ = (3²)³ ≡ 2³ = 8 ≡ 1 | **1** |
    | 4 | 4 = 2², donc 4⁶ = (2⁶)² ≡ 1² = 1 | **1** |
    | 5 | 5 ≡ −2, donc 5⁶ ≡ (−2)⁶ = 64 ≡ 1 | **1** |
    | 6 | 6 ≡ −1, donc 6⁶ ≡ (−1)⁶ = 1 | **1** |

    Dans tous les cas, `n⁶ ≡ 1 [7]`, donc `n⁶ − 1 ≡ 0 [7]` : **`n⁶ − 1` est un multiple de 7**. ∎

    !!! note "Pour aller plus loin"
        Ce résultat est un cas particulier du **petit théorème de Fermat** : si `p` est premier et ne divise pas `n`, alors `nᵖ⁻¹ ≡ 1 [p]`. Ici `p = 7`, donc `p − 1 = 6`. C'est une des bases du chiffrement RSA.

## Exercice 9 : les restes de grandes puissances

**Cours associé : partie 6 (réduire la base, utiliser −1, cycle).**

1. Déterminer le reste de la division euclidienne par 11 de : 12¹⁵, 10⁷, 78¹⁵, 13¹².
2. Quel est le reste de la division euclidienne de 57 383¹¹⁴ par 19 ?
3. Quel est le reste de la division euclidienne de 91 234²⁰⁰² par 7 ?

!!! success "Corrigé"
    **1. Modulo 11.**

    | Nombre | Réduction de la base | Calcul | Reste |
    |---|---|---|---|
    | 12¹⁵ | 12 ≡ 1 | 1¹⁵ = 1 | **1** |
    | 10⁷ | 10 ≡ −1 | (−1)⁷ = −1 ≡ 10 | **10** |
    | 78¹⁵ | 78 = 7 × 11 + 1, donc 78 ≡ 1 | 1¹⁵ = 1 | **1** |
    | 13¹² | 13 ≡ 2 | 2¹² : on a 2¹⁰ = 1 024 = 93 × 11 + 1 ≡ 1, donc 2¹² ≡ 2² = 4 | **4** |

    **2. 57 383¹¹⁴ modulo 19.** D'abord 57 383 = 19 × 3 020 + 3, donc 57 383 ≡ 3 [19]. Puis on cherche le cycle des puissances de 3 modulo 19 :

    | `k` | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
    |---|---|---|---|---|---|---|---|---|---|
    | `3ᵏ mod 19` | 3 | 9 | 8 | 5 | 15 | 7 | 2 | 6 | 18 ≡ −1 |

    On a 3⁹ ≡ −1 [19], donc 3¹⁸ ≡ 1 : le cycle a pour période 18. On décompose l'exposant : 114 = 18 × 6 + 6, donc 3¹¹⁴ = (3¹⁸)⁶ × 3⁶ ≡ 1 × 7 = **7**.

    **3. 91 234²⁰⁰² modulo 7.** C'est l'exemple complet de la partie 6 : 91 234 ≡ 3 [7], le cycle de 3 modulo 7 est (3, 2, 6, 4, 5, 1) de période 6, et 2 002 = 6 × 333 + 4, donc le reste est celui de 3⁴, soit **4**.

## Exercice 10 : une somme avec deux puissances

**Cours associé : partie 4 (propriétés) et partie 6 (puissances).**

Montrer que pour tout entier naturel `n`, 3²ⁿ⁺¹ + 2ⁿ⁺² est divisible par 7. Montrer aussi que 4ⁿ − 1 est un multiple de 3 pour tout `n ≥ 1`.

!!! success "Corrigé"
    **1. 3²ⁿ⁺¹ + 2ⁿ⁺² modulo 7.** On réécrit chaque terme avec des puissances de `n` :

    ```text
    3²ⁿ⁺¹ = 3 × 3²ⁿ = 3 × 9ⁿ
    2ⁿ⁺² = 4 × 2ⁿ
    ```

    Or 9 ≡ 2 [7], donc 9ⁿ ≡ 2ⁿ [7]. On a alors :

    ```text
    3 × 9ⁿ + 4 × 2ⁿ ≡ 3 × 2ⁿ + 4 × 2ⁿ = 7 × 2ⁿ ≡ 0 [7]
    ```

    **3²ⁿ⁺¹ + 2ⁿ⁺² est divisible par 7.** ∎

    **2. 4ⁿ − 1 modulo 3.** On a 4 = 3 + 1, donc 4 ≡ 1 [3]. Donc 4ⁿ ≡ 1ⁿ = 1 [3], et **4ⁿ − 1 ≡ 0 [3]** : c'est un multiple de 3. ∎

## Exercice 11 : le cycle des puissances de 2 modulo 7 et de 5 modulo 12

**Cours associé : partie 6 (cycle des puissances).**

1. Déterminer le reste de 2, 2², 2³, 2⁴, 2⁵, 2⁶ dans la division euclidienne par 7.
2. En déduire une formule générale donnant le reste de 2³ᵏ, 2³ᵏ⁺¹, 2³ᵏ⁺² dans la division par 7 (on aura donné le reste de 2ⁿ).
3. En déduire le reste de 2⁵⁵ dans la division par 7.
4. En s'inspirant de ce qui précède, donner le reste de 5ⁿ dans la division euclidienne par 12.
5. En déduire le reste de 5⁷⁸⁹ dans la division euclidienne par 12.

!!! success "Corrigé"
    **1.** 2 ≡ 2 ; 2² = 4 ≡ 4 ; 2³ = 8 ≡ 1 ; 2⁴ = 16 ≡ 2 ; 2⁵ = 32 ≡ 4 ; 2⁶ = 64 ≡ 1. Les restes sont : **2, 4, 1, 2, 4, 1**.

    **2.** Le cycle est de longueur 3 : 2³ ≡ 1, donc 2³ᵏ = (2³)ᵏ ≡ 1ᵏ = 1 [7].

    | Exposant | Reste dans la division par 7 |
    |---|---|
    | `3k` | **1** |
    | `3k + 1` | 2³ᵏ × 2 ≡ 1 × 2 = **2** |
    | `3k + 2` | 2³ᵏ × 2² ≡ 1 × 4 = **4** |

    **3.** 55 = 3 × 18 + 1, donc 2⁵⁵ = 2³ˣ¹⁸⁺¹. Le reste est **2**.

    **4. Puissances de 5 modulo 12.** 5¹ = 5 ; 5² = 25 = 2 × 12 + 1 ≡ 1 ; 5³ ≡ 5² × 5 ≡ 5 ; 5⁴ ≡ 1 ; ...

    Le cycle est (5, 1), de période 2 :

    - si `n` est **impair**, `5ⁿ ≡ 5 [12]`
    - si `n` est **pair**, `5ⁿ ≡ 1 [12]`

    **5.** 789 est **impair**, donc le reste de 5⁷⁸⁹ dans la division par 12 est **5**.

## Exercice 12 : résoudre des équations avec un tableau

**Cours associé : partie 7 (résoudre avec un tableau).**

Résoudre les équations suivantes :

1. 2x + 4 ≡ 6 [7]
2. 4t ≡ 2 [6]
3. 3x ≡ 7 [9]
4. 2y ≡ 6 [8]
5. 4t ≡ 2 [5]
6. 3x + 1 ≡ 4 [5]

!!! success "Corrigé"
    **1. 2x + 4 ≡ 6 [7]**

    | `x ≡ ... [7]` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|---|---|
    | `2x + 4 ≡ ... [7]` | 4 | **6** | 1 | 3 | 5 | 0 | 2 |

    Solutions : **`x = 7k + 1`**, avec `k` entier.

    **2. 4t ≡ 2 [6]**

    | `t ≡ ... [6]` | 0 | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|---|
    | `4t ≡ ... [6]` | 0 | 4 | **2** | 0 | 4 | **2** |

    Solutions : **`t = 6k + 2`** ou **`t = 6k + 5`** (deux familles). On peut aussi écrire `t = 3k + 2`, car les deux familles se regroupent.

    **3. 3x ≡ 7 [9]**

    Voir la partie 7 : `3x` ne peut valoir que 0, 3 ou 6 modulo 9. **Aucune solution**.

    **4. 2y ≡ 6 [8]**

    | `y ≡ ... [8]` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|---|
    | `2y ≡ ... [8]` | 0 | 2 | 4 | **6** | 0 | 2 | 4 | **6** |

    Solutions : `y = 8k + 3` ou `y = 8k + 7`, c'est-à-dire **`y = 4k + 3`**.

    **5. 4t ≡ 2 [5]**

    | `t ≡ ... [5]` | 0 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | `4t ≡ ... [5]` | 0 | 4 | 3 | **2** | 1 |

    Solutions : **`t = 5k + 3`**. (Ici, 4 et 5 sont premiers entre eux : une seule solution modulo 5.)

    **6. 3x + 1 ≡ 4 [5]**

    | `x ≡ ... [5]` | 0 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | `3x ≡ ... [5]` | 0 | 3 | 1 | 4 | 2 |
    | `3x + 1 ≡ ... [5]` | 1 | **4** | 2 | 0 | 3 |

    Solutions : **`x = 5k + 1`**. (Donner seulement `x = 1` serait un exemple, pas la résolution complète.)

    !!! tip "Le lien avec le PGCD"
        Dans les équations 1, 5 et 6, le coefficient de `x` et le modulo sont premiers entre eux : **une seule solution** modulo `n`. Dans 2 et 4, le PGCD vaut 2 : **deux solutions**. Dans 3, le PGCD vaut 3 et 3 ne divise pas 7 : **aucune** solution.

## Exercice 13 : les restes de 50 et 100, et l'équation avec l'inverse

**Cours associé : parties 4 et 7.**

1. Donner les restes de la division euclidienne par 7 de : 50, 50¹⁰⁰, 100, 100², et 50¹⁰⁰ + 100 + 100².
2. À l'aide du tableau ci-dessous, trouver le nombre `a` tel que `3a ≡ 1 [5]`.

    | `a` | 0 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|---|
    | `3a ≡ ... [5]` | | | | | |

3. En déduire la résolution de l'équation `3x − 2 ≡ 2 [5]`. De la même façon, résoudre l'équation `5x + 3 ≡ 4 [7]`.

!!! success "Corrigé"
    **1. Modulo 7.**

    | Nombre | Réduction | Reste |
    |---|---|---|
    | 50 | 50 = 7 × 7 + 1 | **1** |
    | 50¹⁰⁰ | 50 ≡ 1, donc 1¹⁰⁰ = 1 | **1** |
    | 100 | 100 = 14 × 7 + 2 | **2** |
    | 100² | 2² = 4 | **4** |
    | 50¹⁰⁰ + 100 + 100² | 1 + 2 + 4 = 7 ≡ 0 | **0** |

    La dernière somme est donc divisible par 7.

    **2. Le tableau.**

    | `a` | 0 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|---|
    | `3a ≡ ... [5]` | 0 | 3 | **1** (6 ≡ 1) | 4 (9 ≡ 4) | 2 (12 ≡ 2) |

    Le nombre cherché est **a = 2** : 3 × 2 = 6 ≡ 1 [5]. C'est l'**inverse de 3 modulo 5**.

    **3. `3x − 2 ≡ 2 [5]`.** On isole d'abord le terme en `x` en ajoutant 2 des deux côtés : `3x ≡ 4 [5]`. On multiplie ensuite par l'inverse 2 :

    ```text
    2 × 3x ≡ 2 × 4 [5]
    6x ≡ 8 [5]
    x ≡ 3 [5]          (car 6 ≡ 1 et 8 ≡ 3)
    ```

    Solutions : **`x = 5k + 3`**. Vérification avec `x = 3` : 3 × 3 − 2 = 7 ≡ 2 [5] ✓.

    **`5x + 3 ≡ 4 [7]`.** On retire 3 des deux côtés : `5x ≡ 1 [7]`. L'inverse de 5 modulo 7 est 3 (5 × 3 = 15 = 2 × 7 + 1 ≡ 1). On multiplie par 3 :

    ```text
    3 × 5x ≡ 3 × 1 [7]
    15x ≡ 3 [7]
    x ≡ 3 [7]          (car 15 ≡ 1)
    ```

    Solutions : **`x = 7k + 3`**. Vérification avec `x = 3` : 5 × 3 + 3 = 18 = 2 × 7 + 4 ≡ 4 ✓.

## Exercice 14 : conjecturer puis démontrer

**Cours associé : parties 5 et 6.**

1. À l'aide du tableau, examiner les valeurs de 2ⁿ modulo 7 pour `n` de 0 à 7 :

    | `n` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|---|
    | `2ⁿ` | | | | | | | | |
    | `2ⁿ ≡ ... [7]` | | | | | | | | |
    | `2ⁿ − 1 ≡ ... [7]` | | | | | | | | |

2. À quelle condition sur `n`, 2ⁿ − 1 est-il un multiple de 7 ? On fera une conjecture, puis on démontrera le résultat.

!!! success "Corrigé"
    **1. Le tableau.**

    | `n` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|---|
    | `2ⁿ` | 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 |
    | `2ⁿ ≡ ... [7]` | 1 | 2 | 4 | 1 | 2 | 4 | 1 | 2 |
    | `2ⁿ − 1 ≡ ... [7]` | **0** | 1 | 3 | **0** | 1 | 3 | **0** | 1 |

    **2. Conjecture.** `2ⁿ − 1` est un multiple de 7 quand `n = 0, 3, 6, ...`, c'est-à-dire quand **`n` est un multiple de 3**.

    **Démonstration.** On distingue les trois cas possibles pour `n`, d'après la division par 3 (partie 6, exercice 11) :

    - si `n = 3k` : `2ⁿ = 8ᵏ ≡ 1 [7]`, donc `2ⁿ − 1 ≡ 0` ✓
    - si `n = 3k + 1` : `2ⁿ ≡ 2`, donc `2ⁿ − 1 ≡ 1`, pas multiple de 7
    - si `n = 3k + 2` : `2ⁿ ≡ 4`, donc `2ⁿ − 1 ≡ 3`, pas multiple de 7

    **`2ⁿ − 1` est un multiple de 7 si et seulement si `n` est un multiple de 3.** ∎

## Exercice 15 : multiple de 12 et de 7 sans calculatrice

**Cours associé : partie 4 (propriétés des congruences).**

1. Sans utiliser la calculatrice, montrer que 15⁵ − 3⁵ est un multiple de 12.
2. De même, montrer que 9⁹ − 2⁹ est un multiple de 7.

!!! warning "À propos de l'énoncé"
    Sur la photo, le second nombre est difficile à lire. J'ai pris 9⁹ − 2⁹, qui est bien un multiple de 7 (avec 9⁹ − 5⁹, ce serait **faux**). La méthode reste identique : on cherche deux nombres de même reste.

!!! success "Corrigé"
    **1.** 15 − 3 = 12, donc **15 ≡ 3 [12]**. Par la propriété des puissances :

    ```text
    15⁵ ≡ 3⁵ [12]      donc      15⁵ − 3⁵ ≡ 0 [12]
    ```

    **15⁵ − 3⁵ est un multiple de 12.** ∎

    **2.** 9 − 2 = 7, donc **9 ≡ 2 [7]**. Alors :

    ```text
    9⁹ ≡ 2⁹ [7]      donc      9⁹ − 2⁹ ≡ 0 [7]
    ```

    **9⁹ − 2⁹ est un multiple de 7.** ∎

    !!! tip "Le réflexe"
        Pour montrer que `aᵏ − bᵏ` est un multiple de `n`, on regarde d'abord si **`a − b` est un multiple de `n`** : alors `a ≡ b [n]`, donc `aᵏ ≡ bᵏ [n]`.

---

# Aide-mémoire

## Les méthodes en un coup d'œil

| Je veux... | Méthode | Partie |
|---|---|---|
| Trouver le plus petit représentant | **Reste** de la division euclidienne par `n` | 2 |
| Un nombre négatif | **Ajouter `n`** jusqu'à tomber entre 0 et `n − 1` | 2 |
| Montrer que `a ≡ b [n]` | Montrer que **`n` divise `b − a`** | 3 |
| Montrer qu'un nombre est un multiple de `n` | Montrer qu'il est **congru à 0** modulo `n` | 3 |
| Calculer avec de gros nombres | Les **remplacer par leur reste**, puis ajouter ou multiplier | 4 |
| Démontrer une propriété « pour tout `n` » | **Tableau** avec tous les restes possibles de `n` | 5 |
| Reste d'une grande puissance | Réduire la base, chercher **−1** ou le **cycle**, diviser l'exposant | 6 |
| Résoudre une équation | **Tableau**, puis écrire **toutes** les solutions `x = n×k + r` | 7 |
| Aller plus vite | Multiplier par l'**inverse** (si PGCD = 1) | 7 |

## Les propriétés (rappel)

Si `a ≡ a' [n]` et `b ≡ b' [n]` alors :

```text
a + b ≡ a' + b' [n]
a − b ≡ a' − b' [n]
a × b ≡ a' × b' [n]
aᵏ    ≡ a'ᵏ    [n]
```

## Erreurs fréquentes

- **Oublier le modulo** : `21 ≡ 16` ne veut rien dire, il faut écrire `21 ≡ 16 [5]`.
- **Confondre `≡` et `=`** : deux nombres congrus ne sont pas égaux, ils ont seulement le même reste.
- **Diviser dans une congruence** : interdit. On utilise un tableau ou un inverse.
- **Réduire l'exposant modulo `n`** : on peut réduire la base, jamais l'exposant. Pour l'exposant, on utilise le cycle.
- **Écrire `aᵏ − bᵏ = (a − b)ᵏ`** : c'est faux.
- **Se contenter d'un exemple** pour une équation : il faut donner **toutes** les solutions, sous la forme `x = n×k + r`.
- **Oublier une colonne** dans un tableau (il y en a **autant que le modulo**, de 0 à `n − 1`).
- **Oublier que plusieurs solutions** (ou aucune) sont possibles quand le coefficient de `x` et le modulo ne sont pas premiers entre eux.
