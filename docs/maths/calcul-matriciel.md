# Le calcul matriciel

Une **matrice** est un **tableau de nombres**. Cela ressemble à une feuille de calcul Excel, mais avec des règles de calcul bien précises : on peut **additionner** deux tableaux, **multiplier** un tableau par un nombre, ou **multiplier deux tableaux entre eux**. Les matrices servent à modéliser des situations où beaucoup de données évoluent ensemble : stocks et prix, production d'ateliers, images (un pixel = un nombre dans un tableau), graphismes 3D, réseaux de neurones, statistiques...

!!! tip "L'idée à retenir pour tout le chapitre"
    Une matrice est un tableau **rangé en lignes et en colonnes**, et **tout le calcul repose sur ce rangement** : pour additionner, on additionne **case par case** ; pour multiplier deux matrices, on combine **les lignes de la première avec les colonnes de la seconde**. Avant chaque calcul, pose-toi la question : **« est-ce que les tailles sont compatibles ? »**

!!! note "Où en est-on dans le cours ?"
    Ce chapitre s'arrête au **produit de deux matrices**. La suite du cours (matrice inverse, déterminant, résolution de systèmes) viendra ensuite.

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Définition : lignes, colonnes, coefficients | Exercices 1 et 2 |
| 2 | Les matrices particulières | Exercice 2 |
| 3 | Somme de deux matrices | Exercice 3 |
| 4 | Produit d'une matrice par un réel | Exercice 3 |
| 5 | Produit de deux matrices | Exercices 4, 5 et 6 |
| 6 | Les matrices en programmation | (dans le cours) |

---

## 1. Définition d'une matrice

### Un exemple pour comprendre

Trois ateliers **A₁, A₂, A₃** fabriquent deux produits **P₁ et P₂**. Sur une période donnée :

- A₁ produit 2 P₁ et 3 P₂
- A₂ produit 2 P₁ et 4 P₂
- A₃ produit 4 P₁ et 3 P₂

On range ces informations dans un tableau : **une ligne par produit**, **une colonne par atelier**.

```text
         A₁  A₂  A₃
  P₁  (  2   2   4  )
  P₂  (  3   4   3  )
```

On note cette matrice :

```text
M₁ = ( 2  2  4 )
     ( 3  4  3 )
```

C'est une matrice de **2 lignes** et **3 colonnes**.

### Définition

Soient `n` et `p` deux entiers non nuls. Une **matrice** `A` à `n` lignes et `p` colonnes est un tableau de nombres rangés sur `n` lignes et `p` colonnes. On la note `A = (aᵢⱼ)`.

```text
        colonne 1  colonne 2  ...  colonne p
ligne 1 (  a₁₁       a₁₂      ...     a₁ₚ  )
ligne 2 (  a₂₁       a₂₂      ...     a₂ₚ  )
  ...   (  ...       ...      ...     ...  )
ligne n (  aₙ₁       aₙ₂      ...     aₙₚ  )
```

| Notation | Signification |
|---|---|
| `aᵢⱼ` | le **coefficient** situé à la **ligne `i`** et à la **colonne `j`** |
| `n × p` | la **dimension** (ou « taille ») de la matrice : `n` lignes, `p` colonnes |
| `Mₙ,ₚ(ℝ)` | l'**ensemble** de toutes les matrices à `n` lignes et `p` colonnes dont les coefficients sont des réels |

