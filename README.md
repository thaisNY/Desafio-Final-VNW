
# 🌊 Ajuda Ai Próxima - Conectando Solidariedade em Tempos de Crise

O **Ajuda Próxima** é uma plataforma simplificada desenvolvida para centralizar e organizar pedidos de ajuda durante enchentes e desastres naturais no Brasil. O foco aqui é a **utilidade imediata**: conectar quem precisa de suprimentos ou resgate com quem tem recursos para oferecer, removendo o ruído das redes sociais.

---

## 1. Apresentação da Ideia
A ideia surgiu da observação de como a informação circula (ou se perde) durante crises climáticas, como as que vimos recentemente no Rio Grande do Sul e em Pernambuco. 

Percebi que o problema não é a falta de ajuda, mas a **fragmentação**. Pedidos urgentes são postados nos Stories do Instagram ou em grupos de WhatsApp e somem em poucas horas. Decidi focar no problema da **centralização de dados**, criando um "mural" persistente e de fácil consulta, onde a informação não se perde com o scroll infinito.

## 2. Problema Escolhido
Escolhi enfrentar a **Dificuldade de Comunicação e Localização de Vítimas**. Em cenários de emergência, o tempo é o recurso mais escasso. Voluntários muitas vezes querem ajudar, mas não sabem onde a demanda por "alimento" termina e a demanda por "medicamentos" começa. O sistema resolve isso categorizando cada pedido por tipo e localização.

## 3. Solução Proposta
Desenvolvi uma aplicação **Full-Stack** minimalista que permite:
* **Solicitação de Apoio:** Um formulário rápido onde o afetado insere sua localização, categoria de necessidade (Alimento, Higiene, Resgate, etc.) e contato.
* **Mural de Visualização:** Uma lista de cards intuitivos para voluntários, com integração direta para o WhatsApp do solicitante.
* **Filtros Inteligentes:** Capacidade de filtrar por categoria, permitindo que doadores foquem no que podem oferecer no momento.

## 4. Estrutura do Sistema
O projeto foi dividido para garantir escalabilidade e rapidez no deploy:

* **Front-end:** Construído com **React.js** e **Vite**, utilizando **Tailwind CSS** e componentes **Shadcn/UI**. Escolhi essa stack pela agilidade na criação de interfaces responsivas (foco total em usuários mobile).
* **Back-end:** Uma API robusta em **Node.js** com **Express**. O servidor gerencia o fluxo de dados e garante que os pedidos sejam registrados em ordem cronológica.
* **Banco de Dados:** Utilizei **PostgreSQL** para persistência de dados. Decidi por um banco relacional pela integridade das informações e facilidade de consultas estruturadas.
* **Deploy:** Toda a infraestrutura está hospedada no **Render**, garantindo que o sistema esteja online e acessível publicamente.

---

## 🚀 Como rodar o projeto localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/thaisNY/Desafio-Final-VNW.git
   ```

2. **Configure o Back-end:**
   * Entre na pasta do servidor, instale as dependências e configure sua `DATABASE_URL` no arquivo `.env`.
   ```bash
   npm install
   node index.js
   ```

3. **Configure o Front-end:**
   * Instale as dependências e inicie o ambiente de desenvolvimento.
   ```bash
   npm install
   npm run dev
   ```

---

## 🛠️ Tecnologias Utilizadas
* **Frontend:** React, Tailwind CSS, Lucide Icons, Shadcn/UI.
* **Backend:** Node.js, Express.js.
* **Banco de Dados:** PostgreSQL.
* **Infra:** Render.

