# Java : procédures et fonctions

Un **sous-programme** est un bout de programme auquel on donne un **nom** et qu'on peut **appeler** depuis un autre programme, autant de fois qu'on le souhaite. Il en existe deux sortes : les **procédures** et les **fonctions**.

!!! tip "À retenir"
    - Une **procédure** **fait** quelque chose (affiche, modifie...) et **ne renvoie rien**.
    - Une **fonction** **calcule** quelque chose et **renvoie un résultat** avec `return`.
    - On les écrit **une fois** et on les **appelle** autant de fois qu'on veut.

---

## Pourquoi créer des sous-programmes ?

Plutôt que de recopier plusieurs fois les mêmes lignes de code, on les place dans un sous-programme.

| Avantage | Explication |
|---|---|
| **Pas de répétition** | Le code est écrit une seule fois |
| **Lisibilité** | Le programme principal est plus court et plus clair |
| **Maintenance** | Pour corriger ou modifier, on change à **un seul endroit** |
| **Réutilisation** | On peut appeler le sous-programme depuis plusieurs endroits |

!!! note "Vocabulaire"
    En Java, les procédures et les fonctions sont toutes les deux appelées des **méthodes**. Une procédure est une méthode qui renvoie `void` (rien). Une fonction est une méthode qui renvoie une valeur.

---

## La procédure

### Le problème : un menu affiché plusieurs fois

Dans un programme avec un menu, il faut afficher les mêmes lignes à plusieurs endroits :

```java
System.out.println("Jeu du pendu");
System.out.println("Que voulez-vous faire ?");
System.out.println("0 : Quitter");
// ...
System.out.println("Faites votre choix...");
```

On va créer une **procédure** qui s'appelle `afficheMenu` et qui contiendra ces lignes. Dans le programme principal, on remplace les lignes par un **appel** à cette procédure.

### 1. Création de la procédure

```java
static void afficheMenu() {
    System.out.println("Jeu du pendu");
    System.out.println("Que voulez-vous faire ?");
    System.out.println("0 : Quitter");
    // ...
    System.out.println("Faites votre choix...");
}
```

| Élément | Rôle |
|---|---|
| `static` | Mot-clé nécessaire pour pouvoir appeler la procédure depuis `main` |
| `void` | La procédure **ne renvoie rien** |
| `afficheMenu` | Le **nom** de la procédure |
| `()` | La liste des paramètres (ici vide) |
| `{ ... }` | Les instructions qu'elle exécute |

### 2. Utilisation (l'appel)

Dans le programme principal, on écrit simplement son nom suivi de parenthèses :

```java
afficheMenu();
```

!!! note "Où l'écrire ?"
    Une procédure s'écrit **dans la classe**, mais **en dehors** des autres méthodes (donc en dehors de `main`).

---

## La fonction

### Le problème : contrôler la saisie du choix

Après le menu, il faut lire le choix de l'utilisateur et vérifier qu'il est valide (entre 0 et 3). Plutôt que de réécrire ces lignes à chaque fois, on crée une **fonction** `controleChoix`. Elle **renvoie** le choix valide.

### 1. Création de la fonction

```java
static int controleChoix() {
    int unChoix;
    unChoix = sc.nextInt();
    sc.nextLine();

    while (unChoix < 0 || unChoix > 3) {
        System.out.println("Erreur");
        afficheMenu();
        unChoix = sc.nextInt();
        sc.nextLine();
    }
    return unChoix;
}
```

| Élément | Rôle |
|---|---|
| `int` (à la place de `void`) | Le **type de la valeur renvoyée** |
| `controleChoix` | Le **nom** de la fonction |
| `return unChoix;` | **Renvoie** la valeur et **termine** la fonction |

!!! warning "Une fonction doit toujours renvoyer une valeur"
    Quel que soit le chemin suivi dans la fonction, elle doit se terminer par un `return` d'une valeur du bon type. Dès que `return` est exécuté, la fonction s'arrête.

### 2. Utilisation (l'appel)

Le résultat renvoyé doit être **récupéré** : on le place dans une variable (du même type que le type renvoyé).

```java
int choix;
choix = controleChoix();
```

On peut aussi utiliser directement le résultat dans une expression :

```java
System.out.println("Vous avez choisi : " + controleChoix());
```

---

## En résumé : procédure et fonction

Une **procédure** ou une **fonction** est un **sous-programme** qui peut être appelé dans un autre programme.

| | **Procédure** | **Fonction** |
|---|---|---|
| **Renvoie une valeur ?** | Non | **Oui** (avec `return`) |
| **Création** | `static void nomProcedure() {`<br>`    // instructions`<br>`}` | `static typeRetourné nomFonction() {`<br>`    // instructions`<br>`    return valeur;`<br>`}` |
| **Utilisation** | `nomProcedure();` | `uneVariable = nomFonction();` |
| **Exemple** | `afficheMenu();` | `choix = controleChoix();` |

---

## Les paramètres

Pour qu'un sous-programme soit plus **souple**, on peut lui **transmettre des valeurs** : les **paramètres**. On les indique entre les parenthèses, avec leur type.

### Procédure avec paramètre

```java
static void afficheMessage(String message) {
    System.out.println(">>> " + message);
}

// appel
afficheMessage("Bienvenue");    // affiche : >>> Bienvenue
afficheMessage("Au revoir");    // affiche : >>> Au revoir
```

### Fonction avec plusieurs paramètres

```java
static double perimetre(double largeur, double longueur) {
    return largeur * 2 + longueur * 2;
}

// appel
double p = perimetre(5.5, 3);   // p vaut 17.0
```

