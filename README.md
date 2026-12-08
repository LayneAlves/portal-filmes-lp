# LP de Filmes — Backend proxy TMDb

## Estrutura do projeto
```
.
├── server.js          → backend Express (proxy da API TMDb)
├── package.json
├── .env.example       → modelo das variáveis de ambiente
├── .gitignore         → garante que .env e node_modules não vão pro Git
├── index.html
├── js/main.js         → agora chama /api/watch-providers/:id (seu backend)
├── css/styles.css
└── public/images/...
```

## Rodando localmente

1. Instale as dependências:
   ```
   npm install
   ```
2. Copie `.env.example` para `.env` e coloque sua chave real:
   ```
   cp .env.example .env
   ```
   Edite o `.env`:
   ```
   TMDB_API_KEY=sua_chave_real_aqui
   PORT=3000
   ```
3. Rode o servidor:
   ```
   npm start
   ```
4. Acesse `http://localhost:3000`

O `.env` está no `.gitignore` — ele nunca vai pro GitHub, mesmo o repo sendo público.

## Deploy no Render

1. Suba o projeto pro GitHub **sem o `.env`** (o `.gitignore` já cuida disso).
2. No Render, clique em **New +** → **Web Service** (não "Static Site" — precisa rodar o Node).
3. Conecte o repositório.
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Na aba **Environment**, adicione a variável:
   - `TMDB_API_KEY` = sua chave real
6. Deploy. O Render vai gerar uma URL tipo `https://seu-app.onrender.com`.

A partir daí, a chave só existe no ambiente do servidor Render — nunca aparece no navegador, no código-fonte da página, nem no repositório.
