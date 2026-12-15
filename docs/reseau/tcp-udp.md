# Les protocoles TCP et UDP

TCP et UDP sont les deux principaux protocoles de la **couche transport**. Ils transportent les données des applications entre les hôtes, mais de deux façons très différentes.

!!! tip "À retenir"
    - **TCP** = lettre **recommandée avec accusé de réception** : fiable, mais plus lent.
    - **UDP** = lettre **ordinaire** : rapide, mais sans garantie de livraison.
    - **IP** = l'**adresse postale** sur l'enveloppe, TCP et UDP = le **mode d'envoi**.

---

## Le rôle de la couche transport

| Mission | Explication |
|---|---|
| **Segmenter** | Découper les données de l'application en petits morceaux : les **segments** |
| **Identifier les applications** | Grâce aux **numéros de port** (voir `client-serveur-et-ports.md`) |
| **Gérer plusieurs conversations** | Un hôte peut faire dialoguer plusieurs applications en même temps (web, mail, visioconférence...) |
| **Contrôler la livraison** | De façon fiable (TCP) ou au mieux (UDP) |

---

## Le protocole TCP

**TCP** (*Transmission Control Protocol*) est utilisé quand la communication **ne peut pas perdre de données**. On ne peut pas imaginer une page web où il manquerait une lettre de temps en temps.

Exemples d'applications qui utilisent TCP : HTTP, FTP, SMTP.

### Fonctionnement

- TCP **découpe** le message en segments, **numérotés en séquence**.
- Les paquets n'empruntent **pas forcément le même chemin** et n'arrivent pas forcément dans le bon ordre. Grâce à la **numérotation**, le destinataire **réassemble** les données dans le bon ordre, comme un puzzle.
- Le destinataire envoie des **accusés de réception** (ACK).
- Si un segment est **perdu** ou **corrompu**, il n'y a pas d'accusé de réception : l'expéditeur **retransmet**.

!!! note "La détection des erreurs"
    Un segment corrompu est repéré grâce à la **somme de contrôle** (*checksum*) présente dans l'en-tête TCP.

### La fenêtre

Les accusés de réception ne sont pas envoyés après chaque segment, mais **tous les n segments**. La **fenêtre** correspond au nombre d'octets que le récepteur accepte de recevoir **sans accusé de réception**.

- Elle est **négociée** avec le client.
- Elle peut **varier** d'une communication à l'autre, et même pendant un transfert (par exemple s'il y a beaucoup d'erreurs).
- Plus la fenêtre est petite, moins il y a de segments à renvoyer en cas d'erreur.

!!! note "Précision"
    Le cours indique que TCP renvoie **tous les segments depuis le dernier accusé de réception**. Les implémentations modernes savent souvent ne renvoyer que les segments réellement perdus (accusés « sélectifs »), mais le principe reste le même.

### Mode connecté : la poignée de main en trois temps

TCP fonctionne en **mode connecté** : avant d'échanger des données, le client et le serveur **établissent une connexion**. Les paquets ne sont transmis que si la connexion est établie.

| Étape | Qui envoie | Flags | Contenu |
|---|---|---|---|
| 1. **SYN** | Client → serveur | `SYN = 1` | Demande de connexion, numéro de séquence **X** |
| 2. **SYN, ACK** | Serveur → client | `SYN = 1`, `ACK = 1` | Numéro d'acquittement **X + 1**, numéro de séquence **Y** |
| 3. **ACK** | Client → serveur | `ACK = 1` | Numéro d'acquittement **Y + 1**, numéro de séquence **X + 1** |

```text
Client                          Serveur
  |  ---- SYN (seq = X) ---->      |
  |  <--- SYN, ACK (seq = Y,       |
  |         ack = X+1) -------     |
  |  ---- ACK (ack = Y+1) --->     |
  |                                |
  |  ===== échange de données =====|
  |                                |
  |  ---- FIN ------------->       |   fermeture « polie »
```

Une communication se termine **poliment** : chaque côté envoie un `FIN` pour fermer la connexion. En cas de rupture, TCP abandonne la remise et **prévient l'application**.

### Les flags (drapeaux)

Un **flag** est une valeur binaire (0 ou 1) qui informe sur l'état du segment. L'en-tête TCP en contient **6** :

| Flag | Signification |
|---|---|
| `URG` | Données urgentes |
| `ACK` | Le segment est un **accusé de réception** |
| `PSH` | Transmettre immédiatement les données à l'application |
| `RST` | Réinitialisation de la connexion |
| `SYN` | **Demande d'établissement** de connexion |
| `FIN` | **Fin** de connexion |

---

## Le protocole UDP

**UDP** (*User Datagram Protocol*) est un système d'acheminement **« au mieux »** :

- **pas de connexion** préalable (mode **non connecté**) ;
- **pas d'accusé de réception**, pas de retransmission ;
- **pas de reconstitution ordonnée** : les données sont utilisées dans l'ordre d'arrivée ;
- **pas de contrôle de flux**.

Si un problème se produit, c'est à l'**application** de le détecter et de le gérer.

### Pourquoi utiliser UDP ?

Les accusés de réception et les retransmissions **ralentissent** les échanges. Dans certains cas, ils sont inutiles voire gênants.

