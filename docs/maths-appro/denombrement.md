# Le dénombrement

**Dénombrer**, c'est **compter** sans tout énumérer : « combien de mots de passe de 4 chiffres existe-t-il ? », « combien d'équipes de 3 peut-on former dans une classe de 30 ? », « combien de façons de classer 5 candidats ? ». En informatique, on s'en sert pour évaluer la **sécurité d'un mot de passe** (le nombre de combinaisons possibles à tester), la **complexité d'un algorithme**, ou pour calculer des probabilités.

!!! tip "L'idée à retenir pour tout le chapitre"
    Pour compter, on se pose **toujours les mêmes questions** :
    1. **L'ordre compte-t-il ?** (ABC est-il différent de CBA ?)
    2. **Peut-on répéter un élément ?** (tirage avec ou sans remise)
    3. **Le choix se fait-il en plusieurs étapes enchaînées (ET) ou en plusieurs cas séparés (OU) ?**

    Les réponses indiquent **la bonne formule**.

## Plan du cours

| Partie | Contenu | Exercices liés |
|---|---|---|
| 1 | Tableaux, arbres et diagrammes de Venn | Exercices 1, 2 et 3 |
| 2 | Le factoriel `n!` | Exercice 4 |
| 3 | Les quatre situations : application, arrangement, permutation, combinaison | Exercice 4 |
| 4 | Les cas composés : ET (on multiplie), OU (on additionne) | Exercice 4 |
| 5 | Le dénombrement en programmation | (dans le cours) |

---

## 1. Tableaux, arbres et diagrammes de Venn

Pour les cas les plus simples, on peut **dessiner la situation** et compter directement. Il y a trois outils.

### Le tableau à double entrée

**Exemple 1.** Dans une population de 100 personnes, il y a 55 femmes et 45 hommes. 40 % des femmes et 60 % des hommes sont étudiants, et les autres sont salariés. On souhaite subventionner les étudiants dans le cadre d'une politique d'éducation. Combien de personnes faut-il prévoir ?

On calcule les cases une par une :

- Hommes étudiants : 60 % de 45 = **27**. Hommes salariés : 45 − 27 = **18**.
- Femmes étudiantes : 40 % de 55 = **22**. Femmes salariées : 55 − 22 = **33**.

| | Hommes | Femmes | Total |
|---|---|---|---|
| **Étudiants** | 27 | 22 | **49** |
| **Salariés** | 18 | 33 | 51 |
| **Total** | 45 | 55 | 100 |

Il faut prévoir des subventions pour **49 personnes**.

!!! tip "Astuce"
    Dans un tableau, **chaque total vaut la somme de sa ligne ou de sa colonne**. Cela permet de **retrouver une case manquante** par soustraction et de **vérifier** ses calculs.

### L'arbre

Un arbre énumère **tous les cas** d'une expérience qui se déroule **en plusieurs étapes**. Chaque chemin de la racine à une extrémité est **un cas possible**.

**Exemple 2.** Pour une embauche, il est nécessaire d'envoyer un **CV**, une **lettre de motivation** et de passer un **entretien**. À chaque étape, le DRH décide au hasard de continuer ou pas le recrutement.

```text
CV ── Non                                   (refusé dès le CV)
  └─ Oui ── Lettre ── Non                   (refusé après la lettre)
              └─ Oui ── Entretien ── Non    (refusé après l'entretien)
                          └─ Oui            (embauché !)
```

Cet arbre montre qu'il y a **4 issues possibles**, dont **une seule** correspond à une embauche.

!!! warning "Une issue sur quatre ne veut pas dire une chance sur quatre"
    Ces 4 issues **ne sont pas équiprobables**. Si à chaque étape le DRH décide « oui » ou « non » avec une chance sur deux, le chemin « embauché » demande **trois « oui » de suite** : `1/2 × 1/2 × 1/2 = 1/8`, et non `1/4`. Compter les issues ne donne une probabilité que si **toutes ont la même chance**. Pour la probabilité, on utilise l'arbre pondéré du chapitre [probabilités conditionnelles](probabilites-conditionnelles.md).

### Le diagramme de Venn

