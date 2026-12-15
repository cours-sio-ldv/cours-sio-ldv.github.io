# SQL : les bases

*Révisions de M. Humez*

## Structure d'une requête

| Mot-clé | Obligatoire | Reçoit | Question posée |
|---|---|---|---|
| `SELECT` | oui | colonnes | Quoi afficher ? |
| `FROM` | oui | table | Dans quelle table ? |
| `WHERE` | non | conditions | Quelles lignes garder ? |
| `GROUP BY` | non | colonnes | Quels paquets former ? |
| `ORDER BY` | non | colonne | Dans quel ordre ? |

---

## FROM et SELECT

- `FROM` désigne la **table** qui contient les données.
- `SELECT` désigne les **colonnes** à afficher.

```sql
SELECT nom
FROM produits;
```

Affiche tous les noms de la table `produits`.

!!! tip "À retenir"
    `SELECT *` affiche **toutes** les colonnes.

---

## WHERE : choisir ses lignes

```sql
SELECT nom, prix
FROM produits
WHERE plateforme = 'Switch';
```

Sélectionne les colonnes `nom` et `prix` de la table `produits` où la plateforme est « Switch ».

### Opérateurs de comparaison

| Opérateur | Signification |
|---|---|
| `=` | égal |
| `<>` | différent |
| `<` | inférieur |
| `>` | supérieur |
| `<=` | inférieur ou égal |
| `>=` | supérieur ou égal |

```sql
SELECT nom, prix
FROM produits
WHERE prix < 20;
```

Sélectionne les colonnes `nom` et `prix` de la table `produits` où le prix est inférieur à 20.

### AND : toutes les conditions doivent être vraies

```sql
WHERE categorie = 'jeu'
AND plateforme = 'PS5'
AND prix > 30;
```

Affiche uniquement des jeux de la PS5 coûtant plus de 30 €.

### OR : une seule des conditions suffit

```sql
WHERE categorie = 'jeu'
AND (plateforme = 'Gameboy'
OR plateforme = 'Super Nintendo');
```

Affiche uniquement la catégorie « jeu » où la plateforme est soit « Gameboy », soit « Super Nintendo ».

Cependant, **sans les parenthèses** :

```sql
WHERE categorie = 'jeu'
AND plateforme = 'Gameboy'
OR plateforme = 'Super Nintendo';
```

Affiche soit des jeux de la Gameboy, soit n'importe quel produit de la Super Nintendo.

!!! warning "Attention"
    Quand on mélange `AND` et `OR`, on met **des parenthèses** autour du `OR`. Sinon `AND` passe en priorité et le résultat n'est pas celui voulu.

### LIKE : chercher un mot

| Motif | Signification |
|---|---|
| `LIKE '%Mario%'` | contient « Mario » |
| `LIKE 'Mario%'` | commence par « Mario » |
| `LIKE '%Mario'` | finit par « Mario » |

- `%` remplace toute une suite de caractères.
- `_` remplace **exactement un** caractère.

```sql
WHERE nom LIKE '%Mario%';
```

### IS NULL : trouver les cases vides

```sql
WHERE ville IS NULL;
```

---

## Ranger le résultat : ORDER BY

```sql
SELECT nom, prix
FROM produits
WHERE plateforme = 'Switch'
ORDER BY prix;
```

Affiche dans l'ordre **croissant** en fonction du prix.

```sql
ORDER BY prix DESC;
```

`DESC` le fait dans l'ordre **décroissant**.

---

## Empêcher les doublons : DISTINCT

Avec `SELECT plateforme`, la même plateforme s'affiche plusieurs fois, car plusieurs produits ont la même plateforme. Pour y remédier, on utilise `SELECT DISTINCT`.

```sql
SELECT DISTINCT plateforme
FROM produits;
```

---

## Former des paquets : GROUP BY

`GROUP BY` regroupe les lignes qui ont la même valeur dans une colonne (ici, une ligne par plateforme : Switch, PS5, PS4, Gameboy, etc.).

```sql
SELECT plateforme
FROM produits
GROUP BY plateforme;
```

!!! warning "Attention"
    Avec un `GROUP BY`, le `SELECT` ne peut contenir que la colonne de regroupement ou une **fonction de calcul** (`COUNT`, `SUM`, `AVG`...). Écrire `SELECT nom ... GROUP BY plateforme` provoque une erreur dans la plupart des SGBD. En pratique, `GROUP BY` s'utilise surtout avec les fonctions ci-dessous.

---

## Les fonctions de calcul

### COUNT : compter

`COUNT(*)` compte toutes les lignes gardées, **même celles qui contiennent des valeurs nulles**.

```sql
SELECT COUNT(*)
FROM produits
WHERE stock = 0;
```

!!! note
    `COUNT(ville)` ne compte **pas** les valeurs nulles de la colonne `ville`.

### SUM : additionner

```sql
SELECT SUM(stock)
FROM produits;
```

Affiche le nombre de produits actuellement en stock.

### AVG, MIN, MAX : moyenne, minimum, maximum

| Fonction | Rôle |
|---|---|
| `AVG()` | *average* : donne la moyenne |
| `MIN()` | donne le minimum |
| `MAX()` | donne le maximum |

```sql
SELECT AVG(prix), MIN(prix), MAX(prix)
FROM produits;
```

Affiche le prix moyen, minimum et maximum.

### Calcul par paquet : GROUP BY + COUNT(*)

```sql
SELECT plateforme, COUNT(*)
FROM produits
GROUP BY plateforme;
```

Affiche le nombre de produits pour chaque plateforme.

---

## JOIN : relier plusieurs tables

Le `JOIN` permet de rassembler des informations provenant de **plusieurs tables** grâce à une colonne commune (généralement une **clé étrangère** et une **clé primaire**).

### Exemple : deux tables

**clients**

| id_client | nom |
|---|---|
| 1 | Alice |
| 2 | Bob |
| 3 | Thomas |

**commandes**

| id_commande | id_client | montant |
|---|---|---|
| 101 | 1 | 50 |
| 102 | 2 | 30 |
| 103 | 1 | 80 |
| 104 | 3 | 70 |

La table `commandes` ne contient pas le nom du client, mais son identifiant (`id_client`). Avec un `JOIN`, on peut retrouver le nom du client associé à chaque commande.

### Syntaxe

```sql
SELECT colonnes
FROM table1
JOIN table2 ON table1.cle_etrangere = table2.cle_primaire;
```

### Exemple

```sql
SELECT commandes.id_commande, clients.nom, commandes.montant
FROM commandes
JOIN clients ON commandes.id_client = clients.id_client
WHERE clients.nom = 'Alice';
```

On décompose :

- `FROM commandes` : on commence avec la table `commandes`.
- `JOIN clients` : on demande à récupérer les infos de la table `clients`.
- `ON commandes.id_client = clients.id_client` : on associe chaque commande au client qui possède le même identifiant.

### Alias

Les alias permettent de remplacer les noms des tables par des lettres.

```sql
SELECT c.id_commande, cl.nom, c.montant
FROM commandes AS c
JOIN clients AS cl ON c.id_client = cl.id_client;
```
