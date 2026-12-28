---
layout: "default"
lang: "fr"
translation_key: "projects/chat/README.md"
permalink: "/fr/projects/chat/"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_commit: "973964c9a10223c84d7c90ad012acbe9d54bf512"
source_blob: "ed0fd199f6a04cb2f4e5305cf4aeb8f8e48417a8"
source_url: "https://wocsa.github.io/ludigeeks/projects/chat/"
title: "Chat"
source_sha256: "d120358df5d73f58bcade6a6298fe7a1547419b07eaaa314adb91343f24b97d1"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
## Fiche d'activité : Chat (canal de discussion)

### 🎯 Objectifs
- Apprendre comment fonctionne un **système de chat (canal de discussion)**.
- Comprendre les **risques liés à la confiance et à l'usurpation d'identité** lors des échanges dans un chat.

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
- **Scratch avec l'extension MQTT personnalisée** : vous devez compiler Scratch à partir des dépôts de https://github.com/Beetix/ (merci pour cette contribution) à l'aide de ce [Makefile](https://github.com/wocsa/ludigeeks/blob/master/projects/chat/Makefile).

---

### 🏗️ Déroulement de l'activité

#### **1️⃣ Mise en train : faire connaissance**
- Les participants se placent **face à face**, par binômes.
- Chacun **se présente** (prénom, âge, etc.).
- Chaque participant fabrique une **étiquette** sur laquelle son prénom est visible des autres.

---

#### **2️⃣ Fabrication : mise en place du système de chat**
- **L'animateur lance le serveur de discussion (MQTT)**.
- Les participants **construisent le programme de la fenêtre de chat**.
- Chacun saisit **son prénom** (le même que sur son étiquette) dans le **champ du nom d'utilisateur**.
- Les participants lancent le programme et commencent à **discuter entre eux**.

##### **💬 Phase d'instauration de la confiance**
- L'animateur **laisse les participants discuter librement** pour instaurer **la confiance et la familiarité**.
- Après un certain temps, l'animateur **usurpe l'identité de certains participants** en envoyant des messages **sous leur prénom**.
  - Ces messages doivent contenir des **informations suscitant de fortes réactions**.
  - Le but est de **créer de la confusion** jusqu'à ce que les participants **se rendent compte qu'ils n'ont pas envoyé ces messages**.

##### **🛑 Rôle de l'animateur dans la tromperie**
- L'animateur renforce **la confiance dans le système** en tenant, par exemple, les propos suivants :
  - 🖥️ *« Le message s'affiche sur l'écran de tout le monde, donc il vient forcément de toi. L'ordinateur ne peut pas mentir ! »*

- Après un moment, l'animateur **met fin à l'expérience** et **révèle la tromperie**.

---

#### **3️⃣ Discussion : peut-on faire confiance aux messages en ligne ?**
L'animateur conduit une **discussion de groupe** sur la confiance numérique :

- **Peut-on faire confiance aux messages affichés sur un ordinateur ?**  
- **Comment instaurer la confiance numérique ?**  
  - 🔑 **Utiliser un secret partagé**, échangé par un autre moyen.  
  - 🛑 **Vérifier l'identité numérique d'une personne** par l'authentification.

---

#### **4️⃣ Bilan**
Les participants réfléchissent aux points suivants :
- **La facilité avec laquelle la confiance peut être manipulée en ligne.**  
- **Les moyens de vérifier l'authenticité d'un expéditeur.**  
- **L'importance de la sécurité numérique et de la vérification des identités.**  

---

### 🔎 Résumé
1. **Les participants construisent un système de chat et échangent entre eux.**  
2. **L'animateur manipule les messages du chat pour illustrer l'usurpation d'identité.**  
3. **Les participants discutent de la confiance en ligne et des méthodes d'authentification.**  
4. **La séance s'achève sur un bilan consacré aux bonnes pratiques de cybersécurité.**  

Cette activité enseigne **l'importance de vérifier les identités en ligne et de comprendre la confiance numérique ! 🔐**  

---

## 🎯 Participez !

🔗 **Dépôt GitHub** → [github.com/wocsa/ludigeeks](https://github.com/wocsa/ludigeeks/tree/master/projects/chat/)  
📩 **Contactez-nous** → [Formulaire de contact WOCSA](https://www.wocsa.org/pages/contact.php)

🚀 **Rejoignez LudiGeeks et contribuez à sensibiliser à la cybersécurité !**
[Formulaire de contact WOCSA](https://www.wocsa.org/pages/contact.php)