On représente chaque ensemble par une **zone**. Les éléments qui appartiennent à **deux ensembles** sont dans la **zone commune** (l'intersection).

**Exemple 3.** Dans un quartier, nous sommes **50** personnes. 35 personnes aiment les **SUV**, 30 sont pour le **diesel** et 20 aiment les **SUV diesel**. On peut proposer un véhicule essence qui n'est pas un SUV à combien de personnes ?

On remplit le diagramme **en commençant par l'intersection** :

```text
        ┌──────── SUV (35) ────────┐
        │   SUV seulement          │
        │   35 − 20 = 15     ┌─────┼──── Diesel (30) ────┐
        │                    │ SUV │                     │
        │                    │diesel│  Diesel seulement  │
        │                    │ = 20 │  30 − 20 = 10      │
        └────────────────────┼─────┘                     │
                             └───────────────────────────┘

        En dehors des deux : 50 − (15 + 20 + 10) = 5
```

- Les deux à la fois : **20**.
- SUV seulement : 35 − 20 = **15**. Diesel seulement : 30 − 20 = **10**.
- Ni l'un ni l'autre : 50 − (15 + 20 + 10) = **5**.

On peut proposer un véhicule essence qui n'est pas un SUV à **5 personnes**.

!!! note "La formule derrière le diagramme"
    `|A ∪ B| = |A| + |B| − |A ∩ B|` : on **retire l'intersection** pour ne pas la compter deux fois. Ici : 35 + 30 − 20 = 45 personnes aiment au moins l'un des deux, donc 50 − 45 = 5 n'aiment ni l'un ni l'autre.

**À toi de t'entraîner :** exercices 1, 2 et 3.

---

## 2. Le factoriel

Pour les méthodes générales, on a besoin du **factoriel**.

```text
n! = n × (n − 1) × (n − 2) × ... × 3 × 2 × 1
```

Cela se lit « **factorielle `n`** » (ou « `n` factoriel »).

| `n` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 10 |
|---|---|---|---|---|---|---|---|---|
| `n!` | 1 | 1 | 2 | 6 | 24 | 120 | 720 | 3 628 800 |

On convient que **`0! = 1`**. Le factoriel **grandit extrêmement vite** : 20! dépasse déjà 2 milliards de milliards.

---

## 3. Les quatre situations de base

On **choisit `p` éléments parmi `n`**. Tout dépend de deux questions : **l'ordre compte-t-il ?** et **peut-on répéter un élément (avec remise) ?**

| | **Avec remise** (un élément peut être repris) | **Sans remise** (chaque élément au plus une fois) |
|---|---|---|
| **Ordonné** (l'ordre compte, les places sont différenciées) | **Application** : `nᵖ` | **Arrangement** : `Aₙᵖ = n! / (n − p)!` ; si `p = n` : **permutation** `n!` |
| **Désordonné** (seul le groupe compte) | (hors programme) | **Combinaison** : `C(n, p) = n! / (p! (n − p)!)` |

### Comment choisir la bonne formule

!!! tip "Les deux questions à se poser"
    1. **« Si j'échange deux éléments, est-ce que ça change le résultat ? »**
       - **Oui** (un classement, un code, un podium, des rôles différents) : on est en **ordonné**.
       - **Non** (un comité, une main de cartes, un groupe) : on est en **désordonné**.
    2. **« Un même élément peut-il être choisi plusieurs fois ? »**
       - **Oui** (un code PIN, un mot, un tirage où on remet) : **avec remise**, on utilise `nᵖ`.
       - **Non** (on choisit des personnes différentes) : **sans remise**.

### Les quatre formules expliquées

**1. L'application : `nᵖ` (ordonné, avec remise).** À chaque position, on a **`n` choix**, quelle que soit la position, donc `n × n × ... × n` (`p` fois). **Exemple :** un code de 4 chiffres : `10⁴ = 10 000` possibilités.

**2. L'arrangement : `Aₙᵖ = n × (n − 1) × ... × (n − p + 1)` (ordonné, sans remise).** Pour la première place, `n` choix ; pour la deuxième, `n − 1` (on a déjà pris quelqu'un) ; etc., sur `p` places. **Exemple :** un podium de 3 coureurs parmi 10 : `10 × 9 × 8 = 720`.

On retrouve la formule avec factoriel : `A₁₀³ = 10! / 7! = 10 × 9 × 8 = 720`.

**3. La permutation : `n!` (ordonné, sans remise, tous les éléments).** C'est un arrangement où l'on place **tous** les éléments (`p = n`). **Exemple :** ranger 4 livres sur une étagère : `4! = 24` façons.

**4. La combinaison : `C(n, p) = n! / (p! (n − p)!)` (désordonné, sans remise).** On commence par compter les arrangements, puis on **divise par `p!`** car **chaque groupe de `p` éléments a été compté `p!` fois** (dans tous les ordres possibles). **Exemple :** un comité de 3 personnes parmi 10 : `C(10, 3) = 720 / 6 = 120`.

!!! note "Notation"
    La combinaison `C(n, p)` se note aussi avec une parenthèse verticale, `(n p)`, et se lit « **p parmi n** » (on la trouve sous la touche `nCr` de la calculatrice). L'arrangement se note `Aₙᵖ` (touche `nPr`).

### Exemple du cours : un groupe de 12 élèves

On choisit 4 élèves parmi 12 pour :

| Situation | Analyse | Calcul | Résultat |
|---|---|---|---|
| **Porter 2 tables** (pas de remise, pas de rôles) | pas d'ordre, sans remise → **combinaison** | `C(12, 4)` | **495** |
| **Faire le classement en maths** (pas de remise, mais ordre) | ordre, sans remise → **arrangement** | `A₁₂⁴ = 12 × 11 × 10 × 9` | **11 880** |
| **Choisir le 1ᵉʳ dans 4 matières** (avec remise, rôle) | ordre, avec remise → **application** | `12⁴` | **20 736** |

!!! warning "Combinaison = arrangement ÷ p!"
    Le **même** groupe de 4 élèves donne 1 combinaison mais **24 arrangements** (4! = 24 ordres possibles). On vérifie : `11 880 / 24 = 495` ✓. Une combinaison est **toujours plus petite** (ou égale) qu'un arrangement.

---

## 4. Les cas composés : ET et OU

Souvent, un problème combine **plusieurs choix**. On les relie avec deux règles.

| Mot-clé | Situation | Règle |
|---|---|---|
| **ET** (étapes **enchaînées**) | On fait un choix, **puis** un autre | On **multiplie** les nombres de possibilités |
| **OU** (cas **juxtaposés**, qui s'excluent) | Soit un cas, **soit** un autre | On **additionne** les nombres de possibilités |

**Exemple (ET) :** un menu = un plat **ET** un dessert. Avec 3 plats et 4 desserts : `3 × 4 = 12` menus.

**Exemple (OU) :** pour aller d'une ville à une autre, on prend le train (3 horaires) **OU** le bus (5 horaires) : `3 + 5 = 8` possibilités.

**Exemple (les deux) :** un élève choisit un pensionnaire, un externe **ET** un demi-pensionnaire. Avec 7, 9 et 3 élèves de chaque catégorie : `7 × 9 × 3 = 189` trios.

!!! tip "La stratégie quand c'est compliqué"
    Découpe le problème en **étapes successives** (ET), calcule le nombre de choix **à chaque étape** avec la bonne formule, puis **multiplie**. Si le problème se sépare en **cas différents**, traite chaque cas à part (OU) et additionne.

**À toi de t'entraîner :** exercice 4.

---

## 5. Le dénombrement en programmation

```python
import math
import itertools

print(math.factorial(5))     # 120    (5!)
print(math.perm(10, 3))      # 720    arrangement A(10, 3)
print(math.comb(10, 3))      # 120    combinaison C(10, 3)
print(26 ** 3)               # 17576  application : mots de 3 lettres avec répétition

# On peut aussi énumérer (pour de petits cas) :
print(len(list(itertools.product("PF", repeat=3))))     # 8   (3 lancers de pièce)
print(len(list(itertools.permutations("ABC", 2))))      # 6   (arrangements)
print(len(list(itertools.combinations("ABCD", 2))))     # 6   (combinaisons)
```

!!! note "Le lien avec la sécurité"
    Un mot de passe de 8 caractères parmi 94 (lettres, chiffres, symboles) a `94⁸ ≈ 6 × 10¹⁵` possibilités. Chaque caractère de plus **multiplie** ce nombre par 94 : c'est pourquoi la **longueur** compte plus que la complexité.

---

# Exercices

!!! note "Comment utiliser les exercices"
    Chaque exercice indique le **cours associé**. Pour chaque question, pose-toi les questions de la partie 3 (**ordre ? remise ?**) avant de calculer.

## Exercice 1 : trois lancers d'une pièce

**Cours associé : partie 1 (arbre).**

On jette en l'air une pièce de monnaie trois fois de suite. Si on obtient successivement face, pile et pile, l'événement élémentaire sera noté FPP.

1. À l'aide d'un arbre, donner tous les événements possibles.
2. Calculer le nombre de triplets ayant Pile 2 fois de suite exactement.
3. Calculer le nombre de triplets ayant Pile au moins 2 fois.

!!! success "Corrigé"
    **1. L'arbre.** À chaque lancer, 2 issues (P ou F) : on obtient `2 × 2 × 2 = 8` triplets.

    ```text
    1er lancer      2e lancer      3e lancer      Triplet
                                 ┌─ P ─ PPP
                      ┌─ P ──────┤
                      │          └─ F ─ PPF
              ┌─ P ───┤
              │       │          ┌─ P ─ PFP
              │       └─ F ──────┤
              │                  └─ F ─ PFF
    départ ───┤
              │                  ┌─ P ─ FPP
              │       ┌─ P ──────┤
              │       │          └─ F ─ FPF
              └─ F ───┤
                      │          ┌─ P ─ FFP
                      └─ F ──────┤
                                 └─ F ─ FFF
    ```

    Les 8 événements possibles : **PPP, PPF, PFP, PFF, FPP, FPF, FFP, FFF**.

    **2. Pile 2 fois de suite exactement.** Il faut deux « P » **consécutifs** et pas trois : **PPF** et **FPP**. (PPP a trois piles de suite ; PFP a deux piles mais non consécutifs.) Il y a **2 triplets**.

    **3. Pile au moins 2 fois.** On cherche les triplets avec 2 ou 3 piles : **PPP, PPF, PFP, FPP**. Il y a **4 triplets**.

## Exercice 2 : les défauts des montres

**Cours associé : partie 1 (diagramme de Venn).**

Une usine d'horlogerie fabrique des montres en grande série. Une montre peut être défectueuse à cause de deux défauts notés `a` et `b`. Dans un lot de 500 montres, on a constaté que 4 % des montres présentent au moins le défaut `a`, 10 % au moins le défaut `b` et 2 % les deux défauts. À l'aide d'un diagramme, déterminer, dans le lot de 500 montres précédent, le nombre de montres : 1. présentant uniquement le défaut `a` ; 2. présentant uniquement le défaut `b` ; 3. ne présentant aucun défaut.

!!! success "Corrigé"
    On convertit d'abord les pourcentages en nombres de montres sur 500 :

    - au moins le défaut `a` : 4 % × 500 = **20**
    - au moins le défaut `b` : 10 % × 500 = **50**
    - les deux défauts : 2 % × 500 = **10**

    On remplit le diagramme de Venn **en commençant par l'intersection** :

    ```text
        ┌──────── défaut a (20) ────────┐
        │   a seul                ┌─────┼──── défaut b (50) ────┐
        │   20 − 10 = 10          │  a  │                       │
        │                         │ et b│   b seul              │
        │                         │ =10 │   50 − 10 = 40        │
        └─────────────────────────┼─────┘                       │
                                  └─────────────────────────────┘

        Aucun défaut : 500 − (10 + 10 + 40) = 440
    ```

    1. **Uniquement le défaut `a`** : 20 − 10 = **10 montres**.
    2. **Uniquement le défaut `b`** : 50 − 10 = **40 montres**.
    3. **Aucun défaut** : 500 − (10 + 10 + 40) = **440 montres**.

    Vérification : 10 + 40 + 10 + 440 = 500 ✓.

## Exercice 3 : les étudiants musiciens

**Cours associé : partie 1 (tableau à double entrée).**

D'après une enquête réalisée auprès de cent étudiants de plusieurs sections de techniciens supérieurs, 25 % des filles savent jouer d'un instrument de musique et 50 % des garçons savent jouer d'un instrument de musique. 48 % de ces étudiants sont des filles. À l'aide d'un tableau, déterminer les effectifs des catégories suivantes : a) c'est une fille ; b) c'est une fille musicienne ; c) ce n'est pas une fille musicienne ; d) c'est une fille ou un musicien.

