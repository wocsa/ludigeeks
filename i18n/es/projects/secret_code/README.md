---
layout: "default"
lang: "es"
translation_key: "projects/secret_code/README.md"
permalink: "/es/projects/secret_code/"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_commit: "973964c9a10223c84d7c90ad012acbe9d54bf512"
source_blob: "30b0c7c34acbdb2039c988a3ab86e8d1b3c08d77"
source_url: "https://wocsa.github.io/ludigeeks/projects/secret_code/"
title: "Código secreto"
source_sha256: "d1688c253b01e0400ce04c73f0efe9a007fb6291a14b8a87150603e5c169cfee"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Ficha de actividad: Códigos secretos

## 🎯 Objetivos
- Comprender cómo crear una **contraseña robusta** que sea difícil de robar.
- Aprender cómo funciona el **cifrado** para proteger la información.
- Descubrir cómo se puede **romper el cifrado (descifrado)**.

---

## ⏳ Duración de la actividad
**1 hora y 30 minutos**

## 👥 Número de participantes
- **Mínimo**: 2 participantes con 2 ordenadores.  
- **Depende de los ordenadores disponibles** (los participantes pueden trabajar por parejas en un mismo ordenador).  

## 🏫 Edad recomendada
- Los participantes deben saber **leer, escribir y contar** (aproximadamente **a partir de 7 años**).

## 🖥️ Material necesario
- Un **ordenador por participante**.
- La **ficha explicativa** del programa Scratch, **en proceso de reelaboración en un formato de código abierto***.
- El programa **Scratch** (disponible en línea en el [editor de Scratch del MIT](https://scratch.mit.edu/projects/editor/)).

---

## 🏗️ Desarrollo de la actividad

### **1️⃣ Juego: intercambio de mensajes secretos**
- **Situación**: Los participantes intercambian **mensajes secretos escritos en papel** sin que el monitor pueda entenderlos.
- **Ejemplo**: Pasarse notas en clase sin que el profesor pueda leerlas.
- Cada participante recibe una **rueda de cifrado César**.
- Se forman parejas y cada una **elige un desplazamiento** para su alfabeto.
- Las parejas **se separan** y uno de los participantes escribe un **mensaje cifrado** para su compañero.
  - ✅ *Criterio de éxito:* El mensaje debe ser una **frase completa**, escrita correctamente en francés.
- El destinatario **descifra el mensaje** y comprueba su exactitud con el remitente.
- A continuación los grupos **intercambian sus mensajes con otras parejas** e intentan **descifrar** un mensaje de otro equipo.

#### **🔍 Truco para descifrar**
- Identifica la **letra más utilizada** en el mensaje.
- La letra más común en francés es la **«E» (17,26 % de frecuencia)**.
- Comparando **la E con la letra más frecuente del mensaje cifrado**, los participantes pueden determinar el **valor del desplazamiento**.

#### **📊 Frecuencia de las letras en francés**
| **Letra** | **Frecuencia (%)** | **Letra** | **Frecuencia (%)** |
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

**🔹 Idea clave:**  
- Cuanto más larga es la frase, **más fácil es analizar la frecuencia de las letras**.
- Las palabras cortas **no proporcionan suficientes datos** para un descifrado basado en la frecuencia.

---

### **2️⃣ Construcción: esconder un código secreto en las matemáticas**
- Cada participante **elige un número secreto** (por ejemplo, **8345**).
- Crean **operaciones matemáticas** que, al resolverse, dan como resultado **cero** (ocultando el secreto dentro de las operaciones).
- Los participantes **intercambian sus ordenadores** e intentan **adivinar el número secreto de otro participante**.
- Después, buscan ideas para **proteger mejor su código secreto**.

---

### **3️⃣ Puesta en común final: comprender los riesgos de seguridad**
Tras la actividad, el monitor dirige un debate sobre las **debilidades de seguridad**:

#### **🔴 Problemas identificados**
1. **Ingeniería inversa**  
   - Si un atacante puede **invertir las operaciones matemáticas**, puede descubrir el número secreto.
  
2. **Ataque mediante análisis de frecuencias**  
   - La **letra más común** del texto cifrado puede revelar el **desplazamiento del cifrado**.

3. **Riesgo de colisión**  
   - El programa podría **validar una respuesta incorrecta** debido a un **cifrado débil**.

#### **🔹 ¿Cuáles son las soluciones?**
| **Categoría** | **Ref.** | **Buena práctica** |
|-------------|--------|----------------------|
| **Contraseñas** | MDP-02 | Utiliza una **contraseña larga y compleja**. |
| **Contraseñas** | MDP-03 | Utiliza una **contraseña imposible de adivinar**. |
| **Contraseñas** | MDP-06 | **Nunca compartas tu contraseña** con nadie. |
| **Seguridad de dispositivos móviles** | SM-02 | **Cifra** los datos del dispositivo. |
| **Seguridad de dispositivos móviles** | SM-10 | **No almacenes información confidencial** sin protección. |
| **Protección contra el ransomware** | RAN-08 | Utiliza **contraseñas complejas** y **cámbialas con regularidad**. |

---

## 📌 Recursos adicionales
- 🔗 [Cómo recordar tu contraseña](https://fr.wikihow.com/se-souvenir-de-son-mot-de-passe)
- 🔗 [Evaluación de concienciación en seguridad de WOCSA](https://www.wocsa.org/qcheck.php)

---

## 🔎 Resumen
1. **Cifrar e intercambiar mensajes secretos** utilizando el cifrado César.  
2. **Descifrar otros mensajes** mediante el análisis de frecuencias de las letras.  
3. **Crear un código secreto oculto** mediante operaciones matemáticas.  
4. **Comprender amenazas de ciberseguridad** como el análisis de frecuencias y la ingeniería inversa.  
5. **Debatir sobre buenas prácticas de seguridad** para proteger las contraseñas y los datos cifrados.  

¡Esta actividad enseña **la importancia del cifrado, las contraseñas robustas y la seguridad de los datos! 🔐**  

---

## 🎯 ¡Participa!

🔗 **Repositorio de GitHub** → [github.com/wocsa/ludigeeks](https://github.com/wocsa/ludigeeks/tree/master/projects/secret_code/)  
📩 **Contacta con nosotros** → [Formulario de contacto de WOCSA](https://www.wocsa.org/pages/contact.php)

🚀 **¡Únete a LudiGeeks y ayuda a difundir la concienciación en ciberseguridad!**
[Formulario de contacto de WOCSA](https://www.wocsa.org/pages/contact.php)
