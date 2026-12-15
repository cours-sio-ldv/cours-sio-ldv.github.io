# L'arithmétique

L'arithmétique, c'est l'étude des **nombres entiers** : on les découpe, on cherche ce qui les compose, on regarde ce qu'ils ont en commun. En informatique, on s'en sert tout le temps : trouver le reste d'une division (`%`), vérifier qu'un nombre est pair, simplifier une fraction, planifier des tâches qui se répètent, chiffrer des données avec le système **RSA**...

!!! tip "L'idée à retenir pour tout le chapitre"
    Un entier peut être **découpé en briques** : ses **diviseurs**. Les briques les plus petites, celles qu'on ne peut plus découper, sont les **nombres premiers**. Presque tout le chapitre consiste à utiliser ces briques pour comparer deux nombres : ce qu'ils ont **en commun** (PGCD) et ce qu'il faut pour les **faire coïncider** (PPCM).

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | La division euclidienne | Exercices 1, 2 et 3 |
| 2 | Multiples et diviseurs | Exercices 4, 5, 6, 7 et 8 |
| 3 | Les nombres premiers | Exercices 9 et 10 |
| 4 | Décomposer un nombre et compter ses diviseurs | Exercices 11 et 12 |
| 5 | Le PGCD et les nombres premiers entre eux | Exercices 13 et 14 |
| 6 | Le PPCM | Exercice 15 |
| 7 | L'arithmétique en programmation | (dans le cours) |

!!! note "Et la suite ?"
    Les restes de division sont le point de départ du chapitre suivant : [les congruences](congruences.md).

---

## 1. La division euclidienne

### L'idée

C'est la division que tu faisais à l'école primaire, celle **avec un reste** : on cherche **combien de fois** un nombre en contient un autre, et **ce qu'il reste**.

**Exemple :** on partage 23 bonbons entre 4 enfants. Chacun en reçoit 5, et il en reste 3.

```text
23 = 4 × 5 + 3
```

### Définition

Soient deux entiers naturels `a` et `b`, avec `b ≠ 0`. **Effectuer la division euclidienne de `a` par `b`**, c'est trouver deux entiers naturels `q` et `r` tels que :

```text
a = b × q + r      avec      0 ≤ r < b
```

