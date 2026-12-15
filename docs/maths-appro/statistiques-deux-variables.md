# Statistiques à deux variables

Dans le chapitre précédent, on étudiait **un seul caractère** à la fois (une note, un poids). Ici, on mesure **deux caractères sur chaque individu** et on se demande s'il existe un **lien** entre eux : est-ce que les personnes plus grandes sont aussi plus lourdes ? Est-ce que la pression baisse quand l'altitude augmente ? Est-ce que le nombre d'acheteurs diminue quand le prix augmente ?

!!! tip "L'idée à retenir pour tout le chapitre"
    On range les données **par couples** `(x ; y)`, on les place comme des **points dans un repère** (un **nuage de points**), et on résume ce nuage par **un seul point : le point moyen G**. Ensuite, la forme du nuage nous dit s'il existe un lien, et c'est l'objet du chapitre suivant : l'[ajustement](statistiques-ajustement.md).

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Définition et vocabulaire | Exercice 1 |
| 2 | Mettre en forme : le tableau de couples | Exercice 1 |
| 3 | Le nuage de points | Exercice 1 |
| 4 | Le point moyen G | Exercice 1 |
| 5 | Les statistiques à deux variables en programmation | (dans le cours) |

---

## 1. Définition

Dans une **population**, on étudie **deux caractères** et on effectue **deux mesures sur chaque individu**.

**Exemple :** pour chaque personne d'un groupe, on mesure sa **taille** `x` et son **poids** `y`. Chaque personne donne **un couple** `(x ; y)`.

!!! note "Si l'une des variables est le temps"
    Quand une des deux variables est le **temps** (jour, mois, année), on parle de **série chronologique**. Exemple : la température relevée chaque heure, le nombre de connexions par jour.

### Le vocabulaire

