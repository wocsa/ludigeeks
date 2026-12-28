---
layout: "default"
lang: "pt-BR"
translation_key: "projects/secret_code/README.md"
permalink: "/pt-BR/projects/secret_code/"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.1"
source_commit: "973964c9a10223c84d7c90ad012acbe9d54bf512"
source_blob: "30b0c7c34acbdb2039c988a3ab86e8d1b3c08d77"
source_url: "https://wocsa.github.io/ludigeeks/projects/secret_code/"
title: "Código secreto"
source_sha256: "d1688c253b01e0400ce04c73f0efe9a007fb6291a14b8a87150603e5c169cfee"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Ficha de atividade: Códigos secretos

## 🎯 Objetivos
- Compreender como criar uma **senha forte**, difícil de roubar.
- Aprender como funciona a **criptografia** para proteger informações.
- Descobrir como a criptografia pode ser **quebrada (decifrada)**.

---

## ⏳ Duração da atividade
**1 hora e 30 minutos**

## 👥 Número de participantes
- **Mínimo**: 2 participantes com 2 computadores.  
- **Depende da disponibilidade de computadores** (os participantes podem trabalhar em duplas em um único computador).  

## 🏫 Idade recomendada
- Os participantes devem saber **ler, escrever e contar** (aproximadamente **a partir de 7 anos**).

## 🖥️ Materiais necessários
- Um **computador por participante**.
- A **ficha explicativa** do programa Scratch, **em fase de reformulação em formato aberto***.
- O software **Scratch** (disponível on-line no [editor do Scratch do MIT](https://scratch.mit.edu/projects/editor/)).


---

## 🏗️ Desenvolvimento da atividade

### **1️⃣ Jogo: troca de mensagens secretas**
- **Cenário**: os participantes trocam **mensagens secretas em papel** sem permitir que o facilitador as compreenda.
- **Exemplo**: trocar bilhetes na sala de aula sem que o professor consiga lê-los.
- Cada participante recebe um **disco da cifra de César**.
- São formadas duplas, e cada dupla **escolhe um deslocamento** no alfabeto.
- Os integrantes das duplas **se separam**, e um deles escreve uma **mensagem criptografada** para o parceiro.
  - ✅ *Critério de sucesso:* a mensagem deve ser uma **frase completa**, escrita corretamente em português brasileiro.
- O destinatário **decifra a mensagem** e verifica sua exatidão com o remetente.
- Em seguida, as duplas **trocam suas mensagens com outras duplas** e tentam **decifrar** uma mensagem de outra equipe.

> **Nota para a turma**
>
> Os dados de frequência abaixo se referem ao francês e não representam o português brasileiro. Eles foram mantidos como exemplo histórico da oficina original.
>
> A cifra de César é uma cifra histórica usada aqui para fins educativos. Não a use para proteger dados reais.

#### **🔍 Truque de decifração**
- Identifique a **letra mais frequente** na mensagem.
- A letra mais comum na língua francesa é o **«E» (17,26% de ocorrência)**.
- Comparando o **E com a letra mais frequente na mensagem criptografada**, os participantes conseguem determinar o **valor do deslocamento**.

#### **📊 Frequência de letras em francês**
| **Letra** | **Frequência (%)** | **Letra** | **Frequência (%)** |
|-----------|----------------|-----------|----------------|
| A | 8,40% | N | 7,13% |
| B | 1,06% | O | 5,26% |
| C | 3,03% | P | 3,01% |
| D | 4,18% | Q | 0,99% |
| E | 17,26% | R | 6,55% |
| F | 1,12% | S | 8,08% |
| G | 1,27% | T | 7,07% |
| H | 0,92% | U | 5,74% |
| I | 7,34% | V | 1,32% |
| J | 0,31% | W | 0,04% |
| K | 0,05% | X | 0,45% |
| L | 6,01% | Y | 0,30% |
| M | 2,96% | Z | 0,12% |

**🔹 Ponto importante:**  
- Quanto mais longa for a frase, **mais fácil será analisar a frequência das letras**.
- Palavras curtas **não fornecem dados suficientes** para decifrar mensagens por análise de frequência.

---

### **2️⃣ Construção: esconder um código secreto na matemática**
- Cada participante **escolhe um número secreto** (por exemplo, **8345**).
- Eles criam **operações matemáticas** que, quando resolvidas, resultam em **zero** (escondendo o segredo dentro dos cálculos).
- Os participantes **trocam de computadores** e tentam **adivinhar o número secreto de outro participante**.
- Em seguida, discutem ideias para **proteger melhor seu código secreto**.

---

### **3️⃣ Reflexão final: compreensão dos riscos de segurança**
Após a atividade, o facilitador conduz uma discussão sobre **falhas de segurança**:

#### **🔴 Problemas identificados**
1. **Engenharia reversa**  
   - Se um atacante conseguir **reverter as operações matemáticas**, poderá descobrir o número secreto.
  
2. **Ataque por análise de frequência**  
   - A **letra mais comum** do texto criptografado pode revelar o **deslocamento da cifra**.

3. **Risco de colisão**  
   - Uma **resposta errada ainda pode ser validada** pelo programa devido à **criptografia fraca**.

#### **🔹 Quais são as soluções?**
| **Categoria** | **Ref.** | **Boa prática** |
|-------------|--------|----------------------|
| **Senhas** | MDP-02 | Use uma **senha longa e complexa**. |
| **Senhas** | MDP-03 | Use uma **senha que seja impossível de adivinhar**. |
| **Senhas** | MDP-06 | **Nunca compartilhe sua senha** com ninguém. |
| **Segurança móvel** | SM-02 | **Criptografe** os dados do dispositivo. |
| **Segurança móvel** | SM-10 | **Não armazene informações confidenciais** sem proteção. |
| **Proteção contra ransomware** | RAN-08 | Use **senhas complexas** e **altere-as regularmente**. |

---

## 📌 Recursos adicionais
- 🔗 [Como se lembrar da sua senha](https://fr.wikihow.com/se-souvenir-de-son-mot-de-passe)
- 🔗 [Avaliação de conscientização sobre segurança da WOCSA](https://www.wocsa.org/qcheck.php)

---

## 🔎 Resumo
1. **Criptografe e troque mensagens secretas** usando a cifra de César.  
2. **Decifre outras mensagens** usando a análise de frequência de letras.  
3. **Crie um código secreto oculto** por meio de operações matemáticas.  
4. **Compreenda ameaças de cibersegurança**, como a análise de frequência e a engenharia reversa.  
5. **Discuta boas práticas de segurança** para proteger senhas e dados criptografados.  

Esta atividade ensina **a importância da criptografia, de senhas fortes e da segurança dos dados! 🔐**  

---

## 🎯 Participe!

🔗 **Repositório GitHub** → [github.com/wocsa/ludigeeks](https://github.com/wocsa/ludigeeks/tree/master/projects/secret_code/)  
📩 **Entre em contato** → [Formulário de contato da WOCSA](https://www.wocsa.org/pages/contact.php)

🚀 **Junte-se ao LudiGeeks e ajude a promover a conscientização sobre cibersegurança!**
[Formulário de contato da WOCSA](https://www.wocsa.org/pages/contact.php)
