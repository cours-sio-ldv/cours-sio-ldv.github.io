# Les systèmes de numération

Un ordinateur ne connaît que deux états : **le courant passe** ou **le courant ne passe pas**. Toute information (nombre, texte, image, adresse IP...) doit donc être transformée en une suite de **0** et de **1**. Ce chapitre explique comment on écrit et on calcule avec des nombres dans différentes **bases**.

!!! tip "L'idée à retenir pour tout le chapitre"
    Écrire un nombre dans une base, c'est **décider combien vaut chaque position**. En base 10, les positions valent 1, 10, 100, 1000... En base 2, elles valent 1, 2, 4, 8, 16... En base 16, elles valent 1, 16, 256, 4096... **Toutes les conversions** reposent sur cette idée.

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Numération en base 10 (décimal) | Exercice 1 |
| 2 | Numération en base 2 (binaire) | Exercices 2 et 3 |
| 3 | Numération en base 16 (hexadécimal) | Exercices 4 et 5 |
| 4 | Conversions hexadécimal ↔ binaire | Exercices 6 et 7 |
| 5 | Calculs en base 2 (et en base 16) | Exercices 8 et 9 |
| 6 | Entiers négatifs en binaire | Exercice 10 |
| 7 | Nombres réels en binaire | Exercice 11 |
| 8 | Codage en virgule flottante (IEEE 754) | Exercice 12 |

---

## 1. La base 10 (décimal)

C'est le système de **tous les jours**. On compte en base 10 parce que nous avons dix doigts. Il utilise **10 chiffres** : 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.

### Chaque position a un poids

Dans un nombre, la **position** d'un chiffre indique son poids : les unités, les dizaines, les centaines...

```text
   4      3      8
  ×100   ×10    ×1
```

On écrit donc :

```text
438 = 4×100 + 3×10 + 8×1
    = 4×10² + 3×10¹ + 8×10⁰
```

!!! note "Les puissances"
    Une **puissance** est une multiplication répétée : 10² = 10×10 = 100. Et par convention, tout nombre puissance 0 vaut 1 : 10⁰ = 1.

### Écrire la base en indice

Quand on travaille avec plusieurs bases, il faut préciser dans quelle base est écrit un nombre. On met la base **en indice** :

```text
(438)₁₀   →  438 en base 10
(1101)₂   →  1101 en base 2
(A3C)₁₆   →  A3C en base 16
```

!!! warning "Attention"
    `101` n'a pas la même valeur selon la base ! En base 10, c'est « cent un ». En base 2, `(101)₂` vaut 5.

### Il existe autant de bases que d'entiers

Les Babyloniens comptaient en **base 60** (on le retrouve dans les heures et les minutes). Une base B utilise **B chiffres**, de 0 à B − 1. En base 60, il faudrait 60 chiffres différents : comme « 13 » ou « 32 » sont des nombres et non des symboles, c'est peu pratique.

### Pourquoi la base 2 en informatique ?

Un circuit électronique distingue facilement **deux états** : tension nulle (0) ou tension non nulle (1). La base « naturelle » de l'ordinateur est donc la base **2**. Les autres bases utilisées sont des **puissances de 2**, car elles se convertissent très facilement en binaire :

| Base | Nom | Chiffres utilisés | Pourquoi on l'utilise |
|---|---|---|---|
| 10 | Décimal | 0 à 9 | La vie courante |
| 2 | **Binaire** | 0 et 1 | Le langage de l'ordinateur |
| 8 | Octal | 0 à 7 | 8 = 2³ : un chiffre = 3 bits |
| 16 | **Hexadécimal** | 0 à 9 puis A à F | 16 = 2⁴ : un chiffre = 4 bits. Écrit le binaire de façon compacte |

!!! note "Où as-tu déjà vu de l'hexadécimal ?"
    Dans les **adresses MAC** (`74:46:a0:9c:54:1e`), dans les couleurs du web (`#FF8800`), dans les adresses IPv6...

**À toi de t'entraîner :** exercice 1 (ci-dessous). Il rappelle les calculs à la main en base 10, dont les méthodes **se retrouvent à l'identique en base 2**.

---

## 2. La base 2 (binaire)

En binaire, on n'utilise que **deux chiffres**, 0 et 1. On les appelle des **bits** (contraction de l'anglais *binary digit*). Un nombre binaire est une succession de 0 et de 1.

!!! tip "Vocabulaire"
    - **1 bit** = un chiffre binaire (0 ou 1)
    - **1 octet** = **8 bits**
    - Avec **n bits**, on peut écrire **2ⁿ** valeurs différentes : un octet permet de coder 2⁸ = **256** valeurs (de 0 à 255).

### Les puissances de 2 à connaître

C'est **l'outil de base** du binaire : il faut les connaître par cœur (ou savoir les retrouver en doublant).

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2ⁿ | 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 |

!!! tip "Astuce"
    Pour retrouver la suite, on **double** à chaque fois : 1, 2, 4, 8, 16, 32, 64, 128, 256...

### 2.1 Convertir du binaire vers le décimal

**Méthode :** chaque bit a un **poids** (une puissance de 2). On additionne les poids des bits qui valent **1**.

**Exemple : (1101)₂**

| Poids du bit | 2³ = 8 | 2² = 4 | 2¹ = 2 | 2⁰ = 1 |
|---|---|---|---|---|
| Valeur du bit | 1 | 1 | 0 | 1 |

```text
(1101)₂ = 1×8 + 1×4 + 0×2 + 1×1 = 8 + 4 + 0 + 1 = 13
```

**Étapes :**

1. Écrire les **poids** (1, 2, 4, 8...) sous les bits, en partant de la **droite**.
2. Garder les poids où le bit vaut **1**.
3. **Additionner**.

**Autre exemple : (1011 0010)₂**

| Poids | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |

```text
128 + 32 + 16 + 2 = 178
```

!!! note "Avec Python"
    On convertit une chaîne en binaire vers un entier avec `int("1101", 2)`, qui donne `13`. Écrire `0b1101` dans le code donne aussi directement le nombre 13.

