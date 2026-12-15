# Java : caractères et chaînes de caractères

Cette fiche présente les deux types qui servent à manipuler du texte : `char` (un seul caractère) et `String` (une chaîne de caractères).

!!! tip "À retenir"
    - Un `char` se note entre **apostrophes** : `'a'`.
    - Un `String` se note entre **guillemets** : `"bonjour"`.
    - Les chaînes disposent de nombreuses **méthodes** (`length()`, `substring()`, `indexOf()`...).

---

## Les caractères

Une variable de type **caractère** ne contient qu'**un seul** caractère (`'a'`, `'b'`, `'.'`, etc.).

| Type | Contenu |
|---|---|
| `char` | Un caractère, codé sur **16 bits** dans le système **Unicode** |

### Le codage des caractères

| Système | Codage | Remarque |
|---|---|---|
| **ASCII** | 7 bits | Système de base |
| **ANSI** | 8 bits | Dérivé de l'ASCII |
| **Unicode** | 16 bits | Extension de l'ANSI, permet de coder beaucoup plus de caractères (accents, alphabets...) |

### Exemple

```java
// déclaration
char unCaractere;
// affectation
unCaractere = 'z';
```

---

## Les chaînes de caractères

Une variable de type **chaîne** correspond à une suite de caractères comme `"bonjour"`. En Java, le type est **`String`** (avec un `S` majuscule).

```java
// déclaration
String nomClient;
// affectation
nomClient = "Dupont";
```

!!! note "Guillemets et apostrophes"
    Une chaîne est mise entre **guillemets** (`"Dupont"`), tandis qu'un caractère est mis entre **apostrophes** (`'D'`).

### La chaîne vide

On appelle **chaîne de caractères vide** une chaîne qui ne contient **rien**, **même pas un espace** :

```java
String vide = "";
String espace = " ";   // ce n'est PAS une chaîne vide
```

---

## Que peut-on faire avec une chaîne ?

Il est souvent nécessaire de manipuler les chaînes. Java fournit pour cela un ensemble de **fonctionnalités** (méthodes), qu'on appelle avec un point : `chaine.methode()`.

Dans les exemples, on utilise :

```java
String info = "voici voilou";
```

| Action | Méthode | Exemple | Résultat |
|---|---|---|---|
| Obtenir le **nombre de caractères** | `length()` | `info.length()` | `12` |
| Mettre en **majuscules** | `toUpperCase()` | `info.toUpperCase()` | `"VOICI VOILOU"` |
| Mettre en **minuscules** | `toLowerCase()` | `info.toLowerCase()` | `"voici voilou"` |
| **Concaténer** une chaîne ou un caractère pour en former une troisième | `+` | `"Dupont" + "Xavier"` | `"DupontXavier"` |
| **Ajouter** une chaîne à une autre chaîne | `+=` | `nom += "Xavier"` | ajoute à la fin de `nom` |
| **Récupérer une partie** de la chaîne à partir d'une position | `substring()` | `info.substring(6)` | `"voilou"` |
| **Trouver la position** d'un caractère ou d'une chaîne | `indexOf()` | `info.indexOf("i")` | `2` |
| **Comparer** à une autre chaîne | `compareTo()` | `"Dupont".compareTo(info)` | un nombre (voir plus bas) |
| **Remplacer** une sous-chaîne par une autre | `replace()` | `"Bonjour".replace("o", "0")` | `"B0nj0ur"` |
| **Obtenir le caractère** à l'indice i | `charAt(i)` | `"Bonjour".charAt(3)` | `'j'` |

!!! warning "Les positions commencent à 0"
    Dans une chaîne, le **premier caractère** est à la position **0**. Dans `"voici voilou"` : `v` est en 0, `o` en 1, `i` en 2, et ainsi de suite.

### `length()`

```java
String info = "xxx";
System.out.println(info.length());   // affiche 3
```

### `toUpperCase()` et `toLowerCase()`

```java
String info = "Bonjour";
System.out.println(info.toUpperCase());   // BONJOUR
System.out.println(info.toLowerCase());   // bonjour
```

Elles **ne modifient pas** la variable d'origine : elles renvoient une nouvelle chaîne.

### `+` et `+=`

```java
String unNom = "Dupont";
String unNom2 = "Xavier";
System.out.println(unNom + unNom2);   // DupontXavier

unNom += " Xavier";                    // équivaut à unNom = unNom + " Xavier";
System.out.println(unNom);             // Dupont Xavier
```

### `substring()`

```java
String info = "voici voilou";
System.out.println(info.substring(6));      // voilou   (de la position 6 jusqu'à la fin)
System.out.println(info.substring(0, 5));   // voici    (de 0 à 5, la position 5 est exclue)
```

!!! note "Les deux formes"
    - `substring(debut)` : de la position `debut` jusqu'à la **fin**.
    - `substring(debut, fin)` : de la position `debut` jusqu'à `fin`, **exclue**.

### `indexOf()`

```java
String info = "voici voilou";
System.out.println(info.indexOf("i"));       // 2   (première occurrence, numérotation à partir de 0)
System.out.println(info.indexOf("i", 3));    // 4   (on cherche à partir de la position 3)
System.out.println(info.indexOf("z"));       // -1  (introuvable)
```

!!! tip "À retenir"
    `indexOf` renvoie **-1** si le caractère ou la chaîne n'est pas trouvé.

### `compareTo()`

```java
String info = "voici voilou";
String unNom = "Dupont";
int valeur = unNom.compareTo(info);
```

`compareTo` compare deux chaînes dans l'**ordre alphabétique** et renvoie un entier :

| Valeur renvoyée | Signification |
|---|---|
| **0** | Les deux chaînes sont **identiques** |
| **Positive** | La chaîne est **plus grande** (après dans l'ordre alphabétique) |
| **Négative** | La chaîne est **plus petite** (avant dans l'ordre alphabétique) |

### `replace()`

```java
String chaine = "Bonjour";
System.out.println(chaine.replace("o", "0"));   // B0nj0ur
```

### `charAt()`

```java
String chaine = "Bonjour";
System.out.println("À la position 3 : " + chaine.charAt(3));   // À la position 3 : j
```

!!! warning "Attention"
    Si on demande un indice qui n'existe pas (par exemple `charAt(20)` sur un mot de 7 lettres), Java arrête le programme avec une erreur.

---

## Comparer deux chaînes

Pour savoir si deux chaînes sont **identiques**, on utilise `equals()`. Elle renvoie un booléen :

```java
String chaine = "Lucas";
boolean test = chaine.equals("bidule");   // false
```

!!! warning "Ne pas utiliser `==` pour comparer des chaînes"
    `==` compare les **références** (où l'objet est en mémoire), pas le **contenu**. Pour comparer le contenu, on utilise toujours `equals()`.

Pour tester l'égalité **sans tenir compte** des majuscules et des minuscules, on utilise `equalsIgnoreCase()`.

---

## Pour la suite

- Voir comment utiliser une comparaison dans une condition : `java-conditions-booleens.md`
- Revoir la concaténation et la saisie : `java-variables-saisie.md`
