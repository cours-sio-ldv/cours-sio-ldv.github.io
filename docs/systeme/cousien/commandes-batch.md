# Programmer en Batch

Un programme **Batch** est un fichier texte (extension `.bat`) qui contient des commandes de l'invite de commandes (`cmd`), exécutées les unes après les autres.

!!! tip "À retenir"
    Dans un fichier `.bat`, le caractère `%` doit souvent être **doublé** : `%%a` pour la variable d'un `for`, `%%` pour afficher un `%`, `%%` pour le modulo dans un calcul.

---

## Structure d'un programme

### Toujours commencer par

| Commande | Rôle |
|---|---|
| `@echo off` | Masque l'affichage des commandes |
| `chcp 65001` | Permet de gérer les caractères et les accents |

### Toujours finir par

| Commande | Rôle |
|---|---|
| `pause > nul` | Met en pause le programme sans afficher de message |

---

## Les commandes de base

| Commande | Rôle |
|---|---|
| `echo.` | Passe une ligne |
| `echo Bonjour` | Affiche un texte |
| `set nom=texte` | Déclare une variable |
| `%nom%` | Récupère la valeur de la variable `nom` |
| `rem` | Ajoute un commentaire dans un programme |
| `cls` | Efface tout ce qui est affiché dans `cmd` |
| `exit` | Ferme le programme / l'interpréteur de commandes |

### Exemple

```bat
@echo off
chcp 65001
set nom=Paul
echo Bonjour %nom%
pause > nul
```

Résultat :

```text
Bonjour Paul
```

---

## Les variables et les calculs

On utilise `set /a` pour effectuer une **opération arithmétique**.

```bat
set /a euros = %age% * %argent_annee%
echo %euros%
```

!!! note
    Les variables `age` et `argent_annee` doivent avoir été déclarées avant avec `set`.

`%%` sert à afficher un `%` dans un texte Batch.

---

## Demander une information à l'utilisateur

On utilise `echo` pour poser une question et `set /p` pour récupérer la réponse.

```bat
echo Ton nom ?
set /p nom=
echo Bonjour %nom%
```

---

## Les étiquettes et les sauts

Une **étiquette** permet de repérer un endroit dans le programme. Elle commence par `:`.

```bat
:retourDeb
```

Pour revenir à cette étiquette, on utilise `goto` :

```bat
goto retourDeb
```

---

## Les conditions

La commande `if` permet de **comparer deux valeurs**.

| Opérateur | Signification |
|---|---|
| `equ` | Égal (*equal*) |
| `neq` | Différent (*not equal*) |
| `gtr` | Supérieur (*greater*) |
| `lss` | Inférieur (*less*) |

```bat
if %age% gtr 18 echo Majeur
```

---

## Créer un menu avec `choice`

La commande `choice` permet de proposer plusieurs choix à l'utilisateur.

```bat
echo Tu veux continuer ?
choice /c ON
if %errorlevel% == 1 goto deb
if %errorlevel% == 2 goto fin
```

| Élément | Rôle |
|---|---|
| `/c` | Indique les choix proposés (ici `O` et `N`) |
| `/n` | Masque les choix |
| `%errorlevel%` | Contient le **numéro du choix effectué** (1 pour le premier, 2 pour le deuxième...) |

!!! note
    `goto deb` et `goto fin` renvoient à des étiquettes `:deb` et `:fin` qui doivent exister dans le programme.

---

## Les nombres aléatoires

La variable système `%random%` permet de générer un nombre aléatoire.

| Écriture | Résultat |
|---|---|
| `%random%` | Un nombre entier entre 0 et 32767 |
| `%random% %% 101` | Un nombre de 0 à 100 |

Pour stocker ce nombre dans une variable :

```bat
set /a rand = %random% %% 101
```

!!! note "Pourquoi 101 ?"
    `%%` est le **modulo** (le reste de la division). Le reste d'une division par 101 est compris entre 0 et 100.

---

## La commande `for /f`

Elle permet de **lire un fichier texte ligne par ligne**, puis de récupérer certaines informations contenues dans chaque ligne.

### Exemple de départ

Un fichier `level.txt` contient :

```text
1/10/5
2/15/5
3/20/1
```

Chaque ligne contient 3 informations séparées par un `/`.

| Ligne | Champ 1 | Champ 2 | Champ 3 |
|---|---|---|---|
| `1/10/5` | 1 | 10 | 5 |
| `2/15/5` | 2 | 15 | 5 |
| `3/20/1` | 3 | 20 | 1 |

Pour récupérer les informations de ce fichier :

```bat
for /f "tokens=1,2 delims=/" %%a in (level.txt) do (
    echo %%a
    echo %%b
)
```

### Décomposition de la commande

| Élément | Rôle |
|---|---|
| `for` | Lance une boucle |
| `/f` | Permet de lire et traiter du texte |
| `tokens=1,2` | Récupère les champs 1 et 2 |
| `delims=/` | Indique que le séparateur est `/` |
| `%%a` | Contient le **premier** champ récupéré |
| `%%b` | Contient le **deuxième** champ récupéré |
| `in (level.txt)` | Indique le fichier à lire |
| `do` | Indique les instructions à exécuter |

### Comprendre `tokens`

| Écriture | Champs récupérés |
|---|---|
| `tokens=1` | Uniquement le champ 1 |
| `tokens=1-3` | Les champs de 1 à 3 |
| `tokens=1,2` | Les champs 1 et 2 |
| `tokens=*` | Toute la ligne, dans une seule variable |

---

## La commande `findstr`

`findstr` permet de **rechercher** un mot, un nombre ou une chaîne de caractères dans un fichier texte.

### Exemple

Pour retrouver la ligne qui commence par `2` :

```bat
findstr /b "2" level.txt
```

| Élément | Rôle |
|---|---|
| `findstr` | Recherche une chaîne de caractères |
| `/b` | Recherche au **début** d'une ligne |
| `/e` | Recherche à la **fin** d'une ligne |
| `/i` | Ignore les majuscules et les minuscules |
| `/n` | Affiche le numéro de la ligne trouvée |
| `"2"` | L'information recherchée |
| `level.txt` | Le fichier où effectuer la recherche |

---

## Combiner `findstr` et `for /f`

### Objectif

- Demander à l'utilisateur son niveau.
- Chercher ce niveau dans le fichier.
- Récupérer la deuxième information de la ligne.
- Afficher le résultat.

### Programme

```bat
@echo off
chcp 65001

echo Quel niveau choisis-tu ?
set /p niveau=

for /f "tokens=1,2 delims=/" %%a in ('findstr /b "%niveau%/" level.txt') do (
    set valeur=%%b
)
echo Ta valeur est %valeur%

pause > nul
```

### Explication

| Ligne | Rôle |
|---|---|
| `set /p niveau=` | Demande le niveau et le stocke dans une variable |
| `findstr /b "%niveau%/" level.txt` | Recherche la bonne ligne : celle qui commence par le niveau stocké dans `%niveau%` |
| `for /f "tokens=1,2 delims=/" %%a` | Récupère les champs de la ligne trouvée |
| `set valeur=%%b` | Stocke la valeur |
| `echo Ta valeur est %valeur%` | Affiche le résultat |

### Avec un exemple

Si l'utilisateur tape `2`, `findstr` trouve la ligne `2/15/5`. On récupère alors `%%a` = 2 et `%%b` = 15, et le programme affiche :

```text
Ta valeur est 15
```

!!! note "Pourquoi `%niveau%/` ?"
    Le `/` après `%niveau%` évite de confondre le niveau `2` avec une ligne qui commencerait par `20`.