!!! warning "Toujours dans l'ordre : ligne d'abord, colonne ensuite"
    Dans `aᵢⱼ`, le **premier** indice est la **ligne**, le **second** est la **colonne**. Retiens « **L**igne puis **C**olonne ». Par exemple `a₂₃` est le nombre de la **2ᵉ ligne**, **3ᵉ colonne**. De même, une matrice `2 × 3` a 2 lignes et 3 colonnes (et **pas** l'inverse).

### Exemple

```text
A = ( 6  2  3 )
    ( 7  1  8 )
    ( 5  4  9 )
```

- `A` est une matrice de dimension **3 × 3** (3 lignes, 3 colonnes).
- `a₁₁ = 6` (ligne 1, colonne 1)
- `a₂₃ = 8` (ligne 2, colonne 3)
- `a₃₂ = 4` (ligne 3, colonne 2)

!!! tip "Astuce pour lire un coefficient"
    Pour trouver `aᵢⱼ` : **descends** jusqu'à la ligne `i` avec le doigt, puis **avance** vers la droite jusqu'à la colonne `j`.

### Matrice carrée

Une matrice qui a **autant de lignes que de colonnes** est dite **carrée**. On parle de matrice carrée **d'ordre `n`** lorsqu'elle est de dimension `n × n`. La matrice `A` ci-dessus est une matrice carrée d'ordre 3. On note `Mₙ(ℝ)` l'ensemble des matrices carrées d'ordre `n`.

### Égalité de deux matrices

Deux matrices `A = (aᵢⱼ)` et `B = (bᵢⱼ)` sont **égales** lorsque :

1. elles ont **la même dimension**, et
2. leurs coefficients **à la même place** sont égaux : `aᵢⱼ = bᵢⱼ` pour tous `i` et `j`.

**Exemple :** pour quelles valeurs de `x` et `y` a-t-on l'égalité suivante ?

```text
( 1  x )   ( 1  2 )
( 3  4 ) = ( y  4 )
```

Les deux matrices sont de dimension `2 × 2`. On compare les cases **une à une** :

- ligne 1, colonne 2 : `x = 2`
- ligne 2, colonne 1 : `3 = y`

Les matrices sont égales **si et seulement si `x = 2` et `y = 3`**. (Les autres cases, 1 et 4, sont déjà égales.)

**À toi de t'entraîner :** exercices 1 et 2.

---

## 2. Les matrices particulières

| Nom | Description | Exemple |
|---|---|---|
| **Matrice nulle** | Tous ses coefficients valent 0. On la note `0` (ou `0ₙ,ₚ`) | `( 0 0 0 ; 0 0 0 )` |
| **Matrice colonne** | Une **seule colonne** | `( 4 ; 7 ; 2 )` |
| **Matrice ligne** | Une **seule ligne** | `( 4  7  2 )` |
| **Matrice diagonale** | Matrice **carrée** dont tous les coefficients **en dehors de la diagonale** sont nuls | voir ci-dessous |
| **Matrice identité** `Iₙ` | Matrice carrée d'ordre `n` avec des **1 sur la diagonale** et des **0 partout ailleurs** | voir ci-dessous |

La **diagonale** (ou diagonale principale) est la ligne qui part du coin **en haut à gauche** et descend vers le coin **en bas à droite** : ce sont les coefficients `a₁₁, a₂₂, a₃₃, ...`

```text
Matrice diagonale :          Matrices identité :

( 2   0   0 )                I₂ = ( 1  0 )        I₃ = ( 1  0  0 )
( 0  -1   0 )                     ( 0  1 )             ( 0  1  0 )
( 0   0   5 )                                          ( 0  0  1 )
```

!!! note "À quoi sert la matrice identité ?"
    Elle joue le **même rôle que le nombre 1** pour la multiplication : multiplier une matrice par `Iₙ` ne la change pas (voir la partie 5). De même, la matrice nulle joue le rôle du nombre 0.

---

## 3. Somme de deux matrices

### Règle

On ne peut additionner que **deux matrices de même dimension**. La somme `A + B` est la matrice dont chaque coefficient est la **somme des deux coefficients situés à la même place** :

```text
A + B = (aᵢⱼ + bᵢⱼ)
```

**Exemple :**

```text
( 1   4   0 )   ( 0  -1   3 )   ( 1+0    4+(-1)    0+3  )   ( 1  3  3 )
(-2   0  10 ) + ( 4   5  -2 ) = (-2+4    0+5      10+(-2))  = ( 2  5  8 )
```

!!! warning "Dimensions différentes : addition impossible"
    On ne peut **pas** additionner une matrice `2 × 3` et une matrice `3 × 2` (il n'y a pas de « case à la même place »). Ce n'est pas un calcul qui donne zéro : il **n'existe pas**.

### La différence

On soustrait de la même façon, case par case : `A − B = (aᵢⱼ − bᵢⱼ)`.

**À toi de t'entraîner :** exercice 3.

---

## 4. Produit d'une matrice par un réel

### Règle

Soit une matrice `A = (aᵢⱼ)` et un réel `k`. La matrice `kA` s'obtient en **multipliant chaque coefficient de `A` par `k`** :

```text
kA = (k × aᵢⱼ)
```

**Exemple dans la vie réelle.** On reprend la matrice de production `M₁` de la partie 1. Si les ateliers gardent le même rythme pendant **3 périodes**, la production totale est :

```text
3 × M₁ = 3 × ( 2  2  4 )   ( 6   6  12 )
             ( 3  4  3 ) = ( 9  12   9 )
```

Chaque nombre est multiplié par 3 : l'atelier A₃ produit 12 P₁ sur 3 périodes (4 × 3).

### Les propriétés

Soient `A`, `B`, `C` des matrices de même dimension, et `λ`, `γ` des réels.

!!! tip "Propriétés"
    - L'addition est **commutative** : `A + B = B + A`
    - L'addition est **associative** : `(A + B) + C = A + (B + C)`
    - La multiplication par un réel est **distributive** sur les réels : `(λ + γ)A = λA + γA`
    - La multiplication par un réel est **distributive** sur les matrices : `λ(A + B) = λA + λB`

**En gros :** pour la somme et la multiplication par un réel, **les matrices se comportent comme les nombres**. On peut développer et réduire comme d'habitude.

**Exemple :** 4A − 2B se calcule en deux temps : on calcule `4A`, puis `2B`, puis on soustrait case par case.

**À toi de t'entraîner :** exercice 3, questions 2 et 4.

---

## 5. Produit de deux matrices

C'est **la partie la plus importante** du chapitre. Ici, on **ne multiplie pas case par case** !

### Quand peut-on multiplier ?

!!! tip "Condition de compatibilité"
    On peut calculer `A × B` **seulement si le nombre de colonnes de `A` est égal au nombre de lignes de `B`.**

    Si `A` est de dimension **n × p** et `B` de dimension **p × q**, alors `A × B` existe et est de dimension **n × q**.

On écrit les dimensions côte à côte pour vérifier :

```text
   A       ×      B       =     AB
(n × p)       (p × q)        (n × q)
     └──égaux──┘
```

Les deux nombres du **milieu** doivent être **égaux** (c'est `p`), et le résultat a les dimensions des deux nombres **extérieurs** (`n × q`).

| `A` | `B` | `A × B` ? | Dimension du résultat |
|---|---|---|---|
| 2 × 3 | 3 × 2 | **possible** | 2 × 2 |
| 3 × 3 | 3 × 1 | **possible** | 3 × 1 |
| 2 × 3 | 2 × 3 | **impossible** (3 ≠ 2) | n'existe pas |

### Comment calculer un coefficient

Le coefficient situé à la **ligne `i`, colonne `j`** du produit `AB` est obtenu avec **la ligne `i` de `A`** et **la colonne `j` de `B`** : on multiplie les coefficients **deux à deux** dans l'ordre, puis on **additionne**.

```text
cᵢⱼ = aᵢ₁ × b₁ⱼ + aᵢ₂ × b₂ⱼ + ... + aᵢₚ × bₚⱼ
```

**Exemple pas à pas :**

```text
A = ( 2  2  4 )         B = ( 1  2 )
    ( 3  4  3 )             ( 2  3 )
                            ( 1  2 )
```

`A` est de dimension 2 × 3 et `B` de dimension 3 × 2 : le produit existe et sera de dimension **2 × 2**.

| Coefficient | Ligne de `A` | Colonne de `B` | Calcul | Résultat |
|---|---|---|---|---|
| `c₁₁` | ligne 1 : (2 2 4) | colonne 1 : (1 2 1) | 2×1 + 2×2 + 4×1 | **10** |
| `c₁₂` | ligne 1 : (2 2 4) | colonne 2 : (2 3 2) | 2×2 + 2×3 + 4×2 | **18** |
| `c₂₁` | ligne 2 : (3 4 3) | colonne 1 : (1 2 1) | 3×1 + 4×2 + 3×1 | **14** |
| `c₂₂` | ligne 2 : (3 4 3) | colonne 2 : (2 3 2) | 3×2 + 4×3 + 3×2 | **24** |

```text
A × B = ( 10  18 )
        ( 14  24 )
```

!!! tip "L'astuce pour ne pas se tromper : la disposition en croix"
    On écrit `B` **au-dessus et à droite** de `A`, et le résultat se place **à l'intersection**. Chaque case du résultat se calcule avec **la ligne à sa gauche** et **la colonne au-dessus**.

    ```text
                      B
                   ( 1  2 )
                   ( 2  3 )
                   ( 1  2 )
            A
    ( 2  2  4 )   ( 10  18 )     ← ligne 1 de A  × colonnes de B
    ( 3  4  3 )   ( 14  24 )     ← ligne 2 de A  × colonnes de B
    ```

### Cas fréquent : une matrice multipliée par une colonne

Si `B` est une **matrice colonne**, le résultat est aussi une **matrice colonne**. Chaque ligne de `A` donne **un seul nombre**.

```text
( 1  2 ) × ( 5 ) = ( 1×5 + 2×6 ) = ( 17 )
( 3  4 )   ( 6 )   ( 3×5 + 4×6 )   ( 39 )
```

C'est ce qui sert à calculer des **totaux** (un stock × un prix, par exemple : voir l'exercice 6).

### Les propriétés du produit

Soient `A ∈ Mₙ,ₚ(ℝ)`, `B ∈ Mₚ,q(ℝ)` et `C ∈ M_q,r(ℝ)` (tailles compatibles) :

!!! tip "Propriétés"
    - Le produit est **associatif** : `(AB)C = A(BC)`
    - Le produit est **distributif** sur l'addition : `A(B + C) = AB + AC` et `(A + B)C = AC + BC`
    - Si `A` est **carrée d'ordre `n`**, alors `A × Iₙ = Iₙ × A = A`, et `A × 0ₙ = 0ₙ × A = 0ₙ`

### Le piège principal : AB ≠ BA

!!! warning "Attention : le produit de matrices n'est pas commutatif"
    **En général, `AB ≠ BA`.** L'**ordre** compte ! Parfois `AB` existe et `BA` n'existe même pas. Même quand les deux existent, ils sont souvent différents.

**Exemple avec deux matrices carrées :**

```text
A = ( 1  1 )     B = ( 1  0 )
    ( 0  1 )         ( 1  1 )

A × B = ( 1×1 + 1×1    1×0 + 1×1 ) = ( 2  1 )
        ( 0×1 + 1×1    0×0 + 1×1 )   ( 1  1 )

B × A = ( 1×1 + 0×0    1×1 + 0×1 ) = ( 1  1 )
        ( 1×1 + 1×0    1×1 + 1×1 )   ( 1  2 )
```

`AB ≠ BA`. Il faut donc **toujours respecter l'ordre** des matrices.

**À toi de t'entraîner :** exercices 4, 5 et 6.

---

## 6. Les matrices en programmation

En Python, on représente une matrice par une **liste de listes** (une liste par ligne), ou on utilise la bibliothèque **NumPy**.

```python
import numpy as np

A = np.array([[2, 2, 4],
              [3, 4, 3]])
B = np.array([[1, 2],
              [2, 3],
              [1, 2]])

print(A.shape)    # (2, 3)  -> 2 lignes, 3 colonnes
print(A[0, 2])    # 4       -> a_13 (ATTENTION : numérotation à partir de 0)
print(A + A)      # somme, case par case
print(3 * A)      # produit par un réel
print(A @ B)      # produit de matrices : [[10 18] [14 24]]
```

| Je veux... | NumPy |
|---|---|
| La dimension | `A.shape` |
| Le coefficient ligne `i`, colonne `j` | `A[i-1, j-1]` (les indices commencent à **0**) |
| La somme `A + B` | `A + B` |
| Le produit par un réel `kA` | `k * A` |
| Le produit de matrices `AB` | `A @ B` |

!!! warning "Deux pièges en Python"
    - `A * B` **ne fait pas le produit de matrices** : il multiplie **case par case**. Pour le vrai produit, il faut l'opérateur **`@`**.
    - Les indices commencent à **0** : le coefficient `a₁₁` du cours s'écrit `A[0, 0]`.

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Relis la partie correspondante **avant** de regarder le corrigé, et essaie d'abord seul sur une feuille. Tu peux vérifier tes résultats avec NumPy (partie 6).

## Exercice 1 : dimension et coefficients

**Cours associé : partie 1 (dimension, notation `aᵢⱼ`).**

Donner la dimension, et les coefficients d'indices (1, 1), (3, 2) et (1, 2) de la matrice suivante :

```text
A = ( 0   -42   7   0 )
    ( 3   0,1  10   0 )
    ( 5    8    1   0 )
```

!!! success "Corrigé"
    **Dimension.** On compte les lignes : 3. On compte les colonnes : 4. `A` est de dimension **3 × 4** (`A ∈ M₃,₄(ℝ)`). Ce n'est **pas** une matrice carrée.

    **Les coefficients** (ligne d'abord, colonne ensuite) :

    | Indice | Où ? | Valeur |
    |---|---|---|
    | (1, 1) | ligne 1, colonne 1 | **a₁₁ = 0** |
    | (3, 2) | ligne 3, colonne 2 | **a₃₂ = 8** |
    | (1, 2) | ligne 1, colonne 2 | **a₁₂ = −42** |

## Exercice 2 : construire une matrice avec une formule

**Cours associé : parties 1 et 2 (coefficient `aᵢⱼ`, matrice carrée).**

On considère les matrices `A = (aᵢⱼ)` et `B = (bᵢⱼ)` carrées d'ordre 3, définies par `aᵢⱼ = 4i − j` et `bᵢⱼ = j`. Écrire ces matrices.

!!! success "Corrigé"
    Une matrice carrée d'ordre 3 a 3 lignes et 3 colonnes : `i` et `j` varient de 1 à 3. On calcule **chaque coefficient** avec la formule.

    **Matrice A : `aᵢⱼ = 4i − j`**

    | | `j = 1` | `j = 2` | `j = 3` |
    |---|---|---|---|
    | `i = 1` | 4×1 − 1 = **3** | 4×1 − 2 = **2** | 4×1 − 3 = **1** |
    | `i = 2` | 4×2 − 1 = **7** | 4×2 − 2 = **6** | 4×2 − 3 = **5** |
    | `i = 3` | 4×3 − 1 = **11** | 4×3 − 2 = **10** | 4×3 − 3 = **9** |

    ```text
    A = (  3   2   1 )
        (  7   6   5 )
        ( 11  10   9 )
    ```

    **Matrice B : `bᵢⱼ = j`.** Le coefficient ne dépend que de la **colonne** `j` : toute la colonne 1 vaut 1, toute la colonne 2 vaut 2, toute la colonne 3 vaut 3.

    ```text
    B = ( 1  2  3 )
        ( 1  2  3 )
        ( 1  2  3 )
    ```

## Exercice 3 : somme, différence et multiplication par un réel

**Cours associé : parties 3 et 4.**

On donne les matrices :

```text
A = ( -3    4   90 )          B = ( -2  -4   8 )
    (  1  -10    5 )              (  2   0   5 )
```

Calculer à la main puis vérifier à la calculatrice : 1. `A + B`   2. `3 × A`   3. `A − B`   4. `4A − 2B`

!!! success "Corrigé"
    `A` et `B` ont la même dimension (2 × 3) : la somme et la différence existent.

    **1. A + B** (on additionne case par case)

    ```text
    A + B = ( -3+(-2)    4+(-4)    90+8 ) = ( -5   0  98 )
            (  1+2     -10+0       5+5  )   (  3 -10  10 )
    ```

    **2. 3 × A** (on multiplie chaque coefficient par 3)

    ```text
    3A = ( -9    12   270 )
         (  3   -30    15 )
    ```

    **3. A − B** (on soustrait case par case)

    ```text
    A − B = ( -3-(-2)    4-(-4)    90-8 ) = ( -1   8  82 )
            (  1-2     -10-0        5-5 )   ( -1 -10   0 )
    ```

    **4. 4A − 2B.** On calcule d'abord `4A` et `2B`, puis on soustrait.

    ```text
    4A = ( -12   16  360 )        2B = ( -4  -8  16 )
         (   4  -40   20 )             (  4   0  10 )

    4A − 2B = ( -12-(-4)    16-(-8)    360-16 ) = ( -8   24  344 )
              (   4-4      -40-0        20-10 )   (  0  -40   10 )
    ```

    !!! tip "Piège des signes"
        Quand on soustrait un coefficient **négatif**, on **ajoute** : `−12 − (−4) = −12 + 4 = −8`.

    **Vérification avec Python :**

    ```python
    import numpy as np
    A = np.array([[-3, 4, 90], [1, -10, 5]])
    B = np.array([[-2, -4, 8], [2, 0, 5]])
    print(A + B)
    print(3 * A)
    print(A - B)
    print(4 * A - 2 * B)
    ```

## Exercice 4 : produits de matrices à la main

**Cours associé : partie 5 (produit de deux matrices).**

Calculer manuellement les produits de matrices suivants :

```text
a)  ( 2  0 ) × (  2  -2 )
    ( 0  2 )   (  3   2 )

b)  (  1   2   4 )   ( 1 )
    (  2  -5   2 ) × ( 3 )
    ( -3   1   1 )   ( 4 )

c)  (  1  -1   1 )   (  3   0  -1 )
    (  3   0   6 ) × ( -2   1   7 )
    (  0   2   1 )   (  1   0   1 )
```

!!! success "Corrigé"
    **a) (2 × 2) × (2 × 2) → résultat 2 × 2**

    ```text
    c₁₁ = 2×2 + 0×3 = 4         c₁₂ = 2×(-2) + 0×2 = -4
    c₂₁ = 0×2 + 2×3 = 6         c₂₂ = 0×(-2) + 2×2 = 4

    résultat = ( 4  -4 )
               ( 6   4 )
    ```

    (La première matrice est `2 × I₂` : multiplier par elle revient à tout doubler, comme `2 × B`.)

    **b) (3 × 3) × (3 × 1) → résultat 3 × 1.** Chaque ligne de la grande matrice se combine avec la colonne.

    ```text
    ligne 1 : 1×1 + 2×3 + 4×4    = 1 + 6 + 16 = 23
    ligne 2 : 2×1 + (-5)×3 + 2×4 = 2 - 15 + 8 = -5
    ligne 3 : (-3)×1 + 1×3 + 1×4 = -3 + 3 + 4 =  4

    résultat = ( 23 )
               ( -5 )
               (  4 )
    ```

    **c) (3 × 3) × (3 × 3) → résultat 3 × 3.** On calcule les 9 coefficients (ligne `i` de la première × colonne `j` de la seconde). Les colonnes de la seconde matrice sont : C₁ = (3, −2, 1), C₂ = (0, 1, 0), C₃ = (−1, 7, 1).

    | | Colonne 1 (3, −2, 1) | Colonne 2 (0, 1, 0) | Colonne 3 (−1, 7, 1) |
    |---|---|---|---|
    | **Ligne 1 (1, −1, 1)** | 3 + 2 + 1 = **6** | 0 − 1 + 0 = **−1** | −1 − 7 + 1 = **−7** |
    | **Ligne 2 (3, 0, 6)** | 9 + 0 + 6 = **15** | 0 + 0 + 0 = **0** | −3 + 0 + 6 = **3** |
    | **Ligne 3 (0, 2, 1)** | 0 − 4 + 1 = **−3** | 0 + 2 + 0 = **2** | 0 + 14 + 1 = **15** |

    ```text
    résultat = (  6  -1  -7 )
               ( 15   0   3 )
               ( -3   2  15 )
    ```