| Lettre | Nom | Dans l'exemple 23 ÷ 4 |
|---|---|---|
| `a` | le **dividende** (ce qu'on divise) | 23 |
| `b` | le **diviseur** (par quoi on divise) | 4 |
| `q` | le **quotient** (combien de fois ça rentre) | 5 |
| `r` | le **reste** (ce qui n'est pas rentré) | 3 |

!!! warning "Pourquoi `r < b` ?"
    Si le reste était plus grand que le diviseur, on pourrait encore « faire rentrer » `b` une fois de plus. Exemple : `23 = 4 × 4 + 7` est vrai, mais ce n'est **pas** la division euclidienne, car 7 n'est pas inférieur à 4. Le reste est toujours **strictement plus petit** que le diviseur.

### Le théorème : un seul résultat possible

Le quotient et le reste **existent toujours** et sont **uniques** : pour deux entiers `a` et `b` (avec `b ≠ 0`), il n'existe qu'**un seul couple** `(q, r)` qui convient. Il n'y a donc jamais d'hésitation sur le résultat.

### Autres exemples

| Division | Écriture | Quotient | Reste |
|---|---|---|---|
| 17 par 5 | 17 = 5 × 3 + 2 | 3 | 2 |
| 40 par 8 | 40 = 8 × 5 + 0 | 5 | 0 |
| 4 par 9 | 4 = 9 × 0 + 4 | 0 | 4 |

!!! tip "Cas particuliers à comprendre"
    - Quand le **reste vaut 0**, `b` « rentre » exactement dans `a` : on dit que `a` est un **multiple** de `b` (voir partie 2).
    - Quand `a < b`, le quotient vaut 0 et le reste est `a` lui-même.

### Avec un programme

La division euclidienne existe dans tous les langages. En **Python**, `//` donne le quotient et `%` donne le reste. En **Batch**, `/` donne le quotient entier et `%%` le reste (c'est le `%` doublé dont on parle dans le cours de Batch).

| | Python | Batch |
|---|---|---|
| Quotient de 23 par 4 | `23 // 4` → `5` | `set /a q = 23 / 4` → `5` |
| Reste de 23 par 4 | `23 % 4` → `3` | `set /a r = 23 %% 4` → `3` |
| Les deux d'un coup | `divmod(23, 4)` → `(5, 3)` | (pas d'équivalent) |

**À toi de t'entraîner :** exercices 1, 2 et 3.

---

## 2. Multiples et diviseurs

### Définition

Soient `a` et `b` deux entiers. On dit que :

- `a` est un **multiple** de `b`
- `b` est un **diviseur** de `a`

s'il existe un entier `q` tel que :

```text
a = b × q
```

On note alors **`b | a`** (se lit « `b` divise `a` »).

!!! note "Autrement dit"
    `b` est un diviseur de `a` quand **la division de `a` par `b` tombe juste** (le reste vaut 0). Les multiples de 6 sont les nombres de la table de 6 : 0, 6, 12, 18, 24...

### Exemples à savoir compléter

| Phrase | Réponse | Pourquoi |
|---|---|---|
| 48 est un ... de 6 | **multiple** | 48 = 6 × 8 |
| 7 est un ... de 56 | **diviseur** | 56 = 7 × 8 |
| Tout entier est un ... de 1 | **multiple** | n = 1 × n |
| Tout entier est un ... de 0 | **diviseur** | 0 = n × 0 |
| Liste des diviseurs de 15 | **1, 3, 5, 15** | 15 = 1×15 = 3×5 |

!!! tip "Remarque à retenir"
    Tout entier naturel `n` admet **au moins deux diviseurs : 1 et lui-même**. Pour trouver tous les diviseurs d'un petit nombre, on les cherche **par paires** : 15 = 1 × 15, puis 15 = 3 × 5. On s'arrête quand les paires se répètent.

### Les critères de divisibilité

Ce sont des **raccourcis** pour savoir si un nombre est un multiple de 2, 3, 5... sans faire la division.

| Un nombre est multiple de... | si... | Exemple |
|---|---|---|
| **2** | il se termine par 0, 2, 4, 6 ou 8 (il est **pair**) | 1 348 ✓ |
| **3** | la **somme de ses chiffres** est un multiple de 3 | 4 512 : 4+5+1+2 = 12 ✓ |
| **5** | il se termine par **0 ou 5** | 735 ✓ |
| **9** | la **somme de ses chiffres** est un multiple de 9 | 7 128 : 7+1+2+8 = 18 ✓ |
| **10** | il se termine par **0** | 340 ✓ |

!!! note "Pourquoi le critère du 3 marche"
    Prenons 4 512 = 4×1000 + 5×100 + 1×10 + 2. Or 1000, 100 et 10 valent chacun « un multiple de 3 (ou de 9) **plus 1** » : 1000 = 999 + 1, 100 = 99 + 1, 10 = 9 + 1. Il reste donc la somme des chiffres, 4+5+1+2, plus des paquets de 9 qui sont des multiples de 3. C'est aussi ce qui explique le critère du 9, et c'est le même raisonnement qu'on refera avec les [congruences](congruences.md).

### Deux propositions utiles

!!! tip "Propositions"
    1. Si `a | c`, alors pour **tout** entier `b`, `a | b×c`.
    2. Si `c | a` et `c | b`, alors pour **tous** entiers `u` et `v`, `c | (a×u + b×v)`.

**En clair :**

1. Si `a` divise `c`, alors `a` divise aussi tous les multiples de `c`. (Exemple : 3 divise 12, donc 3 divise 12×7 = 84.)
2. Si `c` divise deux nombres, alors `c` divise **n'importe quelle combinaison** de ces deux nombres (additions, soustractions, multiplications par un entier).

**Exemple :** 5 | 15 et 5 | 20. Donc 5 divise 15 + 20 = 35, et aussi 2×15 + 3×20 = 90.

!!! note "Pourquoi c'est vrai ?"
    Si `a = c×k` et `b = c×m`, alors `a×u + b×v = c×k×u + c×m×v = c × (k×u + m×v)`. On peut donc **factoriser par `c`** : le résultat est bien un multiple de `c`. Retiens ce réflexe : **pour montrer qu'un nombre est un multiple de `c`, on le factorise par `c`.**

**À toi de t'entraîner :** exercices 4, 5, 6, 7 et 8.

---

## 3. Les nombres premiers

### Définition

Un **nombre premier** est un entier naturel qui admet **exactement deux diviseurs** positifs distincts : **1 et lui-même**. Il y en a une **infinité**. Un nombre qui n'est pas premier est dit **composé**.

### Exemples

| Nombre | Premier ? | Pourquoi |
|---|---|---|
| 1 | **non** | un seul diviseur (lui-même), il en faut deux |
| 2 | **oui** | diviseurs : 1 et 2 |
| 6 | **non** | diviseurs : 1, 2, 3, 6 |

!!! tip "À retenir"
    - **1 n'est pas premier.**
    - **2 est le seul nombre premier pair** : tout autre nombre pair est divisible par 2, donc composé.
    - Les premiers nombres premiers : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37...

### Trouver les nombres premiers : le crible d'Ératosthène

C'est une méthode qui consiste à **barrer** tout ce qui n'est pas premier. Exemple avec les nombres jusqu'à 20 :

| 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| 6 | 7 | 8 | 9 | 10 |
| 11 | 12 | 13 | 14 | 15 |
| 16 | 17 | 18 | 19 | 20 |

**Étapes :**

1. On barre **1** (il n'est pas premier).
2. **2** est premier : on le garde, et on barre tous ses multiples : 4, 6, 8, 10, 12, 14, 16, 18, 20.
3. Le prochain nombre non barré est **3** : on le garde et on barre ses multiples : 6, 9, 12, 15, 18 (certains sont déjà barrés).
4. Le prochain non barré est 4 ? Non, **4 est déjà barré** (multiple de 2). On passe à **5** : on le garde et on barre 10, 15, 20.
5. On continue : tout ce qui reste non barré est premier.

**Résultat :** les nombres premiers inférieurs à 20 sont **2, 3, 5, 7, 11, 13, 17 et 19**.

!!! note "Jusqu'où faut-il aller ?"
    On peut s'arrêter dès que le carré du nombre testé dépasse la limite. Pour un crible jusqu'à 100, il suffit de barrer les multiples de 2, 3, 5 et 7, car 11² = 121 > 100. Cette idée est expliquée juste en dessous.

### Pourquoi les nombres premiers sont importants

Le système de chiffrement **RSA**, très utilisé sur Internet (achats en ligne, HTTPS...), repose sur les nombres premiers. Multiplier deux très grands nombres premiers est facile pour un ordinateur, mais **retrouver ces deux nombres à partir du produit est extrêmement long**. Plus les nombres premiers utilisés sont grands, plus le chiffrement est sûr.

### Deux théorèmes

!!! tip "Théorèmes"
    1. Tout entier naturel `n ≥ 2` admet **au moins un diviseur premier**.
    2. Si `n` n'est **pas premier**, alors il admet un diviseur premier `p` tel que : **2 ≤ p ≤ √n**.

### Conséquence : comment savoir si un nombre est premier

Pour savoir si `n` est premier, on le divise par **tous les nombres premiers inférieurs ou égaux à √n**.

- Si l'un d'eux divise `n`, alors `n` n'est **pas** premier.
- Si aucun ne le divise, alors `n` est **premier**.

!!! note "Pourquoi `√n` suffit ?"
    Si `n = a × b` avec `a ≤ b`, alors `a × a ≤ a × b = n`, donc `a ≤ √n`. Un nombre composé a donc forcément un diviseur plus petit que sa racine carrée. S'il n'y en a pas, c'est qu'il n'y a pas de diviseur du tout, et le nombre est premier. Cela évite de tester des centaines de diviseurs.

**Exemple 1 : 143 est-il premier ?**

√143 ≈ 11,96. Il suffit de tester les premiers jusqu'à 11 : 2, 3, 5, 7, 11. On trouve 143 = 11 × 13. Donc **143 n'est pas premier**.

**Exemple 2 : 97 est-il premier ?**

√97 ≈ 9,8. On teste 2, 3, 5, 7.

| Test | Calcul | Reste |
|---|---|---|
| 97 ÷ 2 | 2 × 48 = 96 | 1 |
| 97 ÷ 3 | 3 × 32 = 96 | 1 |
| 97 ÷ 5 | 5 × 19 = 95 | 2 |
| 97 ÷ 7 | 7 × 13 = 91 | 6 |

Aucun reste n'est nul : **97 est premier**.

**À toi de t'entraîner :** exercices 9 et 10.

---

## 4. Décomposer un nombre et compter ses diviseurs

### 4.1 La décomposition en facteurs premiers

Tout entier supérieur ou égal à 2 s'écrit **de façon unique** comme un **produit de nombres premiers**. C'est sa « carte d'identité ».

**Méthode :** on divise le nombre par le **plus petit nombre premier possible**, puis on recommence avec le quotient, jusqu'à arriver à 1.

**Exemple : 56**

| Nombre | Divisé par | Quotient |
|---|---|---|
| 56 | 2 | 28 |
| 28 | 2 | 14 |
| 14 | 2 | 7 |
| 7 | 7 | 1 |

On lit les diviseurs utilisés : **56 = 2 × 2 × 2 × 7 = 2³ × 7**.

### 4.2 Compter les diviseurs

**Règle :** on écrit la décomposition en facteurs premiers, on prend **l'exposant de chaque facteur, on lui ajoute 1**, puis on **multiplie** les résultats.

**Exemple : 56 = 2³ × 7¹**

- exposant de 2 : 3, et 3 + 1 = 4
- exposant de 7 : 1, et 1 + 1 = 2
- 4 × 2 = **8 diviseurs**

!!! note "Pourquoi « exposant + 1 » ?"
    Un diviseur de 56 s'écrit 2ᵃ × 7ᵇ, avec `a` qui peut valoir 0, 1, 2 ou 3 (**4 choix**) et `b` qui peut valoir 0 ou 1 (**2 choix**). Chaque choix de `a` peut être combiné avec chaque choix de `b` : 4 × 2 = 8 possibilités. Le « +1 » vient du fait que l'exposant **0** est aussi un choix.

### 4.3 Lister tous les diviseurs

On met les puissances de chaque facteur premier de **0 jusqu'à leur exposant**, et on multiplie toutes les combinaisons possibles.

**Exemple : 56 = 2³ × 7**

| | 7⁰ = 1 | 7¹ = 7 |
|---|---|---|
| **2⁰ = 1** | 1 | 7 |
| **2¹ = 2** | 2 | 14 |
| **2² = 4** | 4 | 28 |
| **2³ = 8** | 8 | 56 |

Les diviseurs de 56 sont : **1, 2, 4, 7, 8, 14, 28, 56**.

**Exemple plus gros : 300 = 2² × 3 × 5²**

Nombre de diviseurs : (2+1) × (1+1) × (2+1) = 3 × 2 × 3 = **18 diviseurs**.

Chaque ligne du tableau est une combinaison de `2ᵃ × 3ᵇ`, et les colonnes correspondent aux puissances de 5 :

| 2ᵃ × 3ᵇ | × 5⁰ = ×1 | × 5¹ = ×5 | × 5² = ×25 |
|---|---|---|---|
| 1 | 1 | 5 | 25 |
| 3 | 3 | 15 | 75 |
| 2 | 2 | 10 | 50 |
| 2 × 3 = 6 | 6 | 30 | 150 |
| 4 | 4 | 20 | 100 |
| 4 × 3 = 12 | 12 | 60 | 300 |

**Exemple 2 : 550 a combien de diviseurs ?** 550 = 2 × 5² × 11, donc (1+1) × (2+1) × (1+1) = 2 × 3 × 2 = **12 diviseurs**.

**À toi de t'entraîner :** exercices 11 et 12.

---

## 5. Le PGCD et les nombres premiers entre eux

### Définition

Le **PGCD** de `a` et `b`, noté **PGCD(a ; b)**, est le **Plus Grand Diviseur Commun** à `a` et à `b`.

### Méthode 1 : lister les diviseurs

C'est la méthode la plus simple à comprendre, mais elle devient longue avec de gros nombres.

**Exemple : PGCD(35 ; 56)**

- 35 a pour diviseurs : 1, 5, 7, 35
- 56 a pour diviseurs : 1, 2, 4, 7, 8, 14, 28, 56
- Les diviseurs **communs** : 1 et 7. Le plus grand est 7.

Donc **PGCD(35 ; 56) = 7**.

### Méthode 2 : la décomposition en facteurs premiers

On décompose les deux nombres, puis on garde **les facteurs premiers communs, avec le plus PETIT exposant**.

**Exemple : PGCD(48 ; 124)**

- 48 = 2⁴ × 3
- 124 = 2² × 31
- Facteur commun : seulement 2. Plus petit exposant : 2.

Donc **PGCD(48 ; 124) = 2² = 4**.

### Méthode 3 : l'algorithme d'Euclide

C'est la méthode la plus efficace pour les gros nombres, et celle qu'on programme. On effectue la division euclidienne de `a` par `b`, puis de `b` par le reste obtenu, et ainsi de suite **jusqu'à obtenir un reste nul**. **Le dernier reste non nul est le PGCD.**

!!! note "Pourquoi ça marche ?"
    Si `a = b × q + r`, tout nombre qui divise `a` et `b` divise aussi `r` (grâce à la proposition de la partie 2 : `r = a − b×q`). Les diviseurs communs de `(a, b)` sont donc les mêmes que ceux de `(b, r)`. On remplace le problème par un problème plus petit, jusqu'à tomber sur un reste nul.

**Exemple 1 : PGCD(15 ; 6)**

```text
15 = 6 × 2 + 3
 6 = 3 × 2 + 0
```

Le dernier reste non nul est 3. Donc **PGCD(15 ; 6) = 3**.

**Exemple 2 : PGCD(56 ; 35)**

```text
56 = 35 × 1 + 21
35 = 21 × 1 + 14
21 = 14 × 1 + 7
14 =  7 × 2 + 0
```

Le dernier reste non nul est 7. Donc **PGCD(56 ; 35) = 7** (on retrouve le résultat de la méthode 1).

### Nombres premiers entre eux

Deux entiers naturels sont dits **premiers entre eux** si leur **PGCD vaut 1**, c'est-à-dire qu'ils n'ont **aucun diviseur commun** à part 1.

**Exemple : 121 et 16**

```text
121 = 16 × 7 + 9
 16 =  9 × 1 + 7
  9 =  7 × 1 + 2
  7 =  2 × 3 + 1
  2 =  1 × 2 + 0
```

Le dernier reste non nul est 1 : **PGCD(121 ; 16) = 1**, donc 121 et 16 sont premiers entre eux.

!!! warning "Ne pas confondre"
    **« Premier »** s'applique à **un seul** nombre (il n'a que deux diviseurs). **« Premiers entre eux »** s'applique à **deux** nombres (ils n'ont aucun diviseur commun, sauf 1). Exemple : 121 n'est pas premier (121 = 11²) et 16 non plus, pourtant ils sont premiers entre eux.

### À quoi sert le PGCD ?

- **Simplifier une fraction** : 48/124. PGCD(48 ; 124) = 4, donc 48/124 = 12/31 (on divise le haut et le bas par 4, et on obtient une fraction **irréductible**).
- **Découper en morceaux identiques sans perte** (exercice 14).
- **Les congruences** : on verra qu'on peut « diviser » dans une congruence seulement si les nombres sont premiers entre eux (voir le [cours sur les congruences](congruences.md), partie 8).

**À toi de t'entraîner :** exercices 13 et 14.

---

## 6. Le PPCM

### Définition

Le **PPCM** de `a` et `b`, noté **PPCM(a ; b)**, est le **Plus Petit Multiple Commun** à `a` et à `b` (autre que 0).

### Méthode 1 : lister les multiples

**Exemple : PPCM(4 ; 6)**

- Multiples de 4 : 4, 8, **12**, 16, 20, 24...
- Multiples de 6 : 6, **12**, 18, 24...
- Le plus petit multiple commun est 12.

Donc **PPCM(4 ; 6) = 12**.

### Méthode 2 : la décomposition en facteurs premiers

On décompose les deux nombres, puis on prend **tous les facteurs premiers qui apparaissent, avec leur plus GRAND exposant**.

**Exemple : PPCM(48 ; 124)**

- 48 = 2⁴ × 3
- 124 = 2² × 31
- On prend : 2⁴ (le plus grand exposant de 2), 3, et 31.

Donc **PPCM(48 ; 124) = 2⁴ × 3 × 31 = 16 × 93 = 1 488**.

!!! tip "PGCD ou PPCM : comment ne pas se tromper ?"
    | | PGCD | PPCM |
    |---|---|---|
    | Facteurs premiers pris | seulement les **communs** | **tous** (communs et non communs) |
    | Exposant pris | le plus **petit** | le plus **grand** |
    | Résultat | **plus petit ou égal** aux deux nombres | **plus grand ou égal** aux deux nombres |

### Une relation pratique

!!! tip "Propriété"
    **a × b = PGCD(a ; b) × PPCM(a ; b)**

Vérification avec 48 et 124 : 48 × 124 = 5 952 et 4 × 1 488 = 5 952 ✓. On peut donc calculer le PPCM sans décomposer : **PPCM = (a × b) ÷ PGCD**.

### À quoi sert le PPCM ?

Il sert à savoir **quand deux événements périodiques coïncident**. Exemple : une sauvegarde se lance toutes les 4 heures, une autre toutes les 6 heures. Elles se lancent en même temps toutes les **PPCM(4 ; 6) = 12 heures**.

**À toi de t'entraîner :** exercice 15.

---

## 7. L'arithmétique en programmation

| Je veux... | Python | Exemple |
|---|---|---|
| Le quotient | `a // b` | `23 // 4` → `5` |
| Le reste | `a % b` | `23 % 4` → `3` |
| Tester si `b` divise `a` | `a % b == 0` | `56 % 7 == 0` → `True` |
| Tester si `a` est pair | `a % 2 == 0` | `48 % 2 == 0` → `True` |
| Le PGCD | `math.gcd(a, b)` | `math.gcd(48, 124)` → `4` |
| Le PPCM | `math.lcm(a, b)` | `math.lcm(48, 124)` → `1488` |

Voici un programme qui teste si un nombre est premier, **exactement avec la méthode de la partie 3** (on teste les diviseurs jusqu'à √n) :

```python
def est_premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:       # d <= racine de n
        if n % d == 0:      # d divise n : n n'est pas premier
            return False
        d += 1
    return True

print(est_premier(143))   # False (143 = 11 x 13)
print(est_premier(97))    # True
```

Et l'algorithme d'Euclide (partie 5) en quelques lignes :

```python
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b     # on remplace (a, b) par (b, reste)
    return a

print(pgcd(56, 35))   # 7
```

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé** : relis la partie correspondante **avant** de regarder le corrigé. Essaie d'abord seul sur une feuille.

## Exercice 1 : Halloween

**Cours associé : partie 1 (division euclidienne).**

Pour Halloween, Bob doit livrer 1 976 kg de citrouilles. Malheureusement, sa camionnette est trop petite : elle ne peut transporter que 28 kg de citrouilles par trajet. Combien de trajets Bob doit-il effectuer au minimum ? La camionnette est pleine à chaque trajet, sauf au dernier. Combien de kilos transporte-t-il lors de son dernier trajet ?

!!! success "Corrigé"
    On cherche **combien de fois 28 rentre dans 1 976**, et ce qui reste : c'est une division euclidienne.

    ```text
    1976 = 28 × 70 + 16
    ```

    - Le **quotient 70** : 70 trajets pleins, qui transportent 70 × 28 = 1 960 kg.
    - Le **reste 16** : il reste 16 kg à livrer, ce qui demande **un trajet de plus**.

    Bob effectue **71 trajets** au minimum, et le dernier transporte **16 kg**.

    !!! tip "Le réflexe"
        Quand on demande « combien de trajets / boîtes / paquets », on prend le **quotient**, **plus 1 si le reste n'est pas nul**.

## Exercice 2 : quel jour de la semaine ?

**Cours associé : partie 1 (division euclidienne par 7).**

Le 25 septembre 2015 était un vendredi. Quel jour était le 25 septembre 2016 (attention, 2016 est bissextile) ? Et le 25 septembre 2017 ?

!!! success "Corrigé"
    Les jours de la semaine se répètent **tous les 7 jours** : ce qui compte, c'est le **reste de la division par 7** du nombre de jours écoulés.

    **De 2015 à 2016.** Entre le 25/09/2015 et le 25/09/2016, il y a le 29 février 2016, donc **366 jours**.

    ```text
    366 = 7 × 52 + 2
    ```

    Le reste est 2 : on avance de 2 jours. Vendredi → samedi → **dimanche**.

    **De 2016 à 2017.** Il n'y a pas de 29 février, donc **365 jours**.

    ```text
    365 = 7 × 52 + 1
    ```

    Le reste est 1 : on avance d'un jour. Dimanche → **lundi**.

    Le 25 septembre 2016 était un **dimanche** et le 25 septembre 2017 un **lundi**.

## Exercice 3 : multiples, diviseurs et chiffre manquant

**Cours associé : parties 1 et 2 (multiples, diviseurs, critère du 9).**

1. Donner la liste des multiples de 0.
2. Donner la liste des diviseurs de 56.
3. Déterminer le chiffre `x` pour que le nombre `712x` soit divisible par 9.

!!! success "Corrigé"
    **1. Les multiples de 0.** Un multiple de 0 s'écrit 0 × q, et 0 × q = 0 pour tout `q`. Il n'y en a donc **qu'un seul : 0**.

    (Si l'énoncé de ta feuille parle des multiples de 6, la liste est 0, 6, 12, 18, 24, 30... : on ajoute 6 à chaque fois.)

    **2. Les diviseurs de 56.** On cherche par paires :

    ```text
    56 = 1 × 56
    56 = 2 × 28
    56 = 4 × 14
    56 = 7 × 8
    ```

    Les diviseurs de 56 sont **1, 2, 4, 7, 8, 14, 28, 56** (8 diviseurs, comme prévu par la partie 4 : 56 = 2³ × 7, soit 4 × 2 = 8).

    **3. Le chiffre `x`.** D'après le critère du 9, `712x` est divisible par 9 si la somme de ses chiffres l'est.

    ```text
    7 + 1 + 2 + x = 10 + x
    ```

    `x` est un chiffre entre 0 et 9, donc `10 + x` est compris entre 10 et 19. Le seul multiple de 9 dans cet intervalle est 18, donc `x = 8`.

    Vérification : 7 128 = 9 × 792 ✓.

## Exercice 4 : un multiple de 21 avec un quotient imposé

**Cours associé : parties 1 et 2 (division euclidienne et multiples).**

On cherche un nombre multiple de 21 dont le quotient dans la division euclidienne par 35 vaut 33. Quelles sont les possibilités ?

!!! success "Corrigé"
    Notons `N` ce nombre. Dire que le quotient de `N` par 35 vaut 33, c'est écrire :

    ```text
    N = 35 × 33 + r      avec 0 ≤ r < 35
    N = 1155 + r
    ```

    Or 1 155 = 21 × 55 : **1 155 est déjà un multiple de 21**. Pour que `N = 1155 + r` en soit un aussi, il faut que **`r` soit un multiple de 21** (proposition de la partie 2 : un multiple de 21 moins un multiple de 21 est un multiple de 21).

    Les multiples de 21 qui sont plus petits que 35 sont 0 et 21.

    | `r` | `N = 1155 + r` | Vérification |
    |---|---|---|
    | 0 | **1 155** | 21 × 55 ✓ |
    | 21 | **1 176** | 21 × 56 ✓ |

    Il y a **deux possibilités : 1 155 et 1 176**.

## Exercice 5 : trois nombres consécutifs

**Cours associé : partie 2 (factoriser pour montrer un multiple).**

Démontrer que la somme de trois nombres consécutifs est toujours un multiple de 3.

!!! success "Corrigé"
    Trois entiers consécutifs s'écrivent `n`, `n + 1` et `n + 2`. Leur somme est :

    ```text
    n + (n + 1) + (n + 2) = 3n + 3 = 3 × (n + 1)
    ```

    On a **factorisé par 3** : la somme s'écrit `3 × (entier)`, c'est donc un multiple de 3, **quel que soit `n`**. ∎

    Exemple : 7 + 8 + 9 = 24 = 3 × 8 ✓.

## Exercice 6 : compter des multiples

**Cours associé : parties 1 et 2.**

Combien y a-t-il de multiples de 13 entre 1 000 et 2 000 ? (On pourra commencer par diviser 1 000 et 2 000 par 13.)

!!! success "Corrigé"
    **Le plus petit multiple de 13 supérieur ou égal à 1 000.**

    ```text
    1000 = 13 × 76 + 12
    ```

    13 × 76 = 988 est trop petit. Le multiple suivant est 13 × 77 = **1 001**.

    **Le plus grand multiple de 13 inférieur ou égal à 2 000.**

    ```text
    2000 = 13 × 153 + 11
    ```

    Le plus grand multiple est 13 × 153 = **1 989**.

    **On compte.** Les multiples sont 13 × 77, 13 × 78, ..., 13 × 153. Il y a donc 153 − 77 + 1 = **77 multiples**.

    !!! tip "Le piège du « +1 »"
        De 77 à 153 inclus, on compte 153 − 77 = 76 « pas », mais **77 nombres** (on compte aussi le premier).

## Exercice 7 : les multiples de 37

**Cours associé : partie 2 (propriétés des multiples).**

1. Justifier que 111, 111 111 et 10 101 sont divisibles par 37.
2. En déduire que sont divisibles par 37 :
    - a) les nombres de trois chiffres identiques (222, 777...)
    - b) les nombres de six chiffres identiques (333 333, 888 888...)
    - c) les nombres obtenus en écrivant trois fois de suite le même nombre à deux chiffres (717 171...)

