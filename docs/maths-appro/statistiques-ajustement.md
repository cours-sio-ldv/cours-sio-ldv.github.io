# Statistiques à deux variables : l'ajustement

Quand on a un **nuage de points** qui a une forme régulière (presque une droite), on aimerait le **résumer par une équation** : `y = ax + b`. Avec cette équation, on peut **prévoir** des valeurs qu'on n'a pas mesurées : quelle sera la taille d'un enfant de 3 ans ? Combien de personnes achèteront à 30 € ? Quelle est la distance d'arrêt à 150 km/h ?

!!! tip "L'idée à retenir pour tout le chapitre"
    **Ajuster** un nuage, c'est trouver la **courbe (en général une droite)** qui passe « au plus près » des points. Il existe deux méthodes pour trouver cette droite : **Mayer** (simple, à la main) et les **moindres carrés** (plus précise, à la calculatrice). Un nombre, le **coefficient de corrélation `r`**, dit si la droite est une bonne idée. Si le nuage n'est pas aligné, on peut parfois le **redresser** par un **changement de variable**.

!!! note "Ce qu'il faut avoir lu avant"
    Le tableau de couples, le nuage de points et le point moyen `G` sont vus dans le chapitre [statistiques à deux variables](statistiques-deux-variables.md).

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Pourquoi ajuster ? Interpolation et extrapolation | Exercices 1 et 4 |
| 2 | La méthode de Mayer | Exercice 1 |
| 3 | La méthode des moindres carrés et le coefficient `r` | Exercices 2 et 4 |
| 4 | Utiliser la droite d'ajustement | Exercices 1, 3 et 4 |
| 5 | Ajustement non linéaire et changement de variable | Exercices 3 et 5 |
| 6 | L'ajustement en programmation | (dans le cours) |

---

## 1. Pourquoi ajuster ?

### Définition

Quand un nuage de points a **une forme qui rappelle la représentation d'une fonction** (droite, parabole, exponentielle...), on peut chercher **l'équation d'une courbe** pour « approcher » le nuage. On fait alors un **ajustement**. Si la courbe est une **droite**, l'ajustement est dit **linéaire** (ou **affine**) : on cherche `y = mx + p` (ou `y = ax + b`).

!!! warning "L'ajustement donne une approximation, pas la vérité"
    La droite ne passe en général **par aucun point** exactement. Elle donne une **estimation**, et la réalité s'en écarte un peu.

### Interpolation et extrapolation

Une fois la droite trouvée, on s'en sert pour prévoir. Il y a deux situations :

| Situation | Description | Fiabilité |
|---|---|---|
| **Interpolation** | On prévoit une valeur **à l'intérieur** de la zone des données (entre les `x` mesurés) | En général **fiable** |
| **Extrapolation** | On prévoit une valeur **en dehors** de la zone des données | **Risquée** : plus on s'éloigne, moins on peut se fier au modèle |

---

## 2. La méthode de Mayer

### Quand l'utiliser ?

Si le nuage a une **direction privilégiée** (il s'étire le long d'une droite), on fait un **ajustement linéaire**. La méthode de Mayer est la plus simple, **faisable sans calculatrice**.

### Le principe

On **coupe le nuage en deux** (en deux groupes de points, de taille égale ou presque, en séparant les plus petits `x` des plus grands), on calcule le **point moyen de chaque groupe**, et la droite d'ajustement est **la droite qui passe par ces deux points moyens**.

### Les étapes

1. **Couper** le nuage en deux groupes (les `x` les plus petits d'un côté, les plus grands de l'autre).
2. Calculer le **point moyen `G₁(x₁ ; y₁)`** du premier groupe et le **point moyen `G₂(x₂ ; y₂)`** du second.
3. Calculer le **coefficient directeur** : `m = (y₂ − y₁) / (x₂ − x₁)`.
4. Calculer l'**ordonnée à l'origine** : `p = y₁ − m × x₁`.
5. La droite d'ajustement a pour équation **`y = mx + p`**.

### Exemple

On a la série suivante, avec 6 points A, B, C, D, E, F :

| Point | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| `xᵢ` | 0 | 1 | 2 | 3 | 4 | 5 |
| `yᵢ` | 6 | 6 | 11 | 10 | 11 | 16 |

