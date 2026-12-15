# Les modèles OSI et TCP/IP

Pour que deux machines communiquent, de nombreuses fonctions doivent intervenir : transporter les bits, adresser les machines, identifier les applications... On les range dans des **couches**. Chaque couche a un rôle précis et s'appuie sur la couche du dessous.

!!! tip "À retenir"
    - **OSI** : modèle de **référence** à **7 couches**.
    - **TCP/IP** : modèle **utilisé en pratique** (Internet), à **4 couches**.
    - Les données **descendent** les couches à l'émission (encapsulation) et **remontent** à la réception (désencapsulation).

---

## Pourquoi un modèle ouvert ?

Autrefois, chaque constructeur avait son propre réseau (SNA chez IBM, DNA chez Digital Equipment Corporation). Ces architectures **ne pouvaient pas communiquer** entre elles.

| Modèle | Origine | Particularité |
|---|---|---|
| **OSI** (*Open Systems Interconnection*) | **ISO**, années 70/80 | 7 couches, sert de cadre de référence pour concevoir des protocoles ouverts |
| **TCP/IP** (modèle Internet) | **DARPA** (département américain de la défense), réseau **ARPANET** | 4 couches, adopté très vite, base d'Internet |

Les spécifications des protocoles d'Internet sont définies par l'**IETF** (*Internet Engineering Task Force*), qui les publie dans des documents publics numérotés : les **RFC** (*Request For Comments*).

---

## Les limites du protocole IP

IP ne suffit pas pour assurer une bonne communication :

- il **ne garantit pas** que le paquet envoyé est bien reçu ;
- il n'identifie qu'un **hôte** : il n'identifie pas le **service** voulu sur cet hôte ;
- il ne se préoccupe pas du fonctionnement des services (comme le service web).

Il faut donc d'**autres protocoles** au-dessus (TCP, UDP, HTTP...) et en dessous (Ethernet).

---

## Le modèle TCP/IP (4 couches)

| Couche | Rôle | Unité de données | Protocoles |
|---|---|---|---|
| **4 - Application** | Construit les **données** et définit le format des requêtes et des réponses selon l'application | Données | HTTP, SMTP, POP, FTP, DNS, DHCP |
| **3 - Transport** | Découpe les données en **segments**, repère le service par le **numéro de port**, transporte de façon fiable ou non | Segment | TCP, UDP |
| **2 - Internet** | Repère l'hôte source et destination par les **adresses IP**, construit le **paquet**, **route** entre les réseaux | Paquet | IP, ICMP |
| **1 - Accès réseau** | Gère les **adresses physiques** (MAC), fabrique la **trame**, gère le média, achemine les **bits** | Trame | Ethernet, CSMA/CD, 100BaseT |

### Matériel associé

| Couche | Matériel |
|---|---|
| **1 - Accès réseau** | Carte réseau, câbles, commutateur (*switch*), point d'accès Wi-Fi |
| **2 - Internet** | Routeur |

---

## Le modèle OSI (7 couches)

| N° | Couche OSI | Correspondance TCP/IP |
|---|---|---|
| 7 | Application | **Application** |
| 6 | Présentation | **Application** |
| 5 | Session | **Application** |
| 4 | Transport | **Transport** |
| 3 | Réseau | **Internet** |
| 2 | Liaison de données | **Accès réseau** |
| 1 | Physique | **Accès réseau** |

!!! note "OSI contre TCP/IP"
    Contrairement à TCP/IP, le modèle OSI ne définit **aucun protocole particulier** : c'est une architecture de référence pour en concevoir. Les couches 5 à 7 d'OSI sont regroupées dans la couche Application de TCP/IP, et les couches 1 et 2 dans la couche Accès réseau.

---

## L'encapsulation

Quand les données descendent la pile de protocoles, **chaque couche ajoute un en-tête** devant les données reçues de la couche du dessus. C'est le mécanisme de la **poupée russe** : on parle d'**encapsulation**.

```text
Application   :                         [ Données ]
Transport     :                  [ TCP | Données ]               → segment
Internet      :           [ IP | TCP | Données ]                 → paquet
Accès réseau  : [ Ethernet | IP | TCP | Données ]               → trame
```