!!! success "Corrigé"
    **1. Les trois nombres de départ.**

    - 111 = 3 × 37
    - 111 111 = 111 × 1 001 = 3 × 37 × 1 001 → multiple de 37
    - 10 101 = 111 × 91 = 3 × 37 × 91 → multiple de 37

    **2. Les déductions** (on écrit chaque nombre comme un produit avec l'un des trois précédents, et on utilise la proposition 1 de la partie 2 : si 37 divise `c`, il divise `b × c`).

    - **a)** Un nombre à trois chiffres identiques s'écrit `aaa = a × 111`. Comme 37 | 111, alors 37 | `a × 111`. Exemple : 777 = 7 × 111 = 7 × 3 × 37.
    - **b)** `aaaaaa = a × 111 111`. Comme 37 | 111 111, alors 37 divise ce nombre. Exemple : 888 888 = 8 × 111 111.
    - **c)** Un nombre `ababab` (où `ab` est un nombre à deux chiffres) s'écrit `ab × 10 101`. Exemple : 717 171 = 71 × 10 101. Comme 37 | 10 101, alors 37 divise ce nombre.

## Exercice 8 : un diviseur « pour toute valeur de x »

**Cours associé : partie 2 (factoriser, diviseurs).**

1. Développer `(x − 1)(x⁴ + x³ + x² + x + 1)`.
2. Déterminer un diviseur de `x⁵ − 1` (pour toute valeur de `x`).
3. Sans calculatrice, donner un diviseur de `2011⁵ − 1`.