Le nuage est manifestement presque linéaire (il monte). On coupe en deux groupes de 3 points :

- **Groupe 1 (A, B, C)** : `x₁ = (0 + 1 + 2) / 3 = 1`, `y₁ = (6 + 6 + 11) / 3 ≈ 7,7`. On a **G₁(1 ; 7,7)**.
- **Groupe 2 (D, E, F)** : `x₂ = (3 + 4 + 5) / 3 = 4`, `y₂ = (10 + 11 + 16) / 3 ≈ 12,3`. On a **G₂(4 ; 12,3)**.

```text
m = (y₂ − y₁) / (x₂ − x₁) = (12,3 − 7,7) / (4 − 1) ≈ 1,53
p = y₁ − m × x₁ = 7,7 − 1,53 × 1 = 6,17
```

La droite d'ajustement par la méthode de Mayer est **y = 1,53x + 6,17**.

!!! note "Une remarque sur les arrondis"
    Avec les valeurs exactes (`y₁ = 23/3` et `y₂ = 37/3`), on trouve `m = 14/9 ≈ 1,56` et `p = 55/9 ≈ 6,11`. L'écart vient des arrondis intermédiaires à 7,7 et 12,3. Pour être précis, on garde **plusieurs décimales** jusqu'à la fin.

!!! tip "Pour tracer la droite"
    Il suffit de **deux points** : `G₁` et `G₂` sont sur la droite, on les place et on trace la règle.

---

## 3. La méthode des moindres carrés

### Le principe

La droite des **moindres carrés** est celle qui **minimise la somme des carrés des écarts verticaux** entre chaque point du nuage et la droite. C'est la droite qui s'approche « le mieux » de tous les points à la fois. Elle est plus précise que Mayer, mais le calcul à la main est long : on utilise la **calculatrice** (menu statistiques à deux variables, régression linéaire `y = a + bx` ou `y = ax + b`) ou un tableur.

### Les formules (si on doit calculer à la main)

On note `N` le nombre de couples, `x̄` et `ȳ` les moyennes, et :

```text
Var(x) = (Σ xᵢ²) / N − x̄²                        (variance de x)
Cov(x,y) = (Σ xᵢ yᵢ) / N − x̄ × ȳ                 (covariance)

a = Cov(x,y) / Var(x)       b = ȳ − a × x̄
```

La droite est **y = ax + b**. On voit au passage qu'elle **passe par le point moyen G(x̄ ; ȳ)**.

### Exemple (la même série que pour Mayer)

La calculatrice donne **y ≈ 1,83x + 5,43**.

!!! note "Vérification à la main"
    `x̄ = 2,5` et `ȳ = 10`. On trouve `Σ(x − x̄)(y − ȳ) = 32` et `Σ(x − x̄)² = 17,5`, donc `a = 32 / 17,5 ≈ 1,83` et `b = 10 − 1,83 × 2,5 ≈ 5,43` (certaines calculatrices tronquent à 5,42).

### Le coefficient de corrélation linéaire `r`

La calculatrice donne aussi un nombre `r` (**coefficient de corrélation linéaire**), toujours compris **entre −1 et 1** :

| Valeur de `r` | Signification |
|---|---|
| `r` proche de **1** | Points **presque alignés** sur une droite **qui monte** |
| `r` proche de **−1** | Points **presque alignés** sur une droite **qui descend** |
| `r` proche de **0** | **Pas d'alignement** : la droite ne résume pas le nuage |

!!! tip "La règle du cours"
    - Si **|r| > 0,8**, l'ajustement linéaire est **justifié** : la droite est une bonne approximation du nuage.
    - Si **|r| < 0,8**, l'ajustement linéaire **n'est pas justifié**.

    (|r| est la **valeur absolue** de `r` : on ignore le signe.)

Pour la série de l'exemple : `r ≈ 0,91 > 0,8` : l'ajustement linéaire est **justifié**.

!!! warning "Le signe de r n'est pas la qualité de l'ajustement"
    `r = −0,99` est **un excellent ajustement** (la droite descend). Ce qui compte pour la qualité, c'est la valeur absolue.

### Mayer ou moindres carrés ?

