# Naruto Wiki

Enciclopédia colaborativa sobre o universo de Naruto, feita com Node.js e MySQL. Tem catálogo de personagens, jutsus, clãs e aldeias, sistema de login, comentários, avaliação de artigos e um painel administrativo completo.

Projeto pessoal que comecei pra praticar full-stack de verdade — não só o front, mas autenticação, banco de dados, upload de arquivos e controle de acesso.

## Funcionalidades

- **Catálogo de personagens** com filtro por aldeia e busca em tempo real
- **Login e cadastro** com senha criptografada (bcrypt) e sessão
- **Sistema de patentes** — usuário sobe de Estudante até Kage conforme acumula pontos comentando e avaliando
- **Comentários** nos artigos, com proteção contra XSS
- **Avaliação** de artigo (útil / não útil)
- **Perfil** editável com bio e patente
- **Modo escuro** que salva a preferência no navegador
- **Painel admin** separado por login próprio, onde dá pra:
  - gerenciar usuários (verificar, silenciar por tempo, banir)
  - moderar comentários
  - publicar artigos com upload de imagem
  - trocar as imagens do site (banner, logo, etc.)

## Tecnologias

- **Node.js** + **Express** — servidor e rotas
- **EJS** — templates das páginas
- **MySQL** (mysql2) — banco de dados, hospedado no Clever Cloud
- **bcryptjs** — hash das senhas
- **express-session** — controle de sessão
- **multer** — upload de imagens
- **sanitize-html** — limpeza de input pra evitar XSS
- HTML, CSS e JavaScript puro no front

## Como rodar localmente

Precisa ter o Node.js e um banco MySQL.

```bash
# clonar o repositorio
git clone https://github.com/FernandoFKI/naruto-wiki-node.git
cd naruto-wiki-node

# instalar as dependencias
npm install
```

Cria um arquivo `.env` na raiz (tem um `.env.example` de modelo):

```
DB_HOST=seu_host
DB_NAME=seu_banco
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_PORT=3306
ADMIN_EMAIL=email_do_admin
ADMIN_SENHA=senha_do_admin
PORT=3000
```

Roda o servidor:

```bash
npm start
```

Abre `http://localhost:3000`.

## Estrutura do projeto

```
naruto-wiki-node/
├── server.js          # servidor e todas as rotas
├── db.js              # conexao com o MySQL
├── data/              # dados estaticos (personagens, jutsus, clas, aldeias)
├── views/             # templates EJS
│   ├── partials/      # header, footer, sidebar, comentarios...
│   └── personagens/   # paginas completas de personagens
└── public/            # css, js e imagens
    ├── css/
    ├── js/
    └── assets/images/
```

## Banco de dados

As tabelas principais são `usuarios`, `comentarios`, `avaliacoes` e `artigos`. O usuário tem campos de moderação (`banido`, `silenciado_ate`) e gamificação (`pontos`, `patente`).

## Próximos passos

- Migrar jutsus, clãs e aldeias pro banco de dados
- Páginas individuais pros demais personagens
- Paginação na galeria
- Sistema de favoritos e notificações

---

Projeto em desenvolvimento. Sugestões e feedback são bem-vindos.