!!! success "Corrigé"
    **Construction du tableau.**

    - 48 % de 100 = **48 filles**, donc 100 − 48 = **52 garçons**.
    - Filles musiciennes : 25 % de 48 = **12**. Filles non musiciennes : 48 − 12 = **36**.
    - Garçons musiciens : 50 % de 52 = **26**. Garçons non musiciens : 52 − 26 = **26**.

    | | Filles | Garçons | Total |
    |---|---|---|---|
    | **Musiciens** | 12 | 26 | 38 |
    | **Non musiciens** | 36 | 26 | 62 |
    | **Total** | 48 | 52 | 100 |

    **a) C'est une fille** : **48**.

    **b) C'est une fille musicienne** : **12**.

    **c) Ce n'est pas une fille musicienne** : tous les autres, 100 − 12 = **88**.

    **d) C'est une fille ou un musicien** : on additionne les filles (48) et les musiciens (38), en retirant les filles musiciennes (12), comptées deux fois : `48 + 38 − 12 =` **74**.

    (Vérification : filles non musiciennes 36 + tous les musiciens 38 = 74 ✓.)

## Exercice 4 : les 13 problèmes de dénombrement

**Cours associé : parties 2, 3 et 4 (application, arrangement, permutation, combinaison, ET et OU).**