| | Mayer | Moindres carrés |
|---|---|---|
| Calcul | Simple, à la main | À la calculatrice |
| Précision | Approximative | **La meilleure droite** |
| Mesure de qualité | Non | Oui : coefficient `r` |

Les deux droites sont proches (ici `y = 1,53x + 6,17` et `y = 1,83x + 5,43`).

---

## 4. Utiliser la droite d'ajustement

Avec `y = ax + b`, on peut répondre à trois types de questions.

| Question | Méthode | Exemple avec `y = −8,53x + 525` |
|---|---|---|
| **Prévoir `y`** pour un `x` donné | On **remplace `x`** par la valeur | Pour x = 40 : `y = −8,53 × 40 + 525 ≈ 184` |
| **Trouver `x`** pour un `y` donné | On **résout** `y = ax + b` | Pour y = 300 : `x = (300 − 525) / (−8,53) ≈ 26,4` |
| **Une inégalité** (« plus de... », « moins de... ») | On résout l'**inéquation** | `−8,53x + 525 > 300` donne `x < 26,4` |

!!! warning "Piège classique : changer le sens de l'inégalité"
    Quand on **divise par un nombre négatif** (comme `−8,53`), on **retourne** le sens de l'inégalité :
    `−8,53x > −225` donne `x < 26,4` (et non `x > 26,4`).

On peut aussi lire les réponses **graphiquement** sur la droite tracée : on part de la valeur connue sur un axe, on rejoint la droite, puis on lit l'autre axe.

---

## 5. Ajustement non linéaire et changement de variable

### Quand le nuage n'est pas aligné

Si le nuage **ressemble à une courbe** (et non à une droite), on peut **se ramener à une droite** grâce à un **changement de variable** : on remplace `y` (ou `x`) par une **fonction** de lui-même (un carré, un logarithme...) qui **redresse** le nuage. On fait ensuite un ajustement linéaire sur les nouvelles valeurs, puis on revient aux variables de départ.

### Exemple 1 : l'ajustement exponentiel

On étudie la variable `z` en fonction de `x`. On pose le changement de variable `y = ln(z)` et on constate que le nuage `(xᵢ ; yᵢ)` est aligné. L'ajustement donne, par exemple :

```text
y = 1,83x + 5,42
```

On « remonte » à `z` en utilisant la fonction **exponentielle** (réciproque du logarithme) :

```text
ln(z) = 1,83x + 5,42
z = e^(1,83x + 5,42) = e^(5,42) × e^(1,83x) ≈ 225,88 × e^(1,83x)
```

On obtient un **ajustement exponentiel** de `z` en fonction de `x`.

### Exemple 2 : un changement de variable avec un carré

Pour la distance d'arrêt d'une voiture, on ne trouve pas de lien linéaire avec la vitesse `v` (la distance croît comme `v²`). On pose `x = v²` et on cherche un ajustement linéaire de `y` en fonction de `x` : voir l'exercice 3.

!!! tip "La recette du changement de variable"
    1. Choisir la transformation (`x = v²`, `y = ln(z)`...) en s'aidant de la **forme du nuage** ou d'une **considération physique**.
    2. Calculer la **nouvelle colonne** du tableau.
    3. Faire l'ajustement **linéaire** sur les nouvelles variables (calculatrice).
    4. **Revenir** aux variables de départ.

---

## 6. L'ajustement en programmation

```python
import numpy as np

x = np.array([0, 1, 2, 3, 4, 5])
y = np.array([6, 6, 11, 10, 11, 16])

a, b = np.polyfit(x, y, 1)      # droite des moindres carrés y = a x + b
r = np.corrcoef(x, y)[0, 1]     # coefficient de corrélation linéaire

print(a, b, r)                  # 1.828..., 5.428..., 0.914...
print(a * 6 + b)                # prévision pour x = 6 (extrapolation)
```

Pour un ajustement exponentiel, on ajuste `ln(y)` :

```python
a, b = np.polyfit(x, np.log(y), 1)    # ln(y) = a x + b
# donc y ≈ exp(b) * exp(a x)
```

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Essaie d'abord seul, puis compare avec le corrigé.

## Exercice 1 : la taille d'un enfant (méthode de Mayer)

**Cours associé : parties 2 et 4 (Mayer, prévisions).**