!!! note "Exemple : la webradio"
    Si un morceau du message est perdu, il n'est pas renvoyé : on entend une légère coupure. Avec TCP, la lecture serait **interrompue** le temps de recevoir les paquets renvoyés, et l'interruption se remarquerait davantage.

UDP est à privilégier pour : l'audio et la vidéo en continu, la voix sur IP (VoIP), et le **DNS** (requêtes courtes : une question, une réponse).

---

## TCP ou UDP : comparaison

| | **TCP** | **UDP** |
|---|---|---|
| Analogie | Lettre recommandée avec accusé de réception | Lettre ordinaire |
| Connexion préalable | Oui (poignée de main) | Non |
| Fiabilité | Fiable (ACK, retransmission) | Non fiable |
| Ordre des données | Reconstitué | Non garanti |
| Vitesse | Plus lent | Plus rapide |
| Taille de l'en-tête | **20 octets** minimum | **8 octets** |
| Exemples | HTTP, FTP, SMTP | DNS, VoIP, vidéo en continu |

---

## Les en-têtes

### En-tête TCP (20 octets minimum)

| Champ | Taille | Rôle |
|---|---|---|
| Port source | 16 bits | Port de l'application émettrice |
| Port destination | 16 bits | Port de l'application visée |
| Numéro de séquence | 32 bits | Numérote les segments |
| Numéro d'acquittement | 32 bits | Indique le prochain octet attendu |
| Longueur de l'en-tête | 4 bits | Taille de l'en-tête |
| Réservé | 6 bits | |
| Bits de contrôle (flags) | 6 bits | URG, ACK, PSH, RST, SYN, FIN |
| Fenêtre | 16 bits | Quantité de données acceptées sans accusé |
| Somme de contrôle | 16 bits | Détection des erreurs |
| Pointeur de données urgentes | 16 bits | |
| Options et remplissage | variable | |

### En-tête UDP (8 octets)

| Champ | Taille | Rôle |
|---|---|---|
| Port source | 16 bits | Port de l'application émettrice |
| Port destination | 16 bits | Port de l'application visée |
| Longueur | 16 bits | Longueur du segment : **en-tête + données** |
| Somme de contrôle | 16 bits | Détection des erreurs |

!!! tip "À retenir"
    L'en-tête TCP est bien plus gros que l'en-tête UDP (20 octets contre 8) car TCP doit gérer la **fiabilité**.

---

## Lire une analyse de trame

On retrouve ces informations dans un logiciel comme Wireshark.

### Exemple 1 : une trame FTP

Extrait d'une capture :

```text
Src Port: 49681, Dst Port: 21, Seq: 39, Ack: 273, Len: 20
Header Length: 20 bytes
Flags: 0x018 (PSH, ACK)
Window size value: 255   [Calculated window size: 65280]
File Transfer Protocol (FTP)
```

| Question | Réponse |
|---|---|
| Service applicatif | **FTP** (port destination 21) |
| Protocole de transport | **TCP** |
| Port ouvert sur le client | **49681** (port aléatoire) |
| Longueur de l'en-tête TCP | **20 octets** |
| Taille de la fenêtre | **255** (valeur brute), soit **65 280** octets (255 × 256) |
| Accusé de réception ? | **Oui** : le flag `ACK` est à 1 (flags `PSH, ACK`) |

### Exemple 2 : une trame DNS

```text
User Datagram Protocol, Src Port: 51530, Dst Port: 53
Length: 38
Domain Name System (query)
```

| Question | Réponse |
|---|---|
| Service applicatif | **DNS** (port 53), protocole de transport **UDP** |
| Pourquoi UDP ? | Les requêtes DNS sont **courtes** (une question, une réponse) : inutile d'ouvrir une connexion. Si la réponse n'arrive pas, le client **repose simplement la question**. |
| Port source du client | **51530** |
| Que signifie `Length: 38` ? | La taille du **segment UDP** : 8 octets d'en-tête + 30 octets de données |

### Exemple 3 : une trame SMTP

```text
Ethernet II, Src: RivetNet_d2:d4:13 (9c:b6:d0:d2:d4:13),
             Dst: Sagemcom_32:44:30 (68:15:90:32:44:30)
Internet Protocol, Src: 192.168.0.90, Dst: 80.12.242.10
TCP, Src Port: 55990, Dst Port: 587
Simple Mail Transfer Protocol: EHLO [192.168.0.90]
```

| Couche TCP/IP | Protocole |
|---|---|
| 4 - Application | SMTP |
| 3 - Transport | TCP |
| 2 - Internet | IP |
| 1 - Accès réseau | Ethernet |

**Objet de la communication :** le client commence un **envoi de mail** : la commande `EHLO` sert à se présenter au serveur de messagerie.

**Trame simplifiée de la requête :**

| @MAC destination | @MAC source | IP source | IP destination | Port source | Port dest. |
|---|---|---|---|---|---|
| `68:15:90:32:44:30` | `9c:b6:d0:d2:d4:13` | `192.168.0.90` | `80.12.242.10` | `55990` | `587` |

**Trame simplifiée de la réponse** (tout est inversé) :

| @MAC destination | @MAC source | IP source | IP destination | Port source | Port dest. |
|---|---|---|---|---|---|
| `9c:b6:d0:d2:d4:13` | `68:15:90:32:44:30` | `80.12.242.10` | `192.168.0.90` | `587` | `55990` |
