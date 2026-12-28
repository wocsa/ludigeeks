---
layout: "default"
lang: "fr"
translation_key: "projects/secret_code/README.md"
permalink: "/fr/projects/secret_code/"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_commit: "973964c9a10223c84d7c90ad012acbe9d54bf512"
source_blob: "30b0c7c34acbdb2039c988a3ab86e8d1b3c08d77"
source_url: "https://wocsa.github.io/ludigeeks/projects/secret_code/"
title: "Code secret"
source_sha256: "d1688c253b01e0400ce04c73f0efe9a007fb6291a14b8a87150603e5c169cfee"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Fiche d'activité : Codes secrets

## 🎯 Objectifs
- Comprendre comment créer un **mot de passe robuste** difficile à dérober.
- Apprendre comment fonctionne le **chiffrement** pour protéger des informations.
- Découvrir comment un chiffrement peut être **cassé (déchiffrement)**.

---

## ⏳ Durée de l'activité
**1 heure 30 minutes**

## 👥 Nombre de participants
- **Minimum** : 2 participants disposant de 2 ordinateurs.  
- **Selon le nombre d'ordinateurs disponibles** (les participants peuvent travailler en binôme sur un même ordinateur).  

## 🏫 Âge recommandé
- Les participants doivent savoir **lire, écrire et compter** (environ **7 ans et plus**).

## 🖥️ Matériel nécessaire
- Un **ordinateur par participant**.
- La **fiche explicative** du programme Scratch **en cours de refonte au format open source***.
- Le logiciel **Scratch** (accessible en ligne : [éditeur Scratch du MIT](https://scratch.mit.edu/projects/editor/)).

---

## 🏗️ Déroulement de l'activité

### **1️⃣ Jeu : échange de messages secrets**
- **Scénario** : les participants échangent des **messages secrets sur papier** sans que l'animateur puisse les comprendre.
- **Exemple** : faire circuler des petits mots en classe sans que l'enseignant puisse les lire.
- Chaque participant reçoit un **disque de chiffrement de César**.
- Des binômes sont formés ; chaque duo **choisit un décalage** pour son alphabet.
- Les binômes **se séparent** et un participant rédige un **message chiffré** pour son partenaire.
  - ✅ *Critère de réussite :* le message doit être une **phrase complète**, correctement rédigée en français.
- Le destinataire **déchiffre le message** et vérifie avec l'expéditeur qu'il est exact.
- Les groupes **échangent ensuite leurs messages avec les autres binômes** et essaient de **déchiffrer** un message d'une autre équipe.

#### **🔍 Astuce de déchiffrement**
- Repérez la **lettre la plus utilisée** dans le message.
- La lettre la plus fréquente en français est le **« E » (17,26 % d'occurrences)**.
- En comparant **le E à la lettre la plus fréquente dans le message chiffré**, les participants peuvent déterminer la **valeur du décalage**.

#### **📊 Fréquence des lettres en français**
| **Lettre** | **Fréquence (%)** | **Lettre** | **Fréquence (%)** |
|-----------|----------------|-----------|----------------|
| A | 8,40 % | N | 7,13 % |
| B | 1,06 % | O | 5,26 % |
| C | 3,03 % | P | 3,01 % |
| D | 4,18 % | Q | 0,99 % |
| E | 17,26 % | R | 6,55 % |
| F | 1,12 % | S | 8,08 % |
| G | 1,27 % | T | 7,07 % |
| H | 0,92 % | U | 5,74 % |
| I | 7,34 % | V | 1,32 % |
| J | 0,31 % | W | 0,04 % |
| K | 0,05 % | X | 0,45 % |
| L | 6,01 % | Y | 0,30 % |
| M | 2,96 % | Z | 0,12 % |

**🔹 Point essentiel :**  
- Plus la phrase est longue, **plus il est facile d'analyser la fréquence des lettres**.
- Les mots courts **ne fournissent pas assez de données** pour un déchiffrement par analyse fréquentielle.

---

### **2️⃣ Fabrication : dissimuler un code secret dans des calculs**
- Chaque participant **choisit un nombre secret** (par exemple **8345**).
- Les participants créent des **opérations mathématiques** dont le résultat est **zéro** (en dissimulant le secret dans les calculs).
- Les participants **échangent leurs ordinateurs** et tentent de **deviner le nombre secret d'un autre participant**.
- Ils réfléchissent ensuite aux moyens de **mieux protéger leur code secret**.

---

### **3️⃣ Bilan : comprendre les risques de sécurité**
Après l'activité, l'animateur mène une discussion sur les **faiblesses de sécurité** :

#### **🔴 Problèmes identifiés**
1. **Rétro-ingénierie**  
   - Si un attaquant peut **inverser les opérations mathématiques**, il peut découvrir le nombre secret.
  
2. **Attaque par analyse fréquentielle**  
   - La **lettre la plus fréquente** dans le texte chiffré peut révéler le **décalage du chiffrement**.

3. **Risque de collision**  
   - Une **réponse erronée pourrait tout de même être validée** par le programme, en raison de la **faiblesse du chiffrement**.

#### **🔹 Quelles sont les solutions ?**
| **Catégorie** | **Réf.** | **Bonne pratique** |
|-------------|--------|----------------------|
| **Mots de passe** | MDP-02 | Utilisez un **mot de passe long et complexe**. |
| **Mots de passe** | MDP-03 | Utilisez un **mot de passe impossible à deviner**. |
| **Mots de passe** | MDP-06 | **Ne communiquez jamais votre mot de passe** à quiconque. |
| **Sécurité mobile** | SM-02 | **Chiffrez** les données de l'appareil. |
| **Sécurité mobile** | SM-10 | **Ne stockez pas d'informations confidentielles** sans protection. |
| **Protection contre les rançongiciels** | RAN-08 | Utilisez des **mots de passe complexes** et **changez-les régulièrement**. |

---

## 📌 Ressources supplémentaires
- 🔗 [Comment se souvenir de son mot de passe](https://fr.wikihow.com/se-souvenir-de-son-mot-de-passe)
- 🔗 [Évaluation de la sensibilisation à la sécurité WOCSA](https://www.wocsa.org/qcheck.php)

---

## 🔎 Résumé
1. **Chiffrer et échanger des messages secrets** à l'aide du chiffrement de César.  
2. **Déchiffrer d'autres messages** par analyse de la fréquence des lettres.  
3. **Créer un code secret dissimulé** dans des opérations mathématiques.  
4. **Comprendre les menaces de cybersécurité** telles que l'analyse fréquentielle et la rétro-ingénierie.  
5. **Discuter des bonnes pratiques de sécurité** pour protéger les mots de passe et les données chiffrées.  

Cette activité enseigne **l'importance du chiffrement, des mots de passe robustes et de la sécurité des données ! 🔐**  

---

## 🎯 Participez !

🔗 **Dépôt GitHub** → [github.com/wocsa/ludigeeks](https://github.com/wocsa/ludigeeks/tree/master/projects/secret_code/)  
📩 **Contactez-nous** → [Formulaire de contact WOCSA](https://www.wocsa.org/pages/contact.php)

🚀 **Rejoignez LudiGeeks et contribuez à sensibiliser à la cybersécurité !**
[Formulaire de contact WOCSA](https://www.wocsa.org/pages/contact.php)
