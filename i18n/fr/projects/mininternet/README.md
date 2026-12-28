---
layout: "default"
lang: "fr"
translation_key: "projects/mininternet/README.md"
permalink: "/fr/projects/mininternet/"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_commit: "973964c9a10223c84d7c90ad012acbe9d54bf512"
source_blob: "00911fd51e0e6497390f585a9fb1c6f102403be1"
source_url: "https://wocsa.github.io/ludigeeks/projects/mininternet/"
title: "MinInternet"
source_sha256: "829b5a164f45060b5a364dc9c6afbfa6e5a328d53201e6ce2aa486837f7033f5"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Fiche d'activité : Internet minimal (MiniInternet)

## 🎯 Objectifs
- Comprendre les **menaces qui pèsent sur les réseaux**, notamment :
  - Les **attaques par déni de service (DoS)**
  - La **perte de contrôle sur les informations transmises** (une fois partagées, les données ne peuvent pas facilement être effacées)
  - Les **attaques de l'homme du milieu (Man-in-the-Middle)** _(non abordées dans cette séance)_

---

## ⏳ Durée de l'activité
**2 heures 30 minutes**

## 👥 Nombre de participants
- **Minimum** : 3 participants disposant de 3 ordinateurs.  
- **Selon le nombre d'ordinateurs disponibles** (les participants peuvent travailler en binôme sur un même ordinateur).  

## 🏫 Âge recommandé
- Les participants doivent savoir **lire, écrire et compter** (environ **13 ans et plus**).

## 🖥️ Matériel nécessaire
- **Un tube en carton long et large**
- **Une feuille de papier par service** (boulangerie, boucherie, primeur, restaurant, bureau de poste, mairie)
- **Installation d'un serveur web** :
  - Serveur web Apache, avec son module PHP installé sur chaque ordinateur
- **Réseau local** :
  - Un routeur Wi-Fi, par exemple
- **Ordinateurs équipés d'un éditeur de texte** :
  - Si possible, un éditeur HTML

---

## 🏗️ Déroulement de l'activité

### **1️⃣ Explication : comment fonctionnent les serveurs et les clients**
- Le **serveur** répond aux requêtes du **client**.
- Le **client** envoie une requête à travers le **tube en carton** en **parlant dedans**.
- Le **serveur écoute à travers le tube**, puis **affiche la page demandée à l'autre extrémité**.
- Le **client regarde à travers le tube** pour voir la page affichée.

#### **🔍 Points essentiels**
- Cette expérience **reproduit le fonctionnement des réseaux informatiques**.
- **Le Wi-Fi transmet les communications entre les clients et les serveurs à l'aide d'ondes inaudibles**.
- **Un ordinateur peut être à la fois client et serveur**.
- **La fibre optique transmet les données à l'aide de la lumière**.
- **Les câbles Ethernet transmettent les données à l'aide de signaux électriques**.
- Un **réseau** est un ensemble d'ordinateurs qui communiquent grâce à une connexion partagée (Wi-Fi, fibre ou câble).
- **Internet** est un immense réseau qui interconnecte des réseaux plus petits dans le monde entier.
- Dans cet atelier, **nous créons un réseau local** simulant Internet, avec différentes **boutiques en ligne**.

#### **💡 Navigateurs web et serveurs web**
- Les **navigateurs web** sont comme « l'œil » du client : ils interprètent et affichent les pages web.
- Les **serveurs web** sont comme les « oreilles » du système : ils écoutent les requêtes et y répondent en envoyant des pages web.
- Un **serveur n'affiche rien** sur l'écran : il communique simplement à travers le réseau.

---

### **2️⃣ Activité pratique : créer un mini Internet**
- Chaque participant crée **sa propre boutique en ligne**.
- Le **routeur Wi-Fi sert de relais**, en transmettant les requêtes entre les appareils.
- Les participants **écrivent la page web en HTML**.

#### **Code HTML de base pour une page de boutique**
```html
<html>
  <body>
    <h1>Boulangerie</h1>
    <img src="bakery.jpg" width="200" height="150"><br/>
    <p>
      Bienvenue dans ma boutique en ligne !  
      Passez vos commandes ci-dessous, je vous les livrerai par courrier.
    </p>
    <hr>
    <form>
      Nom : <input type="text" name="name"><br>
      Message : <br/>
      <textarea name="message" rows="5" cols="40"></textarea>
      <input type="submit" value="Envoyer"/>
    </form>
  </body>
</html>
```
