# Java : conditions et booléens

Un programme doit souvent **prendre des décisions** : afficher un message différent selon l'âge, appliquer une remise selon la quantité... On utilise pour cela des **conditions**.

!!! tip "À retenir"
    - Une **condition** est un test : soit il est **vrai** (`true`), soit il est **faux** (`false`).
    - `if` / `else` permet de choisir entre **2 possibilités**.
    - `switch` permet de choisir entre **autant de possibilités** qu'on le souhaite pour **une même variable**.

---

## Les booléens

Une variable de type **`boolean`** ne peut prendre que **deux valeurs** : `true` (vrai) ou `false` (faux).

```java
// déclaration
boolean unBooleen;
// affectation
unBooleen = true;
```

### Obtenir un booléen : les opérateurs de comparaison

On obtient généralement un booléen en **comparant** des valeurs :

```java
int age;
// affectation de age
age = 20;
boolean unBooleen;
unBooleen = age >= 18;   // true
```

!!! warning "Ne pas confondre `=` et `==`"
    - `=` est une **affectation** : on donne une valeur à une variable.
    - `>=`, `==`... sont des **opérateurs de comparaison** : ils renvoient un booléen.

| Opérateur | Signification |
|---|---|
| `<` | Inférieur à |
| `<=` | Inférieur ou égal à |
| `>` | Supérieur à |
| `>=` | Supérieur ou égal à |
| `==` | Égal à |
| `!=` | Différent de |

### Comparer des caractères

```java
char car1 = 'a';
char car2 = 'd';
boolean test = car1 == car2;   // test vaut false
```

### Comparer des chaînes

Pour comparer des chaînes, on utilise la méthode `equals()` (voir `java-caracteres-chaines.md`) :

```java
String chaine = "Lucas";
boolean test = chaine.equals("bidule");   // false
```

!!! warning "Attention"
    On n'utilise **pas** `==` pour comparer des chaînes de caractères.

### Tester un booléen

```java
boolean test = true;

if (test == true) { ... }    // forme longue
if (test) { ... }            // forme courte (équivalente)

if (test == false) { ... }   // forme longue
if (!test) { ... }           // forme courte (équivalente)
```

---

## Combiner des booléens

On peut combiner plusieurs conditions avec des **opérateurs logiques** :

| Opérateur | Nom | Signification | Exemple |
|---|---|---|---|
| `&&` | **ET** logique | Les **2** conditions doivent être vraies | `age >= 18 && age <= 65` |
| `\|\|` | **OU** logique | **Au moins une** des 2 conditions doit être vraie | `age < 18 \|\| age > 65` |
| `!` | **NON** | **Inverse** la valeur | `!test` |
| `^` | **OU exclusif** (XOR) | **Une seule** des 2 conditions doit être vraie | `a ^ b` |

Table de vérité (`a` et `b` sont des booléens) :

| a | b | `a && b` | `a \|\| b` | `a ^ b` |
|---|---|---|---|---|
| true | true | true | true | **false** |
| true | false | false | true | true |
| false | true | false | true | true |
| false | false | false | false | false |

---

## La condition `if` ... `else`

`age < 18` est un test : soit il est vrai, soit il est faux.

En langage courant :

> Si j'ai moins de 18 ans, j'affiche « Mineur », sinon j'affiche « Majeur ».

En Java :

```java
if (age < 18) {
    System.out.println("Mineur");
} else {
    System.out.println("Majeur");
}
```

### Avec une condition combinée

`age >= 18 && age <= 65` est un test : soit vrai, soit faux.

> Si j'ai au moins 18 ans et au plus 65 ans, j'affiche « Actif », sinon j'affiche « Inactif ».

```java
if (age >= 18 && age <= 65) {
    System.out.println("Actif");
} else {
    System.out.println("Inactif");
}
```

On peut écrire **la même chose** en testant le contraire :

```java
if (age < 18 || age > 65) {
    System.out.println("Inactif");
} else {
    System.out.println("Actif");
}
```

!!! note "Plusieurs cas"
    Pour tester plus de deux cas, on peut enchaîner des `else if (...)` entre le `if` et le `else`.

### Exemple : calculer un prix

Le prix unitaire est de 2,1 €. À partir de 100 produits, on applique une remise de 30 %.

```java
Scanner sc = new Scanner(System.in);
int quantite;
double prix;

System.out.println("Sélectionnez la quantité de produits désirée");
quantite = sc.nextInt();
sc.nextLine();

if (quantite >= 100) {
    prix = quantite * 2.1 * 0.7;
} else {
    prix = quantite * 2.1;
}
System.out.println("Vous allez payer " + prix + " €");
```

| Quantité | Prix |
|---|---|
| 0 | 0 |
| 10 | 21 |
| 99 | 207,9 |
| 100 | 147 |
| 150 | 220,5 |

---

## L'opérateur ternaire

Cet opérateur permet de **remplacer un `if ... else`** dans certains cas simples (affecter une valeur à une variable).

```java
uneVariable = condition ? valeur1 : valeur2;
```

Si la condition est **vraie**, la variable prend la `valeur1`, sinon elle prend la `valeur2`.

```java
String statut = (age >= 18) ? "Majeur" : "Mineur";
```

---

## La structure à choix multiple : `switch`

Le `if` permet de tester **2 possibilités**. Le **`switch`** (« selon ») permet d'en tester **autant qu'on le souhaite**, puis d'effectuer les actions appropriées.

!!! warning "Attention"
    On teste **une variable** par rapport à **une valeur** précise (égalité).

```java
int etage = 4;
switch (etage) {
    case 0:
        System.out.println("Vous êtes au RDC");
        break;
    case 1:
        System.out.println("Vous êtes au 1er étage");
        break;
    default:
        System.out.println("Erreur");
        break;
}
```

| Élément | Rôle |
|---|---|
| `switch (variable)` | La variable à tester |
| `case valeur :` | L'instruction à exécuter si la variable vaut cette valeur |
| `break;` | Sort du `switch` (sinon, les cas suivants s'exécutent aussi) |
| `default :` | Le cas **par défaut**, si aucune valeur ne correspond |

Ici, `etage` vaut 4 : aucun `case` ne correspond, donc c'est `default` qui s'exécute et le programme affiche `Erreur`.

### Exemple : un menu

```java
Scanner sc = new Scanner(System.in);
int choix;

System.out.println("***** Jeu de ... *****");
System.out.println("\t0 : quitter");
System.out.println("\t1 : créer un personnage");
System.out.println("\t2 : combattre");
System.out.println("\t3 : créer un château");
System.out.println("\t4 : enregistrer");
System.out.println("Que voulez-vous faire ?");

choix = sc.nextInt();
sc.nextLine();          // avant le switch

switch (choix) {
    case 1:
        System.out.println("Créer perso");
        break;
    case 2:
        System.out.println("Combattre");
        break;
    case 3:
        System.out.println("Créer un château");
        break;
    case 4:
        System.out.println("Enregistrer");
        break;
    default:
        System.out.println("Erreur");
        break;
}
```

!!! tip "À retenir"
    `\t` insère une **tabulation** dans le texte affiché. Le `sc.nextLine();` placé **avant** le `switch` consomme la touche Entrée laissée par `nextInt()`.

---

## Pour la suite

- Répéter des instructions tant qu'une condition est vraie : `java-boucles.md`
- Manipuler du texte : `java-caracteres-chaines.md`
