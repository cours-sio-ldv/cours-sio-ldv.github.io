# Les sous-réseaux

Un **sous-réseau** est une portion d'un réseau IP plus grand. **Découper** un réseau en sous-réseaux, c'est le diviser en plusieurs réseaux plus petits, chacun avec sa propre plage d'adresses.

!!! tip "À retenir"
    Pour créer des sous-réseaux, on **emprunte des bits à la partie hôte** de l'adresse pour les ajouter à la partie réseau. Le **masque s'allonge** (le préfixe `/n` augmente).

Cette fiche suppose connues les fiches `adresse-ip-classes.md` et `adresse-ip-cidr.md`.

---

## Pourquoi créer des sous-réseaux ?

| Intérêt | Explication |
|---|---|
| **Organisation** | Séparer les services d'une entreprise (comptabilité, production, direction...) |
| **Performance** | Un broadcast ne dépasse pas son sous-réseau, ce qui réduit le trafic inutile |
| **Sécurité** | On peut contrôler ce qui circule d'un sous-réseau à un autre |
| **Économie d'adresses** | On adapte la taille de chaque réseau au besoin réel |

!!! note "Communication entre sous-réseaux"
    Deux machines de **sous-réseaux différents** ne peuvent communiquer que par l'intermédiaire d'un **routeur**.

---

## Le principe : emprunter des bits

Une adresse se découpe en deux parties. En créant des sous-réseaux, on la découpe en **trois** :

```text
Avant :   | réseau (n bits)        | hôte (n bits)            |
Après :   | réseau (n bits) | sous-réseau (s bits) | hôte (n − s bits) |
```

Exemple avec `192.168.1.0/24`. On emprunte 2 bits à la partie hôte :

```text
Avant (/24) : 11111111.11111111.11111111.00000000   →  255.255.255.0
Après (/26) : 11111111.11111111.11111111.11000000   →  255.255.255.192
                                         ^^ bits empruntés
```

Le réseau passe de `/24` à `/26` : le préfixe a augmenté de **2**.

---

## Les formules

Si on emprunte **s** bits, et qu'il reste **n** bits pour les hôtes dans chaque sous-réseau :

| Ce qu'on cherche | Formule |
|---|---|
| Nombre de sous-réseaux | **2^s** |
| Nombre d'hôtes par sous-réseau | **2^n − 2** |
| Nouveau préfixe | ancien préfixe **+ s** |
| Taille d'un bloc | **2^n** (ou 256 − valeur de l'octet du masque) |

!!! warning "Attention"
    Le « − 2 » vient des deux adresses réservées dans **chaque** sous-réseau : l'adresse du sous-réseau et l'adresse de diffusion.

---

## Méthode pour découper un réseau

### Quand on connaît le nombre de sous-réseaux voulus

1. Trouver **s**, le plus petit entier tel que **2^s ≥ nombre de sous-réseaux**.
2. Calculer le **nouveau préfixe** : ancien préfixe + s.
3. En déduire le **masque** et la **taille du bloc**.
4. Lister les sous-réseaux : ils commencent à `0`, puis tous les « bloc » (0, 64, 128...).

### Quand on connaît le nombre d'hôtes voulus

1. Trouver **h**, le plus petit entier tel que **2^n − 2 ≥ nombre d'hôtes**.
2. Calculer le **préfixe** : 32 − h.
3. En déduire le masque et la taille du bloc, puis lister les sous-réseaux.

---

## Exemple 1 : découper en 4 sous-réseaux

**Énoncé :** découper `192.168.1.0/24` en **4 sous-réseaux**.

| Étape | Calcul |
|---|---|
| 1. Bits à emprunter | 2^s ≥ 4 donc **s = 2** |
| 2. Nouveau préfixe | 24 + 2 = **/26** |
| 3. Masque | `255.255.255.192` |
| 4. Bits d'hôte | 32 − 26 = 6 bits |
| 5. Hôtes par sous-réseau | 2⁶ − 2 = **62** |
| 6. Taille du bloc | 2⁶ = **64** |

| Sous-réseau | Adresse du réseau | Première adresse | Dernière adresse | Broadcast |
|---|---|---|---|---|
| 1 | `192.168.1.0/26` | `192.168.1.1` | `192.168.1.62` | `192.168.1.63` |
| 2 | `192.168.1.64/26` | `192.168.1.65` | `192.168.1.126` | `192.168.1.127` |
| 3 | `192.168.1.128/26` | `192.168.1.129` | `192.168.1.190` | `192.168.1.191` |
| 4 | `192.168.1.192/26` | `192.168.1.193` | `192.168.1.254` | `192.168.1.255` |

!!! tip "À retenir"
    Le dernier broadcast (`192.168.1.255`) est celui du réseau d'origine. Les sous-réseaux se **suivent sans trou ni chevauchement**.

---

## Exemple 2 : découper selon un nombre d'hôtes