!!! success "Corrigé"
    **1. Développement.** On multiplie chaque terme de la première parenthèse par la seconde :

    ```text
    (x − 1)(x⁴ + x³ + x² + x + 1)
      = x⁵ + x⁴ + x³ + x² + x  −  x⁴ − x³ − x² − x − 1
      = x⁵ − 1
    ```

    Tous les termes du milieu s'annulent deux à deux.

    **2. Un diviseur.** On vient de montrer que `x⁵ − 1 = (x − 1) × (x⁴ + x³ + x² + x + 1)`. C'est une factorisation : **`x − 1` est un diviseur de `x⁵ − 1`** (et `x⁴ + x³ + x² + x + 1` aussi).

    **3. Application.** Avec `x = 2011` :

    ```text
    2011⁵ − 1 = (2011 − 1) × (2011⁴ + 2011³ + 2011² + 2011 + 1) = 2010 × (...)
    ```

    **2 010 est donc un diviseur de 2011⁵ − 1**, sans avoir besoin de calculer ce nombre gigantesque.

## Exercice 9 : le crible jusqu'à 100

**Cours associé : partie 3 (crible d'Ératosthène).**

Avec le crible d'Ératosthène, déterminer les nombres premiers inférieurs à 100.

!!! success "Corrigé"
    **Étapes.** On écrit les nombres de 1 à 100, puis :

    1. On barre **1**.
    2. On garde **2**, on barre ses multiples (4, 6, 8, ...).
    3. On garde **3**, on barre ses multiples (9, 15, 21, ...).
    4. On garde **5**, on barre ses multiples (25, 35, 55, ...).
    5. On garde **7**, on barre ses multiples (49, 77, 91, ...).
    6. On **s'arrête** : le prochain premier est 11 et 11² = 121 > 100. Tout nombre composé inférieur à 100 a un diviseur premier ≤ √100 = 10, donc il a déjà été barré.

    **Nombres premiers inférieurs à 100 (il y en a 25) :**

    | Dizaines | Premiers |
    |---|---|
    | 0 à 9 | 2, 3, 5, 7 |
    | 10 à 19 | 11, 13, 17, 19 |
    | 20 à 29 | 23, 29 |
    | 30 à 39 | 31, 37 |
    | 40 à 49 | 41, 43, 47 |
    | 50 à 59 | 53, 59 |
    | 60 à 69 | 61, 67 |
    | 70 à 79 | 71, 73, 79 |
    | 80 à 89 | 83, 89 |
    | 90 à 99 | 97 |

## Exercice 10 : ce nombre est-il premier ?

**Cours associé : partie 3 (test avec √n).**

Déterminer si les nombres suivants sont premiers : 1) 247  2) 337  3) 613  4) 893. (On calculera la racine carrée de chaque nombre et on regardera s'il a un diviseur inférieur à cette racine.)

!!! success "Corrigé"
    **1. 247.** √247 ≈ 15,7. On teste 2, 3, 5, 7, 11, 13. 247 n'est pas pair, 2 + 4 + 7 = 13 (pas multiple de 3), il ne finit pas par 0 ou 5, 7 × 35 = 245 (reste 2), 11 × 22 = 242 (reste 5), et **13 × 19 = 247**. Donc **247 n'est pas premier**.

    **2. 337.** √337 ≈ 18,4. On teste les premiers jusqu'à 17.

    | Test | Calcul | Reste |
    |---|---|---|
    | 2 | impair | 1 |
    | 3 | 3+3+7 = 13, pas multiple de 3 | 1 |
    | 5 | finit par 7 | 2 |
    | 7 | 7 × 48 = 336 | 1 |
    | 11 | 11 × 30 = 330 | 7 |
    | 13 | 13 × 25 = 325 | 12 |
    | 17 | 17 × 19 = 323 | 14 |

    Aucun reste nul : **337 est premier**.

    **3. 613.** √613 ≈ 24,8. On teste les premiers jusqu'à 23.

    | Test | Calcul | Reste |
    |---|---|---|
    | 2 | impair | 1 |
    | 3 | 6+1+3 = 10 | 1 |
    | 5 | finit par 3 | 3 |
    | 7 | 7 × 87 = 609 | 4 |
    | 11 | 11 × 55 = 605 | 8 |
    | 13 | 13 × 47 = 611 | 2 |
    | 17 | 17 × 36 = 612 | 1 |
    | 19 | 19 × 32 = 608 | 5 |
    | 23 | 23 × 26 = 598 | 15 |

    Aucun reste nul : **613 est premier**.

    **4. 893.** √893 ≈ 29,9. On teste 2, 3, 5, 7, 11, 13, 17, puis 19 : **19 × 47 = 893**. Donc **893 n'est pas premier**.

## Exercice 11 : décomposer et compter les diviseurs

**Cours associé : partie 4 (décomposition en facteurs premiers).**

1. Décomposer en produit de facteurs premiers, puis donner le nombre de diviseurs de : a) 648  b) 51 450.
2. Donner la liste des diviseurs de : a) 90  b) 294.