| Vocabulaire | Définition |
|---|---|
| **Paramètre** | Variable déclarée dans les parenthèses de la méthode (`largeur`, `longueur`) |
| **Argument** | Valeur donnée lors de l'appel (`5.5`, `3`) |

!!! warning "Respecter l'ordre et les types"
    Lors de l'appel, les arguments doivent être dans le **même ordre** et du **même type** que les paramètres déclarés.

---

## Variables locales et variables globales

### Variable locale

Une **variable locale** est déclarée **à l'intérieur** d'une méthode (ou d'un bloc `{ }`).

- Elle n'existe que **pendant l'exécution** de cette méthode.
- Elle n'est **pas visible** en dehors.
- Les **paramètres** d'une méthode sont aussi des variables locales.

Dans `controleChoix`, la variable `unChoix` est **locale** : elle disparaît quand la fonction se termine.

```java
static int controleChoix() {
    int unChoix;          // locale à controleChoix
    // ...
    return unChoix;
}

public static void main(String[] args) {
    int choix = controleChoix();
    System.out.println(unChoix);   // ERREUR : unChoix n'existe pas dans main
}
```

### Variable globale

Une **variable globale** est déclarée **dans la classe, en dehors de toute méthode**. En Java, on la déclare avec **`static`**.

- Elle est **visible dans toutes** les méthodes de la classe.
- Elle existe pendant **toute l'exécution** du programme.

```java
public class Jeu {

    static Scanner sc = new Scanner(System.in);   // globale

    static int controleChoix() {
        int unChoix = sc.nextInt();   // on peut utiliser sc ici
        // ...
    }
}
```

!!! tip "Pourquoi le Scanner est global ici"
    La fonction `controleChoix` utilise `sc.nextInt()`. Pour que `sc` soit visible dans la fonction, il doit être déclaré **en dehors** de `main` (variable globale), ou **transmis en paramètre**.

### Comparaison

| | **Variable locale** | **Variable globale** |
|---|---|---|
| **Où est-elle déclarée ?** | Dans une méthode | Dans la classe, hors des méthodes (`static`) |
| **Où est-elle visible ?** | Uniquement dans sa méthode | Dans **toutes** les méthodes |
| **Durée de vie** | Pendant l'exécution de la méthode | Pendant tout le programme |

### Que se passe-t-il si deux variables ont le même nom ?

Si une variable locale porte le **même nom** qu'une variable globale, c'est la **locale** qui est utilisée dans la méthode. La globale est « masquée ».

```java
static int compteur = 10;          // globale

static void test() {
    int compteur = 5;              // locale : masque la globale
    System.out.println(compteur);  // affiche 5
}
```

!!! warning "Bonne pratique"
    Utiliser le **moins possible** de variables globales : n'importe quelle méthode peut les modifier, ce qui rend les erreurs difficiles à trouver. On préfère les variables **locales** et on **transmet** les valeurs avec des **paramètres**. Les variables globales sont réservées aux cas comme le `Scanner`.

---

## Exemple complet : un menu

```java
import java.util.Scanner;

public class Jeu {

    // variable globale : visible dans toutes les méthodes
    static Scanner sc = new Scanner(System.in);

    // procédure : affiche le menu, ne renvoie rien
    static void afficheMenu() {
        System.out.println("***** Jeu du pendu *****");
        System.out.println("Que voulez-vous faire ?");
        System.out.println("\t0 : quitter");
        System.out.println("\t1 : créer un personnage");
        System.out.println("\t2 : combattre");
        System.out.println("\t3 : enregistrer");
        System.out.println("Faites votre choix...");
    }

    // fonction : renvoie un choix valide (entre 0 et 3)
    static int controleChoix() {
        int unChoix;                       // variable locale
        unChoix = sc.nextInt();
        sc.nextLine();
        while (unChoix < 0 || unChoix > 3) {
            System.out.println("Erreur");
            afficheMenu();
            unChoix = sc.nextInt();
            sc.nextLine();
        }
        return unChoix;
    }

    // programme principal
    public static void main(String[] args) {
        int choix;

        afficheMenu();
        choix = controleChoix();

        while (choix != 0) {
            switch (choix) {
                case 1:
                    System.out.println("Créer un personnage");
                    break;
                case 2:
                    System.out.println("Combattre");
                    break;
                case 3:
                    System.out.println("Enregistrer");
                    break;
            }
            afficheMenu();
            choix = controleChoix();
        }
        System.out.println("Au revoir");
    }
}
```

!!! note "À remarquer"
    Le `main` est devenu très court et lisible : on voit tout de suite **ce que fait** le programme, sans se perdre dans les détails d'affichage et de contrôle.

---

## Erreurs fréquentes

- **Oublier les parenthèses à l'appel** : `afficheMenu;` est une erreur, il faut écrire `afficheMenu();`.
- **Ne pas récupérer le résultat d'une fonction** : `controleChoix();` seul exécute la fonction mais **perd** la valeur renvoyée. Il faut écrire `choix = controleChoix();`.
- **Oublier le `return`** dans une fonction.
- **Renvoyer le mauvais type** : une fonction `int` ne peut pas renvoyer une chaîne.
- **Utiliser une variable locale hors de sa méthode** : elle n'existe plus ou n'est pas visible.
- **Écrire une méthode à l'intérieur de `main`** : chaque méthode se déclare à côté des autres, dans la classe.

---

## Pour la suite

- Les structures utilisées dans l'exemple : `java-conditions-booleens.md` (switch) et `java-boucles.md` (while)
- La saisie avec `Scanner` : `java-variables-saisie.md`
