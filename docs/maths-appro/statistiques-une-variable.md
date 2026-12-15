# Statistiques à une variable

Les statistiques servent à **résumer une grande quantité de données** par quelques nombres et quelques graphiques. Au lieu de lire 1 000 notes, on regarde : « quelle est la note moyenne ? », « les notes sont-elles toutes proches ou très éparpillées ? ». En informatique, on utilise les statistiques pour analyser des journaux de connexion, des temps de réponse, des taux d'erreur, des résultats de tests...

!!! tip "L'idée à retenir pour tout le chapitre"
    Résumer une série de données, c'est répondre à deux questions : **où se situe le centre ?** (moyenne, médiane) et **les valeurs sont-elles proches ou éloignées de ce centre ?** (étendue, quartiles, écart type). Ce sont les **caractéristiques de position** et les **caractéristiques de dispersion**.

!!! note "Et la suite ?"
    Ce chapitre traite **un seul caractère** à la fois (une note, un poids...). Quand on étudie **deux caractères en même temps** (taille *et* poids), on passe aux [statistiques à deux variables](statistiques-deux-variables.md).

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Le vocabulaire : population, individu, caractère, variable | Exercices 1 et 2 |
| 2 | Mettre en forme : effectifs, fréquences, effectifs cumulés | Exercices 1, 2 et 3 |
| 3 | Les représentations : bâtons, histogramme, camembert | Exercices 1, 2 et 3 |
| 4 | Les caractéristiques de position : moyenne et médiane | Exercices 3, 4 et 6 |
| 5 | Les caractéristiques de dispersion : étendue, quartiles, variance, écart type | Exercices 3, 4, 5 et 6 |

---

## 1. Le vocabulaire

Quand on fait des statistiques, on **mesure quelque chose sur un groupe**. Chaque mot a un sens précis :

| Mot | Définition | Exemple |
|---|---|---|
| **Population** | L'ensemble sur lequel on fait l'étude | Les 1 000 élèves d'un lycée |
| **Individu** | Un élément de la population | Un élève |
| **Effectif total** `N` | Le nombre d'individus | N = 1 000 |
| **Caractère** | Ce que l'on mesure sur chaque individu | Le nombre de films vus cet été |

### Les types de caractères

| Type | Description | Exemples |
|---|---|---|
| **Qualitatif** | Ce n'est **pas un nombre** : une catégorie | rôle dans une équipe de foot, couleur d'un vêtement, marque d'une voiture |
| **Quantitatif** | C'est **un nombre** (on peut calculer avec) | âge, taille, poids, note |

Un caractère quantitatif s'appelle aussi une **variable**. Elle peut être :

- **discrète** : elle ne prend que des **valeurs isolées** (0, 1, 2, 3...). Exemple : le nombre de films vus, le nombre d'enfants.
- **continue** : elle peut prendre **n'importe quelle valeur dans un intervalle** (ex : [0 ; 6[). Exemple : le poids, la taille, une durée.

!!! tip "Astuce pour distinguer discret et continu"
    Si on peut **compter** les valeurs (0, 1, 2, ...) : discret. Si on **mesure** et qu'une valeur entre deux autres a un sens (72,3 kg est possible) : continu.

---

## 2. Mettre en forme les données

### Le tableau d'effectifs

On regroupe les résultats dans un **tableau**. On indique les **valeurs** de la variable et, pour chacune, son **effectif** (combien de fois elle apparaît).

- Variable **discrète** : on donne chaque valeur `xᵢ` et son effectif `nᵢ`.
- Variable **continue** : on regroupe en **classes** (intervalles) `[a ; b[`, car il y a trop de valeurs différentes.

!!! warning "Les crochets d'un intervalle"
    `[16 ; 18[` signifie : **16 inclus**, **18 exclu**. Un élève qui a vu 18 films est donc dans la classe suivante, `[18 ; 20[`. Un crochet tourné vers l'intérieur `[` ou `]` **inclut** la valeur ; tourné vers l'extérieur, il l'**exclut**.

!!! note "Pour les calculs avec des classes"
    On ne connaît plus les valeurs exactes, seulement leur intervalle. Pour calculer (moyenne, variance...), on remplace chaque classe par son **centre** : le **milieu** de l'intervalle. Exemple : la classe `[10 ; 20[` est représentée par 15.

### Les fréquences

La **fréquence** d'une valeur (ou d'une classe) est la **part** qu'elle représente dans l'effectif total :

```text
fᵢ = nᵢ / N
```

La somme de toutes les fréquences vaut toujours **1** (ou 100 % si on les exprime en pourcentage).