| Mot | Sens | Exemple |
|---|---|---|
| `x` | la première variable (en **abscisse**) | la taille |
| `y` | la seconde variable (en **ordonnée**) | le poids |
| couple `(xᵢ ; yᵢ)` | les deux mesures du **même individu** | (1,75 ; 68) |
| `N` | le nombre de couples (d'individus) | 10 |

!!! tip "Qui est x et qui est y ?"
    En général, `x` est la variable que l'on **contrôle ou qui « explique »** (le prix, l'altitude, l'âge, le temps) et `y` celle que l'on **observe ou qu'on cherche à prévoir** (les ventes, la pression, la taille). On parlera de « `y` en fonction de `x` ».

---

## 2. Mettre en forme : le tableau de couples

On range les données dans un **tableau à deux lignes** : la première contient les `xᵢ`, la seconde les `yᵢ`. **Chaque colonne est un individu.**

**Exemple 1 : tailles et poids de 10 personnes**

| `xᵢ` : taille (m) | 1,75 | 1,82 | 1,78 | 1,89 | 1,92 | 1,74 | 1,75 | 1,70 | 1,82 | 1,84 |
|---|---|---|---|---|---|---|---|---|---|---|
| `yᵢ` : poids (kg) | 68 | 82 | 75 | 78 | 86 | 72 | 70 | 88 | 80 | 94 |

La première personne mesure 1,75 m et pèse 68 kg : c'est le couple `(1,75 ; 68)`.

**Exemple 2 : résistance thermique du polystyrène extrudé**

| `xᵢ` : épaisseur (mm) | 20 | 30 | 40 | 50 | 60 | 80 | 100 |
|---|---|---|---|---|---|---|---|
| `yᵢ` : résistance thermique (m²·K/W) | 0,70 | 1,02 | 1,44 | 1,8 | 2,16 | 2,86 | 3,56 |

!!! warning "Ne pas séparer les colonnes"
    Les deux nombres d'une même colonne vont **ensemble**. Si on trie ou on modifie une ligne, il faut déplacer l'autre ligne de la même façon, sinon on **casse les couples**.

---

## 3. Le nuage de points

Un **couple de données** peut être vu comme les **coordonnées d'un point** : on peut donc représenter la série par un **nuage de points** dans un repère. **Chaque point représente un individu.**

### Comment le tracer

1. Choisir une **échelle** pour l'axe horizontal (`x`) et pour l'axe vertical (`y`), en fonction des valeurs minimales et maximales. Il n'est pas obligé de commencer à 0.
2. Pour chaque colonne du tableau, **placer le point** `M(xᵢ ; yᵢ)` : on avance de `xᵢ` sur l'axe horizontal, puis on monte à la hauteur `yᵢ`.
3. **Ne pas relier les points.**

!!! tip "Astuce"
    Place toujours **d'abord** toutes les graduations utiles sur les axes, puis les points : on évite les erreurs de lecture.

### Comment le lire : la forme du nuage

La **forme** du nuage indique s'il y a un lien entre les deux variables :

| Forme du nuage | Ce que ça suggère |
|---|---|
| Les points sont **alignés ou presque** autour d'une droite qui **monte** | Quand `x` augmente, `y` augmente (lien **croissant**) |
| Alignés autour d'une droite qui **descend** | Quand `x` augmente, `y` diminue (lien **décroissant**) |
| Les points suivent une **courbe** (parabole, exponentielle...) | Lien **non linéaire** (voir le chapitre [ajustement](statistiques-ajustement.md)) |
| Les points sont **dispersés partout** | **Pas de lien** apparent |

**Exemple 2 (le polystyrène) :** le nuage a une forme **linéaire** (les points sont presque alignés sur une droite qui monte). Si cela se vérifie, on peut **prévoir des mesures non données** dans le tableau. Par exemple, pour une épaisseur de 90 mm, on peut estimer une résistance thermique d'environ 3,2 m²·K/W.

!!! warning "Les limites d'un modèle"
    Une droite qui colle bien aux points mesurés **ne reste pas forcément valable partout**. Si on prolongeait la droite du polystyrène jusqu'à des épaisseurs **entre 0 et 20 mm**, on pourrait obtenir une résistance thermique **négative**, ce qui n'a aucun sens physique. C'est une **incohérence due au modèle mathématique**. Il faut toujours se demander si le résultat est **réaliste**.

---

## 4. Le point moyen G

### Définition

Le **point moyen** `G` du nuage est le point dont les coordonnées sont **les moyennes des `xᵢ` et des `yᵢ`** :

```text
G ( x̄ ; ȳ )     avec     x̄ = (x₁ + x₂ + ... + xₙ) / N     et     ȳ = (y₁ + y₂ + ... + yₙ) / N
```

C'est le **« centre de gravité »** du nuage : si les points étaient des masses identiques sur une plaque, la plaque tiendrait en équilibre sur `G`.

### Exemple 1 (tailles et poids)

```text
x̄ = (1,75 + 1,82 + 1,78 + 1,89 + 1,92 + 1,74 + 1,75 + 1,70 + 1,82 + 1,84) / 10 = 18,01 / 10 ≈ 1,80
ȳ = (68 + 82 + 75 + 78 + 86 + 72 + 70 + 88 + 80 + 94) / 10 = 793 / 10 = 79,3
```

Le point moyen est **G(1,80 ; 79,3)** : la personne « moyenne » du groupe mesure 1,80 m et pèse 79,3 kg.

### Exemple 2 (le polystyrène)

```text
x̄ = (20 + 30 + 40 + 50 + 60 + 80 + 100) / 7 = 380 / 7 ≈ 54,29
ȳ = (0,70 + 1,02 + 1,44 + 1,8 + 2,16 + 2,86 + 3,56) / 7 = 13,54 / 7 ≈ 1,93
```

Le point moyen est **G(54,29 ; 1,93)**.

!!! tip "Pourquoi G est important"
    La droite qui résume le mieux un nuage **passe presque toujours par G** (c'est vrai pour la droite des moindres carrés). Placer G aide à **tracer** cette droite. On y reviendra dans le chapitre [ajustement](statistiques-ajustement.md).

!!! note "Les caractéristiques d'une variable à part"
    Chaque variable `x` et `y` peut aussi être étudiée **séparément** avec les outils du chapitre précédent (moyenne, écart type...) : voir [statistiques à une variable](statistiques-une-variable.md).

---

## 5. En programmation

```python
import matplotlib.pyplot as plt

x = [1.75, 1.82, 1.78, 1.89, 1.92, 1.74, 1.75, 1.70, 1.82, 1.84]
y = [68, 82, 75, 78, 86, 72, 70, 88, 80, 94]

xG = sum(x) / len(x)    # moyenne des x
yG = sum(y) / len(y)    # moyenne des y

plt.scatter(x, y, label="individus")                       # le nuage
plt.scatter([xG], [yG], color="red", label="point moyen G")
plt.xlabel("taille (m)")
plt.ylabel("poids (kg)")
plt.legend()
plt.show()
```

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Essaie d'abord seul, puis compare avec le corrigé.

## Exercice 1 : pression atmosphérique et altitude (partie 1/2)

**Cours associé : parties 2, 3 et 4 (tableau de couples, nuage, point moyen).**

En un lieu donné, on relève la pression en fonction de l'altitude. On obtient le tableau suivant :

| Altitude (km) `xᵢ` | 0 | 0,5 | 1 | 1,5 | 2 | 2,5 | 3 |
|---|---|---|---|---|---|---|---|
| Pression (hPa) `yᵢ` | 1 013 | 955 | 900 | 847 | 797 | 750 | 705 |

1. Représenter le nuage de points `M(xᵢ ; yᵢ)` associé à cette série statistique dans le repère donné.
2. Déterminer les coordonnées du point moyen `G` de ce nuage. Placer le point `G` dans le repère.

(La question 3, sur les avions, utilise l'ajustement : elle est traitée dans le chapitre [ajustement](statistiques-ajustement.md), exercice 5.)

!!! success "Corrigé"
    **1. Le nuage.** Les 7 points à placer sont :

    `(0 ; 1013)`, `(0,5 ; 955)`, `(1 ; 900)`, `(1,5 ; 847)`, `(2 ; 797)`, `(2,5 ; 750)`, `(3 ; 705)`.

    L'altitude (en km) est en abscisse, la pression (en hPa) en ordonnée. Les points forment une **ligne qui descend** : plus l'altitude augmente, plus la pression diminue. Le nuage est **presque aligné** (légèrement incurvé).

    **2. Le point moyen.**

    ```text
    x̄ = (0 + 0,5 + 1 + 1,5 + 2 + 2,5 + 3) / 7 = 10,5 / 7 = 1,5
    ȳ = (1013 + 955 + 900 + 847 + 797 + 750 + 705) / 7 = 5 967 / 7 ≈ 852,4
    ```

    **G(1,5 ; 852,4)**. On place ce point au milieu du nuage : il est situé tout près du point `(1,5 ; 847)`.

---

# Aide-mémoire

| Je veux... | Méthode | Partie |
|---|---|---|
| Ranger des données à deux variables | Tableau à **deux lignes**, une colonne par individu | 2 |
| Représenter la série | **Nuage de points** `M(xᵢ ; yᵢ)`, sans relier les points | 3 |
| Savoir s'il y a un lien | Regarder la **forme** du nuage | 3 |
| Trouver le point moyen | `G(x̄ ; ȳ)` : **moyenne** de chaque ligne | 4 |

## Erreurs fréquentes

- **Inverser `x` et `y`** : le premier nombre d'un couple est l'abscisse, le second l'ordonnée.
- **Relier les points** d'un nuage : on ne le fait pas.
- **Se tromper dans le nombre de couples** en calculant les moyennes : on divise par le nombre de **colonnes**.
- **Penser qu'un lien observé est valable partout** : un modèle n'est fiable que dans la zone étudiée.