1. Combien de mots de 3 lettres peut-on former avec un alphabet de 26 lettres ?
2. On attribue le premier prix pour chacune des 9 matières enseignées dans une section. La classe est constituée de 12 élèves. Combien de palmarès différents peut-on faire ?
3. Combien y a-t-il de tiercés possibles dans l'ordre avec 21 chevaux ?
4. On organise une élection pour désigner un président, un trésorier et un secrétaire parmi 12 personnes. Combien peut-on former de bureaux différents ?
5. Combien de plans de classe différents peut-on faire avec 18 élèves dans une classe de 22 places ?
6. Combien de classements de 4 places peut-on faire dans une course de 4 coureurs ?
7. Combien y a-t-il de tiercés possibles dans le désordre avec 21 chevaux ?
8. Un élève range trois livres dans un cartable ayant trois places. De combien de façons différentes peut-on les ranger ?
9. De combien de façons différentes peut-on ranger 4 pions jaunes sur un damier de 42 cases ?
10. On organise une élection dans une classe comprenant 7 pensionnaires, 9 externes et 3 demi-pensionnaires. Il faut désigner un pensionnaire, un externe et un demi-pensionnaire. Combien de trios différents peut-on former ?
11. Pour sélectionner un disque dans un juke-box, on indique une voyelle (a ; e ; i ; o ; u ; y), puis un chiffre pair (2 ; 4 ; 6 ; 8) puis un chiffre impair (1 ; 3 ; 5 ; 7 ; 9). Quel est le nombre maximum de disques possibles ?
12. En disposant d'un alphabet de 9 lettres, combien peut-on former de mots d'au plus 5 lettres ?
13. Une classe de 20 élèves (9 garçons et 11 filles) organise une pièce de théâtre. On désigne d'abord un jeune premier, son valet, une ingénue et une duègne. De combien de façons différentes peut-on distribuer ces rôles ? Puis on désigne un(e) metteur en scène et un(e) accessoiriste. De combien de façons différentes peut-on former la troupe d'acteurs et de techniciens ? Enfin on désigne une claque de 3 membres pour assurer le succès. De combien de façons différentes peut-on choisir les 9 membres de la troupe ?

