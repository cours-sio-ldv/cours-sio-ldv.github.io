# Menaces et attaques contre les services en ligne

*Révisions de M. Humez*

## Ce qui peut arriver à un service en ligne

Cinq mots pour décrire un incident :

| Mot | Question à se poser |
|---|---|
| **Actif** | Qu'est-ce qui a de la valeur ? |
| **Vulnérabilité** | Quelles faiblesses existent, même sans attaquant ? |
| **Menace** | Qui est derrière, et pour quel motif ? |
| **Attaque** | Quelle action est menée ? |
| **Impact** | Quelles conséquences ? (voir DICP ci-dessous) |

!!! note "Les CVE"
    Les vulnérabilités logicielles connues sont recensées dans un catalogue public mondial : les **CVE**.

---

## Ce qu'une attaque abîme : DICP

Une attaque a un impact sur un ou plusieurs de ces quatre critères :

| Lettre | Critère | Ce qui se passe |
|---|---|---|
| **D** | Disponibilité | Le service n'est plus disponible. |
| **I** | Intégrité | Une donnée ou une page est modifiée sans autorisation. |
| **C** | Confidentialité | Une donnée est lue ou sort vers une personne non autorisée. |
| **P** | Preuve | On ne peut plus prouver qui a fait quoi, ou quelqu'un se fait passer pour quelqu'un d'autre. |

!!! tip "À retenir"
    Pour décrire un incident : **Actif, Vulnérabilité, Menace, Attaque, Impact**. L'impact se mesure avec **DICP**.

---

## Conséquences et obligations après l'attaque

### Violation de données personnelles

Incident de sécurité entraînant la destruction, la perte, l'altération et/ou la divulgation ou l'accès à des données personnelles.

### Trois obligations selon le risque

| Obligation | Quand | Délai |
|---|---|---|
| Inscrire au registre des violations | Toujours | Au fil de l'eau |
| Notifier la CNIL | Sauf si la violation ne présente aucun risque probable pour les personnes | 72 h après la prise de connaissance |
| Informer les personnes | Si le risque pour elles est élevé | Dans les meilleurs délais |

### Conserver les preuves

- Copier les journaux (logs) avant toute réparation et calculer leur empreinte.
- Capturer ce qui est visible en ligne : page, adresse, date et heure.
- Dater chaque action dans un journal de crise.
