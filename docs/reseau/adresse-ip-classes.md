# Adresse IP et masque classique (/8, /16, /24)

Une **adresse IP** (version 4) identifie un équipement sur un réseau. Elle est toujours accompagnée d'un **masque** qui indique quelle partie de l'adresse désigne le **réseau** et quelle partie désigne l'**hôte** (l'équipement).

!!! tip "À retenir"
    Avec un masque classique (`/8`, `/16` ou `/24`), la frontière entre la partie réseau et la partie hôte tombe **toujours entre deux octets**. Le calcul est donc très simple.

---

## Structure d'une adresse IPv4

Une adresse IPv4 fait **32 bits**, regroupés en **4 octets** de 8 bits, séparés par des points.

```text
192.168.10.67
```

Chaque octet va de **0 à 255** (car 2⁸ = 256 valeurs). On peut l'écrire en binaire :

| Poids du bit | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Exemple : `192` | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Exemple : `67` | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |

Pour `192` : 128 + 64 = 192. Pour `67` : 64 + 2 + 1 = 67.

---

## Le masque de sous-réseau

Le **masque** est aussi une suite de 32 bits :

- les bits à **1** correspondent à la partie **réseau** ;
- les bits à **0** correspondent à la partie **hôte**.

On peut l'écrire de deux façons :

| Notation | Exemple |
|---|---|
| **Décimale pointée** | `255.255.255.0` |
| **Préfixe** (notation CIDR) | `/24` (nombre de bits à 1) |

```text
255.255.255.0  =  11111111.11111111.11111111.00000000  =  /24
```

!!! note "Écriture complète"
    On écrit l'adresse avec son masque de cette façon : `192.168.1.10/24`, ou `192.168.1.10` avec le masque `255.255.255.0`.

---

## Les classes d'adresses

À l'origine, les adresses étaient réparties en **classes**. La classe dépend de la valeur du **premier octet** et fixe le masque.

| Classe | Premiers bits | Premier octet | Masque | Préfixe | Nombre d'hôtes |
|---|---|---|---|---|---|
| **A** | `0` | 1 à 126 | `255.0.0.0` | `/8` | 16 777 214 |
| **B** | `10` | 128 à 191 | `255.255.0.0` | `/16` | 65 534 |
| **C** | `110` | 192 à 223 | `255.255.255.0` | `/24` | 254 |

Il existe aussi deux autres classes, qui ne servent pas à adresser des hôtes :

| Classe | Premier octet | Usage |
|---|---|---|
| **D** | 224 à 239 | Multicast |
| **E** | 240 à 255 | Réservée |

!!! note "Pourquoi 1 à 126 et pas 1 à 127 ?"
    Le réseau `127.0.0.0` est réservé pour la **boucle locale** (voir plus bas). Il n'est donc pas utilisable comme réseau de classe A.

### Calculer le nombre d'hôtes

Si la partie hôte fait *h* bits, il y a **2^n − 2** hôtes possibles. On retire 2 adresses, qui sont réservées : celle du réseau et celle de diffusion.

| Classe | Bits d'hôte | Calcul | Résultat |
|---|---|---|---|
| A (`/8`) | 24 | 2²⁴ − 2 | 16 777 214 |
| B (`/16`) | 16 | 2¹⁶ − 2 | 65 534 |
| C (`/24`) | 8 | 2⁸ − 2 | 254 |

---

## Les adresses particulières d'un réseau

Dans chaque réseau, deux adresses ne peuvent **pas** être attribuées à un équipement :

| Adresse | Rôle | Comment la trouver |
|---|---|---|
| **Adresse du réseau** | Identifie le réseau (c'est la **plus petite** adresse) | Tous les bits d'hôte à **0** |
| **Adresse de diffusion** (*broadcast*) | Envoie l'information à **tous** les hôtes du réseau (c'est la **dernière** adresse) | Tous les bits d'hôte à **1** |

Les adresses utilisables par les hôtes se trouvent **entre les deux**.

### Méthode avec un masque classique

Les octets du masque valant `255` sont **recopiés**. Les autres octets sont mis à `0` pour le réseau et à `255` pour le broadcast.

| Adresse | Masque | Réseau | Broadcast | Première | Dernière |
|---|---|---|---|---|---|
| `10.4.7.9` | `/8` | `10.0.0.0` | `10.255.255.255` | `10.0.0.1` | `10.255.255.254` |
| `172.16.5.20` | `/16` | `172.16.0.0` | `172.16.255.255` | `172.16.0.1` | `172.16.255.254` |
| `192.168.1.10` | `/24` | `192.168.1.0` | `192.168.1.255` | `192.168.1.1` | `192.168.1.254` |

!!! tip "À retenir"
    - Première adresse utilisable = adresse du réseau **+ 1**
    - Dernière adresse utilisable = adresse de diffusion **− 1**

### L'adresse de diffusion générale

L'adresse `255.255.255.255` est l'**adresse de diffusion générale**. Elle sert à diffuser sur un réseau dont on ne connaît pas l'identifiant.

---

## Adresses publiques et adresses privées

| Type | Description |
|---|---|
| **Adresse publique** | Utilisée pour aller sur Internet. Elle est distribuée aux opérateurs par l'**IANA** (autorité d'Internet qui attribue des plages d'adresses IP). |
| **Adresse privée** | Utilisée dans un réseau local. Elle n'est **pas routable sur Internet**. |

Les plages d'adresses privées sont :

| Classe | Plage privée | Préfixe |
|---|---|---|
| A | `10.0.0.0` à `10.255.255.255` | `10.0.0.0/8` |
| B | `172.16.0.0` à `172.31.255.255` | `172.16.0.0/12` |
| C | `192.168.0.0` à `192.168.255.255` | `192.168.0.0/16` |

---

## Les adresses spéciales à ne pas utiliser

Certaines adresses ont un rôle précis et ne peuvent pas être attribuées à un poste :

| Plage | Rôle |
|---|---|
| `127.0.0.0` à `127.255.255.255` | **Boucle locale** (*loopback*) : sert à tester la machine elle-même. On utilise en général `127.0.0.1`. |
| `169.254.0.0` à `169.254.255.255` | **Auto-configuration** : un poste se donne lui-même une adresse de cette plage quand aucune configuration IP automatique (serveur DHCP) n'est disponible. |
| `255.255.255.255` | Diffusion générale |

---

## Le problème des classes : le gaspillage

Les classes ne proposent que **trois tailles** de réseau : 254, 65 534 ou 16 777 214 hôtes.

!!! warning "Exemple"
    Une entreprise qui a besoin de 300 adresses ne peut pas utiliser la classe C (254 hôtes, c'est trop peu). Elle doit prendre une classe B (65 534 hôtes) et **gaspille** plus de 65 000 adresses.

Pour limiter ce gaspillage, on a inventé l'**adressage sans classe** (CIDR), où le masque peut avoir n'importe quelle longueur. C'est l'objet de la fiche suivante : `adresse-ip-cidr.md`.

---

## À retenir en un coup d'œil

| Si le masque est... | Alors... |
|---|---|
| `/8` (`255.0.0.0`) | 1 octet de réseau, 3 octets d'hôte |
| `/16` (`255.255.0.0`) | 2 octets de réseau, 2 octets d'hôte |
| `/24` (`255.255.255.0`) | 3 octets de réseau, 1 octet d'hôte |