!!! success "Corrigé"
    **1. a) 648.**

    | Nombre | Divisé par | Quotient |
    |---|---|---|
    | 648 | 2 | 324 |
    | 324 | 2 | 162 |
    | 162 | 2 | 81 |
    | 81 | 3 | 27 |
    | 27 | 3 | 9 |
    | 9 | 3 | 3 |
    | 3 | 3 | 1 |

    **648 = 2³ × 3⁴**. Nombre de diviseurs : (3 + 1) × (4 + 1) = 4 × 5 = **20 diviseurs**.

    **1. b) 51 450.**

    | Nombre | Divisé par | Quotient |
    |---|---|---|
    | 51 450 | 2 | 25 725 |
    | 25 725 | 3 | 8 575 |
    | 8 575 | 5 | 1 715 |
    | 1 715 | 5 | 343 |
    | 343 | 7 | 49 |
    | 49 | 7 | 7 |
    | 7 | 7 | 1 |

    **51 450 = 2 × 3 × 5² × 7³**. Nombre de diviseurs : (1+1) × (1+1) × (2+1) × (3+1) = 2 × 2 × 3 × 4 = **48 diviseurs**.

    Vérification : 2 × 3 × 25 × 343 = 150 × 343 = 51 450 ✓.

    **2. a) 90 = 2 × 3² × 5.** Nombre de diviseurs : 2 × 3 × 2 = 12. On combine : on prend 1, 2 pour les puissances de 2 ; 1, 3, 9 pour celles de 3 ; 1, 5 pour celles de 5.

    | 2ᵃ × 3ᵇ | × 1 | × 5 |
    |---|---|---|
    | 1 | 1 | 5 |
    | 3 | 3 | 15 |
    | 9 | 9 | 45 |
    | 2 | 2 | 10 |
    | 6 | 6 | 30 |
    | 18 | 18 | 90 |

    Diviseurs de 90 : **1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45, 90**.

    **2. b) 294 = 2 × 3 × 7².** Nombre de diviseurs : 2 × 2 × 3 = 12.

    | 2ᵃ × 3ᵇ | × 1 | × 7 | × 49 |
    |---|---|---|---|
    | 1 | 1 | 7 | 49 |
    | 3 | 3 | 21 | 147 |
    | 2 | 2 | 14 | 98 |
    | 6 | 6 | 42 | 294 |

    Diviseurs de 294 : **1, 2, 3, 6, 7, 14, 21, 42, 49, 98, 147, 294**.

