# Client/serveur, services et ports

Sur Internet et dans les réseaux d'entreprise, des milliers de machines fournissent des **services** (pages web, messagerie, transfert de fichiers...) à d'autres machines. Ce fonctionnement s'appelle le modèle **client/serveur**.

!!! tip "À retenir"
    Un **serveur** fournit un service, un **client** le demande. Pour que les deux se comprennent, ils utilisent un **protocole**, et pour identifier le service visé sur une machine, on utilise un **numéro de port**.

---

## Le modèle client/serveur

| Notion | Définition |
|---|---|
| **Logiciel serveur** | Logiciel qui fonctionne sur un ordinateur appelé **serveur** et qui fournit des services à d'autres ordinateurs appelés **clients** |
| **Logiciel client** | Logiciel qui permet à un utilisateur de **demander et d'utiliser** les services fournis par un logiciel serveur |

!!! note "Serveur : logiciel ou machine ?"
    Le mot « serveur » désigne à la fois le **logiciel** qui rend le service et la **machine** sur laquelle il tourne. Une même machine peut héberger plusieurs logiciels serveurs.

### Fonctionnement d'un échange

1. Le client envoie une **requête** au serveur.
2. Le serveur traite la requête.
3. Le serveur envoie une **réponse** au client.

---

## Les protocoles

Un **protocole de communication** est un ensemble de **règles** qui permettent à deux machines de communiquer et de se comprendre.

| Type | Rôle | Exemples |
|---|---|---|
| **Protocole de bas niveau** | Transporter les données sur le réseau | TCP, UDP, IP |
| **Protocole de haut niveau** (applicatif) | Définir le dialogue pour une application utilisateur | HTTP, HTTPS, FTP, SMTP |

---

## Les principaux services

| Service | Serveur | Application cliente | Application serveur | Protocole | Port |
|---|---|---|---|---|---|
| Transfert d'une page HTML correspondant à une URL | Serveur web | Chrome, Safari, Firefox | Apache, Nginx, Lighttpd | HTTP / HTTPS | 80 / 443 |
| Envoi et réception de mails | Serveur de messagerie | Thunderbird, Outlook | Postfix | SMTP (envoi), POP3 / IMAP (réception) | 25 ou 587 / 110 / 143 |
| Transfert d'un fichier | Serveur FTP | FileZilla | vsftpd | FTP | 21 |
| Administration distante **sécurisée** d'un serveur | Serveur SSH | PuTTY, client SSH | OpenSSH | SSH | 22 |
| Administration distante **non sécurisée** | Serveur Telnet | PuTTY | Serveur Telnet | Telnet | 23 |
| Fourniture de l'adresse IP correspondant à un nom de domaine | Serveur DNS | Résolveur (client DNS) | Bind | DNS | 53 |
| Attribution d'une configuration réseau | Serveur DHCP | Processus client DHCP | DHCPD | DHCP | 67 (serveur) / 68 (client) |

!!! note "Pourquoi SSH plutôt que Telnet ?"
    Avec Telnet, tout ce qui circule (identifiant et mot de passe compris) passe **en clair** sur le réseau. SSH **chiffre** les échanges.

!!! note "WordPress est-il un serveur web ?"
    Non : WordPress est un **CMS** (système de gestion de contenu) qui fonctionne **au-dessus** d'un serveur web comme Apache ou Nginx.

---

## Plusieurs services sur un même serveur

Une même machine (une seule adresse IP) peut héberger **plusieurs services**. Pour les distinguer, chaque service écoute sur un **numéro de port** différent.

| Service | Port |
|---|---|
| FTP | 21 |
| SSH | 22 |
| HTTP | 80 |
| HTTPS | 443 |

!!! tip "À retenir"
    Le serveur **écoute** sur un numéro de port bien défini. Ce numéro permet d'**identifier le service**.

### Port serveur et port client

| | Port du serveur | Port du client |
|---|---|---|
| **Valeur** | **Fixe** (celui du service) | **Aléatoire** |
| **Exemple** | 80 (HTTP) | 49200 |

1. Le client envoie sa requête sur le port du service (par exemple 80).
2. Il génère pour lui-même un numéro de port **aléatoire**, sur lequel le serveur pourra lui répondre.
3. Le serveur envoie sa réponse sur le port aléatoire défini par le client.

### Les numéros de port

Un numéro de port est codé sur **2 octets** (16 bits), ce qui donne **65 536 valeurs** (de 0 à 65 535).

| Plage | Nom | Usage |
|---|---|---|
| 0 à 1023 | Ports **bien connus** | Services standards (HTTP, FTP, SSH...) |
| 1024 à 49151 | Ports **enregistrés** | Applications particulières |
| 49152 à 65535 | Ports **dynamiques** | Ports aléatoires attribués aux clients |

!!! note "Précision"
    Beaucoup de systèmes choisissent leur port client dans une plage plus large (par exemple à partir de 32768), mais ces ports restent attribués dynamiquement.

---

## Le socket

La **combinaison d'une adresse IP et d'un numéro de port** s'appelle un **socket**. Il identifie **pleinement** le service concerné sur une machine donnée.

```text
192.168.1.2:80      →   le service web de la machine 192.168.1.2
192.168.1.1:49200   →   l'application cliente de la machine 192.168.1.1
```

!!! warning "Attention"
    Une adresse IP seule désigne une **machine**. Il faut y ajouter le **port** pour désigner un **service** précis.
