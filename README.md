<p align="center">
  <img alt="Docker + Node.js" src="https://www.docker.com/wp-content/uploads/2022/03/horizontal-logo-monochromatic-white.png" width="200px" />
</p>

# 🐳 Docker Fundamentals: Node.js & PostgreSQL

> Projeto de estudo focado na **containerização de aplicações**. O objetivo não é a complexidade do código, mas sim o domínio de **Dockerfiles**, **Docker Compose**, **Variáveis de Ambiente** e orquestração de containers.

![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)

## 💻 Sobre o Projeto

Esta é uma aplicação "Sandbox" (caixa de areia) para praticar conceitos de DevOps e Infraestrutura. Ela consiste em:

1.  Um servidor **Node.js** simples (escrito em TypeScript).
2.  Um banco de dados **PostgreSQL** rodando em container separado.
3.  Orquestração via **Docker Compose** para que ambos se comuniquem na mesma rede virtual.

### 🎯 Conceitos Praticados

- **Dockerfile:** Criação de imagens otimizadas baseadas em Linux Alpine.
- **Docker Compose:** Orquestração de múltiplos serviços (`api` e `postgres`).
- **Volumes:** Persistência de dados do banco mesmo após remover o container.
- **Networking:** Comunicação entre containers usando `depends_on`.
- **Environment Variables:** Injeção segura de senhas e portas via arquivo `.env`.

## 🛠 Tech Stack

- **Node.js** (Runtime)
- **TypeScript** (Linguagem)
- **Docker** (Containerização)
- **PostgreSQL** (Imagem Bitnami)

## 📂 Estrutura da Infraestrutura

### 1. O Dockerfile

O arquivo `Dockerfile` define como a imagem da aplicação é construída.

- **Base:** `node:18-alpine3.20` (Versão leve do Linux).
- **Steps:** Instala dependências, compila o TypeScript (`npm run build`) e expõe a porta `3333`.

### 2. O Docker Compose

O arquivo `docker-compose.yml` sobe o ambiente completo:

- **API:** Constrói a imagem a partir do diretório local.
- **Postgres:** Usa a imagem oficial da Bitnami.
- **Volumes:** Mapeia a pasta de dados do container para um volume gerenciado pelo Docker (`database:/bitnami/postgresql/data`).

## 🚀 Como Executar

### Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e rodando.
- Git.

### Passo a Passo

1. **Clone o repositório:**

```bash
git clone [https://github.com/alexfrsm13/docker-api.git](https://github.com/alexfrsm13/docker-api.git)
cd docker-api
```

2. **Configure as Variáveis de Ambiente: O Docker Compose precisa saber quais senhas e portas usar. Crie o arquivo .env baseando-se no exemplo:**

```bash
# Copia o arquivo de exemplo
cp .env.example .env
```

3. **Suba os Containers: O comando abaixo irá baixar as imagens (Postgres/Node), construir sua aplicação e iniciar os serviços.**

```bash
# Copia o arquivo de exemplo
docker-compose up --build -d
```

> A flag -d (detached) roda os containers em segundo plano, liberando seu terminal.

4. **Verifique se está rodando: Acesse no seu navegador: http://localhost:3333. Você deve ver a mensagem: Hello World!.**

## ⌨️ Comandos Úteis (Cheat Sheet)

Como este é um projeto de estudo, aqui estão os comandos essenciais que você utilizará:

| Ação                                | Comando                   |
| :---------------------------------- | :------------------------ |
| **Listar containers ativos**        | `docker ps`               |
| **Ver logs da API**                 | `docker logs api -f`      |
| **Ver logs do Banco**               | `docker logs postgres -f` |
| **Parar containers**                | `docker-compose stop`     |
| **Parar e remover tudo**            | `docker-compose down`     |
| **Entrar no terminal do container** | `docker exec -it api sh`  |

## 🧠 Aprendizados

Durante a construção deste ambiente, foram abordados pontos cruciais:

- **`.dockerignore`:** Importante para não copiar a pasta `node_modules` local para dentro do container, deixando a build mais rápida e leve.
- **Contexto de Build:** Entendimento de como o `COPY . .` funciona relativo ao `WORKDIR`.
- **Mapeamento de Portas:** A diferença entre a porta do container (interna) e a porta da máquina (externa), ex: `"${PORT}:${PORT}"`.

## 🦸 Autor

Feito com 💜 por **Alex**.

[![Linkedin Badge](https://img.shields.io/badge/-LinkedIn-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/alex-fernando-0542aa279/)](<[alex-fernando-0542aa279](https://www.linkedin.com/in/alex-fernando-0542aa279/)>)

## 📝 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

```
MIT License

Copyright (c) 2026 Alex Fernando

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