## Exercice 12 : l'âge des perroquets

**Cours associé : partie 4 (diviseurs d'un nombre).**

Sur un bateau de pirates, le flibustier possède trois perroquets. Un jeune mousse lui demande l'âge des oiseaux.

- « Le produit de leurs âges est 36, répond le flibustier. »
- « Ça ne me suffit pas, répond le mousse. »
- « La somme de leurs âges est ton âge. »
- « Ça ne me suffit pas. »
- « Ils ont tous au moins 2 ans. »
- « Alors j'ai trouvé ! »

Quel est l'âge des perroquets ? Et l'âge du mousse ?

!!! success "Corrigé"
    **Étape 1 : tous les triplets d'âges dont le produit vaut 36.** On cherche les diviseurs de 36 (= 2² × 3², 9 diviseurs : 1, 2, 3, 4, 6, 9, 12, 18, 36) et on les combine.

    | Triplet | Somme |
    |---|---|
    | 1, 1, 36 | 38 |
    | 1, 2, 18 | 21 |
    | 1, 3, 12 | 16 |
    | 1, 4, 9 | 14 |
    | 1, 6, 6 | **13** |
    | 2, 2, 9 | **13** |
    | 2, 3, 6 | 11 |
    | 3, 3, 4 | 10 |

    **Étape 2 : « Ça ne me suffit pas ».** Le mousse connaît **sa propre somme** (son âge). S'il ne peut pas conclure, c'est qu'**il existe plusieurs triplets avec cette même somme**. Une seule somme apparaît deux fois : **13**, avec (1, 6, 6) ou (2, 2, 9). Le mousse a donc **13 ans**.

    **Étape 3 : « Ils ont tous au moins 2 ans ».** Cet indice élimine (1, 6, 6), car un perroquet a 1 an.

    **Réponse : les perroquets ont 2 ans, 2 ans et 9 ans, et le mousse a 13 ans.**

## Exercice 13 : calculer des PGCD de deux façons

**Cours associé : partie 5 (PGCD, méthodes 2 et 3).**

Déterminer les PGCD des nombres suivants, de deux méthodes différentes : 1) 1 234 et 21  2) 516 et 156  3) 1 365 et 858  4) 4 095 et 98.

