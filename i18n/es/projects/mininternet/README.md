---
layout: "default"
lang: "es"
translation_key: "projects/mininternet/README.md"
permalink: "/es/projects/mininternet/"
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
# Ficha de actividad: Internet mínimo (MiniInternet)

## 🎯 Objetivos
- Comprender las **amenazas en las redes**, entre ellas:
  - **Ataques de denegación de servicio (DoS)**
  - **Pérdida del control sobre la información transmitida** (una vez compartidos, los datos no pueden eliminarse fácilmente)
  - **Ataques de intermediario (Man-in-the-Middle)** _(no incluidos en esta sesión)_

---

## ⏳ Duración de la actividad
**2 horas y 30 minutos**

## 👥 Número de participantes
- **Mínimo**: 3 participantes con 3 ordenadores.  
- **Depende de los ordenadores disponibles** (los participantes pueden trabajar por parejas en un mismo ordenador).  

## 🏫 Edad recomendada
- Los participantes deben saber **leer, escribir y contar** (aproximadamente **a partir de 13 años**).

## 🖥️ Material necesario
- **Un tubo de cartón largo y ancho**
- **Una hoja de papel por servicio** (panadería, carnicería, frutería, restaurante, oficina de correos, ayuntamiento)
- **Configuración de servidores web**:
  - Servidor web Apache instalado en cada ordenador con el módulo PHP
- **Red local**:
  - Un router Wi-Fi, por ejemplo
- **Ordenadores con editor de texto**:
  - Si es posible, un editor de texto HTML

---

## 🏗️ Desarrollo de la actividad

### **1️⃣ Explicación: cómo funcionan los servidores y los clientes**
- El **servidor** responde a las peticiones del **cliente**.
- El **cliente** envía una petición a través del **tubo de cartón**, **hablando por él**.
- El **servidor escucha a través del tubo** y **muestra la página solicitada en el otro extremo**.
- El **cliente mira por el tubo** para ver la página mostrada.

#### **🔍 Ideas principales**
- Esto **simula el funcionamiento de las redes informáticas**.
- **El Wi-Fi transmite las comunicaciones entre clientes y servidores mediante ondas inaudibles**.
- **Un ordenador puede ser cliente y servidor al mismo tiempo**.
- **La fibra óptica transmite datos mediante la luz**.
- **Los cables Ethernet transmiten datos mediante señales eléctricas**.
- Una **red** es un conjunto de ordenadores que se comunican mediante una conexión compartida (Wi-Fi, fibra o cable).
- **Internet** es una gran red que conecta otras redes más pequeñas de todo el mundo.
- En este taller, **creamos una red local** que simula Internet, con distintas **tiendas en línea**.

#### **💡 Navegadores y servidores web**
- Los **navegadores web** son como los «ojos» del cliente: interpretan y muestran las páginas web.
- Los **servidores web** son como los «oídos» del sistema: escuchan las peticiones y responden con páginas web.
- Un **servidor no muestra nada** en la pantalla, sino que simplemente se comunica a través de la red.

---

### **2️⃣ Actividad práctica: crear un mini-Internet**
- Cada participante crea su **propia tienda en línea**.
- El **router Wi-Fi actúa como un punto de retransmisión**, reenviando peticiones entre dispositivos.
- Los participantes **escriben la página web utilizando HTML**.

#### **Código HTML básico para una página de tienda**
```html
<html>
  <body>
    <h1>Panadería</h1>
    <img src="bakery.jpg" width="200" height="150"><br/>
    <p>
      ¡Bienvenidos a mi tienda en línea!  
      Haz tus pedidos más abajo y te los enviaré por correo.
    </p>
    <hr>
    <form>
      Nombre: <input type="text" name="name"><br>
      Mensaje: <br/>
      <textarea name="message" rows="5" cols="40"></textarea>
      <input type="submit" value="Enviar"/>
    </form>
  </body>
</html>
```
