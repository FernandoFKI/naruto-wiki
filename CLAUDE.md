# Naruto Wiki — Estado do Projeto (ponto de salvamento)

Cola isso no começo de um chat novo pra eu continuar de onde paramos.

## Stack
Node.js + Express + EJS + MySQL (Clever Cloud) + bcryptjs + express-session + multer + sanitize-html.
Front: HTML semantico, CSS puro, JS puro. Projeto local em C:\naruto-wiki-node

## O que ja esta PRONTO
- Login/cadastro com bcrypt e sessao
- Sistema de patentes por pontos (Estudante>Genin>Chunin>Jounin>ANBU>Sannin>Kage)
- Comentarios com protecao XSS (funcao limparTexto com sanitize-html no server.js)
- Avaliacao de artigo (util/nao util)
- Perfil editavel
- Modo escuro (darkmode.css, salva no localStorage)
- Painel admin separado com login proprio (.env: ADMIN_EMAIL / ADMIN_SENHA)
  - gerenciar usuarios (verificar/silenciar/banir), moderar comentarios,
    publicar artigos com upload, trocar imagens do site
- Pagina completa do Naruto feita a mao (views/personagens/naruto.ejs)
- README.md pronto
- Template RICO de personagem (views/personagem.ejs) que renderiza campos
  opcionais: bioFases, aparencia, transformacoes, arcos, relacionamentos
- data/personagens-detalhes.js = conteudo rico indexado por slug.
  server.js junta com Object.assign na rota /personagem/:slug

## Personagens com conteudo RICO ja feito (Lote 1 - 9 de 75):
naruto-uzumaki, sasuke-uchiha, sakura-haruno, kakashi-hatake,
itachi-uchiha, gaara, jiraiya, tsunade, madara-uchiha

## PROXIMO PASSO
Continuar expandindo personagens-detalhes.js em LOTES.
Lote 2 sugerido: Time 8 (Hinata, Kiba, Shino), Time 10 (Shikamaru, Choji, Ino),
Time Guy (Lee, Neji, Tenten, Guy).
Faltam ~66 personagens. Todos ja tem dados BASICOS em data/personagens.js.

## Regras importantes
- Codigo deve parecer feito por humano (comentarios informais em PT-BR, explicam o PORQUE)
- Avaliacao do trabalho deve ser honesta, sem bajulacao
- Homepage = home.ejs | Logo = narutowikilogo.png
- .env NUNCA sobe pro GitHub

## Roadmap futuro (nao comecado)
Migrar jutsus/clas/aldeias pro MySQL, paginacao na galeria, limpar CSS
duplicado (style.css vs additions.css), favoritos, notificacoes, blog de debates.
