# Commandes MS-DOS

Ces commandes se tapent dans l'invite de commandes de Windows (`cmd`).

## Aide-mémoire

| Commande | Rôle |
|---|---|
| `cd` | Changer de dossier |
| `mkdir` (`md`) | Créer un dossier |
| `dir` | Afficher le contenu d'un dossier |
| `type nul >` | Créer un fichier |
| `xcopy` | Copier un dossier |
| `attrib` | Changer les attributs d'un fichier |
| `tree` | Afficher toute l'arborescence |
| `LETTRE:` ou `cd /d` | Changer de lecteur |

---

## Changer de dossier : `cd`

`cd` signifie *change directory* : elle sert à changer de dossier.

```bat
cd COMPTA
```

### Écrire le chemin

En **absolu**, on commence par `\` ou par le nom du lecteur (`C:\`).

| Écriture | Signification |
|---|---|
| `\dossier` | Sélectionne le dossier suivant |
| `.\` | Désigne le dossier actuel |
| `..\` | Désigne le dossier précédent |

---

## Créer un dossier : `mkdir` (`md`)

```bat
md COMPTA
```

## Créer un fichier : `type nul >`

```bat
type nul > client.txt
```

---

## Afficher le contenu : `dir`

`dir` affiche le contenu d'un dossier.

L'option `/s` affecte **toute l'arborescence** (le dossier et tous ses sous-dossiers).

```bat
dir /s
```

## Afficher l'arborescence : `tree`

`tree` affiche toute l'arborescence.

---

## Copier : `xcopy`

`xcopy` copie un dossier (ou des fichiers).

```bat
xcopy clients_secret.txt C:\USB
```

---

## Changer les attributs : `attrib`

`attrib` change les attributs d'un fichier ou d'un dossier. Le `+` **ajoute** un attribut, le `-` le **retire**.

| Option | Attribut |
|---|---|
| `r` | Lecture seule |
| `h` | Masque un fichier (*hidden*) |
| `s` | Fichier système |
| `a` | Archive |

```bat
attrib +r client_secret.txt
```

---

## Changer de lecteur

On tape la lettre du lecteur suivie de `:`.

```bat
D:
```

ou avec `cd /d` (qui change de lecteur **et** de dossier en même temps) :

```bat
cd /d E:\MonDossier
```

!!! tip "À retenir"
    Sans `/d`, `cd E:\MonDossier` ne change pas de lecteur. Pour passer d'un lecteur à l'autre, il faut soit taper la lettre (`E:`), soit utiliser `cd /d`.
