# Introduction aux architectures des réseaux

Un **réseau de communication** est un moyen de transmettre des informations entre différentes entités. Le service postal, la radio et les réseaux informatiques en sont des exemples.

!!! tip "À retenir"
    Un réseau informatique relie des **équipements terminaux** (hôtes) grâce à un **sous-réseau** fait d'équipements intermédiaires et de liaisons.

---

## Principes communs à tous les réseaux

Tous les réseaux de communication partagent les mêmes caractéristiques :

- Ils utilisent des **relais de connexion** pour étendre leur couverture.
- Chaque relais (qui a un nom unique) est en **liaison directe** avec un autre relais.
- Le **maillage** des liaisons définit les chemins possibles pour l'information.

---

## Réseau et sous-réseau

Le réseau offre un **service d'interconnexion** à des équipements informatiques terminaux, ce qui leur permet d'échanger de l'information numérique (binaire) via un sous-réseau.

| Élément | Contenu |
|---|---|
| **Équipements terminaux** | Ordinateurs, serveurs, imprimantes, smartphones, tablettes, objets connectés... |
| **Sous-réseau** | Équipements intermédiaires (relais spécialisés, points d'accès pour les périphériques terminaux) et leurs liaisons |

Plusieurs types de sous-réseaux ont été développés. Chacun a ses caractéristiques propres et un succès plus ou moins grand.

---

## Les types de réseaux selon leur taille

Un **inter-réseau** est l'interconnexion de plusieurs réseaux via des équipements spécialisés (routeurs, passerelles).

| Sigle | Nom | Description | Exemple |
|---|---|---|---|
| **PAN** | *Personal Area Network* | Réseau individuel, sur quelques dizaines de mètres | Bluetooth |
| **LAN** | *Local Area Network* | Réseau de particulier ou d'entreprise, dans un bâtiment ou un campus | Réseau Ethernet (norme IEEE 802.3) |
| **WLAN** | *Wireless LAN* | LAN **sans fil** | Wi-Fi |
| **MAN** | *Metropolitan Area Network* | Interconnexion de plusieurs LAN répartis dans une ville, desserte locale des usagers | Réseau d'une ville |
| **WAN** | *Wide Area Network* | Couvre un pays, un continent | Réseau d'un opérateur |

!!! note "Les WAN en détail"
    - Ce sont les réseaux d'**opérateurs** ou de **fournisseurs d'accès**.
    - Leur objectif principal est d'**acheminer l'information sur de longues distances**.
    - Leurs liaisons internes sont variées : câbles, fibre optique, sans-fil haut débit (WiMax, aujourd'hui très peu utilisé), satellites.

---

## Les types d'adresses de diffusion

Il existe 3 façons d'adresser un message :

| Type | Destinataire |
|---|---|
| **Unicast** | Un destinataire **unique** |
| **Multicast** | Un **ensemble** d'hôtes |
| **Broadcast** | **Tous** les hôtes présents |

---

## Les réseaux point à point

Dans un réseau point à point, les liaisons relient les équipements deux à deux. Deux topologies courantes :

```text
        Étoile                    Anneau

    □       □       □              □ ─── ○
      \     |     /              /         \
        \   |   /               ○           ○
   □ ──── centre ──── □         |           |
        /   |   \               ○           ○
      /     |     \              \         /
    □       □       □              ○ ─── ○
```

| Topologie | Principe |
|---|---|
| **Étoile** | Tous les équipements sont reliés à un point central |
| **Anneau** | Les équipements sont reliés les uns aux autres en boucle |

!!! tip "À retenir"
    Le transfert de paquets dans un réseau point à point nécessite l'emploi de la **commutation** ou du **routage**.

---

## Système d'information

Un **système d'information** est l'ensemble des entités qui permettent de **collecter, stocker, traiter et diffuser** l'information au sein d'une organisation.

---

## Les éléments physiques d'un réseau

Les principaux éléments physiques d'un réseau sont :

| Élément | Rôle | Exemples |
|---|---|---|
| **Hôtes** (solutions techniques d'accès) | Accéder au réseau | Poste de travail fixe, portable, imprimante... |
| **Éléments actifs de communication** | Relier les hôtes entre eux | Concentrateur, commutateur, point d'accès, routeur |

---

## La carte réseau

La **carte réseau** fait office d'**interface** entre l'ordinateur et le câble de réseau.

Elle peut être :

- **intégrée** à la carte mère de l'ordinateur ;
- **installée** dans un connecteur d'extension (*slot*) de l'ordinateur.

| Type de carte | Usage |
|---|---|
| Carte Ethernet RJ45 | Connexion filaire |
| Carte Wi-Fi PCI | Connexion sans fil (interne) |
| Carte Wi-Fi USB | Connexion sans fil (externe) |
| Carte fibre optique PCI | Connexion en fibre optique |

---

## Les supports de transmission

Il existe plusieurs types de câbles, chacun ayant un usage différent.

### Le câble à paires torsadées

Pour le câblage des réseaux **dans les bâtiments**, on utilise des câbles à **paires torsadées** (FTP : *Foiled Twisted Pair*), constitués de 8 fils torsadés.

La **catégorie** du câble limite le débit possible :

| Catégorie | Débit maximal |
|---|---|
| Cat 5 | 100 Mb/s |
| Cat 6 | 1 Gb/s |
| Cat 7 | 10 Gb/s |

!!! note "Correction par rapport au cours"
    Le câble contient 4 paires (8 fils), mais le nombre de paires utilisées dépend du débit :
    
    - **100 Mb/s** (Fast Ethernet) : seulement **2 paires**, une pour l'**émission** et une pour la **réception**.
    - **1 Gb/s et plus** : les **4 paires** sont utilisées, dans les deux sens.

Les débits indiqués ci-dessus sont ceux des catégories de base. En pratique, la cat 5e atteint déjà 1 Gb/s, et la cat 6 peut atteindre 10 Gb/s sur de courtes distances (environ 55 m).

| Avantages | Inconvénients |
|---|---|
| Peu cher | Sensible aux perturbations |
| Facile à installer | Pas adapté aux longues distances : au-delà de **100 m**, le signal s'atténue |

### La fibre optique

Entre les bâtiments, on utilise donc de la **fibre optique** pour relier deux commutateurs.

- C'est un fil de verre souple, fin comme un cheveu.
- Elle transmet les données sous forme de **lumière** (impulsions lumineuses).
- Un lien optique nécessite **2 fils** : un pour l'**émission**, un pour la **réception**.

### Le Wi-Fi

En complément du réseau local et dans les lieux publics, on peut aussi utiliser un support de transmission **sans fil**.

Le **Wi-Fi** (norme **IEEE 802.11**) est une technologie de réseau qui transporte les données sous forme d'**ondes radio**, sur une fréquence de **2,4 GHz** ou **5 GHz**.

!!! note "Précision"
    Les versions récentes (Wi-Fi 6E et Wi-Fi 7) utilisent aussi la bande des **6 GHz**.

| Support | Signal transporté | Usage typique |
|---|---|---|
| Paires torsadées | Électrique | Câblage dans un bâtiment |
| Fibre optique | Lumineux | Liaison entre bâtiments, longues distances |
| Wi-Fi | Ondes radio (2,4, 5 ou 6 GHz) | Réseau sans fil, lieux publics |

---

## Relier les hôtes entre eux

Pour communiquer, les hôtes doivent être reliés entre eux par un équipement actif :

| Équipement | Remarque |
|---|---|
| Concentrateur (*hub*) | **Obsolète** : il renvoie les données à toutes ses prises, contrairement au commutateur qui les envoie uniquement au bon destinataire |
| Commutateur (*switch*) | Relie les hôtes d'un même réseau local |
| Routeur | Relie des réseaux entre eux |
| Point d'accès Wi-Fi | Relie les hôtes sans fil |