**Énoncé :** on veut des sous-réseaux d'**au moins 25 hôtes** à partir de `192.168.10.0/24`.

| Étape | Calcul |
|---|---|
| 1. Bits d'hôte | 2^n − 2 ≥ 25 : avec n = 4, 14 (trop peu) ; avec **n = 5**, 30 (suffisant) |
| 2. Préfixe | 32 − 5 = **/27** |
| 3. Masque | `255.255.255.224` |
| 4. Bits empruntés | 27 − 24 = 3 donc 2³ = **8 sous-réseaux** |
| 5. Taille du bloc | 2⁵ = **32** |

Les 8 sous-réseaux commencent à :

| N° | Adresse du réseau | Plage d'hôtes | Broadcast |
|---|---|---|---|
| 1 | `192.168.10.0/27` | `.1` à `.30` | `.31` |
| 2 | `192.168.10.32/27` | `.33` à `.62` | `.63` |
| 3 | `192.168.10.64/27` | `.65` à `.94` | `.95` |
| 4 | `192.168.10.96/27` | `.97` à `.126` | `.127` |
| 5 | `192.168.10.128/27` | `.129` à `.158` | `.159` |
| 6 | `192.168.10.160/27` | `.161` à `.190` | `.191` |
| 7 | `192.168.10.192/27` | `.193` à `.222` | `.223` |
| 8 | `192.168.10.224/27` | `.225` à `.254` | `.255` |

---

## Tableau récapitulatif pour un réseau `/24`

| Sous-réseaux voulus | Bits empruntés | Préfixe | Masque | Hôtes par sous-réseau | Taille du bloc |
|---|---|---|---|---|---|
| 2 | 1 | `/25` | `255.255.255.128` | 126 | 128 |
| 4 | 2 | `/26` | `255.255.255.192` | 62 | 64 |
| 8 | 3 | `/27` | `255.255.255.224` | 30 | 32 |
| 16 | 4 | `/28` | `255.255.255.240` | 14 | 16 |
| 32 | 5 | `/29` | `255.255.255.248` | 6 | 8 |
| 64 | 6 | `/30` | `255.255.255.252` | 2 | 4 |

!!! note "Si le nombre voulu n'est pas une puissance de 2"
    On arrondit à la puissance de 2 **supérieure**. Pour 5 sous-réseaux, il faut s = 3 (2³ = 8), donc on obtient 8 sous-réseaux, dont 3 resteront libres.

---

## Découper un réseau plus grand : exemple en `/16`

**Énoncé :** découper `172.16.0.0/16` en **8 sous-réseaux**.

- 2^s ≥ 8 donc s = 3, et le préfixe devient 16 + 3 = **/19**.
- Le masque est `255.255.224.0` (3 bits à 1 dans le 3ᵉ octet : 128 + 64 + 32 = 224).
- La frontière tombe dans le **3ᵉ octet**, donc la taille du bloc se calcule sur cet octet : 256 − 224 = **32**.
- Hôtes par sous-réseau : 13 bits d'hôte, donc 2¹³ − 2 = **8 190**.

| N° | Adresse du réseau | Broadcast |
|---|---|---|
| 1 | `172.16.0.0/19` | `172.16.31.255` |
| 2 | `172.16.32.0/19` | `172.16.63.255` |
| 3 | `172.16.64.0/19` | `172.16.95.255` |
| 4 | `172.16.96.0/19` | `172.16.127.255` |
| 5 | `172.16.128.0/19` | `172.16.159.255` |
| 6 | `172.16.160.0/19` | `172.16.191.255` |
| 7 | `172.16.192.0/19` | `172.16.223.255` |
| 8 | `172.16.224.0/19` | `172.16.255.255` |

---

## Deux machines sont-elles dans le même sous-réseau ?

Pour le savoir, on cherche le sous-réseau de chacune.

**Exemple :** `192.168.1.70/26` et `192.168.1.130/26`. Le bloc fait 64.

| Adresse | Bloc | Sous-réseau |
|---|---|---|
| `192.168.1.70` | 64 à 127 | `192.168.1.64/26` |
| `192.168.1.130` | 128 à 191 | `192.168.1.128/26` |

Les deux machines sont dans des sous-réseaux **différents** : elles ne peuvent communiquer qu'à travers un **routeur**.

---

## Erreurs fréquentes

- **Oublier de retirer 2** pour le nombre d'hôtes d'un sous-réseau.
- **Prendre le mauvais octet** : on travaille sur l'octet où le masque n'est ni `255` ni `0`.
- **Arrondir vers le bas** : s'il faut 5 sous-réseaux, on prend 8, pas 4.
- **Faire se chevaucher des sous-réseaux** : chaque adresse de réseau doit être un **multiple de la taille du bloc**.
- **Confondre les deux méthodes** : « combien de sous-réseaux ? » donne les bits **empruntés** (s), « combien d'hôtes ? » donne les bits **restants** (h).
