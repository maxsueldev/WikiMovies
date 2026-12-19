# 🎬 WikiMovies

Aplicação web para explorar filmes, consultar informações e pesquisar títulos, desenvolvida com React e TypeScript e integrada à API do The Movie Database (TMDB).

## 🚀 Demonstração

**[Acessar WikiMovies](https://wiki-movies-max.vercel.app/)**

## ✨ Funcionalidades

- Listagem de filmes populares.
- Busca de filmes por título.
- Paginação dos resultados.
- Página dedicada aos detalhes de cada filme.
- Consultas à API do TMDB em português do Brasil.
- Gerenciamento compartilhado dos dados dos filmes com Context API.
- Gerenciamento de tema por meio de contexto.

## 🛠️ Tecnologias utilizadas

- React
- TypeScript
- Vite
- Context API
- React Router DOM
- React Icons
- CSS Modules
- The Movie Database (TMDB) API

## 📸 Capturas de tela

### Tela principal

![Tela principal do WikiMovies](./screenshots/tela1.png)

### Detalhes da aplicação

![Segunda captura de tela do WikiMovies](./screenshots/tela2.png)

## ⚙️ Como executar localmente

### Pré-requisitos

- Node.js
- npm
- Chave de API do TMDB

### 1. Clone o repositório

```bash
git clone https://github.com/maxsueldev/WikiMovies.git
```

### 2. Acesse a pasta do projeto

```bash
cd WikiMovies
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_BASE_URL=https://api.themoviedb.org/3
VITE_API_KEY=sua_chave_de_api
VITE_IMG=https://image.tmdb.org/t/p/w500
```

Substitua `sua_chave_de_api` pela chave obtida no [TMDB](https://www.themoviedb.org/settings/api).

### 5. Inicie a aplicação

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para acessar a aplicação.

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Executa a verificação TypeScript e gera a versão de produção. |
| `npm run lint` | Executa o ESLint. |
| `npm run preview` | Permite visualizar localmente a versão compilada. |

## 🎯 Objetivo do projeto

Projeto pessoal de estudo e prática de desenvolvimento Front-End, com foco em React, TypeScript, consumo de API REST, gerenciamento de estado e navegação entre páginas.
