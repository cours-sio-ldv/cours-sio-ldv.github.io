# Les jokers

Un **joker** (ou caractère générique) remplace des caractères dans un nom de fichier ou de dossier. Il permet de viser plusieurs éléments avec une seule commande.

| Joker | Rôle |
|---|---|
| `*` | Remplace une **suite** de caractères (aucun, un ou plusieurs) |
| `?` | Remplace **un seul** caractère |

## Exemples

Avec un dossier qui contient `client.txt`, `client1.txt`, `client2.txt`, `client10.txt` et `rapport.docx` :

| Commande | Résultat |
|---|---|
| `dir *.txt` | Tous les fichiers `.txt` |
| `dir client*` | Tout ce qui commence par `client` |
| `dir client?.txt` | `client1.txt` et `client2.txt` (un seul caractère à la place du `?`) |
| `dir c*.*` | Tout ce qui commence par `c`, quelle que soit l'extension |

!!! warning "Attention"
    `client?.txt` ne trouve **pas** `client10.txt` ni `client.txt` : le `?` remplace **exactement un** caractère. Avec `client*.txt`, les trois seraient trouvés.

Les jokers fonctionnent avec d'autres commandes que `dir`, par exemple `xcopy` :

```bat
xcopy *.txt C:\USB
```

!!! note "Même idée en SQL"
    Dans un `LIKE`, `%` remplace une suite de caractères (comme `*`) et `_` remplace exactement un caractère (comme `?`).