!!! success "Corrigé"
    Pour chaque question, on indique **l'analyse** (ordre ? remise ?) puis le **calcul**.

    **1. Mots de 3 lettres, alphabet de 26.** L'ordre compte (« abc » ≠ « cba ») et une lettre peut se répéter (« aab ») : **application** `26³ =` **17 576**.

    **2. Palmarès : 9 matières, 12 élèves.** À chaque matière, on choisit **un élève** parmi 12, et un élève peut gagner plusieurs prix : ordre (les matières sont différentes), **avec remise** : **application** `12⁹ =` **5 159 780 352**.

    **3. Tiercés dans l'ordre, 21 chevaux.** On choisit 3 chevaux **dans l'ordre**, sans remise : **arrangement** `A₂₁³ = 21 × 20 × 19 =` **7 980**.

    **4. Bureaux (président, trésorier, secrétaire) parmi 12.** Les postes sont **différents** (l'ordre compte), sans remise : **arrangement** `A₁₂³ = 12 × 11 × 10 =` **1 320**.

    **5. Plans de classe : 18 élèves, 22 places.** On place chaque élève sur une place **différente**, l'ordre compte (qui est où) : **arrangement** `A₂₂¹⁸ = 22! / 4! =` **46 833 363 657 400 320 000** (environ 4,7 × 10¹⁹).

    **6. Classements de 4 places, 4 coureurs.** On ordonne **tous** les coureurs : **permutation** `4! = 4 × 3 × 2 × 1 =` **24**.

    **7. Tiercés dans le désordre, 21 chevaux.** On choisit 3 chevaux **sans tenir compte de l'ordre** : **combinaison** `C(21, 3) = 21 × 20 × 19 / (3 × 2 × 1) = 7 980 / 6 =` **1 330**. (On retrouve le lien : 7 980 arrangements ÷ 3! = 1 330 combinaisons.)

    **8. Trois livres dans un cartable à trois places.** On ordonne **tous** les livres : **permutation** `3! =` **6**.

    **9. 4 pions jaunes sur un damier de 42 cases.** Les pions sont **identiques** (tous jaunes) : seul compte **l'ensemble des cases** occupées, et une case ne peut contenir qu'un pion : **combinaison** `C(42, 4) = 42 × 41 × 40 × 39 / 24 =` **111 930**.

    **10. Un pensionnaire ET un externe ET un demi-pensionnaire.** Choix **enchaînés** (ET) : on **multiplie** : `7 × 9 × 3 =` **189 trios**.

    **11. Le juke-box.** Une voyelle (6 choix) ET un chiffre pair (4 choix) ET un chiffre impair (5 choix) : `6 × 4 × 5 =` **120 disques**.

    **12. Mots d'au plus 5 lettres, alphabet de 9.** Un mot a **1, 2, 3, 4 ou 5 lettres** (cas séparés, OU : on **additionne**), et dans chaque cas on a une application `9ᵏ` (répétitions autorisées) :

    ```text
    9¹ + 9² + 9³ + 9⁴ + 9⁵ = 9 + 81 + 729 + 6 561 + 59 049 = 66 429
    ```

    Il y a **66 429 mots** possibles.

    **13. La pièce de théâtre.** On suppose que le jeune premier et son valet sont des **garçons**, l'ingénue et la duègne des **filles**, et que les rôles sont tous différents (l'ordre compte).

    - **Les rôles.** Jeune premier ET valet parmi 9 garçons : `A₉² = 9 × 8 = 72`. Ingénue ET duègne parmi 11 filles : `A₁₁² = 11 × 10 = 110`. Au total : `72 × 110 =` **7 920 distributions**.
    - **La troupe d'acteurs et de techniciens.** Il reste 20 − 4 = 16 élèves. On désigne un metteur en scène ET un accessoiriste (deux postes différents) : `A₁₆² = 16 × 15 = 240`. Troupe d'acteurs et de techniciens : `7 920 × 240 =` **1 900 800**.
    - **La claque.** Il reste 16 − 2 = 14 élèves, on en choisit 3 **sans ordre** (une claque est un groupe) : `C(14, 3) = 364`. Au total, pour la troupe de 9 membres : `1 900 800 × 364 =` **691 891 200**.

    !!! warning "À propos de l'énoncé"
        Sur la photo, la fin de l'énoncé est coupée et la répartition par sexe des rôles n'est pas écrite. J'ai pris l'hypothèse la plus naturelle (jeune premier et valet = garçons, ingénue et duègne = filles). Si ton professeur n'impose pas cette contrainte, les nombres changent : refais le calcul avec les mêmes **règles** (arrangement pour des postes différents, combinaison pour un groupe sans rôles, ET = on multiplie).

