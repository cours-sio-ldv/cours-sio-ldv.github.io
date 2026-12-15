# Le protocole FTP

**FTP** (*File Transfer Protocol*) est un protocole applicatif qui sert à **transférer des fichiers** entre un client et un serveur. Il s'appuie sur **TCP** et utilise le **port 21** côté serveur.

!!! tip "À retenir"
    - Le client s'**authentifie** avec les commandes `USER` et `PASS`.
    - Le client envoie des **commandes**, le serveur répond par un **code à 3 chiffres** suivi d'un message.
    - FTP envoie tout **en clair**, y compris le mot de passe.

---

## Fonctionnement

| Élément | Rôle |
|---|---|
| **Serveur FTP** | Héberge les fichiers (exemple : vsftpd) |
| **Client FTP** | Permet de se connecter et de transférer (exemple : FileZilla) |
| **Connexion de contrôle** | Sert à envoyer les commandes et recevoir les réponses (**port 21**) |
| **Connexion de données** | Sert à transférer les fichiers eux-mêmes |

!!! note "Deux connexions"
    FTP utilise **deux connexions** : une pour dialoguer (commandes), l'autre pour transférer les données. Quand le serveur accepte d'ouvrir la connexion de données, il l'annonce par un message du type `Accepted data connection`.

---

## Les commandes principales

| Commande | Rôle |
|---|---|
| `USER` | Envoie le **nom d'utilisateur** |
| `PASS` | Envoie le **mot de passe** |
| `PWD` | Affiche le **répertoire courant** : la localisation actuelle dans l'arborescence |
| `SYST` | Demande des informations sur le **système d'exploitation** du serveur |
| `RETR` | **Télécharge** (récupère) le fichier dont on donne le nom |
| `STOR` | **Envoie** un fichier vers le serveur |
| `LIST` | Liste le contenu d'un répertoire |
| `CWD` | Change de répertoire |
| `QUIT` | Ferme la session |

---

## Les réponses du serveur

Chaque réponse commence par un **code à 3 chiffres**. Le premier chiffre indique le type de réponse :

| Code | Signification | Exemples |
|---|---|---|
| **1xx** | Réponse préliminaire, l'action est en cours | `150` : ouverture de la connexion de données |
| **2xx** | **Succès** | `220` : serveur prêt, `230` : utilisateur connecté, `226` : transfert terminé |
| **3xx** | Informations complémentaires attendues | `331` : utilisateur accepté, mot de passe attendu |
| **4xx** | Échec **temporaire** | `425` : impossible d'ouvrir la connexion de données |
| **5xx** | Échec **définitif** | `530` : non connecté, `550` : fichier introuvable |

### Exemple de session

```text
Serveur : 220 Service prêt
Client  : USER eva
Serveur : 331 Nom d'utilisateur accepté, mot de passe requis
Client  : PASS ********
Serveur : 230 Utilisateur connecté
Client  : PWD
Serveur : 257 "/home/eva" est le répertoire courant
Client  : RETR rapport.txt
Serveur : 150 Accepted data connection
Serveur : 226 Transfert terminé
```

---

## Exercice corrigé

**Q1. Dire si la connexion a été correctement établie.**

Oui : la connexion a été établie. On le voit au message `Accepted data connection`, qui indique que le serveur a accepté la connexion de données.

**Q2. Dire, en justifiant, si la connexion a nécessité l'envoi d'un utilisateur et d'un mot de passe.**

Oui : elle le nécessite, grâce aux commandes `USER` et `PASS`. Dans cette capture, la connexion fonctionne bien.

**Q3. Expliquer le rôle des commandes `PWD`, `SYST` et `RETR`.**

| Commande | Rôle |
|---|---|
| `PWD` | Donne la **localisation actuelle** (la position dans l'arborescence) |
| `SYST` | Donne des informations sur le **système d'exploitation** utilisé par le serveur |
| `RETR` | **Télécharge** le fichier dont le nom est indiqué ensuite |

---

## Les limites de FTP

!!! warning "FTP n'est pas sécurisé"
    Le nom d'utilisateur, le mot de passe et les fichiers circulent **en clair** : n'importe qui qui écoute le réseau peut les lire. On préfère donc des variantes sécurisées :

    - **SFTP** : transfert de fichiers à travers une connexion **SSH** (port 22)
    - **FTPS** : FTP protégé par du **chiffrement TLS**