La taille moyenne d'un enfant entre 6 et 33 mois est donnée par le tableau suivant (`x` désigne l'âge exprimé en mois et `y` la taille en centimètres) :

| `x` | 6 | 9 | 12 | 15 | 18 | 21 | 24 | 27 | 30 | 33 |
|---|---|---|---|---|---|---|---|---|---|---|
| `y` | 66 | 71 | 74 | 77 | 80 | 83 | 85 | 88 | 90 | 92 |

1. Représenter le nuage de points (en abscisse 1 cm pour 2 mois, en ordonnée 1 cm pour 10 cm).
2. Tracer et déterminer une équation de la droite d'ajustement du nuage par la méthode de Mayer.
3. Graphiquement puis algébriquement, répondre aux deux questions : a) Quelle est la taille moyenne d'un enfant de 3 ans ? b) À quel âge la taille moyenne d'un enfant est-elle de 75 cm ?

!!! success "Corrigé"
    **1. Le nuage.** On place les 10 points `(6 ; 66)`, `(9 ; 71)`, ..., `(33 ; 92)`. Ils sont presque alignés sur une droite qui monte.

    **2. Mayer.** On coupe le nuage en deux groupes de 5 points.

    - **Groupe 1** (x de 6 à 18) : `x₁ = (6 + 9 + 12 + 15 + 18) / 5 = 12` et `y₁ = (66 + 71 + 74 + 77 + 80) / 5 = 368 / 5 = 73,6`. **G₁(12 ; 73,6)**.
    - **Groupe 2** (x de 21 à 33) : `x₂ = (21 + 24 + 27 + 30 + 33) / 5 = 27` et `y₂ = (83 + 85 + 88 + 90 + 92) / 5 = 438 / 5 = 87,6`. **G₂(27 ; 87,6)**.

    ```text
    m = (87,6 − 73,6) / (27 − 12) = 14 / 15 ≈ 0,933
    p = 73,6 − (14/15) × 12 = 73,6 − 11,2 = 62,4
    ```

    La droite est **y = 0,933x + 62,4** (c'est-à-dire `y = (14/15)x + 62,4`).

    **Tracé :** on place `G₁` et `G₂` (ou les points `(6 ; 68)` et `(33 ; 93,2)`) et on trace la droite.

    **3. a) Un enfant de 3 ans.** 3 ans = **36 mois**.
    - Graphiquement : on part de 36 sur l'axe horizontal, on monte jusqu'à la droite, et on lit environ 96 cm.
    - Algébriquement : `y = (14/15) × 36 + 62,4 = 33,6 + 62,4 = 96`.

    La taille moyenne d'un enfant de 3 ans est d'environ **96 cm**. (C'est une **extrapolation** : 36 mois est en dehors des données, qui s'arrêtent à 33 mois, mais elle reste proche.)

    **b) Taille de 75 cm.** On résout `(14/15)x + 62,4 = 75` :

    ```text
    (14/15) x = 12,6   donc   x = 12,6 × 15 / 14 = 13,5
    ```

    La taille moyenne est de 75 cm vers **13,5 mois**, soit environ 1 an et 1 mois et demi.

## Exercice 2 : les pins (moindres carrés et corrélation)

**Cours associé : partie 3 (moindres carrés, coefficient `r`) et partie 4.**

On a mesuré en cm la hauteur `h` et la circonférence `c` au collet d'un lot de pins de 5 ans :

| `c` en cm | 15 | 21 | 17 | 22 | 20 | 13 | 23 | 19 | 15 | 18 |
|---|---|---|---|---|---|---|---|---|---|---|
| `h` en cm | 300 | 380 | 330 | 360 | 420 | 290 | 420 | 350 | 320 | 360 |

1. Déterminer le coefficient de corrélation linéaire entre `c` et `h`.
2. Déterminer une équation de la droite de régression de `h` en fonction de `c` par la méthode des moindres carrés.
3. À combien peut-on estimer la hauteur d'un pin dont la circonférence est égale à 16 cm ?

