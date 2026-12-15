# Java : variables, affichage et saisie

Cette fiche présente les bases d'un programme Java : stocker des valeurs dans des **variables**, les **afficher**, les **assembler** et les **demander** à l'utilisateur.

!!! tip "À retenir"
    - Une variable a un **nom**, un **type** et une **valeur**.
    - On affiche avec `System.out.println(...)`.
    - On saisit avec un objet `Scanner`, créé **une seule fois** par programme.

---

## Les variables

Une **variable** correspond à un **emplacement mémoire** qui permet de stocker une valeur.

Une variable a trois caractéristiques :

| Caractéristique | Description | Exemple |
|---|---|---|
| **Nom** | Sert à désigner la variable dans le programme | `age` |
| **Type** | Indique quel type d'information elle contient | `int` |
| **Valeur** | L'information stockée | `50` |

### Le nom d'une variable

- Il doit être **explicite** (on comprend ce qu'il contient).
- Il ne contient **pas d'espace** et il est conseillé d'éviter les accents.
- Il ne peut pas être un **mot-clé** (mot réservé du langage, comme `class`, `if`, `for`...).
- Par convention, on écrit en **minuscules**, en mettant une majuscule à chaque nouveau mot : `nomClient`, `nbChiens`.

!!! note "Accents"
    Java accepte techniquement certaines lettres accentuées dans les noms, mais c'est déconseillé : on les évite pour ne pas avoir de problèmes d'encodage.

### Les types de base

| Type | Contenu | Exemple de valeur |
|---|---|---|
| `int` | Un **nombre entier** (sans virgule), codé sur **32 bits** | `50` |
| `double` | Un **nombre décimal** (avec virgule) | `20.3` |
| `boolean` | Vrai ou faux | `true` |
| `char` | Un seul caractère | `'a'` |
| `String` | Une chaîne de caractères | `"Alfred"` |

!!! warning "Attention"
    En Java, la virgule décimale s'écrit avec un **point** dans le code : `20.3`, pas `20,3`.

Un `int` peut aller de −2 147 483 648 à 2 147 483 647 (c'est ce que permettent 32 bits).

### Déclarer et affecter

```java
int age;          // déclaration : on crée la variable
age = 50;         // affectation : on lui donne une valeur

double note = 20.3;           // les deux en une seule ligne
String prenom = "Alfred";
```

!!! note "Durée de vie"
    Les variables **n'existent plus** lorsque l'exécution du programme est terminée.

---

## Les commentaires

Les **commentaires** sont des informations placées dans le code source pour expliquer à quoi sert le programme ou une partie du programme. Ils ne sont pas exécutés.

Ils sont utiles :

- quand on **reprend un programme** après un certain temps sans y avoir travaillé ;
- pour les **autres programmeurs** qui devront modifier le programme.

| Syntaxe | Usage |
|---|---|
| `// commentaire` | Commentaire sur **une ligne** |
| `/* commentaire */` | Commentaire sur **une ou plusieurs lignes** |

```java
// Calcul du périmètre
double perimetre = largeur * 2 + longueur * 2;

/* Ce programme demande
   une largeur et une longueur */
```

---

## Afficher

L'instruction `System.out.println()` permet d'**afficher** un texte ou la valeur d'une variable, puis de passer à la ligne.

```java
System.out.println("Voici mon nouveau programme");
System.out.println(nombre);   // affiche le nombre qui est dans la variable
```

!!! tip "Raccourci NetBeans"
    Dans l'éditeur, taper `sout` puis la touche `TAB` écrit automatiquement `System.out.println();`.

| Instruction | Effet |
|---|---|
| `System.out.println(...)` | Affiche, puis **passe à la ligne** |
| `System.out.print(...)` | Affiche, **sans** passer à la ligne |

---

## La concaténation

La **concaténation** consiste à mettre **bout à bout** deux chaînes de caractères. En Java, c'est l'opérateur **`+`** qui la réalise.

```java
String chaine1, chaine2;
chaine1 = "Bonjour";
chaine2 = "Au revoir";
System.out.println(chaine1 + " " + chaine2);
```

Résultat :

```text
Bonjour Au revoir
```

!!! tip "À retenir"
    Pour avoir un espace entre les deux mots, il faut l'ajouter soi-même : `" "`.

On peut aussi concaténer du texte et une variable :

```java
int age = 20;
System.out.println("Vous avez " + age + " ans");
```

---

## La saisie avec `Scanner`

Pour demander une valeur à l'utilisateur, on utilise la classe **`Scanner`**.

### Créer le Scanner

Dans tous les cas, il faut **déclarer un objet `Scanner`**, qui servira pour toutes les saisies :

```java
Scanner lectureClavier = new Scanner(System.in);
```

!!! warning "Un seul Scanner"
    On utilise **un seul objet `Scanner`** pour l'ensemble du programme. Il faut aussi ajouter `import java.util.Scanner;` en haut du fichier.

### Les méthodes de saisie

| Type à saisir | Méthode | Exemple |
|---|---|---|
| Chaîne de caractères | `nextLine()` | `String nom = lectureClavier.nextLine();` |
| Entier | `nextInt()` | `int nbChiens = lectureClavier.nextInt();` |
| Décimal | `nextDouble()` | `double note = lectureClavier.nextDouble();` |

**Saisir une chaîne :**

```java
System.out.println("Saisissez votre nom :");
String nom = lectureClavier.nextLine();
```

**Saisir un entier :**

```java
System.out.println("Saisissez un entier :");
int nbChiens = lectureClavier.nextInt();
lectureClavier.nextLine();
```

**Saisir un décimal :**

```java
System.out.println("Saisissez un double :");
double note = lectureClavier.nextDouble();
lectureClavier.nextLine();
```

!!! warning "Pourquoi `nextLine()` après `nextInt()` ou `nextDouble()` ?"
    `nextInt()` et `nextDouble()` lisent le nombre, mais **laissent la touche Entrée** dans la mémoire du Scanner. Sans `nextLine()` pour la « consommer », la saisie suivante d'une chaîne serait **vide**.

!!! note "Virgule ou point ?"
    Pour saisir un `double`, le Scanner attend la forme de la langue de l'ordinateur : sur un système en français, on tape généralement `20,3` avec une virgule.

---

## Exemples complets

### Saluer l'utilisateur

```java
Scanner sc = new Scanner(System.in);
String prenom;
int age;

System.out.println("Saisissez votre prénom :");
prenom = sc.nextLine();
System.out.println("Quel âge avez-vous ?");
age = sc.nextInt();

System.out.println("Bonjour " + prenom + " et vous avez " + age + " ans");
```

### Calculer un périmètre

```java
Scanner sc = new Scanner(System.in);
double largeur, longueur, perimetre;

System.out.println("Saisissez la largeur :");
largeur = sc.nextDouble();
System.out.println("Saisissez la longueur :");
longueur = sc.nextDouble();

perimetre = largeur * 2 + longueur * 2;
System.out.println("Le périmètre est de " + perimetre);
```

---

## Pour la suite

- Manipuler du texte : `java-caracteres-chaines.md`
- Prendre des décisions : `java-conditions-booleens.md`
- Répéter des instructions : `java-boucles.md`
- Stocker plusieurs valeurs : `java-tableaux.md`