## Exercice 5 : puissances d'une matrice et équation matricielle

**Cours associé : partie 5 (produit, matrices carrées) et partie 3 (somme).**

Soit la matrice :

```text
F = ( 1   3  0 )
    ( 0  -1  1 )
    ( 2   1  0 )
```

1. Calculer `F²` puis `F³`.
2. Déterminer la matrice carrée d'ordre 3 `A` telle que `F² + A = F³`.

!!! success "Corrigé"
    **1. `F²` = `F × F`**

    On combine chaque ligne de `F` avec chaque colonne de `F`. Colonnes de `F` : C₁ = (1, 0, 2), C₂ = (3, −1, 1), C₃ = (0, 1, 0).

    | | C₁ (1, 0, 2) | C₂ (3, −1, 1) | C₃ (0, 1, 0) |
    |---|---|---|---|
    | **L₁ (1, 3, 0)** | 1 + 0 + 0 = **1** | 3 − 3 + 0 = **0** | 0 + 3 + 0 = **3** |
    | **L₂ (0, −1, 1)** | 0 + 0 + 2 = **2** | 0 + 1 + 1 = **2** | 0 − 1 + 0 = **−1** |
    | **L₃ (2, 1, 0)** | 2 + 0 + 0 = **2** | 6 − 1 + 0 = **5** | 0 + 1 + 0 = **1** |

    ```text
    F² = ( 1  0   3 )
         ( 2  2  -1 )
         ( 2  5   1 )
    ```

    **`F³` = `F² × F`** (on utilise `F²` à gauche, `F` à droite) :

    | | C₁ (1, 0, 2) | C₂ (3, −1, 1) | C₃ (0, 1, 0) |
    |---|---|---|---|
    | **L₁ de F² (1, 0, 3)** | 1 + 0 + 6 = **7** | 3 + 0 + 3 = **6** | 0 + 0 + 0 = **0** |
    | **L₂ de F² (2, 2, −1)** | 2 + 0 − 2 = **0** | 6 − 2 − 1 = **3** | 0 + 2 + 0 = **2** |
    | **L₃ de F² (2, 5, 1)** | 2 + 0 + 2 = **4** | 6 − 5 + 1 = **2** | 0 + 5 + 0 = **5** |

    ```text
    F³ = ( 7  6  0 )
         ( 0  3  2 )
         ( 4  2  5 )
    ```

    !!! tip "Vérification possible"
        On peut aussi calculer `F³ = F × F²` : d'après l'associativité (`F(FF) = (FF)F`), on doit obtenir **exactement la même matrice**. C'est un bon moyen de détecter une erreur de calcul.

    **2. Résoudre `F² + A = F³`.** Comme pour des nombres, on **soustrait `F²` des deux côtés** : `A = F³ − F²`. On soustrait case par case :

    ```text
    A = ( 7-1   6-0   0-3 )   (  6   6  -3 )
        ( 0-2   3-2   2-(-1)) = ( -2   1   3 )
        ( 4-2   2-5   5-1 )   (  2  -3   4 )
    ```

    **A = ( 6 6 −3 ; −2 1 3 ; 2 −3 4 )**

