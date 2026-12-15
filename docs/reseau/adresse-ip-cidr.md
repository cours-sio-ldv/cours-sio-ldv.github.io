# Adresse IP sans classe (CIDR)

Avec l'adressage **sans classe** (*classless*), appelé aussi **CIDR**, le masque peut avoir **n'importe quelle longueur** (`/20`, `/26`, `/30`...). Les réseaux ne sont plus limités à 3 tailles et on évite le gaspillage d'adresses.

!!! tip "À retenir"
    Avec un masque CIDR, la frontière entre réseau et hôte tombe **au milieu d'un octet**. Il faut donc raisonner en **binaire** sur cet octet.

Cette fiche suppose connue la fiche sur les masques classiques : `adresse-ip-classes.md`.

---

## Pourquoi abandonner les classes ?

Les classes A, B et C ne proposent que 3 tailles de réseau (254, 65 534 ou 16 777 214 hôtes). Une entreprise qui a besoin de 300 adresses devait prendre une classe B et **gaspillait** des dizaines de milliers d'adresses.

Avec le CIDR, on choisit le masque **au plus près du besoin**.

---

## La notation CIDR

Le **préfixe** `/n` indique le **nombre de bits à 1** dans le masque.

| Préfixe | Masque en binaire | Masque décimal |
|---|---|---|
| `/24` | `11111111.11111111.11111111.00000000` | `255.255.255.0` |
| `/25` | `11111111.11111111.11111111.10000000` | `255.255.255.128` |
| `/26` | `11111111.11111111.11111111.11000000` | `255.255.255.192` |
| `/27` | `11111111.11111111.11111111.11100000` | `255.255.255.224` |
| `/28` | `11111111.11111111.11111111.11110000` | `255.255.255.240` |
| `/29` | `11111111.11111111.11111111.11111000` | `255.255.255.248` |
| `/30` | `11111111.11111111.11111111.11111100` | `255.255.255.252` |

### Passer de `/n` au masque décimal

On remplit les bits à 1 de gauche à droite, octet par octet.

Pour `/26` : 26 = 8 + 8 + 8 + 2. Les trois premiers octets sont pleins (`255`) et le dernier a 2 bits à 1 :

```text
11000000 = 128 + 64 = 192   →   255.255.255.192
```

### Valeurs possibles d'un octet de masque

| Bits à 1 | Binaire | Valeur |
|---|---|---|
| 1 | `10000000` | 128 |
| 2 | `11000000` | 192 |
| 3 | `11100000` | 224 |
| 4 | `11110000` | 240 |
| 5 | `11111000` | 248 |
| 6 | `11111100` | 252 |
| 7 | `11111110` | 254 |
| 8 | `11111111` | 255 |

---

## Nombre d'hôtes

Avec un préfixe `/n`, il reste **32 − n** bits pour la partie hôte :

```text
nombre d'hôtes = 2^(32 − n) − 2
```

On retire 2 adresses : celle du **réseau** et celle de **diffusion**.

| Préfixe | Bits d'hôte | Calcul | Hôtes | Taille du bloc |
|---|---|---|---|---|
| `/25` | 7 | 2⁷ − 2 | 126 | 128 |
| `/26` | 6 | 2⁶ − 2 | 62 | 64 |
| `/27` | 5 | 2⁵ − 2 | 30 | 32 |
| `/28` | 4 | 2⁴ − 2 | 14 | 16 |
| `/29` | 3 | 2³ − 2 | 6 | 8 |
| `/30` | 2 | 2² − 2 | 2 | 4 |

!!! note "La taille du bloc"
    C'est le nombre total d'adresses du réseau, adresse du réseau et de diffusion comprises : 2^(32 − n). On l'obtient aussi avec **256 − valeur de l'octet du masque** (par exemple 256 − 192 = 64 pour `/26`).

---

## Exemple complet : `192.168.10.67/26`

**Objectif :** trouver le masque, l'adresse du réseau, l'adresse de diffusion, la plage d'hôtes et le nombre d'hôtes.

### Étape 1 : écrire l'adresse et le masque en binaire