!!! success "Corrigé"
    On utilise l'**algorithme d'Euclide** (méthode 3) puis on vérifie avec la **décomposition en facteurs premiers** (méthode 2).

    **1. PGCD(1 234 ; 21)**

    ```text
    1234 = 21 × 58 + 16
      21 = 16 × 1 + 5
      16 =  5 × 3 + 1
       5 =  1 × 5 + 0
    ```

    Le dernier reste non nul est 1. Vérification : 21 = 3 × 7 et 1 234 = 2 × 617 n'a ni 3 (1+2+3+4 = 10) ni 7 comme facteur. **PGCD = 1** : les deux nombres sont **premiers entre eux**.

    **2. PGCD(516 ; 156)**

    ```text
    516 = 156 × 3 + 48
    156 =  48 × 3 + 12
     48 =  12 × 4 + 0
    ```

    Vérification : 516 = 2² × 3 × 43 et 156 = 2² × 3 × 13. Facteurs communs : 2² × 3 = 12. **PGCD = 12**.

    **3. PGCD(1 365 ; 858)**

    ```text
    1365 = 858 × 1 + 507
     858 = 507 × 1 + 351
     507 = 351 × 1 + 156
     351 = 156 × 2 + 39
     156 =  39 × 4 + 0
    ```

    Vérification : 1 365 = 3 × 5 × 7 × 13 et 858 = 2 × 3 × 11 × 13. Facteurs communs : 3 × 13 = 39. **PGCD = 39**.

    **4. PGCD(4 095 ; 98)**

    ```text
    4095 = 98 × 41 + 77
      98 = 77 × 1 + 21
      77 = 21 × 3 + 14
      21 = 14 × 1 + 7
      14 =  7 × 2 + 0
    ```

    Vérification : 4 095 = 3² × 5 × 7 × 13 et 98 = 2 × 7². Seul facteur commun : 7. **PGCD = 7**.