### 2.2 Convertir du décimal vers le binaire

Il y a **deux méthodes**. Choisis celle qui te paraît la plus simple.

#### Méthode A : les divisions successives par 2

On divise le nombre par 2, puis le quotient par 2, et ainsi de suite **jusqu'à obtenir un quotient de 0**. On note les **restes** (qui valent 0 ou 1). Puis on lit les restes **dans l'ordre inverse** (du dernier au premier).

**Exemple : (25)₁₀**

| Division | Quotient | Reste |
|---|---|---|
| 25 ÷ 2 | 12 | **1** |
| 12 ÷ 2 | 6 | **0** |
| 6 ÷ 2 | 3 | **0** |
| 3 ÷ 2 | 1 | **1** |
| 1 ÷ 2 | 0 | **1** |

On lit les restes **de bas en haut** : **11001**. Donc **(25)₁₀ = (11001)₂**.

!!! tip "Pourquoi ça marche ?"
    Diviser par 2, c'est « retirer le dernier bit » du nombre en binaire. Le reste est exactement ce bit retiré. On trouve donc les bits **un par un en partant de la droite**, d'où la lecture à l'envers.

#### Méthode B : la soustraction des puissances de 2

On utilise le tableau des puissances de 2. En partant de la plus grande puissance **qui rentre** dans le nombre, on écrit **1** si elle rentre (et on la soustrait), **0** sinon.

**Exemple : (45)₁₀**

| Puissance | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|
| Reste avant | 45 | 13 | 13 | 5 | 1 | 1 |
| Ça rentre ? | oui | **non** | oui | oui | **non** | oui |
| Bit | **1** | **0** | **1** | **1** | **0** | **1** |
| Reste après | 13 | 13 | 5 | 1 | 1 | 0 |

Résultat : **(45)₁₀ = (101101)₂**. Vérification : 32 + 8 + 4 + 1 = 45 ✓

!!! note "Avec Python"
    `bin(13)` renvoie `'0b1101'` : le préfixe `0b` signifie « ce nombre est en binaire ».

**À toi de t'entraîner :** exercices 2 et 3.

---

## 3. La base 16 (hexadécimal)

L'hexadécimal utilise **16 chiffres**. Comme on n'a que 10 chiffres (0 à 9), on utilise les **lettres A à F** pour les valeurs de 10 à 15 :

| Décimal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hexadécimal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | **A** | **B** | **C** | **D** | **E** | **F** |

### Les puissances de 16

| n | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 16ⁿ | 1 | 16 | 256 | 4 096 | 65 536 | 1 048 576 |

### 3.1 Convertir de l'hexadécimal vers le décimal

**Méthode :** même principe qu'en binaire, mais avec les **puissances de 16**. On remplace d'abord chaque lettre par sa valeur, on multiplie par le poids, puis on additionne.

**Exemple : (A3C)₁₆**

| Chiffre | A | 3 | C |
|---|---|---|---|
| Valeur | 10 | 3 | 12 |
| Poids | 16² = 256 | 16¹ = 16 | 16⁰ = 1 |

```text
(A3C)₁₆ = 10×256 + 3×16 + 12×1 = 2560 + 48 + 12 = 2620
```

### 3.2 Convertir du décimal vers l'hexadécimal

**Méthode :** comme en binaire, on fait des **divisions successives**, mais **par 16**, jusqu'à obtenir un quotient de 0. On lit les restes **dans l'ordre inverse**, en convertissant les restes de 10 à 15 en lettres.

**Exemple : (1257)₁₀**

| Division | Quotient | Reste | En hexadécimal |
|---|---|---|---|
| 1257 ÷ 16 | 78 | 9 | **9** |
| 78 ÷ 16 | 4 | 14 | **E** |
| 4 ÷ 16 | 0 | 4 | **4** |

On lit de bas en haut : **4E9**. Donc **(1257)₁₀ = (4E9)₁₆**.

Vérification : 4×256 + 14×16 + 9 = 1024 + 224 + 9 = 1257 ✓

!!! note "Avec Python"
    `hex(2620)` renvoie `'0xa3c'` et `int("A3C", 16)` renvoie `2620`.

**À toi de t'entraîner :** exercices 4 et 5.

---

## 4. Conversions hexadécimal ↔ binaire

C'est la conversion **la plus simple** du chapitre : pas de calcul, juste une table à connaître.

!!! tip "L'idée clé"
    16 = 2⁴. Donc **un chiffre hexadécimal = exactement 4 bits**. On peut convertir « par paquets de 4 ».

### La table à connaître

| Décimal | Binaire | Hexa | | Décimal | Binaire | Hexa |
|---|---|---|---|---|---|---|
| 0 | 0000 | 0 | | 8 | 1000 | 8 |
| 1 | 0001 | 1 | | 9 | 1001 | 9 |
| 2 | 0010 | 2 | | 10 | 1010 | A |
| 3 | 0011 | 3 | | 11 | 1011 | B |
| 4 | 0100 | 4 | | 12 | 1100 | C |
| 5 | 0101 | 5 | | 13 | 1101 | D |
| 6 | 0110 | 6 | | 14 | 1110 | E |
| 7 | 0111 | 7 | | 15 | 1111 | F |

### 4.1 De binaire vers hexadécimal

1. Découper le nombre binaire en **paquets de 4 bits, en partant de la droite**. Si le dernier paquet (à gauche) est incomplet, **compléter avec des 0** à gauche.
2. Remplacer chaque paquet par son chiffre hexadécimal.

**Exemple : 110110101001**

```text
1101  1010  1001
  D     A     9      →   (DA9)₁₆
```

Détail : (1101)₂ = 13 = D, (1010)₂ = 10 = A, (1001)₂ = 9.

### 4.2 De hexadécimal vers binaire

1. Remplacer chaque chiffre hexadécimal par ses **4 bits**.
2. Mettre les résultats **bout à bout**.

**Exemple : D36B**

```text
  D      3      6      B
1101   0011   0110   1011      →   (1101 0011 0110 1011)₂
```