!!! success "Corrigé"
    Ici, `c` joue le rôle de `x` et `h` celui de `y`. On a `N = 10` couples. À la calculatrice (mode statistiques à deux variables), on obtient :

    ```text
    c̄ = 18,3     h̄ = 353
    a ≈ 11,94    b ≈ 134,5    r ≈ 0,876
    ```

    **Vérification à la main** (formules de la partie 3) :

    ```text
    Var(c) = 3 447/10 − 18,3² = 344,7 − 334,89 = 9,81
    Var(h) = 1 264 300/10 − 353² = 126 430 − 124 609 = 1 821
    Cov(c,h) = 65 770/10 − 18,3 × 353 = 6 577 − 6 459,9 = 117,1

    a = 117,1 / 9,81 ≈ 11,94
    b = 353 − 11,94 × 18,3 ≈ 134,5
    r = 117,1 / √(9,81 × 1 821) ≈ 117,1 / 133,6 ≈ 0,876
    ```

    **1.** Le coefficient de corrélation linéaire est **r ≈ 0,88**. Comme `r > 0,8`, l'ajustement linéaire est **justifié**.

    **2.** La droite de régression de `h` en `c` est **h ≈ 11,94 c + 134,5**.

    **3.** Pour `c = 16` :

    ```text
    h ≈ 11,94 × 16 + 134,5 ≈ 191,0 + 134,5 ≈ 325,5
    ```

    On estime la hauteur à environ **326 cm**. (16 est entre les valeurs mesurées 13 et 23 : c'est une **interpolation**, donc l'estimation est fiable.)

## Exercice 3 : la distance d'arrêt (changement de variable)

**Cours associé : partie 5 (changement de variable) et partie 3.**

On a mesuré la distance d'arrêt `y` (en m) d'une automobile en fonction de sa vitesse `v` (en km/h) :

| Vitesse `vᵢ` | 27 | 43 | 62 | 80 | 98 | 115 |
|---|---|---|---|---|---|---|
| `xᵢ = vᵢ²` | | | | | | |
| Distance d'arrêt `yᵢ` | 6,8 | 20,5 | 35,9 | 67,8 | 101,2 | 135,8 |

1. Compléter le tableau en calculant sur la deuxième ligne les valeurs successives de `x = v²`.
2. Des considérations d'ordre physique conduisent à rechercher un modèle linéaire de `y` par rapport à `x` (et non directement à `v`). Déterminer, à 10⁻³ près, le coefficient de corrélation linéaire de la série double `(x ; y)` et une équation de la droite de régression de `y` en `x`. En déduire une relation entre `y` et `v`.
3. À l'aide de cette relation, calculer une estimation de la distance d'arrêt correspondant à une vitesse de 150 km/h.
4. Le manuel du code de la route donne la méthode suivante pour calculer une estimation de la distance d'arrêt exprimée en mètres : « Prendre le carré de la vitesse exprimée en dizaine de km/h. » Au vu de la relation obtenue entre `y` et `v` à la question 2, cette méthode vous paraît-elle fiable ?

!!! success "Corrigé"
    **1. Le carré de la vitesse.**

    | `vᵢ` | 27 | 43 | 62 | 80 | 98 | 115 |
    |---|---|---|---|---|---|---|
    | `xᵢ = vᵢ²` | 729 | 1 849 | 3 844 | 6 400 | 9 604 | 13 225 |

    **2. Régression de `y` en `x`.** À la calculatrice, avec les couples `(xᵢ ; yᵢ)` :

    ```text
    a ≈ 0,0104      b ≈ −0,47      r ≈ 0,999
    ```

    Le coefficient de corrélation est **r ≈ 0,999**, très proche de 1 : l'ajustement linéaire de `y` en fonction de `x = v²` est **excellent**.

    La droite est `y ≈ 0,0104 x − 0,47`. Comme `x = v²`, la relation entre `y` et `v` est :

    **y ≈ 0,0104 v² − 0,47**

    **3. Pour `v = 150` km/h.**

    ```text
    y ≈ 0,0104 × 150² − 0,47 = 0,0104 × 22 500 − 0,47 ≈ 233,5
    ```

    La distance d'arrêt estimée est d'environ **234 m**. (Extrapolation : 150 km/h dépasse la plus grande vitesse mesurée, 115 km/h, mais le modèle est très bon.)

    **4. La méthode du code de la route.** La vitesse en dizaines de km/h est `v / 10`. La méthode donne `y = (v/10)² = v² / 100 = 0,01 v²`. Notre relation est `y ≈ 0,0104 v² − 0,47`, soit environ `1,04 × (v/10)² − 0,47`. Le coefficient est très proche de 1, et le terme −0,47 est négligeable. À 150 km/h, la règle donne `15² = 225 m` contre 234 m : un écart d'environ **4 %**. La méthode est donc **assez fiable**, avec une **légère sous-estimation**.