| | Octet 1 | Octet 2 | Octet 3 | Octet 4 |
|---|---|---|---|---|
| **IP** (décimal) | 192 | 168 | 10 | 67 |
| **IP** (binaire) | `11000000` | `10101000` | `00001010` | `01000011` |
| **Masque** (binaire) | `11111111` | `11111111` | `11111111` | `11000000` |
| **Masque** (décimal) | 255 | 255 | 255 | 192 |

Le masque `/26` s'écrit donc `255.255.255.192`.

### Étape 2 : trouver l'adresse du réseau

On met à **0 tous les bits d'hôte** (les 6 derniers bits) :

```text
IP       : 11000000.10101000.00001010.01 000011
Masque   : 11111111.11111111.11111111.11 000000
Réseau   : 11000000.10101000.00001010.01 000000
         = 192.168.10.64
```

### Étape 3 : trouver l'adresse de diffusion

On met à **1 tous les bits d'hôte** :

```text
Broadcast : 11000000.10101000.00001010.01 111111
          = 192.168.10.127
```

### Étape 4 : trouver la plage d'hôtes

| Élément | Adresse |
|---|---|
| Adresse du réseau | `192.168.10.64` |
| **Première** adresse utilisable | `192.168.10.65` |
| **Dernière** adresse utilisable | `192.168.10.126` |
| Adresse de diffusion | `192.168.10.127` |

### Étape 5 : compter les hôtes

32 − 26 = 6 bits d'hôte, donc :

```text
2⁶ − 2 = 64 − 2 = 62 hôtes
```

### Résultat

| | |
|---|---|
| Masque | `255.255.255.192` |
| Réseau | `192.168.10.64` |
| Première adresse | `192.168.10.65` |
| Dernière adresse | `192.168.10.126` |
| Broadcast | `192.168.10.127` |
| Nombre d'hôtes | 62 |

---

## Méthode rapide (sans binaire)

Une fois qu'on a compris le principe, on peut aller plus vite. On travaille sur **l'octet où le masque n'est ni 255 ni 0** (ici le 4ᵉ octet, qui vaut 192).

| Étape | Application à `192.168.10.67/26` |
|---|---|
| 1. Taille du bloc = 256 − valeur du masque | 256 − 192 = **64** |
| 2. Les réseaux commencent aux multiples du bloc | 0, 64, 128, 192 |
| 3. Réseau = plus grand multiple ≤ valeur de l'IP | 64 ≤ 67 < 128, donc **64** |
| 4. Broadcast = réseau + bloc − 1 | 64 + 64 − 1 = **127** |
| 5. Hôtes = de réseau + 1 à broadcast − 1 | de **65** à **126** |

Les octets avant celui-ci sont recopiés : `192.168.10.` reste inchangé.

!!! tip "À retenir"
    Les adresses de réseau se suivent de bloc en bloc. Pour `/26` : `.0`, `.64`, `.128`, `.192`. L'IP `192.168.10.67` tombe dans le bloc de `.64` à `.127`.

---

## Quand la frontière n'est pas dans le dernier octet

Le principe est le même, mais on travaille sur l'octet concerné et les octets suivants prennent des valeurs fixes.

**Exemple : `172.16.37.5/20`**

Le masque `/20` = 8 + 8 + 4, soit `255.255.240.0`. L'octet à étudier est le **3ᵉ** (valeur 240).

| Étape | Calcul |
|---|---|
| Taille du bloc | 256 − 240 = **16** |
| Réseau (3ᵉ octet) | plus grand multiple de 16 ≤ 37 → **32** |
| Adresse du réseau | `172.16.32.0` |
| Broadcast | 32 + 16 − 1 = 47 pour le 3ᵉ octet, puis `255` → `172.16.47.255` |
| Première adresse | `172.16.32.1` |
| Dernière adresse | `172.16.47.254` |
| Nombre d'hôtes | 2¹² − 2 = **4 094** |

---

## Erreurs fréquentes

- **Oublier de retirer 2** : le nombre d'hôtes est 2^(32 − n) **− 2**, pas 2^(32 − n).
- **Prendre le réseau ou le broadcast pour une adresse d'hôte** : ces deux adresses ne s'attribuent pas à un équipement.
- **Se tromper d'octet** : on travaille sur le premier octet du masque qui n'est ni `255` ni `0`.
- **Confondre taille du bloc et nombre d'hôtes** : pour `/26`, le bloc fait 64 adresses mais il n'y a que 62 hôtes.