## Exercice 6 : stock de téléviseurs

**Cours associé : partie 5 (produit de matrices, matrice × colonne).**

L'inventaire de téléviseurs de type A et B, en stock dans trois points de vente de la grande chaîne Tardy, est donné par la matrice `M`, où les **lignes** indiquent les stocks disponibles dans chacun des 3 points de vente. Le prix des téléviseurs de type A et B est donné par la matrice `N` :

```text
M = (  8  11 )          N = ( 300 )
    ( 17  15 )              ( 500 )
    ( 12   1 )
```

1. Que représente le nombre 17 ?
2. Calculer le produit `M × N`.
3. Que représentent les nombres obtenus dans la matrice `M × N` ?
4. Quelle est la valeur du stock dans le premier lieu de vente ?

!!! success "Corrigé"
    **1. Le nombre 17.** Il est à la **ligne 2, colonne 1**. Les lignes sont les points de vente, et les colonnes sont les types (A puis B). Donc 17 est le **nombre de téléviseurs de type A dans le 2ᵉ point de vente**.

    **2. Le produit `M × N`.** `M` est de dimension 3 × 2 et `N` de dimension 2 × 1 : le produit existe et sera de dimension **3 × 1**.

    ```text
    ligne 1 : 8×300  + 11×500 = 2 400 + 5 500 =  7 900
    ligne 2 : 17×300 + 15×500 = 5 100 + 7 500 = 12 600
    ligne 3 : 12×300 +  1×500 = 3 600 +   500 =  4 100

    M × N = (  7 900 )
            ( 12 600 )
            (  4 100 )
    ```

    **3. Interprétation.** Chaque ligne de `M` (les stocks d'un point de vente) est multipliée par les prix (type A × prix de A, plus type B × prix de B). Chaque nombre de `M × N` est donc **la valeur totale du stock d'un point de vente** (en euros, si les prix sont en euros).

    **4. Le premier lieu de vente.** C'est le premier coefficient de `M × N` : **7 900 €** (8 téléviseurs A à 300 € et 11 téléviseurs B à 500 €).

    !!! note "Pourquoi le produit de matrices est le bon outil ici"
        Dès qu'on veut calculer « **quantité × prix**, puis additionner » pour **plusieurs lignes à la fois**, c'est exactement la définition du produit d'une matrice par une colonne. Avec NumPy : `M @ N`.

---

# Aide-mémoire

## Les calculs en un coup d'œil

| Je veux... | Condition | Méthode | Partie |
|---|---|---|---|
| Lire `aᵢⱼ` | : | **Ligne `i`**, puis **colonne `j`** | 1 |
| Donner la dimension | : | `n` lignes × `p` colonnes | 1 |
| `A + B` ou `A − B` | **même dimension** | Case par case | 3 |
| `kA` | aucune | **Chaque** coefficient × `k` | 4 |
| `A × B` | colonnes de `A` = lignes de `B` | **Ligne de `A` × colonne de `B`**, on additionne | 5 |
| Dimension de `A × B` | (n×p) × (p×q) | **n × q** | 5 |

## Erreurs fréquentes

- **Inverser lignes et colonnes** : une matrice `2 × 3` a **2 lignes** et 3 colonnes. Et `aᵢⱼ`, c'est ligne `i`, colonne `j`.
- **Additionner deux matrices de dimensions différentes** : c'est impossible.
- **Multiplier case par case** pour un produit de matrices : faux. On combine **lignes × colonnes**. (La multiplication case par case n'existe qu'avec un nombre réel, `kA`.)
- **Oublier de vérifier la compatibilité** des tailles avant un produit.
- **Penser que `AB = BA`** : en général, c'est faux. L'**ordre** compte.
- **Oublier de multiplier tous les coefficients** dans `kA`, ou se tromper dans les signes avec `A − B` quand `B` contient des négatifs.
- **En Python**, utiliser `A * B` au lieu de `A @ B`, ou oublier que les indices commencent à 0.