## Exercice 4 : le prix d'un nouveau produit

**Cours associé : parties 3 et 4 (moindres carrés, `r`, prévisions et inéquations).**

Lors d'une enquête réalisée auprès de 500 personnes, on a estimé le nombre de personnes prêtes à acheter un nouveau produit en fonction du prix de ce produit :

| Prix proposé en euros `xᵢ` | 52 | 47 | 44 | 38,5 | 35,5 | 32 | 31 | 28 |
|---|---|---|---|---|---|---|---|---|
| Nombre d'acheteurs potentiels `yᵢ` | 80 | 125 | 145 | 200 | 225 | 250 | 265 | 280 |

1. Représenter le nuage de points `(xᵢ ; yᵢ)` en prenant 1 cm pour 5 euros en abscisse (de 15 à 60) et 1 cm pour 50 personnes en ordonnée (de 0 à 400).
2. Déterminer l'équation de la droite de régression de `y` en `x` sous la forme `y = ax + b` en arrondissant `a` à 2 décimales et `b` à l'entier, ainsi que le coefficient de corrélation associé arrondi à 4 décimales. Cet ajustement linéaire vous paraît-il raisonnable ?
3. Tracer cette droite sur le graphique et placer le point moyen de ce nuage.
4. En utilisant cet ajustement : quel prix maximal doit-on proposer pour que plus de 60 % des personnes interrogées soient prêtes à l'acheter ? Au-delà de quel prix le taux d'acheteurs potentiels tombe-t-il sous 10 % ?