### Les effectifs cumulés

| Nom | Abréviation | Définition | Se lit |
|---|---|---|---|
| Effectif cumulé **croissant** | **ECC** | Somme des effectifs de cette valeur **et des valeurs précédentes** (plus petites) | « combien d'individus ont **au plus** cette valeur » |
| Effectif cumulé **décroissant** | **ECD** | Somme des effectifs de cette valeur **et des valeurs suivantes** (plus grandes) | « combien d'individus ont **au moins** cette valeur » |

On peut faire la même chose avec les fréquences (fréquences cumulées).

!!! note "Pour une classe"
    L'ECC d'une classe est le nombre d'individus **inférieurs ou égaux à la borne supérieure** de l'intervalle. L'ECD est le nombre d'individus **supérieurs ou égaux à la borne inférieure**.

### Exemple complet : les films vus cet été

On interroge **1 000 élèves** sur le nombre de films vus cet été (`N = 1 000`).

**Variable discrète :**

| Films vus `xᵢ` | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
|---|---|---|---|---|---|---|---|
| Effectif `nᵢ` | 150 | 200 | 350 | 50 | 150 | 50 | 50 |
| Fréquence `fᵢ` | 0,15 | 0,2 | 0,35 | 0,05 | 0,15 | 0,05 | 0,05 |
| ECC | 150 | 350 | 700 | 750 | 900 | 950 | 1 000 |
| ECD | 1 000 | 850 | 650 | 300 | 250 | 100 | 50 |

**Comment lire ce tableau :**

- ECC de 19 = 750 : **750 élèves ont vu 19 films ou moins** (150 + 200 + 350 + 50).
- ECD de 20 = 250 : **250 élèves ont vu 20 films ou plus** (150 + 50 + 50).
- `fᵢ` de 18 = 350 ÷ 1 000 = 0,35 : **35 %** des élèves ont vu 18 films.

!!! tip "Pour vérifier ses calculs"
    Le **dernier ECC** doit valoir `N`. Le **premier ECD** doit valoir `N`. La **somme des effectifs** vaut `N`, et la **somme des fréquences** vaut 1.

**Variable continue (mêmes élèves, regroupés en classes) :**