!!! warning "Attention"
    Ne pas oublier les **zéros à gauche de chaque paquet** : `3` s'écrit `0011` (pas `11`), sinon on décale tout le reste du nombre.

!!! note "Et l'octal ?"
    Même principe avec la base 8, mais en **paquets de 3 bits** (8 = 2³).

**À toi de t'entraîner :** exercices 6 et 7.

---

## 5. Calculs en base 2 (et en base 16)

Les méthodes de calcul sont **identiques à celles de la base 10** : on pose l'opération en colonnes, avec des retenues. Il suffit de connaître les petites tables de la base.

### 5.1 L'addition

| Opération | Résultat |
|---|---|
| 0 + 0 | 0 |
| 0 + 1 ou 1 + 0 | 1 |
| 1 + 1 | **0, avec une retenue de 1** (car 1 + 1 = 2 = « 10 » en binaire) |
| 1 + 1 + retenue 1 | **1, avec une retenue de 1** (car 3 = « 11 ») |

**Exemple : 110111 + 111010**

```text
    1 1 0 1 1 1
  + 1 1 1 0 1 0
  --------------
  1 1 1 0 0 0 1
```

Vérification en décimal : 55 + 58 = 113 = (1110001)₂ ✓

!!! tip "Comparaison avec la base 10"
    En base 10, quand une colonne dépasse **9**, on met un 0 et on retient 1. En base 2, quand une colonne dépasse **1**, on met un 0 et on retient 1. C'est exactement la même chose.

### 5.2 La soustraction

