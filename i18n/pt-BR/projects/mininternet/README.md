---
layout: "default"
lang: "pt-BR"
translation_key: "projects/mininternet/README.md"
permalink: "/pt-BR/projects/mininternet/"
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
# Ficha de atividade: A Internet mínima (MiniInternet)

## 🎯 Objetivos
- Compreender as **ameaças às redes**, incluindo:
  - **Ataques de negação de serviço (DoS)**
  - **Perda de controle sobre as informações transmitidas** (uma vez compartilhados, os dados não podem ser facilmente apagados)
  - **Ataques man-in-the-middle (interceptação por intermediário)** _(não incluídos nesta sessão)_

---

## ⏳ Duração da atividade
**2 horas e 30 minutos**

## 👥 Número de participantes
- **Mínimo**: 3 participantes com 3 computadores.  
- **Depende da disponibilidade de computadores** (os participantes podem trabalhar em duplas em um único computador).  

## 🏫 Idade recomendada
- Os participantes devem saber **ler, escrever e contar** (aproximadamente **a partir de 13 anos**).

## 🖥️ Materiais necessários
- **Um tubo de papelão longo e largo**
- **Uma folha de papel por serviço** (padaria, açougue, hortifrúti, restaurante, agência dos Correios, prefeitura)
- **Configuração do servidor web**:
  - Servidor web Apache com módulo PHP instalado em cada computador
- **Rede local**:
  - Por exemplo, um roteador com Wi-Fi
- **Computadores com editor de texto**:
  - Se possível, um editor de texto HTML

---

## 🏗️ Desenvolvimento da atividade

### **1️⃣ Explicação: como funcionam os servidores e clientes**
- O **servidor** responde às solicitações do **cliente**.
- O **cliente** envia uma solicitação pelo **tubo de papelão**, **falando dentro dele**.
- O **servidor escuta pelo tubo** e então **exibe a página solicitada na outra extremidade**.
- O **cliente olha pelo tubo** para ver a página exibida.

#### **🔍 Principais aprendizados**
- Isso **simula o funcionamento das redes de computadores**.
- **O Wi-Fi transmite comunicações entre clientes e servidores por meio de ondas inaudíveis**.
- **Um computador pode ser cliente e servidor ao mesmo tempo**.
- **A fibra óptica transmite dados por meio da luz**.
- **Os cabos Ethernet transmitem dados por meio de sinais elétricos**.
- Uma **rede** é um conjunto de computadores que se comunicam usando uma conexão compartilhada (Wi-Fi, fibra ou cabo).
- **A Internet** é uma grande rede que conecta redes menores em todo o mundo.
- Nesta oficina, **criamos uma rede local** que simula a Internet, com diferentes **lojas on-line**.

#### **💡 Navegadores e servidores web**
- Os **navegadores web** são como os «olhos» de um cliente, interpretando e exibindo páginas web.
- Os **servidores web** são como os «ouvidos» do sistema, recebendo solicitações e respondendo com páginas web.
- Um **servidor não exibe nada** na tela: ele simplesmente se comunica pela rede.

---

### **2️⃣ Atividade prática: criando uma mini-Internet**
- Cada participante cria sua **própria loja on-line**.
- O **roteador Wi-Fi atua como intermediário**, encaminhando solicitações entre os dispositivos.
- Os participantes **escrevem a página web usando HTML**.

#### **Código HTML básico para uma página de loja**
```html
<html>
  <body>
    <h1>Padaria</h1>
    <img src="bakery.jpg" width="200" height="150"><br/>
    <p>
      Boas-vindas à minha loja on-line!  
      Faça seus pedidos abaixo e eu os entregarei pelo correio.
    </p>
    <hr>
    <form>
      Nome: <input type="text" name="name"><br>
      Mensagem: <br/>
      <textarea name="message" rows="5" cols="40"></textarea>
      <input type="submit" value="Enviar"/>
    </form>
  </body>
</html>
```