## Exercice 14 : découper sans perte, carreler

**Cours associé : partie 5 (PGCD, usage concret).**

1. Un boulanger fait des pizzas sur des plaques de 140 cm × 168 cm. Il désire découper sa pizza rectangulaire en morceaux carrés, les plus grands possibles, sans faire de perte. Quelles seront les dimensions de ces carrés ?
2. On veut carreler une pièce de 12,6 m × 11,2 m avec des carreaux carrés. Quelles pourraient être les dimensions de ces carreaux ?

!!! success "Corrigé"
    **1.** Le côté du carré doit **diviser 140 et 168** (pour tomber juste dans les deux sens). Comme on veut le plus grand carré possible, on cherche le **PGCD**.

    ```text
    168 = 140 × 1 + 28
    140 =  28 × 5 + 0
    ```

    **PGCD(140 ; 168) = 28.** Les carrés mesurent **28 cm × 28 cm** : 5 carrés dans un sens (140 ÷ 28) et 6 dans l'autre (168 ÷ 28), soit 30 morceaux.

    **2.** On passe en **centimètres** pour n'avoir que des entiers : 12,6 m = 1 260 cm et 11,2 m = 1 120 cm.

    ```text
    1260 = 1120 × 1 + 140
    1120 =  140 × 8 + 0
    ```

    PGCD(1 260 ; 1 120) = **140**. Les dimensions possibles des carreaux sont **tous les diviseurs communs** de 1 260 et 1 120, c'est-à-dire tous les diviseurs de 140 : **1, 2, 4, 5, 7, 10, 14, 20, 28, 35, 70 et 140 cm**. Le plus grand carreau possible mesure 140 cm × 140 cm.

    !!! tip "À retenir"
        Les diviseurs **communs** à deux nombres sont exactement **les diviseurs de leur PGCD**.

## Exercice 15 : calculer des PPCM

**Cours associé : partie 6 (PPCM par décomposition).**

Déterminer les PPCM des nombres de l'exercice 13 en repartant des décompositions en facteurs premiers.

!!! success "Corrigé"
    On prend **tous** les facteurs premiers, avec leur **plus grand exposant**. On vérifie ensuite avec `a × b = PGCD × PPCM`.

    **1. PPCM(1 234 ; 21)** : 1 234 = 2 × 617 et 21 = 3 × 7. Aucun facteur commun : PPCM = 2 × 617 × 3 × 7 = **25 914**. Vérification : PGCD = 1, donc PPCM = 1 234 × 21 = 25 914 ✓.

    **2. PPCM(516 ; 156)** : 516 = 2² × 3 × 43 et 156 = 2² × 3 × 13. PPCM = 2² × 3 × 13 × 43 = **6 708**. Vérification : 516 × 156 ÷ 12 = 6 708 ✓.

    **3. PPCM(1 365 ; 858)** : 1 365 = 3 × 5 × 7 × 13 et 858 = 2 × 3 × 11 × 13. PPCM = 2 × 3 × 5 × 7 × 11 × 13 = **30 030**. Vérification : 1 365 × 858 ÷ 39 = 30 030 ✓.

    **4. PPCM(4 095 ; 98)** : 4 095 = 3² × 5 × 7 × 13 et 98 = 2 × 7². PPCM = 2 × 3² × 5 × 7² × 13 = **57 330**. Vérification : 4 095 × 98 ÷ 7 = 57 330 ✓.

    !!! note "Remarque"
        Pour le 4, le facteur 7 apparaît dans les deux nombres avec les exposants 1 et 2 : le **PGCD** prend le plus petit (7¹), le **PPCM** prend le plus grand (7²).

---

# Aide-mémoire

## Les méthodes en un coup d'œil

| Je veux... | Méthode | Partie |
|---|---|---|
| Diviser avec un reste | `a = b × q + r` avec `0 ≤ r < b` | 1 |
| Savoir si `b` divise `a` | Le **reste** de la division vaut 0 | 2 |
| Prouver qu'un nombre est multiple de `c` | **Factoriser par `c`** | 2 |
| Savoir si `n` est premier | Tester les premiers jusqu'à **√n** | 3 |
| Décomposer en facteurs premiers | Diviser par le plus petit premier possible, jusqu'à 1 | 4 |
| Compter les diviseurs | Exposants **+ 1**, puis on **multiplie** | 4 |
| Lister les diviseurs | Combiner toutes les puissances de chaque facteur | 4 |
| Le PGCD | Facteurs **communs**, **plus petit** exposant, ou **algorithme d'Euclide** | 5 |
| Le PPCM | **Tous** les facteurs, **plus grand** exposant (ou `a × b ÷ PGCD`) | 6 |

## Erreurs fréquentes

- **Un reste plus grand que le diviseur** : dans la division euclidienne, `r < b` toujours.
- **Croire que 1 est premier** : il n'a qu'un seul diviseur, il n'est pas premier.
- **Oublier que 2 est premier** (et que c'est le seul premier pair).
- **Oublier le « +1 »** dans le nombre de diviseurs : 2³ donne **4** choix (0, 1, 2 ou 3), pas 3.
- **Oublier l'exposant 0** quand on liste les diviseurs (le diviseur 1 doit apparaître).
- **Confondre PGCD et PPCM** : le PGCD est plus petit que les nombres, le PPCM est plus grand.
- **Confondre « premier » et « premiers entre eux »** (voir la partie 5).
- **Arrêter l'algorithme d'Euclide au reste nul** au lieu de prendre **le dernier reste non nul**.
- **Compter les multiples entre deux nombres sans le « +1 »** (exercice 6).