!!! success "Corrigé"
    **1. Le nuage.** On place les 8 points. Ils forment une ligne **qui descend** : plus le prix est élevé, moins il y a d'acheteurs.

    **2. La régression.** Ici `N = 8`, `x̄ = 308 / 8 = 38,5` et `ȳ = 1 570 / 8 = 196,25`. À la calculatrice :

    ```text
    a ≈ −8,53       b ≈ 525       r ≈ −0,9986
    ```

    La droite est **y = −8,53x + 525**, avec un coefficient de corrélation **r ≈ −0,9986**.

    Comme `|r| ≈ 0,9986 > 0,8`, l'ajustement linéaire est **très raisonnable** (le signe négatif traduit que la droite descend).

    **3. Le tracé.** Le point moyen est **G(38,5 ; 196,25)**. On vérifie que la droite passe bien par G : `−8,53 × 38,5 + 525 ≈ 196,6`. Pour tracer la droite, on prend deux points, par exemple `x = 30` : `y ≈ 269` et `x = 50` : `y ≈ 98`.

    **4. Les prévisions.**

    - **Plus de 60 % des 500 personnes** : `0,6 × 500 = 300` personnes. On résout `−8,53x + 525 > 300`.

    ```text
    −8,53 x > −225      donc      x < 225 / 8,53 ≈ 26,4
    ```

    (On a **retourné** le sens de l'inégalité en divisant par un nombre négatif.) Le prix maximal à proposer est d'environ **26 €**.

    - **Moins de 10 %** : `0,1 × 500 = 50` personnes. On résout `−8,53x + 525 < 50` :

    ```text
    −8,53 x < −475      donc      x > 475 / 8,53 ≈ 55,7
    ```

    Au-delà d'environ **56 €**, le taux d'acheteurs potentiels tombe sous 10 %.

    !!! warning "Attention : ce sont des extrapolations"
        Les prix mesurés vont de 28 € à 52 €. Les deux résultats (26 € et 56 €) sont **en dehors** de cette zone : ce sont des **estimations moins fiables** que celles obtenues entre 28 € et 52 €.

## Exercice 5 : les altimètres des avions (suite de l'exercice sur la pression)

**Cours associé : parties 1, 4 et 5 (ajustement, extrapolation).** Cet exercice prolonge l'exercice 1 du chapitre [statistiques à deux variables](statistiques-deux-variables.md).

Rappel des données (altitude en km, pression en hPa) :

| `xᵢ` | 0 | 0,5 | 1 | 1,5 | 2 | 2,5 | 3 |
|---|---|---|---|---|---|---|---|
| `yᵢ` | 1 013 | 955 | 900 | 847 | 797 | 750 | 705 |

L'appareil de mesure de la pression atmosphérique d'un avion de ligne volant à 6 km d'altitude indique 370 hPa. Celui d'un autre avion de ligne volant aussi à 6 km d'altitude indique 590 hPa. Proposer une méthode pour indiquer quel avion a mal réglé son altimètre.

!!! success "Corrigé"
    **La méthode.** On **ajuste le nuage** avec les données, on **extrapole** la pression à 6 km avec le modèle, et on regarde **quelle indication est la plus éloignée** de cette prévision.

    **Avec un ajustement linéaire** (moindres carrés, `r` très proche de −1 car le nuage est presque aligné) :

    ```text
    y ≈ −102,6 x + 1 006
    Pour x = 6 : y ≈ −102,6 × 6 + 1 006 ≈ 390 hPa
    ```

    Le modèle linéaire prévoit environ **390 hPa**. L'indication de **370 hPa** est proche (écart 20 hPa), celle de **590 hPa** est très éloignée (écart 200 hPa). Dans ce modèle, c'est **l'avion qui indique 590 hPa** dont l'appareil est mal réglé.

    !!! warning "Mais on extrapole loin des données"
        Les mesures s'arrêtent à 3 km, et on prévoit à 6 km, **deux fois plus loin**. De plus, le nuage est **légèrement incurvé** (la pression baisse de moins en moins vite). Un **ajustement exponentiel** (on ajuste `ln(y)` en fonction de `x`, comme dans la partie 5) est plus réaliste : on trouve `y ≈ 1 014 × e^(−0,121 x)`, ce qui donne environ **490 hPa** à 6 km.

    Avec ce meilleur modèle, les deux indications (370 et 590) sont à peu près **à égale distance** de la prévision (écarts de 120 et 100 hPa) : on **ne peut pas conclure** avec certitude sans plus de données (par exemple, des mesures à plus haute altitude). La conclusion honnête est donc : **la méthode (ajuster, extrapoler, comparer) est correcte, mais le résultat dépend du modèle choisi, et une extrapolation lointaine est risquée.**

---

# Aide-mémoire

## Les méthodes en un coup d'œil

| Je veux... | Méthode | Partie |
|---|---|---|
| Une droite à la main | **Mayer** : deux points moyens `G₁`, `G₂`, puis `m` et `p` | 2 |
| `m` (Mayer) | `m = (y₂ − y₁) / (x₂ − x₁)` | 2 |
| `p` (Mayer) | `p = y₁ − m × x₁` | 2 |
| La meilleure droite | **Moindres carrés** (calculatrice) : `y = ax + b` | 3 |
| Savoir si la droite est bonne | **|r| > 0,8** : justifié | 3 |
| Prévoir `y` | Remplacer `x` dans `y = ax + b` | 4 |
| Trouver `x` ou résoudre une inégalité | Résoudre `ax + b = y` (inverser l'inégalité si on divise par un négatif) | 4 |
| Redresser un nuage courbe | **Changement de variable** (`x = v²`, `y = ln(z)`...) | 5 |

## Erreurs fréquentes

- **Mayer : oublier de couper en deux groupes égaux** (les petits `x` d'un côté, les grands de l'autre).
- **Arrondir trop tôt** `G₁` et `G₂`, ce qui déforme la droite.
- **Confondre `a` et `b`** : `a` est le coefficient directeur (la pente), `b` l'ordonnée à l'origine.
- **Croire que `r = −0,99` est un mauvais ajustement** : il est excellent (seul `|r|` compte).
- **Oublier de retourner l'inégalité** quand on divise par un nombre négatif.
- **Faire confiance à une extrapolation lointaine** sans précaution.
- **Oublier de revenir aux variables de départ** après un changement de variable (`x = v²` → écrire la relation avec `v`).
