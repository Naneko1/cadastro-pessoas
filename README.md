# Cadastro de Pessoas — React + Vite + JSON Server

Projeto desenvolvido conforme o Exercício Guiado do SENAI.

## Requisitos
- Node.js 20 ou superior
- npm

## Como executar localmente

1. Abra esta pasta no VS Code.
2. Instale as dependências com `npm install`.
3. Abra dois terminais.

Terminal 1 — API JSON Server:
```bash
npm run server
```

Terminal 2 — React/Vite:
```bash
npm run dev
```

Acesse `http://localhost:5173`. O Painel de Controle fica na rota oculta `/painel-controle`.

## Funcionalidades
- Home pública com listagem (GET) e contador.
- Painel sem link no menu.
- Inserir pessoa (POST).
- Pesquisar por nome, idade ou CPF (GET com `?q=`).
- Editar pessoa (PUT).
- Excluir pessoa com confirmação (DELETE).
- Página 404 para rotas inexistentes.

## Publicação
O frontend é publicado pelo GitHub Pages. O arquivo `render.yaml` prepara a API para hospedagem no Render. Depois de criar o serviço, configure a variável `VITE_API_URL` no ambiente de build do GitHub Pages com a URL pública da API.

Para execução local, o projeto usa automaticamente `http://localhost:3001`.