# Chemin absolu et chemin relatif

Un **chemin** (*path*) indique où se trouve un fichier ou un dossier dans l'arborescence d'un système. Il en existe deux sortes, qui ne se lisent pas de la même façon.

| | Chemin absolu | Chemin relatif |
|---|---|---|
| Point de départ | La **racine** du système | Le **dossier courant** |
| Dépend de l'endroit où on se trouve ? | Non | Oui |
| Exemple (Linux) | `/home/eva/documents/cv.pdf` | `documents/cv.pdf` |

!!! tip "À retenir"
    - **Absolu** : part toujours de la racine, il donne la même destination où que l'on soit.
    - **Relatif** : part de l'endroit où l'on se trouve, il change si le dossier courant change.

---

## L'arborescence d'exemple

On utilisera cette arborescence dans toute la fiche.

```text
/
├── etc/
│   └── hosts
└── home/
    └── eva/
        ├── documents/
        │   ├── cv.pdf
        │   └── rapports/
        │       └── stage.docx
        └── images/
            └── photo.png
```

---

## Chemin absolu

Il décrit **tout le trajet depuis la racine**.

| Système | Racine | Séparateur | Exemple |
|---|---|---|---|
| Linux / macOS | `/` | `/` | `/home/eva/documents/cv.pdf` |
| Windows | Une lettre de lecteur (`C:\`) | `\` | `C:\Users\Eva\Documents\cv.pdf` |

- Sous Linux, un chemin absolu **commence toujours par `/`**.
- Sous Windows, il commence par une **lettre de lecteur** (`C:\`, `D:\`...) ou, pour un partage réseau, par `\\serveur\partage`.

---

## Chemin relatif

Il décrit le trajet **depuis le dossier courant**. On y utilise des symboles spéciaux :

| Symbole | Signification | Exemple |
|---|---|---|
| `.` | Le dossier courant | `./cv.pdf` |
| `..` | Le dossier **parent** (on remonte d'un niveau) | `../images/photo.png` |
| `~` | Le dossier personnel de l'utilisateur (Linux) | `~/documents/cv.pdf` |

On peut enchaîner les `..` pour remonter de plusieurs niveaux : `../../` remonte de deux dossiers.

### Exemples

Dossier courant : `/home/eva/documents`

| Destination | Chemin absolu | Chemin relatif |
|---|---|---|
| `cv.pdf` | `/home/eva/documents/cv.pdf` | `cv.pdf` ou `./cv.pdf` |
| `stage.docx` | `/home/eva/documents/rapports/stage.docx` | `rapports/stage.docx` |
| `photo.png` | `/home/eva/images/photo.png` | `../images/photo.png` |
| `hosts` | `/etc/hosts` | `../../../etc/hosts` |

!!! note "Comment lire `../../../etc/hosts`"
    Depuis `/home/eva/documents` : le premier `..` mène à `/home/eva`, le deuxième à `/home`, le troisième à `/` (la racine). Ensuite on descend dans `etc`, puis `hosts`.

---

## Se déplacer et se repérer

Le **dossier courant** (ou répertoire de travail) est l'endroit où l'on se trouve dans le terminal. Un chemin relatif part toujours de lui.

| Action | Linux | Windows (cmd) |
|---|---|---|
| Afficher le dossier courant | `pwd` | `cd` |
| Changer de dossier | `cd chemin` | `cd chemin` |
| Remonter d'un niveau | `cd ..` | `cd ..` |
| Aller à la racine | `cd /` | `cd \` |
| Aller au dossier personnel | `cd ~` | `cd %USERPROFILE%` |
| Lister le contenu | `ls` | `dir` |

```bash
pwd
# /home/eva/documents

cd rapports          # relatif : on descend dans rapports
pwd
# /home/eva/documents/rapports

cd ../../images      # relatif : on remonte de 2 niveaux, puis on descend dans images
pwd
# /home/eva/images

cd /etc              # absolu : on saute directement dans /etc
```

!!! note "Changer de lecteur sous Windows"
    `cd D:\` ne change pas de lecteur dans `cmd`. Il faut ajouter l'option `/d` : `cd /d D:\`.

---

## Quand utiliser lequel ?

| | Absolu | Relatif |
|---|---|---|
| **Avantage** | Sans ambiguïté, fonctionne depuis n'importe où | Court, et reste valable si on déplace tout le projet |
| **Inconvénient** | Long, et casse si le dossier est déplacé ou si l'utilisateur change | Dépend du dossier courant |
| **À privilégier pour** | Scripts lancés automatiquement, configurations système, tâches planifiées (`cron`) | Fichiers d'un même projet, liens entre pages, travail quotidien dans le terminal |

!!! warning "Piège classique"
    Un script qui fonctionne quand on le lance depuis son dossier peut **ne plus trouver ses fichiers** s'il est lancé depuis ailleurs (par `cron`, par exemple). Un chemin relatif dépend du dossier **où l'on est au moment du lancement**, pas de l'endroit où se trouve le script. Dans ce cas, on utilise un chemin absolu.

---

## Le même principe sur le web

Les liens et les images d'un site utilisent la même logique.

| Type | Exemple | Sens |
|---|---|---|
| Absolu (URL complète) | `https://exemple.fr/css/style.css` | Adresse complète, valable de partout |
| Absolu depuis la racine du site | `/css/style.css` | Part de la racine du site |
| Relatif | `css/style.css` | Part de la page actuelle |
| Relatif, on remonte | `../css/style.css` | Part du dossier parent de la page |

---

## Erreurs fréquentes

- **Oublier le `/` initial** : `home/eva/cv.pdf` est un chemin **relatif**, pas absolu. Seul `/home/eva/cv.pdf` part de la racine.
- **Confondre `.` et `..`** : `.` reste dans le dossier, `..` remonte d'un niveau.
- **Mélanger `/` et `\`** : `/` sous Linux, `\` sous Windows (même si Windows accepte souvent `/`).
- **Espaces dans les noms** : on met le chemin entre guillemets (`cd "Mes Documents"`) ou on protège l'espace avec `\` sous Linux.
- **Sensibilité à la casse** : sous Linux, `Documents` et `documents` sont deux dossiers différents. Sous Windows, non.