---

# Aide-mémoire

## Quelle formule choisir ?

| Situation | Formule | Exemple |
|---|---|---|
| Ordre **oui**, remise **oui** | `nᵖ` | code PIN, mots, palmarès |
| Ordre **oui**, remise **non** | `Aₙᵖ = n! / (n − p)!` | podium, bureau, tiercé dans l'ordre |
| Ordre **oui**, tous les éléments | `n!` | classer, ranger |
| Ordre **non**, remise **non** | `C(n, p) = n! / (p! (n − p)!)` | comité, tiercé dans le désordre, main de cartes |
| Étapes enchaînées (**ET**) | **multiplier** | menu = plat ET dessert |
| Cas séparés (**OU**) | **additionner** | train OU bus |

## Les calculs à savoir faire à la main

- `n! = n × (n − 1) × ... × 1` et `0! = 1`
- `Aₙᵖ` : `p` facteurs qui **descendent** à partir de `n` (`A₂₁³ = 21 × 20 × 19`)
- `C(n, p) = Aₙᵖ / p!`
- `|A ∪ B| = |A| + |B| − |A ∩ B|`

## Erreurs fréquentes

- **Confondre arrangement et combinaison** : demande-toi « est-ce que l'ordre change le résultat ? ».
- **Oublier la remise** : un code ou un mot permet de répéter une lettre, un podium non.
- **Additionner au lieu de multiplier** pour des choix enchaînés.
- **Compter deux fois l'intersection** dans une réunion de deux ensembles.
- **Remplir un diagramme de Venn par l'extérieur** : on commence par **l'intersection**.
- **Confondre « nombre d'issues » et « probabilité »** : les issues d'un arbre n'ont pas toujours la même chance.