Si on soustrait B à A, il faut (pour l'instant, avec des nombres positifs) que **A soit supérieur à B**.

| Opération | Résultat |
|---|---|
| 0 − 0 | 0 |
| 1 − 0 | 1 |
| 1 − 1 | 0 |
| 0 − 1 | **1, avec un report de 1** (on « emprunte » à la colonne de gauche) |

**Exemple : 1010 − 1001**

```text
    1 0 1 0
  - 1 0 0 1
  ---------
    0 0 0 1
```

Vérification : 10 − 9 = 1 ✓

### 5.3 La multiplication

On procède comme en base 10 : on multiplie par chaque bit du second nombre (**0 ou 1**, ce qui est très simple), en **décalant d'une colonne** à chaque fois, puis on additionne.

**Exemple : 1101 × 101** (13 × 5)

```text
        1 1 0 1
    ×     1 0 1
    -----------
        1 1 0 1      (× 1)
      0 0 0 0        (× 0, décalé d'un rang)
    1 1 0 1          (× 1, décalé de deux rangs)
    -----------
  1 0 0 0 0 0 1
```

Résultat : (1000001)₂ = 65 = 13 × 5 ✓

### 5.4 Multiplier ou diviser par une puissance de 2 : le décalage

En base 10, multiplier par 10, 100, 1000 revient à **ajouter des zéros** à droite. En base 2, **multiplier par 2, 4, 8...** revient à ajouter des zéros :

| Opération | En binaire | Explication |
|---|---|---|
| × 2 (= 2¹) | ajouter **1 zéro** | 1 0110 × 10 = 10 1100 |
| × 4 (= 2²) | ajouter **2 zéros** | 101 0101 × 100 = 1 0101 0100 |
| × 8 (= 2³) | ajouter **3 zéros** | 1011 1101 × 1000 = 1011 1101 000 |

!!! tip "Règle générale"
    - **Multiplier par 2ⁿ** se traduit en binaire par **ajouter n zéros** à droite.
    - **Diviser par 2ⁿ** (quotient entier) se traduit par **retirer n zéros** (ou n bits) à droite.

### 5.5 L'addition en hexadécimal

Même principe, avec la base **16** : une colonne qui **dépasse 15** donne une retenue.

**Exemple : 1A + C7**

```text
    1 A
  + C 7
  -----
    E 1
```

Détail, de droite à gauche :

- **A + 7** = 10 + 7 = 17. Or 17 = 1×16 + 1 : on écrit **1** et on retient **1**.
- **1 + C + retenue 1** = 1 + 12 + 1 = 14 = **E**.

Résultat : **(E1)₁₆**. Vérification : 26 + 199 = 225 = 14×16 + 1 ✓

**À toi de t'entraîner :** exercices 8 et 9.

---

## 6. Les entiers négatifs en binaire

Comment écrire −7 avec uniquement des 0 et des 1, sans le signe « − » ? Il existe plusieurs représentations, mais **la plus utilisée** dans les ordinateurs est celle du **complément à 2**.

!!! tip "Les règles de base"
    - On fixe d'abord un **format** : un nombre de bits (par exemple 8 bits = 1 octet).
    - Un nombre **positif** commence par **0**.
    - Un nombre **négatif** commence par **1**.

### 6.1 Trouver l'opposé d'un nombre (complément à 2)

Pour obtenir l'écriture de **−n** à partir de celle de **n** :

1. Écrire **n** en binaire, sur le nombre de bits du format.
2. **Inverser tous les bits** (les 0 deviennent des 1, et les 1 deviennent des 0).
3. **Ajouter 1** (en ignorant tout dépassement de la taille du format).

**Exemple : −7 sur 8 bits**

| Étape | Résultat |
|---|---|
| 1. 7 en binaire sur 8 bits | `0000 0111` |
| 2. On inverse tous les bits | `1111 1000` |
| 3. On ajoute 1 | `1111 1001` |

Donc **(−7)₁₀ = (1111 1001)₂**. Il commence bien par 1 : c'est un nombre négatif.

### 6.2 Lire un nombre négatif

Pour connaître la **valeur absolue** d'un nombre qui commence par 1, on refait la **même opération** (inverser, puis ajouter 1).

**Exemple :** `1111 1001` → on inverse : `0000 0110` → on ajoute 1 : `0000 0111` = 7. Donc le nombre vaut **−7**.

### 6.3 Pourquoi ça marche ? L'image du compteur

Imagine un **compteur kilométrique à 4 chiffres binaires** qui tourne : `0000`, `0001`, `0010`... Si on **recule** de 1 depuis `0000`, on arrive à `1111`. Donc `1111` représente **−1**. En reculant encore : `1110` = −2, `1101` = −3, etc.

### 6.4 Les valeurs possibles

Avec **n bits** en complément à 2, on peut représenter les entiers de **−2ⁿ⁻¹** à **2ⁿ⁻¹ − 1**.

| Nombre de bits | Plus petite valeur | Plus grande valeur |
|---|---|---|
| 4 bits | −8 | 7 |
| 8 bits | −128 | 127 |
| 16 bits | −32 768 | 32 767 |
| 32 bits | −2 147 483 648 | 2 147 483 647 |

!!! note "Lien avec Java"
    Un `int` en Java est codé sur **32 bits** en complément à 2 : c'est pour cela qu'il va de −2 147 483 648 à 2 147 483 647.

### 6.5 L'intérêt : soustraire revient à additionner

Avec cette notation, **soustraire revient à additionner un nombre négatif**. Le processeur n'a besoin que d'un circuit d'addition.

**Exemple : 3 + (−4) sur 4 bits**

```text
  (3)₁₀  = 0011
  (−4)₁₀ = 1100      (4 = 0100 → inversé 1011 → +1 = 1100)

    0011
  + 1100
  ------
    1111
```

Le résultat `1111` commence par 1 : il est négatif. On cherche sa valeur : inversé `0000`, plus 1 : `0001` = 1. Donc le résultat vaut **−1** ✓ (3 − 4 = −1).

**Exemple : 5 − 3 sur 3 bits**

On calcule 5 + (−3). −3 : 3 = `011` → inversé `100` → +1 = `101`.

```text
    101    (5)
  + 101    (−3)
  -----
   1010
```

Le résultat fait 4 bits, mais le format est de **3 bits** : on ignore la retenue qui dépasse, et on garde `010` = **2** ✓ (5 − 3 = 2).

!!! warning "Le dépassement"
    La retenue qui sort du format est simplement **ignorée**. C'est normal et voulu pour que l'addition fonctionne avec les nombres négatifs.

**À toi de t'entraîner :** exercice 10.

---

## 7. Les nombres réels en binaire

Pour les nombres à virgule, on **reprend la même idée** : chaque position a un poids. Après la virgule, les poids sont des **puissances négatives** de 2 : 2⁻¹ = 1/2, 2⁻² = 1/4...

| Position | 2² | 2¹ | 2⁰ | **,** | 2⁻¹ | 2⁻² | 2⁻³ | 2⁻⁴ | 2⁻⁵ |
|---|---|---|---|---|---|---|---|---|---|
| Poids | 4 | 2 | 1 | | 0,5 | 0,25 | 0,125 | 0,0625 | 0,03125 |

### 7.1 Du binaire vers le décimal

On additionne les poids des bits à 1, pour la partie entière **et** pour la partie décimale.

**Exemple : (101,101)₂**

```text
Partie entière  : 1×4 + 0×2 + 1×1       = 5
Partie décimale : 1×0,5 + 0×0,25 + 1×0,125 = 0,625

(101,101)₂ = 5 + 0,625 = 5,625
```

### 7.2 Du décimal vers le binaire

Il faut traiter **séparément** les deux parties :

- **Partie entière :** divisions successives par 2 (voir partie 2.2).
- **Partie décimale :** on **multiplie par 2** la partie décimale. La **partie entière du résultat** (0 ou 1) est le bit suivant. On recommence avec la nouvelle partie décimale, jusqu'à obtenir 0.

**Exemple : 7,375**

| Partie | Calcul | Bit obtenu |
|---|---|---|
| Entière | 7 = (111)₂ | `111` |
| Décimale | 0,375 × 2 = **0**,75 | **0** |
| | 0,75 × 2 = **1**,5 | **1** |
| | 0,5 × 2 = **1**,0 | **1** (on s'arrête : plus de partie décimale) |

On lit les bits **dans l'ordre** (de haut en bas, contrairement aux divisions) : **(7,375)₁₀ = (111,011)₂**.

!!! warning "Certains nombres ne tombent pas juste"
    Le nombre 0,1 en décimal a une écriture binaire **infinie** (0,0001100110011...). L'ordinateur est donc obligé de l'**arrondir**. C'est pour ça qu'en programmation `0.1 + 0.2` ne donne pas exactement `0.3`.

**À toi de t'entraîner :** exercice 11.

---

## 8. Le codage en virgule flottante (norme IEEE 754)

En réalité, un ordinateur ne stocke pas un réel avec une virgule « fixe ». Il utilise la **virgule flottante** : on **décale la virgule** pour obtenir un nombre de la forme `1,xxxx × 2ⁿ`. C'est comme la **notation scientifique** en base 10 :

```text
345,753   = 3,45753 × 10²
0,00235   = 2,35    × 10⁻³
```

En binaire, on fait pareil, mais avec des puissances de **2**.

### Les trois morceaux du codage sur 32 bits

| Champ | Taille | Rôle |
|---|---|---|
| **Signe** | 1 bit | `0` si le nombre est positif, `1` s'il est négatif |
| **Exposant** | 8 bits | De combien on a décalé la virgule (avec un décalage de 127) |
| **Mantisse** | 23 bits | Les chiffres du nombre, **après** le « 1, » de tête |

```text
  signe | exposant (8 bits) | mantisse (23 bits)
    0   |     10000010      | 11001011010000000000000
```

### Les deux astuces du format

- **Le 1 de tête n'est pas stocké.** Comme on écrit toujours `1,xxxx`, le « 1 » avant la virgule est sous-entendu : on ne garde que les chiffres **après** la virgule (c'est la mantisse), complétés avec des **zéros à droite** pour faire 23 bits.
- **On ajoute 127 à l'exposant.** Pour pouvoir coder des exposants négatifs sans signe, on stocke **exposant + 127** sur 8 bits.

### Méthode pour coder un nombre

1. Déterminer le **signe** (0 ou 1).
2. Convertir le nombre en **binaire** (partie entière et partie décimale, voir partie 7).
3. **Décaler la virgule** pour obtenir `1,xxxx × 2ⁿ`. L'exposant est **n**.
4. Calculer **n + 127**, puis l'écrire en binaire sur **8 bits**.
5. Mantisse : les chiffres après la virgule, complétés par des zéros jusqu'à **23 bits**.

### Exemple complet : coder 14,3515625

**Étape 2 :** en binaire, 14 = (1110)₂ et 0,3515625 donne (0101101)₂, donc :

```text
14,3515625 = (1110,0101101)₂
```

**Étape 3 :** on décale la virgule de **3 rangs** vers la gauche :

```text
1110,0101101 = 1,1100101101 × 2³
```

L'exposant vaut **3**. (Le « 3 » de la puissance est écrit en décimal : c'est bien la valeur 3 qu'on retient.)

**Étape 4 :** 3 + 127 = **130** = (1000 0010)₂.

**Étape 5 :** mantisse : `1100101101`, complétée avec des zéros : `11001011010000000000000` (23 bits).

**Résultat :**

| Signe | Exposant | Mantisse |
|---|---|---|
| `0` | `10000010` | `11001011010000000000000` |

```text
0 10000010 11001011010000000000000   →   0100 0001 0110 0101 1010 0000 0000 0000
```

Soit **0x4165A000** en hexadécimal.

!!! note "Remarque sur la feuille de cours"
    Dans ton cours, le nombre est écrit « 14,351565 » à un endroit : c'est une coquille, le nombre est bien **14,3515625**. Le cours écrit aussi la partie décimale avec un 0 de plus à la fin (`01011010`) : c'est sans importance, un zéro en fin de partie décimale ne change pas la valeur.

### Méthode pour décoder un nombre

On fait le chemin inverse :

1. **Signe** : `0` → positif, `1` → négatif.
2. **Exposant** : le convertir en décimal, puis **retirer 127**.
3. **Mantisse** : remettre le « **1,** » devant.
4. **Décaler la virgule** de l'exposant (vers la droite si positif), puis convertir en décimal.

!!! note "Et en 64 bits ?"
    Le type `double` de Java est codé sur **64 bits** : 1 bit de signe, **11** bits d'exposant (décalage de 1023) et **52** bits de mantisse. Le principe est le même, avec plus de précision.

**À toi de t'entraîner :** exercice 12.

---

# Exercices corrigés

Pour chaque exercice : l'énoncé, le lien avec le cours, puis le corrigé détaillé.

---

## Exercice 1 : calculs en base 10

**Cours associé : partie 1 (base 10).**

Effectuer à la main les opérations suivantes (faire des divisions euclidiennes pour les divisions) :

1. 385 + 451
2. 451 − 385
3. 19 × 16
4. 451 × 385
5. 314 ÷ 7
6. 67 ÷ 12
7. 1520 ÷ 63

!!! success "Corrigé"
    1. 385 + 451 = **836**
    2. 451 − 385 = **66**
    3. 19 × 16 = 190 + 114 = **304**
    4. 451 × 385 : 451×5 = 2 255, 451×80 = 36 080, 451×300 = 135 300. Total : **173 635**
    5. 314 = 7 × 44 + 6, donc quotient **44**, reste **6**
    6. 67 = 12 × 5 + 7, donc quotient **5**, reste **7**
    7. 1520 = 63 × 24 + 8 (car 63 × 24 = 1512), donc quotient **24**, reste **8**

    *Pourquoi cet exercice ?* La **division euclidienne** (dividende = diviseur × quotient + reste) est exactement ce qu'on utilise dans les conversions par divisions successives (parties 2.2 et 3.2).

---

## Exercice 2 : conversion binaire → décimal

**Cours associé : partie 2.1 (binaire vers décimal).**

Convertir en nombres décimaux :

1. (10 1011)₂
2. (1110 0011)₂
3. (1000 1001)₂

!!! success "Corrigé"
    On écrit les poids sous les bits (à partir de la droite) et on additionne ceux des bits à 1.

    **1. (10 1011)₂**

    | Poids | 32 | 16 | 8 | 4 | 2 | 1 |
    |---|---|---|---|---|---|---|
    | Bit | 1 | 0 | 1 | 0 | 1 | 1 |

    32 + 8 + 2 + 1 = **43**

    **2. (1110 0011)₂**

    | Poids | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
    |---|---|---|---|---|---|---|---|---|
    | Bit | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

    128 + 64 + 32 + 2 + 1 = **227**

    **3. (1000 1001)₂**

    | Poids | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
    |---|---|---|---|---|---|---|---|---|
    | Bit | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |

    128 + 8 + 1 = **137**

---

## Exercice 3 : conversion décimal → binaire

**Cours associé : partie 2.2 (décimal vers binaire).**

Convertir en nombres binaires :

1. (45)₁₀
2. (258)₁₀
3. (123)₁₀

!!! success "Corrigé"
    **1. (45)₁₀ : divisions successives par 2**

    | Division | Quotient | Reste |
    |---|---|---|
    | 45 ÷ 2 | 22 | 1 |
    | 22 ÷ 2 | 11 | 0 |
    | 11 ÷ 2 | 5 | 1 |
    | 5 ÷ 2 | 2 | 1 |
    | 2 ÷ 2 | 1 | 0 |
    | 1 ÷ 2 | 0 | 1 |

    On lit les restes de bas en haut : **(101101)₂**. Vérification : 32 + 8 + 4 + 1 = 45 ✓

    **2. (258)₁₀ : méthode des puissances de 2**

    258 = 256 + 2. Il n'y a que deux puissances de 2 : 2⁸ et 2¹. On met 1 à ces positions et 0 ailleurs :

    | Puissance | 2⁸ | 2⁷ | 2⁶ | 2⁵ | 2⁴ | 2³ | 2² | 2¹ | 2⁰ |
    |---|---|---|---|---|---|---|---|---|---|
    | Bit | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

    **(1 0000 0010)₂**

    *(Avec les divisions successives, on trouve le même résultat : les restes sont 0, 1, 0, 0, 0, 0, 0, 0, 1, lus à l'envers.)*

    **3. (123)₁₀ : divisions successives par 2**

    | Division | Quotient | Reste |
    |---|---|---|
    | 123 ÷ 2 | 61 | 1 |
    | 61 ÷ 2 | 30 | 1 |
    | 30 ÷ 2 | 15 | 0 |
    | 15 ÷ 2 | 7 | 1 |
    | 7 ÷ 2 | 3 | 1 |
    | 3 ÷ 2 | 1 | 1 |
    | 1 ÷ 2 | 0 | 1 |

    De bas en haut : **(111 1011)₂**. Vérification : 64 + 32 + 16 + 8 + 2 + 1 = 123 ✓

---

## Exercice 4 : conversion hexadécimal → décimal

**Cours associé : partie 3.1 (hexadécimal vers décimal).**

Convertir en nombres décimaux :

1. (247)₁₆
2. (2AC83)₁₆
3. (A23F)₁₆

!!! success "Corrigé"
    On multiplie chaque chiffre (A = 10, C = 12, F = 15...) par la puissance de 16 correspondante.

    **1. (247)₁₆**

    2×16² + 4×16 + 7 = 2×256 + 64 + 7 = 512 + 64 + 7 = **583**

    **2. (2AC83)₁₆**

    2×16⁴ + A×16³ + C×16² + 8×16 + 3
    = 2×65 536 + 10×4 096 + 12×256 + 8×16 + 3
    = 131 072 + 40 960 + 3 072 + 128 + 3 = **175 235**

    **3. (A23F)₁₆**

    A×16³ + 2×16² + 3×16 + F
    = 10×4 096 + 2×256 + 3×16 + 15
    = 40 960 + 512 + 48 + 15 = **41 535**

---

## Exercice 5 : conversion décimal → hexadécimal

**Cours associé : partie 3.2 (décimal vers hexadécimal).**

Convertir en nombres hexadécimaux :

1. (55)₁₀
2. (31 243)₁₀
3. (89 654)₁₀

!!! success "Corrigé"
    On divise par 16 jusqu'à obtenir un quotient de 0, puis on lit les restes de bas en haut (10 = A, 11 = B, 12 = C, 13 = D, 14 = E, 15 = F).

    **1. (55)₁₀**

    | Division | Quotient | Reste |
    |---|---|---|
    | 55 ÷ 16 | 3 | 7 |
    | 3 ÷ 16 | 0 | 3 |

    Résultat : **(37)₁₆**. Vérification : 3×16 + 7 = 55 ✓

    **2. (31 243)₁₀**

    | Division | Quotient | Reste | Hexa |
    |---|---|---|---|
    | 31 243 ÷ 16 | 1 952 | 11 | B |
    | 1 952 ÷ 16 | 122 | 0 | 0 |
    | 122 ÷ 16 | 7 | 10 | A |
    | 7 ÷ 16 | 0 | 7 | 7 |

    Résultat : **(7A0B)₁₆**. Vérification : 7×4096 + 10×256 + 0 + 11 = 28 672 + 2 560 + 11 = 31 243 ✓

    **3. (89 654)₁₀**

    | Division | Quotient | Reste | Hexa |
    |---|---|---|---|
    | 89 654 ÷ 16 | 5 603 | 6 | 6 |
    | 5 603 ÷ 16 | 350 | 3 | 3 |
    | 350 ÷ 16 | 21 | 14 | E |
    | 21 ÷ 16 | 1 | 5 | 5 |
    | 1 ÷ 16 | 0 | 1 | 1 |

    Résultat : **(15E36)₁₆**. Vérification : 65 536 + 5×4 096 + 14×256 + 3×16 + 6 = 65 536 + 20 480 + 3 584 + 48 + 6 = 89 654 ✓

---

## Exercice 6 : conversion binaire → hexadécimal

**Cours associé : partie 4.1 (binaire vers hexadécimal).**

Convertir en nombres hexadécimaux :

1. (1011 1010)₂
2. (1 0011 0111)₂
3. (10 1110 1001)₂

!!! success "Corrigé"
    On découpe en paquets de 4 bits **à partir de la droite**, en complétant le premier paquet avec des zéros à gauche.

    **1.** `1011 | 1010` → B | A → **(BA)₁₆**

    **2.** `1 0011 0111` se découpe en `0001 | 0011 | 0111` → 1 | 3 | 7 → **(137)₁₆**

    **3.** `10 1110 1001` se découpe en `0010 | 1110 | 1001` → 2 | E | 9 → **(2E9)₁₆**

---

## Exercice 7 : conversion hexadécimal → binaire

**Cours associé : partie 4.2 (hexadécimal vers binaire).**

Convertir en nombres binaires :

1. (347)₁₆
2. (1BD83)₁₆
3. (B2E4)₁₆

!!! success "Corrigé"
    On remplace chaque chiffre par ses 4 bits, grâce à la table de la partie 4.

    **1. (347)₁₆**

    3 = `0011`, 4 = `0100`, 7 = `0111`

    **(0011 0100 0111)₂**, soit (11 0100 0111)₂ sans le zéro de tête.

    **2. (1BD83)₁₆**

    1 = `0001`, B = `1011`, D = `1101`, 8 = `1000`, 3 = `0011`

    **(0001 1011 1101 1000 0011)₂**, soit (1 1011 1101 1000 0011)₂.

    **3. (B2E4)₁₆**

    B = `1011`, 2 = `0010`, E = `1110`, 4 = `0100`

    **(1011 0010 1110 0100)₂**

---

## Exercice 8 : calculs en base 2

**Cours associé : parties 5.1 (addition), 5.2 (soustraction), 5.3 (multiplication) et 5.4 (décalage).**

1. Soient A = 110 1011 et B = 101. Calculer sans calculatrice A + B, A − B et A × B.
2. Même question avec A = 100 0101 et B = 1101.
3. Sans faire la multiplication, donner le résultat de : 1011 1101 × 1000 et 1111 × 1 0000.

!!! success "Corrigé"
    **Question 1 : A = (1101011)₂ = 107 et B = (101)₂ = 5**

    **A + B :**

    ```text
      1 1 0 1 0 1 1
    + 0 0 0 0 1 0 1
    ----------------
      1 1 1 0 0 0 0
    ```

    **A + B = (1110000)₂** (vérification : 107 + 5 = 112 = 64 + 32 + 16 ✓)

    **A − B :**

    ```text
      1 1 0 1 0 1 1
    - 0 0 0 0 1 0 1
    ----------------
      1 1 0 0 1 1 0
    ```

    **A − B = (1100110)₂** (vérification : 107 − 5 = 102 = 64 + 32 + 4 + 2 ✓)

    **A × B :**

    ```text
              1 1 0 1 0 1 1
          ×           1 0 1
          -----------------
              1 1 0 1 0 1 1     (× 1)
            0 0 0 0 0 0 0       (× 0, décalé d'un rang)
        1 1 0 1 0 1 1           (× 1, décalé de deux rangs)
        -----------------
        1 0 0 0 0 1 0 1 1 1
    ```

    **A × B = (10 0001 0111)₂** (vérification : 107 × 5 = 535 = 512 + 16 + 4 + 2 + 1 ✓)

    **Question 2 : A = (1000101)₂ = 69 et B = (1101)₂ = 13**

    - **A + B** = **(1010010)₂** (vérification : 69 + 13 = 82 = 64 + 16 + 2 ✓)
    - **A − B** = **(111000)₂** (vérification : 69 − 13 = 56 = 32 + 16 + 8 ✓)
    - **A × B** : on additionne A décalé selon les bits à 1 de B (B = 1101, donc décalages de 0, 2 et 3 rangs) :
      1000101 + 100010100 + 1000101000 = **(11 1000 0001)₂**
      (vérification : 69 × 13 = 897 = 512 + 256 + 128 + 1 ✓)

    **Question 3 : multiplier par une puissance de 2 = ajouter des zéros (partie 5.4)**

    - 1011 1101 × 1000 : 1000 = 2³, donc on ajoute **3 zéros** → **(1011 1101 000)₂**
    - 1111 × 1 0000 : 1 0000 = 2⁴, donc on ajoute **4 zéros** → **(1111 0000)₂**

---

## Exercice 9 : addition en base 16

**Cours associé : partie 5.5 (addition en hexadécimal).**

Effectuer les calculs hexadécimaux suivants :

1. A = 125 + 77
2. B = 12A + 97
3. C = ABC + DE

!!! success "Corrigé"
    On additionne colonne par colonne. Quand le total **dépasse 15**, on retient 1 et on garde le reste (total − 16). Valeurs utiles : A = 10, B = 11, C = 12, D = 13, E = 14.

    **1. 125 + 77**

    ```text
        1 2 5
      +   7 7
      -------
        1 9 C
    ```

    - 5 + 7 = 12 = **C**
    - 2 + 7 = 9
    - 1

    **A = (19C)₁₆** (vérification : 293 + 119 = 412 = 256 + 144 + 12 ✓)

    **2. 12A + 97**

    ```text
        1 2 A
      +   9 7
      -------
        1 C 1
    ```

    - A + 7 = 10 + 7 = 17 = 16 + 1 : on écrit **1** et on retient **1**
    - 2 + 9 + 1 (retenue) = 12 = **C**
    - 1

    **B = (1C1)₁₆** (vérification : 298 + 151 = 449 = 256 + 192 + 1 ✓)

    **3. ABC + DE**

    ```text
        A B C
      +   D E
      -------
        B 9 A
    ```

    - C + E = 12 + 14 = 26 = 16 + 10 : on écrit **A** et on retient **1**
    - B + D + 1 = 11 + 13 + 1 = 25 = 16 + 9 : on écrit **9** et on retient **1**
    - A + 1 = 11 = **B**

    **C = (B9A)₁₆** (vérification : 2 748 + 222 = 2 970 = 11×256 + 9×16 + 10 ✓)

---

## Exercice 10 : calculs avec des entiers négatifs

**Cours associé : partie 6 (complément à 2).**

On travaille sur un **octet** (8 bits).

1. Convertir (12)₁₀ et (23)₁₀ en binaire.
2. Par la méthode du complément à 2, convertir (−12)₁₀ et (−23)₁₀ en binaire.
3. En binaire, effectuer les opérations (23)₁₀ + (−12)₁₀ et (12)₁₀ + (−23)₁₀.
4. Vérifier les résultats en les convertissant en décimal.

!!! success "Corrigé"
    **1. Conversion des positifs sur 8 bits**

    - 12 = 8 + 4 → **0000 1100**
    - 23 = 16 + 4 + 2 + 1 → **0001 0111**

    **2. Complément à 2 (inverser, puis ajouter 1)**

    | | 12 | 23 |
    |---|---|---|
    | Binaire | 0000 1100 | 0001 0111 |
    | On inverse | 1111 0011 | 1110 1000 |
    | On ajoute 1 | **1111 0100** (−12) | **1110 1001** (−23) |

    **3. Les additions**

    **23 + (−12) :**

    ```text
        0001 0111    (23)
      + 1111 0100    (−12)
      -----------
      1 0000 1011
    ```

    Le résultat dépasse 8 bits : on **ignore la retenue** de gauche. Résultat : **0000 1011**.

    **12 + (−23) :**

    ```text
        0000 1100    (12)
      + 1110 1001    (−23)
      -----------
        1111 0101
    ```

    **4. Vérification**

    - `0000 1011` : commence par 0, donc positif : 8 + 2 + 1 = **11** ✓ (23 − 12 = 11)
    - `1111 0101` : commence par 1, donc négatif. On inverse : `0000 1010`, on ajoute 1 : `0000 1011` = 11. Le résultat est donc **−11** ✓ (12 − 23 = −11)

---

## Exercice 11 : nombres réels en base 2

**Cours associé : partie 7 (nombres réels en binaire).**

1. Convertir en base 10 : (101,0101)₂ et (1001,011)₂
2. Convertir en binaire : (18,25)₁₀ et (25,65625)₁₀

!!! success "Corrigé"
    **1. Binaire → décimal** (poids positifs avant la virgule, puissances négatives après)

    **(101,0101)₂ :**

    - Partie entière : 1×4 + 0×2 + 1×1 = 5
    - Partie décimale : 0×0,5 + 1×0,25 + 0×0,125 + 1×0,0625 = 0,3125
    - Total : **5,3125**

    **(1001,011)₂ :**

    - Partie entière : 1×8 + 0×4 + 0×2 + 1×1 = 9
    - Partie décimale : 0×0,5 + 1×0,25 + 1×0,125 = 0,375
    - Total : **9,375**

    **2. Décimal → binaire** (on traite les deux parties séparément)

    **(18,25)₁₀ :**

    - Partie entière : 18 = 16 + 2 = (10010)₂
    - Partie décimale :
      - 0,25 × 2 = **0**,5 → bit 0
      - 0,5 × 2 = **1**,0 → bit 1
    - Résultat : **(10010,01)₂**

    **(25,65625)₁₀ :**

    - Partie entière : 25 = 16 + 8 + 1 = (11001)₂
    - Partie décimale :
      - 0,65625 × 2 = **1**,3125 → bit 1
      - 0,3125 × 2 = **0**,625 → bit 0
      - 0,625 × 2 = **1**,25 → bit 1
      - 0,25 × 2 = **0**,5 → bit 0
      - 0,5 × 2 = **1**,0 → bit 1
    - Résultat : **(11001,10101)₂**

    Vérification : 0,5 + 0,125 + 0,03125 = 0,65625 ✓

---

## Exercice 12 : décoder un nombre IEEE 754

**Cours associé : partie 8 (norme IEEE 754), méthode « pour décoder un nombre ».**

On code sur 32 bits des nombres réels. Convertir en base 10 les nombres suivants :

1. A = `0 10000010 10011000000000000000000`
2. B = `1 10011001 10110001000000000000000`

(signe | exposant | mantisse)

!!! warning "À propos de l'énoncé"
    La photo de la feuille ne permet pas de lire avec une certitude absolue chaque bit. J'ai lu : pour A, une mantisse commençant par `10011` suivie de zéros ; pour B, une mantisse commençant par `10110001` suivie de zéros. **Si ton énoncé est légèrement différent, applique exactement les mêmes étapes** : seule la mantisse change.

!!! success "Corrigé"
    **1. Nombre A**

    | Étape | Calcul |
    |---|---|
    | Signe | `0` → nombre **positif** |
    | Exposant | (10000010)₂ = 128 + 2 = 130, donc exposant réel = 130 − 127 = **3** |
    | Mantisse | `10011000...` → on remet le 1 devant : **1,10011** |
    | Valeur | 1,10011 × 2³ : on décale la virgule de 3 rangs vers la droite → **1100,11** |

    (1100,11)₂ = 8 + 4 + 0,5 + 0,25 = **12,75**

    **2. Nombre B**

    | Étape | Calcul |
    |---|---|
    | Signe | `1` → nombre **négatif** |
    | Exposant | (10011001)₂ = 128 + 16 + 8 + 1 = 153, donc exposant réel = 153 − 127 = **26** |
    | Mantisse | `10110001000...` → on remet le 1 devant : **1,10110001** |
    | Valeur | −1,10110001 × 2²⁶ |

    On décale la virgule de 26 rangs. La mantisse a 8 chiffres après la virgule : on utilise donc ces 8 rangs, puis il reste 26 − 8 = 18 zéros à ajouter :

    ```text
    1,10110001 × 2²⁶ = (110110001)₂ × 2¹⁸
    ```

    - (110110001)₂ = 256 + 128 + 32 + 16 + 1 = 433
    - 2¹⁸ = 262 144
    - 433 × 262 144 = 113 508 352

    **B = −113 508 352** (environ −1,135 × 10⁸)

---

# Aide-mémoire

## Les méthodes de conversion en un coup d'œil

| Je veux convertir... | Méthode | Partie |
|---|---|---|
| Binaire → décimal | Additionner les **poids** (puissances de 2) des bits à 1 | 2.1 |
| Décimal → binaire | **Divisions par 2**, restes lus **de bas en haut** (ou soustraction des puissances de 2) | 2.2 |
| Hexadécimal → décimal | Chiffres × **puissances de 16**, puis additionner | 3.1 |
| Décimal → hexadécimal | **Divisions par 16**, restes lus **de bas en haut** | 3.2 |
| Binaire ↔ hexadécimal | **Paquets de 4 bits** (table de 16 lignes) | 4 |
| Opposé d'un entier | **Inverser** tous les bits, puis **ajouter 1** | 6 |
| Partie décimale → binaire | **Multiplier par 2**, bits lus **de haut en bas** | 7.2 |
| Réel → IEEE 754 | Signe, exposant + 127 sur 8 bits, mantisse sans le 1 sur 23 bits | 8 |

## Erreurs fréquentes

- **Lire les restes dans le mauvais sens** : pour les divisions successives, on lit **de bas en haut**. Pour les multiplications par 2 de la partie décimale, on lit **de haut en bas**.
- **Oublier de préciser la base** : `101` peut valoir 5 ou 101 selon la base.
- **Oublier les zéros d'un paquet de 4 bits** dans une conversion hexadécimal → binaire (`3` s'écrit `0011`).
- **Confondre `A` et `10`** : en hexadécimal, `A` est **un seul chiffre** qui vaut dix.
- **Oublier le dépassement** dans une addition en complément à 2 : la retenue qui sort du format est ignorée.
- **Oublier d'ajouter 127** à l'exposant en IEEE 754 (ou de le retirer en décodant).
- **Oublier de retirer le 1 de tête** pour la mantisse (ou de le remettre en décodant).
