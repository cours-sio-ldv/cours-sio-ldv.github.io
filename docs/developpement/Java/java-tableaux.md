# Java : les tableaux à une dimension

Un **tableau** permet de stocker **plusieurs valeurs de même type** dans une seule variable, au lieu de créer une variable par valeur.

!!! tip "À retenir"
    - Un tableau a un **nombre fixe** de cases, toutes du **même type**.
    - Les cases sont repérées par un **indice**, qui **commence à 0**.
    - La taille d'un tableau s'obtient avec **`.length`**.

---

## Définition

Un tableau est une **structure de données** constituée d'un **nombre fixe** d'informations de **même type**. Par exemple : 10 entiers, 25 chaînes de caractères, 32 décimaux, etc.

### Représentation visuelle d'un tableau à 1 dimension

| Voici | Un | tableau | qui | contient | des | 10 | mots | etc | etc |
|---|---|---|---|---|---|---|---|---|---|
| **0** | **1** | **2** | **3** | **4** | **5** | **6** | **7** | **8** | **9** |

La ligne du bas indique l'**indice** de chaque case.

Soit `monTableau` le nom de la variable de type tableau :

| Expression | Contient |
|---|---|
| `monTableau[0]` | `"Voici"` |
| `monTableau[5]` | `"des"` |
| `monTableau[9]` | `"etc"` |
| `monTableau[15]` | **Erreur** : la case n'existe pas |

!!! warning "Attention aux indices"
    Un tableau de **10 cases** a les indices de **0 à 9**. L'indice de la dernière case est **taille − 1**. Utiliser un indice en dehors du tableau provoque une erreur à l'exécution.

---

## Syntaxe en Java

### Déclarer un tableau

On indique le **type des éléments**, puis `[]`, puis le **nom** :

```java
String[] monTableau;   // tableau de chaînes
int[] monTableau;      // tableau d'entiers
```

La syntaxe générale est :

```java
type[] monTableau;
// ou aussi
type monTableau[];
```

### Initialiser un tableau

**1. En réservant la zone mémoire nécessaire :**

```java
monTableau = new String[10];   // 10 cases
```

**2. Ou en donnant directement les valeurs** (la zone mémoire est réservée implicitement) :

```java
String[] monTableau = {"Voici", "Un", "tableau", "Qui", "contient",
                       "des", "dix", "mots", "etc", "etc"};
```

!!! note "Valeurs par défaut"
    Après `new`, les cases contiennent une valeur par défaut : `0` pour les `int`, `0.0` pour les `double`, `false` pour les `boolean`, `null` (rien) pour les `String`.

---

## Utiliser les cases du tableau

### Écrire dans une case

```java
monTableau[0] = "Voici";
monTableau[1] = "Un";
monTableau[2] = "Tableau";
```

### Afficher une case

```java
System.out.println(monTableau[3]);
```

### Connaître la taille

```java
int taille = monTableau.length;
```

!!! tip "À retenir"
    `length` s'écrit **sans parenthèses** pour un tableau (contrairement à `length()` pour une chaîne de caractères).

---

## Parcourir un tableau

On utilise une boucle `for` : l'indice `i` prend successivement les valeurs de **0** à **taille − 1** (d'où la condition `i < monTableau.length`).

### Afficher toutes les cases

```java
for (int i = 0; i < monTableau.length; i++) {
    System.out.println(monTableau[i]);
}
```

### Faire saisir toutes les cases à l'utilisateur

```java
for (int i = 0; i < monTableau.length; i++) {
    System.out.println("Veuillez saisir le mot n° " + (i + 1));
    monTableau[i] = sc.nextLine();
}
```

!!! note "Pourquoi `(i + 1)` ?"
    L'indice commence à 0, mais on affiche un numéro à partir de 1 pour l'utilisateur.

---

## Se repérer dans un tableau

Exemple d'un tableau de 15 entiers :

| Indice | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Valeur** | 11 | 12 | 11 | 16 | 13 | 17 | 12 | 15 | 11 | 17 | 18 | 11 | 17 | 13 | 19 |

### Remplir un tableau d'entiers

```java
Scanner sc = new Scanner(System.in);
int[] tableau;
tableau = new int[15];

for (int i = 0; i < tableau.length; i++) {
    System.out.println("Remplir la case n° " + (i + 1));
    tableau[i] = sc.nextInt();
}
sc.nextLine();
```

### Afficher un tableau d'entiers

```java
int[] tableau = {1, 2, 3, 4, 5};

for (int i = 0; i < tableau.length; i++) {
    System.out.println(tableau[i]);
}
```

---

## Calculs : somme, produit et moyenne

```java
int[] tableau = {1, 2, 3, 4, 5};
int somme = 0;
int produit = 1;

for (int i = 0; i < tableau.length; i++) {
    somme += tableau[i];
    produit = produit * tableau[i];
}

double moyenne = (double) somme / tableau.length;
System.out.println(somme + " " + produit + " " + moyenne);
```

Résultat :

```text
15 120 3.0
```

| Variable | Valeur de départ | Pourquoi ? |
|---|---|---|
| `somme` | `0` | 0 est l'élément neutre de l'addition |
| `produit` | `1` | 1 est l'élément neutre de la multiplication |

!!! warning "Attention pour la moyenne"
    - On divise par **`tableau.length`** (le nombre de cases), pas par une variable de boucle comme `i`, qui n'existe plus ou n'a plus la bonne valeur à la fin de la boucle.
    - Si `somme` et `tableau.length` sont deux entiers, la division est **entière** (`7 / 2` donne `3`). Le `(double)` force une division décimale (`3.5`).

---

## Pour la suite

- La boucle `for` en détail : `java-boucles.md`
- Les chaînes de caractères stockées dans un tableau : `java-caracteres-chaines.md`