| Classe | [16 ; 18[ | [18 ; 20[ | [20 ; 22[ |
|---|---|---|---|
| Effectif `nᵢ` | 350 | 400 | 250 |
| Fréquence `fᵢ` | 0,35 | 0,4 | 0,25 |
| ECC | 350 | 750 | 1 000 |
| ECD | 1 000 | 650 | 250 |

**À toi de t'entraîner :** exercices 1, 2 et 3.

---

## 3. Les représentations graphiques

### Le diagramme en bâtons (variable discrète)

- En **abscisse** : les valeurs `xᵢ`.
- Un **bâton vertical** au-dessus de chaque valeur.
- La **hauteur** du bâton est égale à l'**effectif** (ou à la fréquence).

### L'histogramme (variable continue)

C'est comme le diagramme en bâtons, mais avec des **rectangles collés** les uns aux autres, un par classe.

!!! tip "La règle de l'histogramme : c'est l'AIRE qui compte"
    Pour une classe, c'est l'**aire du rectangle** qui représente l'effectif (et non sa hauteur).

    - Si **toutes les classes ont la même largeur**, on peut simplement prendre la **hauteur = effectif**.
    - Si les classes ont **des largeurs différentes**, il faut calculer la hauteur : **hauteur = effectif ÷ largeur de la classe**. Sinon, une classe large paraîtrait artificiellement plus importante.

### Le diagramme circulaire (camembert)

Pour un caractère **qualitatif**, on partage un disque en **secteurs**. L'angle de chaque secteur est proportionnel à la fréquence :

```text
angle = fréquence × 360°
```

Par exemple, une catégorie qui représente 25 % des individus a un secteur de 0,25 × 360 = 90°.

!!! note "Quel graphique choisir ?"
    | Type de caractère | Graphique |
    |---|---|
    | Qualitatif | diagramme circulaire, ou bâtons |
    | Quantitatif discret | **diagramme en bâtons** |
    | Quantitatif continu (classes) | **histogramme** |

**À toi de t'entraîner :** exercices 1, 2 et 3.

---

## 4. Les caractéristiques de position : moyenne et médiane

Ces deux nombres répondent à la question « **où est le centre de la série ?** ».

### La moyenne

La **moyenne** `x̄` est la valeur que prendrait chaque individu si on **répartissait le total équitablement**.

```text
x̄ = (n₁x₁ + n₂x₂ + ... + nₚxₚ) / N
```

On **multiplie chaque valeur par son effectif**, on additionne, puis on **divise par l'effectif total**.

**Exemple (série simple) :** 12, 13, 15, 17, 19, 20, 28 (7 valeurs).

```text
x̄ = (12 + 13 + 15 + 17 + 19 + 20 + 28) / 7 = 124 / 7 ≈ 17,7
```

**Exemple (série en classes) :** on remplace chaque classe par son **centre**.

| Classe | [0 ; 10[ | [10 ; 20[ | [20 ; 30[ | [30 ; 40[ | [40 ; 50[ |
|---|---|---|---|---|---|
| Centre `xᵢ` | 5 | 15 | 25 | 35 | 45 |
| Effectif `nᵢ` | 12 | 11 | 22 | 45 | 10 |
| ECC | 12 | 23 | 45 | 90 | 100 |

```text
x̄ = (12×5 + 11×15 + 22×25 + 45×35 + 10×45) / 100
  = (60 + 165 + 550 + 1575 + 450) / 100 = 2800 / 100 = 28
```

### La médiane

La **médiane** est la valeur qui **partage la série en deux groupes de même effectif** : la moitié des valeurs sont inférieures ou égales, la moitié sont supérieures ou égales.

**Méthode :**

1. **Ranger** les valeurs dans l'ordre croissant.
2. Si `N` est **impair** : la médiane est la valeur du **milieu** (rang `(N + 1) / 2`).
3. Si `N` est **pair** : la médiane est entre les deux valeurs centrales (on prend leur moyenne, ou on regarde l'ECC).

**Exemple :** 12, 13, 15, **17**, 19, 20, 28 : `N = 7`, la 4ᵉ valeur est la médiane : **17**.

**Pour une série en classes :** la médiane est dans la classe qui contient la valeur de rang `N / 2`. Dans l'exemple ci-dessus, la 50ᵉ valeur est dans `[30 ; 40[` (l'ECC passe de 45 à 90) : la médiane est dans cette classe, on prend son centre, **35**.

### Moyenne ou médiane ?

!!! warning "La moyenne est sensible aux valeurs extrêmes, pas la médiane"
    Dans la série 12, 13, 15, 17, 19, 20, **28**, si le 28 devenait **280**, la médiane resterait **17** alors que la moyenne passerait de 17,7 à environ 54. Quand une série contient des valeurs **très extrêmes** (salaires, temps de réponse d'un serveur), la **médiane** est souvent plus représentative.

**À toi de t'entraîner :** exercices 3, 4 et 6.

---

## 5. Les caractéristiques de dispersion

Deux séries peuvent avoir la **même moyenne** et pourtant être très différentes :

```text
Série 1 :  9  10  10  11  10        moyenne = 10   (valeurs très proches)
Série 2 :  0   5  10  15  20        moyenne = 10   (valeurs très éparpillées)
```

La **dispersion** mesure à quel point les valeurs sont **éparpillées autour de la moyenne ou de la médiane**.

### 5.1 L'étendue

C'est l'**écart entre la plus grande et la plus petite valeur**.

```text
étendue = valeur maximale − valeur minimale
```

Exemple : 12, 13, 15, 17, 19, 20, 28 → étendue = 28 − 12 = **16**.

!!! warning "Un défaut de l'étendue"
    Elle ne dépend que de **deux valeurs** (les extrêmes). Une seule valeur aberrante la change complètement. D'où l'intérêt des quartiles.

### 5.2 Les quartiles et l'écart interquartile

Les **quartiles** découpent la série (rangée dans l'ordre) en **quatre parties de même effectif**.

| Quartile | Définition | Rang dans la série |
|---|---|---|
| **Q₁** (1ᵉʳ quartile) | **25 %** des valeurs sont **en dessous**, 75 % au-dessus | `N × 0,25` |
| **Médiane** (Me) | **50 %** en dessous, 50 % au-dessus | `N × 0,5` |
| **Q₃** (3ᵉ quartile) | **75 %** en dessous, 25 % au-dessus | `N × 0,75` |

!!! tip "Comment trouver Q₁ et Q₃ : la méthode du cours"
    1. Calculer `N × 0,25` (pour `Q₁`) ou `N × 0,75` (pour `Q₃`).
    2. **Si le résultat n'est pas entier, on l'arrondit au nombre entier supérieur.**
    3. `Q₁` (ou `Q₃`) est la **valeur qui est à ce rang** dans la série rangée.

**Exemple : 12, 13, 15, 17, 19, 20, 28** (`N = 7`)

- `Q₁` : 7 × 0,25 = 1,75 → on prend le rang **2** → **Q₁ = 13**
- `Q₃` : 7 × 0,75 = 5,25 → on prend le rang **6** → **Q₃ = 20**

**L'écart interquartile** (ou espace interquartile) est la différence :

```text
Q₃ − Q₁ = 20 − 13 = 7
```

Il contient **50 % des valeurs**, celles du « milieu » de la série. Contrairement à l'étendue, il **ignore les valeurs extrêmes**.

!!! note "Les déciles"
    On peut aussi découper en **dix** parties égales avec les **déciles** (chaque tranche contient 10 % des valeurs).

### 5.3 La boîte à moustaches (diagramme en boîte)

C'est un **dessin** qui résume la série avec **cinq nombres** :

```text
Min     Q₁       Médiane      Q₃        Max
 |------[---------|-----------]---------|
        └──── boîte (50 % des valeurs) ───┘
 └ moustache ┘                  └ moustache ┘
```

- La **boîte** va de `Q₁` à `Q₃`, avec un trait à la **médiane**.
- Les **moustaches** vont jusqu'au **minimum** et au **maximum**.

On peut **superposer** plusieurs boîtes sur le même axe pour **comparer** des séries (deux classes, deux serveurs...). C'est son principal intérêt.

### 5.4 La variance et l'écart type

C'est **la** mesure de dispersion la plus utilisée. L'idée : on regarde, pour chaque valeur, **de combien elle s'écarte de la moyenne**, puis on fait la **moyenne de ces écarts**.

!!! note "Pourquoi on met les écarts au carré"
    Si on additionnait simplement les écarts à la moyenne, les écarts positifs et négatifs **s'annuleraient** (la somme vaut toujours 0). En les mettant **au carré**, ils deviennent tous positifs. Mais le résultat est alors en « unités au carré » (des points², des kg²), d'où la racine carrée à la fin.

**Formule de la variance `V` :**

```text
V = (1/N) × Σ nᵢ × xᵢ²  −  x̄²
```

En mots : **la moyenne des carrés, moins le carré de la moyenne.**

(Elle est égale à la version « moyenne des carrés des écarts », `V = (1/N) × Σ nᵢ (xᵢ − x̄)²`, mais bien plus pratique à calculer.)

**L'écart type** est la **racine carrée** de la variance :

```text
σ = √V
```

Il s'exprime **dans la même unité** que les données. Plus il est **petit**, plus les valeurs sont **regroupées** autour de la moyenne.

**Exemple : 12, 13, 15, 17, 19, 20, 28** (`N = 7`, `x̄ = 124/7`)

```text
Moyenne des carrés : (12² + 13² + 15² + 17² + 19² + 20² + 28²) / 7
                   = (144 + 169 + 225 + 289 + 361 + 400 + 784) / 7
                   = 2 372 / 7 ≈ 338,86

Carré de la moyenne : (124/7)² ≈ 313,80

V = 338,86 − 313,80 ≈ 25,06
σ = √25,06 ≈ 5,01
```

!!! warning "Ne pas arrondir la moyenne trop tôt"
    Si on remplace 124/7 par 17,7 avant de l'élever au carré, on trouve 313,29 puis `V ≈ 25,6` (au lieu de 25,06). L'écart type devient 5,06 au lieu de 5,01. Pour la variance, on garde **la valeur exacte** (ou beaucoup de décimales) de la moyenne jusqu'à la fin.

**Exemple en classes** (la série `N = 100` de la partie 4, `x̄ = 28`) :

```text
Moyenne des carrés = (12×5² + 11×15² + 22×25² + 45×35² + 10×45²) / 100
                   = (300 + 2 475 + 13 750 + 55 125 + 20 250) / 100 = 919

V = 919 − 28² = 919 − 784 = 135
σ = √135 ≈ 11,6
```

### Comment interpréter l'écart type

L'écart type se **compare** à la moyenne et à d'autres séries : deux classes qui ont la même moyenne, l'une avec `σ = 1,5` et l'autre avec `σ = 4`, ne se ressemblent pas du tout. La première est **homogène**, la seconde a des élèves très forts et très faibles.

### Avec la calculatrice ou Python

Pour des données en grand nombre, on utilise le **mode statistiques** de la calculatrice (touche « 1-Var ») ou Python :

```python
import statistics as st

notes = [12, 13, 15, 17, 19, 20, 28]

print(st.mean(notes))      # 17.714... (moyenne)
print(st.median(notes))    # 17        (médiane)
print(st.pvariance(notes)) # 25.06...  (variance, formule du cours : on divise par N)
print(st.pstdev(notes))    # 5.006...  (écart type, formule du cours)
```

!!! warning "Deux pièges avec les outils"
    - En Python, `st.stdev` divise par `N − 1` (écart type d'un **échantillon**). Pour la formule du cours (qui divise par `N`), il faut `st.pstdev`.
    - Selon les logiciels, les **quartiles** peuvent être calculés avec d'autres conventions et donner des résultats légèrement différents de la méthode du cours. **Pour les exercices, utilise la méthode du cours.**

**À toi de t'entraîner :** exercices 3, 4, 5 et 6.

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Relis la partie correspondante **avant** de regarder le corrigé, et essaie d'abord seul sur une feuille.

## Exercice 1 : les marques de voitures d'un parking

**Cours associé : parties 1, 2 et 3 (caractère qualitatif, effectif, fréquence, camembert).**

Cette série représente les marques des voitures garées sur un parking :

```text
Renault  Peugeot  Renault  Renault  Ford
Audi     Renault  Citroën  Fiat     Peugeot
Renault  Dacia    Saab     Fiat     Ford
Peugeot  Toyota   Peugeot  Honda    Citroën
Fiat     Kia      Honda    Ford     Renault
Renault  Peugeot  Opel     Peugeot  Volvo
```

a. Quel est le caractère étudié ?
b. Est-il qualitatif ou quantitatif ?
c. Quel est l'effectif de la valeur « Renault » ?
d. Quelle est sa fréquence ?
e. Représenter cette série statistique.

!!! success "Corrigé"
    **a.** Le caractère étudié est **la marque de la voiture**.

    **b.** C'est un caractère **qualitatif** (une marque n'est pas un nombre).

    **c.** On compte « Renault » ligne par ligne : 3 + 1 + 1 + 0 + 1 + 1 = **7**. L'effectif total est `N = 30` (6 lignes de 5 voitures).

    **d.** La fréquence est `7 / 30 ≈ 0,233`, soit environ **23,3 %**.

    **e. Représentation.** Pour un caractère qualitatif : un **diagramme circulaire**. On compte d'abord toutes les marques :

    | Marque | Effectif | Fréquence | Angle (f × 360°) |
    |---|---|---|---|
    | Renault | 7 | 23,3 % | 84° |
    | Peugeot | 6 | 20 % | 72° |
    | Ford | 3 | 10 % | 36° |
    | Fiat | 3 | 10 % | 36° |
    | Citroën | 2 | 6,7 % | 24° |
    | Honda | 2 | 6,7 % | 24° |
    | Autres (Audi, Dacia, Saab, Toyota, Kia, Opel, Volvo : 1 chacune) | 7 | 23,3 % | 84° |
    | **Total** | **30** | **100 %** | **360°** |

    On trace un disque et on le partage en secteurs de ces angles. (On pourrait aussi faire un diagramme en bâtons, un bâton par marque.)

## Exercice 2 : les poids de 28 personnes

**Cours associé : parties 1, 2 et 3 (variable continue, classes, ECC, ECD, histogramme).**

Cette série représente les poids (en kg) de 28 personnes :

```text
67   78   91   75   64   76   75
87   69   75   72   78   70   81
75   86   76   82   83   75   79
80  100   89   92   73   76   76
```

a. Quel est le caractère étudié ?
b. Est-il qualitatif ou quantitatif ?
c. Compléter le tableau suivant avec les classes [60 ; 70[, [70 ; 80[, [80 ; 90[, [90 ; 100].
d. Quel est l'effectif de la classe [80 ; 90[ ?
e. Quelle est sa fréquence ?
f. Combien de personnes pèsent moins de 90 kg ?
g. Combien de personnes pèsent plus de 80 kg ?
h. Représenter cette série statistique.

!!! success "Corrigé"
    **a.** Le caractère étudié est **le poids** (en kg).

    **b.** Il est **quantitatif**, et **continu** (un poids peut prendre n'importe quelle valeur).

    **c. Le tableau.** On range chaque valeur dans sa classe. (Attention : 80 va dans `[80 ; 90[` et 100 dans la dernière classe, qui est **fermée** : `[90 ; 100]`.)

    - `[60 ; 70[` : 64, 67, 69 → **3**
    - `[70 ; 80[` : 70, 72, 73, 75 (×5), 76 (×4), 78 (×2), 79 → 1 + 1 + 1 + 5 + 4 + 2 + 1 = **15**
    - `[80 ; 90[` : 80, 81, 82, 83, 86, 87, 89 → **7**
    - `[90 ; 100]` : 91, 92, 100 → **3**

    | Classe `xᵢ` | [60 ; 70[ | [70 ; 80[ | [80 ; 90[ | [90 ; 100] |
    |---|---|---|---|---|
    | Effectif `nᵢ` | 3 | 15 | 7 | 3 |
    | Fréquence `fᵢ` | 3/28 ≈ 10,7 % | 15/28 ≈ 53,6 % | 7/28 = 25 % | 3/28 ≈ 10,7 % |
    | ECC | 3 | 18 | 25 | 28 |
    | ECD | 28 | 25 | 10 | 3 |

    Vérification : 3 + 15 + 7 + 3 = 28 ✓ et le dernier ECC vaut 28 ✓.

    **d.** L'effectif de `[80 ; 90[` est **7**.

    **e.** Sa fréquence est `7 / 28 = 0,25`, soit **25 %**.

    **f. Moins de 90 kg** : c'est l'**ECC de la classe [80 ; 90[**, donc **25 personnes**.

    **g. Plus de 80 kg** : c'est l'**ECD de la classe [80 ; 90[**, donc **10 personnes** (7 + 3).

    **h. Représentation.** Un **histogramme**. Toutes les classes ont la même largeur (10 kg) : la **hauteur de chaque rectangle est égale à l'effectif** (3, 15, 7, 3). Les rectangles sont collés, avec les poids en abscisse de 60 à 100.

## Exercice 3 : les notes d'une classe

**Cours associé : parties 2, 3, 4 et 5 (tableau, bâtons, histogramme, moyenne, médiane, quartiles, boîte).**

On donne les notes obtenues par les élèves d'une classe à un devoir :

```text
10  13  10  10  11  18  12  11   9   5
10   7  12  13   4   3  12   9   5  12
 7   9  12  16  13  15   5  10  10  14
```

1. Présenter cette série sous la forme d'un tableau indiquant pour chaque note l'effectif correspondant.
2. Représenter cette série à l'aide d'un diagramme en bâtons.
3. Déterminer les paramètres statistiques de cette série : effectif total, étendue, moyenne, médiane, quartiles, écart interquartile.
4. Donner le diagramme boîte à moustache de cette série.
5. Présenter cette série sous forme d'un tableau dans lequel les notes sont regroupées par classes : [0 ; 4], ]4 ; 8], ]8 ; 12], ]12 ; 16], ]16 ; 20]. Déterminer la moyenne de cette nouvelle série. Que remarque-t-on ?
6. Donner une représentation histogramme de cette série.

!!! success "Corrigé"
    **1. Le tableau.** On compte chaque note dans les trois lignes :

    | Note `xᵢ` | 3 | 4 | 5 | 7 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 18 |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | Effectif `nᵢ` | 1 | 1 | 3 | 2 | 3 | 6 | 2 | 5 | 3 | 1 | 1 | 1 | 1 |
    | ECC | 1 | 2 | 5 | 7 | 10 | 16 | 18 | 23 | 26 | 27 | 28 | 29 | 30 |

    Vérification : la somme des effectifs vaut 30 ✓ (dernier ECC = 30).

    **2. Diagramme en bâtons.** La note est une variable **discrète** : on place les notes en abscisse et on trace un bâton vertical de hauteur égale à l'effectif au-dessus de chaque note (le plus grand bâton est celui de la note 10, de hauteur 6).

    **3. Les paramètres.**

    - **Effectif total** : `N = 30`.
    - **Étendue** : 18 − 3 = **15**.
    - **Moyenne** : la somme des notes vaut 3 + 4 + 5×3 + 7×2 + 9×3 + 10×6 + 11×2 + 12×5 + 13×3 + 14 + 15 + 16 + 18 = 307. Donc `x̄ = 307 / 30 ≈ 10,23`.
    - **Médiane** : `N = 30` est pair, elle est entre la 15ᵉ et la 16ᵉ valeur. D'après l'ECC, ces deux valeurs valent 10 (l'ECC de 10 est 16 et celui de 9 est 10). **Me = 10**.
    - **Q₁** : 30 × 0,25 = 7,5 → rang 8. Le rang 8 correspond à la note 9 (ECC de 7 = 7, ECC de 9 = 10). **Q₁ = 9**.
    - **Q₃** : 30 × 0,75 = 22,5 → rang 23. D'après l'ECC (ECC de 11 = 18, ECC de 12 = 23), le rang 23 est la note 12. **Q₃ = 12**.
    - **Écart interquartile** : 12 − 9 = **3**.

    **4. Boîte à moustaches.** Minimum 3, `Q₁` = 9, médiane 10, `Q₃` = 12, maximum 18.

    ```text
         3        9  10 12                    18
         |--------[-|--]---------------------|
    0    2    4    6    8    10   12   14   16   18   20
    ```

    La boîte est **étroite** (de 9 à 12) : la moitié des élèves ont entre 9 et 12. La moustache de droite est plus longue : quelques très bonnes notes.

    **5. Notes regroupées par classes.**

    | Classe | [0 ; 4] | ]4 ; 8] | ]8 ; 12] | ]12 ; 16] | ]16 ; 20] |
    |---|---|---|---|---|---|
    | Centre | 2 | 6 | 10 | 14 | 18 |
    | Effectif | 2 | 5 | 16 | 6 | 1 |

    - [0 ; 4] : les notes 3 et 4 → 2
    - ]4 ; 8] : les notes 5 (×3) et 7 (×2) → 5
    - ]8 ; 12] : 9 (×3), 10 (×6), 11 (×2), 12 (×5) → 16
    - ]12 ; 16] : 13 (×3), 14, 15, 16 → 6
    - ]16 ; 20] : 18 → 1

    Moyenne avec les centres : `(2×2 + 5×6 + 16×10 + 6×14 + 1×18) / 30 = 296 / 30 ≈ 9,87`.

    **Remarque :** on trouve **9,87** au lieu de **10,23**. **On perd de la précision** quand on regroupe en classes, car on remplace toutes les notes d'une classe par son centre.

    **6. Histogramme.** Les 5 classes ont toutes la même largeur (4). La **hauteur de chaque rectangle est donc égale à l'effectif** : 2, 5, 16, 6, 1. Les rectangles sont collés, de 0 à 20.

## Exercice 4 : l'âge des joueurs d'une équipe

**Cours associé : parties 4 et 5 (moyenne, médiane, étendue, quartiles, variance, écart type).**

On a relevé l'âge des 11 joueurs d'une équipe de football :

```text
21  23  25  26  27  29  30  31  32  33  34
```

Calculer : 1. la moyenne  2. la médiane  3. l'étendue  4. les 1ᵉʳ et 3ᵉ quartiles et l'espace interquartile  5. la variance et l'écart type.

!!! success "Corrigé"
    La série est déjà rangée. `N = 11`.

    **1. Moyenne.** Somme : 21 + 23 + 25 + 26 + 27 + 29 + 30 + 31 + 32 + 33 + 34 = 311. `x̄ = 311 / 11 ≈ 28,27` ans.

    **2. Médiane.** `N = 11` est impair : c'est la valeur de rang (11 + 1) / 2 = 6, donc **Me = 29**.

    **3. Étendue.** 34 − 21 = **13**.

    **4. Quartiles.**
    - `Q₁` : 11 × 0,25 = 2,75 → rang 3 → **Q₁ = 25**
    - `Q₃` : 11 × 0,75 = 8,25 → rang 9 → **Q₃ = 32**
    - Espace interquartile : 32 − 25 = **7**

    **5. Variance et écart type.**

    ```text
    Somme des carrés : 441 + 529 + 625 + 676 + 729 + 841 + 900 + 961 + 1024 + 1089 + 1156 = 8 971
    Moyenne des carrés : 8 971 / 11 ≈ 815,55
    Carré de la moyenne : (311/11)² ≈ 799,35

    V ≈ 815,55 − 799,35 ≈ 16,2
    σ = √16,2 ≈ 4,02 ans
    ```

    Les âges s'écartent en moyenne d'environ 4 ans de l'âge moyen.

## Exercice 5 : comparer des classes avec une boîte à moustaches

**Cours associé : partie 5.3 (boîte à moustaches, quartiles).**

Un professeur souhaite comparer les résultats d'une de ses classes de seconde avec d'autres. Pour cela, il construit le diagramme en boîte à moustaches des moyennes annuelles de ses élèves (on mettra les moyennes dans l'ordre) :

```text
9 ; 7 ; 12 ; 8 ; 9 ; 8 ; 11 ; 12 ; 10 ; 12 ; 13 ; 9 ;
15 ; 9 ; 14 ; 15 ; 9 ; 14 ; 13 ; 16 ; 5 ; 17 ; 13
```

!!! success "Corrigé"
    **Étape 1 : ranger la série.** Il y a 23 valeurs :

    ```text
    5, 7, 8, 8, 9, 9, 9, 9, 9, 10, 11, 12, 12, 12, 13, 13, 13, 14, 14, 15, 15, 16, 17
    ```

    **Étape 2 : les cinq nombres.**

    - Minimum : **5** ; Maximum : **17**
    - Médiane : `N = 23` est impair, rang (23 + 1) / 2 = 12 → **Me = 12**
    - `Q₁` : 23 × 0,25 = 5,75 → rang 6 → **Q₁ = 9**
    - `Q₃` : 23 × 0,75 = 17,25 → rang 18 → **Q₃ = 14**

    **Étape 3 : le dessin** (axe de 0 à 20) :

    ```text
              5        9     12   14       17
              |--------[-----|---]---------|
    0    2    4    6    8    10   12   14   16   18   20
    ```

    La boîte va de 9 à 14, avec la médiane à 12. Le professeur peut tracer sur le **même axe** la boîte d'une autre classe et comparer médianes, étendues et dispersions.

## Exercice 6 : les bouteilles défectueuses

**Cours associé : parties 4 et 5 (moyenne et écart type avec des effectifs).**

Une usine produit des bouteilles d'eau minérale, qui sont ensuite regroupées par palettes de 25 unités. Sur chaque palette il y a un certain nombre de bouteilles qui, pour des raisons diverses (cabossées, mal remplies, trouées), sont ensuite impropres à la vente. On a réalisé un test sur 100 palettes et voici les résultats :

| Nombre de bouteilles défectueuses | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | ... | 25 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Nombre de palettes concernées | 69 | 26 | 4 | 1 | 0 | 0 | 0 | 0 | 0 | ... | 0 |

a. Déterminer le nombre moyen de bouteilles défectueuses par palette.
b. Déterminer l'écart type du nombre moyen de bouteilles défectueuses par palette.

!!! success "Corrigé"
    On a `N = 100` palettes (69 + 26 + 4 + 1 = 100). Les colonnes à effectif 0 ne comptent pas.

    **a. Moyenne.**

    ```text
    x̄ = (0×69 + 1×26 + 2×4 + 3×1) / 100 = (0 + 26 + 8 + 3) / 100 = 37 / 100 = 0,37
    ```

    En moyenne, il y a **0,37 bouteille défectueuse par palette**.

    **b. Écart type.**

    ```text
    Moyenne des carrés = (0²×69 + 1²×26 + 2²×4 + 3²×1) / 100
                       = (0 + 26 + 16 + 9) / 100 = 0,51

    V = 0,51 − 0,37² = 0,51 − 0,1369 = 0,3731
    σ = √0,3731 ≈ 0,61
    ```

    L'écart type est **σ ≈ 0,61 bouteille**. Il est plus grand que la moyenne (0,37) : la série est très dissymétrique (beaucoup de palettes sans défaut, quelques-unes avec 2 ou 3).

---

# Aide-mémoire

## Les formules en un coup d'œil

| Je veux... | Formule ou méthode | Partie |
|---|---|---|
| La fréquence | `fᵢ = nᵢ / N` (somme = 1) | 2 |
| ECC / ECD | Cumul des effectifs **jusqu'à** cette valeur / **à partir de** cette valeur | 2 |
| La moyenne | `x̄ = Σ nᵢ xᵢ / N` (centres pour des classes) | 4 |
| La médiane | Valeur du **milieu** de la série rangée | 4 |
| `Q₁` et `Q₃` | Rang `N × 0,25` et `N × 0,75`, **arrondi au supérieur** | 5.2 |
| L'étendue | max − min | 5.1 |
| L'écart interquartile | `Q₃ − Q₁` | 5.2 |
| La variance | `V = (Σ nᵢ xᵢ²) / N − x̄²` | 5.4 |
| L'écart type | `σ = √V` | 5.4 |

## Erreurs fréquentes

- **Oublier de ranger la série** avant de chercher médiane et quartiles.
- **Confondre les effectifs et les valeurs** : pour la moyenne, on multiplie chaque **valeur** par son **effectif**.
- **Oublier de prendre le centre de la classe** pour calculer avec des classes.
- **Mal lire les crochets** : `[80 ; 90[` contient 80 mais pas 90.
- **Confondre ECC et ECD** : « moins de » = ECC, « plus de » (ou « au moins ») = ECD.
- **Arrondir la moyenne trop tôt** avant de calculer la variance.
- **Oublier la racine carrée** : la variance n'est pas l'écart type.
- **Faire un histogramme avec des classes de largeurs différentes sans corriger les hauteurs** (hauteur = effectif ÷ largeur).
