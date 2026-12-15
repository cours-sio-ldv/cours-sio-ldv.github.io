# Java : les boucles

Une **boucle** permet de **répéter** un bloc d'instructions. Java propose deux boucles principales : `while` (« tant que ») et `for` (« pour »).

!!! tip "À retenir"
    - **`while`** : on répète **tant qu'une condition est vraie** (on ne sait pas toujours combien de fois).
    - **`for`** : on répète **un nombre de fois connu à l'avance**.

---

## La boucle `while` (« tant que »)

La boucle `while` répète les instructions **tant que** la condition est vraie. La condition est testée **avant** chaque passage.

```java
while (condition) {
    // instructions
}
```

### Exemple

```java
age = ...;                          // première saisie
while (age > 0) {
    System.out.println("Erreur, saisissez l'âge");
    age = ...;                      // nouvelle saisie
}
```

### Obliger l'utilisateur à donner une valeur correcte

On redemande la valeur tant qu'elle est incorrecte :

```java
System.out.println("Saisissez une note entre 0 et 20 :");
note = sc.nextDouble();

while (note < 0 || note > 20) {
    System.out.println("Saisissez entre 0 et 20 :");
    note = sc.nextDouble();
}
```

!!! warning "Boucle infinie"
    Il faut **modifier la variable testée** dans la boucle (ici en refaisant une saisie). Sinon la condition reste vraie indéfiniment et le programme ne s'arrête jamais.

---

## La boucle `for` (« pour »)

Elle permet d'**exécuter un bloc d'instructions un certain nombre de fois**, nombre de fois connu à l'avance.

### En pseudo-code puis en Java

```text
// Déclarer i
Pour i allant de 0 à 9
    afficher("Le carré de i vaut " + i * i)
Fin pour
```

```java
int i;
for (i = 0; i < 10; i++) {
    System.out.println("Le carré de " + i + " vaut " + i * i);
}
```

### La syntaxe

```java
for (initialisation ; condition ; mise à jour) {
    // instructions
}
```

| Partie | Rôle | Quand est-elle exécutée ? |
|---|---|---|
| **Initialisation** | Prépare la variable de la boucle (`i = 0`) | **Une seule fois**, avant d'entrer dans la boucle |
| **Condition** | Conditionne la **poursuite** de la boucle (`i < 10`) | **Avant chaque parcours** |
| **Mise à jour** | Fait évoluer la variable (`i++`) | À la **fin de chaque parcours** |

### Ordre d'exécution

1. L'**initialisation** est exécutée une fois.
2. La **condition** est testée. Si elle est fausse, on sort de la boucle.
3. Les **instructions** sont exécutées.
4. La **mise à jour** est effectuée, puis on retourne à l'étape 2.

### Les notations utiles

| Notation | Signification |
|---|---|
| `i++` | Augmente `i` de 1 (équivaut à `i = i + 1`) |
| `i--` | Diminue `i` de 1 (équivaut à `i = i - 1`) |
| `i += 2` | Augmente `i` de 2 (équivaut à `i = i + 2`) |
| `i % 2` | **Modulo** : reste de la division de `i` par 2 |

---

## Exemples

### Table de multiplication

```java
int i;
for (i = 1; i <= 10; i++) {
    System.out.println("2 * " + i + " = " + 2 * i);
}
```

### Avec un pas de 2

```text
// Déclarer i
Pour i allant de 0 à 100 par pas de 2
    afficher("La moitié de " + i + " vaut " + i / 2)
Fin pour
```

```java
int i;
for (i = 0; i <= 100; i = i + 2) {
    System.out.println("La moitié de " + i + " vaut " + i / 2);
}
```

### En comptant à rebours

On part de 30 et on descend jusqu'à 0. Un nombre est **pair** si le reste de sa division par 2 vaut 0.

```java
int i;
for (i = 30; i >= 0; i--) {
    if (i % 2 == 0) {
        System.out.println(i + " est pair");
    }
}
```

### Répéter un message 10 fois

```java
Scanner sc = new Scanner(System.in);
int i;
String message;

System.out.println("Saisissez un message");
message = sc.nextLine();

for (i = 1; i <= 10; i++) {
    System.out.println(i + " - " + message);
}
```

### Le nombre de répétitions est choisi par l'utilisateur

```java
Scanner sc = new Scanner(System.in);
int i, nbEtoiles;

System.out.println("Nombre d'étoiles :");
nbEtoiles = sc.nextInt();
sc.nextLine();

for (i = 1; i <= nbEtoiles; i++) {
    System.out.print("*");
}
```

!!! note "À propos de cet exemple"
    Le corps de la boucle a été complété : à chaque tour, `System.out.print("*")` affiche une étoile **sans** passer à la ligne.

---

## `while` ou `for` ?

| | **`while`** | **`for`** |
|---|---|---|
| Nombre de répétitions | **Inconnu** à l'avance | **Connu** à l'avance |
| Exemple typique | Redemander une saisie tant qu'elle est incorrecte | Afficher une table de multiplication |

---

## Activité : le débogage

Le **débogage** (*debug*) permet de **suivre l'exécution** du programme pas à pas et de voir la valeur des variables à chaque instruction. Il sert à trouver les erreurs.

Dans l'IDE du cours (NetBeans) :

| Étape | Action |
|---|---|
| 1. Poser un **point d'arrêt** | Cliquer sur le **numéro de la ligne** concernée : l'instruction est alors colorée en **vert** |
| 2. Lancer le débogage | `Ctrl + F5` : le programme s'exécute jusqu'à l'instruction en **rouge** |
| 3. Observer | L'instruction en **vert** est la **prochaine** qui sera exécutée. On peut alors voir la **valeur des variables** |
| 4. Avancer | `F8` : exécute l'instruction suivante |
| 5. Terminer | Continuer ainsi jusqu'à la **fin** de l'exécution du programme |
| Option | `F7` : **mode pas à pas détaillé** (entre dans les appels) |

!!! tip "À retenir"
    Pour comprendre une boucle, rien ne vaut le débogage : on voit `i` changer de valeur à chaque tour.

---

## Pour la suite

- Parcourir les cases d'un tableau avec `for` : `java-tableaux.md`
- Les conditions utilisées dans les boucles : `java-conditions-booleens.md`