| Étape | Ce qui se passe |
|---|---|
| 1. Application | L'utilisateur saisit une URL, le navigateur passe l'ordre d'envoi à TCP |
| 2. Transport (TCP) | Découpe les données en **segments** et ajoute les **numéros de port** |
| 3. Internet (IP) | Encapsule les segments en **paquets**, ajoute les **adresses IP**, choisit le chemin |
| 4. Accès réseau (Ethernet) | Met le paquet en **trame**, ajoute les **adresses MAC**, envoie les bits sur le support |

### Exemple : un navigateur interroge un serveur web

Le client `192.168.1.1` demande `http://192.168.1.2/coucou.html`.

**Trame de la requête (client → serveur) :**

| @MAC destination | @MAC source | IP source | IP destination | Port source | Port dest. |
|---|---|---|---|---|---|
| `74:46:a0:9b:16:cb` | `74:46:a0:9c:54:1e` | `192.168.1.1` | `192.168.1.2` | `49200` | `80` |

**Trame de la réponse (serveur → client) :** on **inverse** source et destination.

| @MAC destination | @MAC source | IP source | IP destination | Port source | Port dest. |
|---|---|---|---|---|---|
| `74:46:a0:9c:54:1e` | `74:46:a0:9b:16:cb` | `192.168.1.2` | `192.168.1.1` | `80` | `49200` |

!!! tip "À retenir"
    Dans la réponse, tout est **inversé** : le port source devient le port destination (et inversement), de même pour les adresses IP et MAC.

### La désencapsulation

À la réception, le processus est **inverse** :

1. L'accès réseau récupère la trame, **supprime l'en-tête de trame** et remonte le paquet à IP.
2. IP **supprime l'en-tête IP** et remonte le segment à TCP.
3. TCP lit le **numéro de port**, **supprime l'en-tête TCP** et transmet les données à l'application serveur.
4. L'application (HTTP) récupère les **données**.

---

## Les identifiants de protocole

Certains champs des en-têtes indiquent **quel protocole est encapsulé** à l'intérieur. Cela permet au récepteur de savoir comment lire la suite.

| En-tête | Champ | Valeur | Protocole |
|---|---|---|---|
| Trame Ethernet | Ether Type | `0800` | IP |
| Trame Ethernet | Ether Type | `0806` | ARP |
| Paquet IP | Protocole | `1` | ICMP |
| Paquet IP | Protocole | `6` | TCP |
| Paquet IP | Protocole | `17` | UDP |
| Segment TCP | Port | `21` | FTP |
| Segment TCP | Port | `25` | SMTP |
| Segment TCP | Port | `80` | HTTP |

---

## Le protocole ARP

Pour envoyer une trame, il faut connaître l'**adresse MAC** du destinataire, alors qu'on ne connaît souvent que son **adresse IP**. Le protocole **ARP** (*Address Resolution Protocol*) fait la **liaison entre adresses IP et adresses MAC**.

1. L'hôte envoie une requête ARP **en broadcast** : « Qui a l'adresse IP `192.168.1.2` ? »
2. L'hôte concerné répond directement avec son **adresse MAC**.
3. La correspondance est gardée dans une **table ARP** (consultable avec `arp -a`).

!!! note "ARP et les couches"
    ARP n'utilise pas d'adresses IP dans son en-tête de trame : il est identifié directement par l'Ether Type `0806`. Il fait le lien entre la couche Internet (IP) et la couche Accès réseau (MAC).

---

## Autour de ces notions

| Notion | Définition |
|---|---|
| **MTU** (*Maximum Transmission Unit*) | Taille maximale des données qu'une trame peut transporter : **1500 octets** sur Ethernet |
| **Trame Ethernet maximale** | 1518 octets (1500 de données + en-tête + CRC) |

!!! warning "Précision par rapport au cours"
    Le cours parle d'un MTU de 1518 octets. En réalité, 1518 octets est la taille maximale de la **trame** entière. Le MTU Ethernet, qui ne compte que les **données**, est de **1500 octets**.
