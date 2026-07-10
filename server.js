require('dotenv').config();
const express     = require('express');
const path        = require('path');
const fs          = require('fs');
const bcrypt      = require('bcryptjs');
const session     = require('express-session');
const multer      = require('multer');
const sanitizeHtml = require('sanitize-html');
const db          = require('./db');
const helmet      = require('helmet');
const rateLimit   = require('express-rate-limit');

const personagens = require('./data/personagens');
const detalhes    = require('./data/personagens-detalhes');  // conteudo rico extra, indexado por slug
const clas        = require('./data/clas');
const jutsus      = require('./data/jutsus');
const aldeias     = require('./data/aldeias');

const app  = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// headers de seguranca. desliguei so o CSP pra nao quebrar os scripts
// inline e o CDN dos icones — da pra apertar isso depois.
app.use(helmet({ contentSecurityPolicy: false }));
app.set('trust proxy', 1);   // necessario pro cookie secure atras do proxy da clever cloud

app.use(session({
  secret: process.env.SESSION_SECRET || 'troca-isso-no-env',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,                   // sessao dura 1 dia
    httpOnly: true,                                // js do navegador nao le o cookie
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'  // so exige https em producao
  }
}));

// trava brute force no login: no max 10 tentativas a cada 15 min por IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Muitas tentativas. Tenta de novo daqui a pouco.'
});

// limpa qualquer html que o usuario tentar mandar (evita XSS)
function limparTexto(txt) {
  return sanitizeHtml(txt, { allowedTags: [], allowedAttributes: {} }).trim();
}

// upload das imagens do proprio site (banner, logo, etc)
const storageImagens = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'public/assets/images')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, req.body.nome + ext);
  }
});

// upload das imagens dos artigos publicados pelo admin
const storageArtigos = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'public/assets/images')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, 'artigo-' + Date.now() + ext);
  }
});

const uploadImagem = multer({ storage: storageImagens });
const uploadArtigo = multer({ storage: storageArtigos });

// roda em toda requisicao: deixa o usuario logado e as estatisticas disponiveis em todas as paginas
app.use(async (req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  try {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM usuarios');
    const totalArtigos = personagens.length + jutsus.length + aldeias.length + clas.length;
    res.locals.wikiStats = { artigos: totalArtigos, usuarios: rows[0].total };
  } catch {
    res.locals.wikiStats = { artigos: 0, usuarios: 0 };
  }
  next();
});

// so deixa passar quem ta logado como admin
function requireAdmin(req, res, next) {
  if (!req.session.adminLogado) return res.redirect('/admin/login');
  next();
}

// transforma "Naruto Uzumaki" em "naruto-uzumaki" pra usar na url
function slugify(str) {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ============================================================
// PAGINAS PUBLICAS
// ============================================================

app.get('/', (req, res) => {
  // personagem em destaque do hero (o naruto; se nao achar, pega o primeiro)
  const destaque = personagens.find(p => p.slug === 'naruto-uzumaki') || personagens[0];
  res.render('home', {
    titulo: 'Naruto Wiki — A Grande Enciclopédia Ninja',
    pagina: 'home',
    destaque,
    destaques: personagens.slice(0, 3),
    contagem: { personagens: personagens.length, jutsus: jutsus.length, clas: clas.length, aldeias: aldeias.length }
  });
});

app.get('/personagens', (req, res) => {
  const porPagina = 12;

  // pega o filtro de aldeia da url (?aldeia=akatsuki). "todos" = sem filtro
  const filtro = req.query.aldeia || 'todos';
  const lista = filtro === 'todos'
    ? personagens
    : personagens.filter(p => p.aldeia.includes(filtro));

  const totalPaginas = Math.ceil(lista.length / porPagina) || 1;

  let p = parseInt(req.query.pagina) || 1;
  if (p < 1) p = 1;
  if (p > totalPaginas) p = totalPaginas;

  const inicio = (p - 1) * porPagina;
  const personagensPagina = lista.slice(inicio, inicio + porPagina);

  res.render('personagens', {
    titulo: 'Personagens — Naruto Wiki',
    pagina: 'personagens',
    personagens: personagensPagina,
    paginacao: { atual: p, total: totalPaginas, filtro }   // mando o filtro junto
  });
});

// pagina de um personagem especifico - puxa comentarios e avaliacoes do banco
app.get('/personagem/:slug', async (req, res) => {
  const base = personagens.find(p => p.slug === req.params.slug);
  if (!base) return res.status(404).render('404', { titulo: 'Não encontrado', pagina: '' });

  // junta os dados base com o conteudo rico (se o personagem ja tiver detalhes prontos)
  const personagem = Object.assign({}, base, detalhes[req.params.slug] || {});

  // pega outros personagens da mesma aldeia pra mostrar na lateral
  const relacionados = personagens.filter(p => p.slug !== personagem.slug && p.aldeia.some(a => personagem.aldeia.includes(a))).slice(0, 3);

  try {
    const meuId = req.session.usuario ? req.session.usuario.id : 0;
    const [comentariosRaw] = await db.query(
      `SELECT c.*, u.nome as usuario_nome, u.patente, u.verificado,
              (SELECT COUNT(*) FROM curtidas_comentarios cc WHERE cc.comentario_id = c.id) AS total_curtidas,
              EXISTS(SELECT 1 FROM curtidas_comentarios cc WHERE cc.comentario_id = c.id AND cc.usuario_id = ?) AS eu_curti
       FROM comentarios c JOIN usuarios u ON c.usuario_id = u.id
       WHERE c.tipo = 'artigo' AND c.referencia = ?
       ORDER BY c.criado_em DESC`,
      [meuId, req.params.slug]
    );

    // organiza em arvore: comentarios principais com suas respostas embaixo
    const mapaComent = {};
    comentariosRaw.forEach(c => { c.respostas = []; mapaComent[c.id] = c; });
    const comentarios = [];
    comentariosRaw.forEach(c => {
      if (c.parent_id && mapaComent[c.parent_id]) mapaComent[c.parent_id].respostas.push(c);
      else comentarios.push(c);
    });
    comentarios.forEach(c => c.respostas.reverse());   // respostas da mais antiga pra mais nova
    const totalComentarios = comentariosRaw.length;

    // mensagem de sucesso (ex: "Comentario enviado!") gravada na sessao
    const flash = req.session.flash || null;
    delete req.session.flash;

    // conta os votos de util / nao util
    const [votos] = await db.query(`SELECT util, COUNT(*) as total FROM avaliacoes WHERE artigo_slug = ? GROUP BY util`, [req.params.slug]);
    const totalUtil    = votos.find(v => v.util == 1)?.total || 0;
    const totalNaoUtil = votos.find(v => v.util == 0)?.total || 0;

    // ve se o usuario logado ja votou nesse artigo
    let avaliacao_usuario = null;
    let favoritado = false;
    if (req.session.usuario) {
      const [meuVoto] = await db.query('SELECT util FROM avaliacoes WHERE usuario_id = ? AND artigo_slug = ?', [req.session.usuario.id, req.params.slug]);
      if (meuVoto.length > 0) avaliacao_usuario = meuVoto[0].util == 1;

      // ve se o usuario ja favoritou esse personagem (pra mostrar o botao certo)
      const [meuFav] = await db.query('SELECT id FROM favoritos WHERE usuario_id = ? AND artigo_slug = ?', [req.session.usuario.id, req.params.slug]);
      favoritado = meuFav.length > 0;
    }

    res.render('personagem', {
      titulo: `${personagem.nome} — Naruto Wiki`, pagina: 'personagens',
      personagem, relacionados, comentarios, totalComentarios,
      tipo: 'artigo', referencia: req.params.slug, artigo_slug: req.params.slug,
      totalUtil, totalNaoUtil, avaliacao_usuario, favoritado, flash
    });
  } catch (err) {
    console.error(err);
    // se o banco cair a pagina ainda abre, so sem comentarios
    res.render('personagem', {
      titulo: `${personagem.nome} — Naruto Wiki`, pagina: 'personagens',
      personagem, relacionados, comentarios: [], totalComentarios: 0,
      tipo: 'artigo', referencia: req.params.slug, artigo_slug: req.params.slug,
      totalUtil: 0, totalNaoUtil: 0, avaliacao_usuario: null, favoritado: false, flash: null
    });
  }
});


app.get('/clas', async (req, res) => {
  try {
    // busca os clas e ja junta os membros de cada um numa string separada por ||
    const [rows] = await db.query(`
      SELECT c.slug, c.nome, c.aldeia, c.img, c.kekkei, c.descricao,
             GROUP_CONCAT(cm.membro ORDER BY cm.id SEPARATOR '||') AS membros
      FROM clas c
      LEFT JOIN cla_membros cm ON cm.cla_id = c.id
      GROUP BY c.id
      ORDER BY c.nome
    `);

    // arruma os dados pro EJS continuar funcionando igual (desc, membros como lista)
    const clas = rows.map(c => ({
      slug: c.slug,
      nome: c.nome,
      aldeia: c.aldeia,
      img: c.img,
      kekkei: c.kekkei,
      desc: c.descricao,                                  // banco usa descricao, EJS espera desc
      membros: c.membros ? c.membros.split('||') : []     // volta a ser lista
    }));

    res.render('clas', { titulo: 'Clãs — Naruto Wiki', pagina: 'clas', clas });
  } catch (err) {
    console.error(err);
    res.render('clas', { titulo: 'Clãs — Naruto Wiki', pagina: 'clas', clas: [] });
  }
});
app.get('/jutsus', async (req, res) => {
  try {
    // busca os jutsus e ja junta os usuarios de cada um (GROUP_CONCAT vira "Naruto,Minato,...")
    const [rows] = await db.query(`
      SELECT j.slug, j.nome, j.tipo, j.elemento,
             j.rank_letra, j.criador, j.img, j.descricao,
             GROUP_CONCAT(ju.usuario ORDER BY ju.id SEPARATOR '||') AS usuarios
      FROM jutsus j
      LEFT JOIN jutsu_usuarios ju ON ju.jutsu_id = j.id
      GROUP BY j.id
      ORDER BY j.nome
    `);

    // arruma os dados pro EJS continuar funcionando igual (rank, desc, usuarios como lista)
    const jutsus = rows.map(j => ({
      slug: j.slug,
      nome: j.nome,
      tipo: j.tipo,
      elemento: j.elemento,
      rank: j.rank_letra,                                    // banco usa rank_letra, EJS espera rank
      criador: j.criador,
      img: j.img,
      desc: j.descricao,                                     // banco usa descricao, EJS espera desc
      usuarios: j.usuarios ? j.usuarios.split('||') : []     // volta a ser lista
    }));

    res.render('jutsus', { titulo: 'Jutsus — Naruto Wiki', pagina: 'jutsus', jutsus });
  } catch (err) {
    console.error(err);
    res.render('jutsus', { titulo: 'Jutsus — Naruto Wiki', pagina: 'jutsus', jutsus: [] });
  }
});
app.get('/aldeias', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM aldeias ORDER BY nome');

    // arruma os nomes pro EJS continuar igual (liderAtual e desc)
    const aldeias = rows.map(a => ({
      slug: a.slug,
      nome: a.nome,
      apelido: a.apelido,
      pais: a.pais,
      lider: a.lider,
      liderAtual: a.lider_atual,   // banco usa lider_atual, EJS espera liderAtual
      img: a.img,
      desc: a.descricao            // banco usa descricao, EJS espera desc
    }));

    res.render('aldeias', { titulo: 'Aldeias — Naruto Wiki', pagina: 'aldeias', aldeias });
  } catch (err) {
    console.error(err);
    res.render('aldeias', { titulo: 'Aldeias — Naruto Wiki', pagina: 'aldeias', aldeias: [] });
  }
});


// busca usada pela barra de pesquisa (retorna json)
app.get('/api/busca', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  if (q.length < 2) return res.json([]);
  const resultados = personagens.filter(p => p.nome.toLowerCase().includes(q) || p.aldeiaNome.toLowerCase().includes(q)).slice(0, 8).map(p => ({ nome: p.nome, slug: p.slug, thumb: p.thumb, tipo: 'Personagem', aldeia: p.aldeiaNome }));
  res.json(resultados);
});

// ============================================================
// COMENTARIOS
// ============================================================

app.post('/comentarios', async (req, res) => {
  if (!req.session.usuario) return res.redirect('/login');

  // pega tipo e referencia logo no comeco pra montar a URL de volta certa
  const { tipo, referencia } = req.body;
  const voltarPara = referencia ? '/personagem/' + referencia + '#comentarios' : '/';

  // checa se o cara ta banido ou de castigo antes de deixar comentar
  const [u] = await db.query('SELECT silenciado_ate, banido FROM usuarios WHERE id = ?', [req.session.usuario.id]);
  if (u[0].banido || (u[0].silenciado_ate && new Date(u[0].silenciado_ate) > new Date())) return res.redirect(voltarPara);

  const conteudo = limparTexto(req.body.conteudo || '');   // tira html malicioso
  if (conteudo.length < 3) return res.redirect(voltarPara);

  // se for uma resposta, vem o id do comentario pai; senao fica null
  const parentId = req.body.parent_id ? parseInt(req.body.parent_id) : null;

  try {
    await db.query('INSERT INTO comentarios (usuario_id, tipo, referencia, conteudo, parent_id) VALUES (?, ?, ?, ?, ?)', [req.session.usuario.id, tipo, referencia, conteudo, parentId]);
    await db.query('UPDATE usuarios SET pontos = pontos + 5 WHERE id = ?', [req.session.usuario.id]);  // ganha 5 pontos por comentar
    await atualizarPatente(req.session.usuario.id);
    req.session.flash = 'Comentário enviado!';
  } catch (err) { console.error(err); }
  res.redirect(voltarPara);
});

// curtir / descurtir um comentario (o mesmo botao faz os dois)
app.post('/comentarios/curtir', async (req, res) => {
  // responde em JSON (AJAX): o front atualiza o botao sem recarregar a pagina
  if (!req.session.usuario) return res.status(401).json({ erro: 'login' });
  const comentarioId = parseInt(req.body.comentario_id);
  try {
    const [existe] = await db.query('SELECT id FROM curtidas_comentarios WHERE usuario_id = ? AND comentario_id = ?', [req.session.usuario.id, comentarioId]);
    let curtido;
    if (existe.length > 0) {
      await db.query('DELETE FROM curtidas_comentarios WHERE usuario_id = ? AND comentario_id = ?', [req.session.usuario.id, comentarioId]);
      curtido = false;
    } else {
      await db.query('INSERT INTO curtidas_comentarios (usuario_id, comentario_id) VALUES (?, ?)', [req.session.usuario.id, comentarioId]);
      curtido = true;
    }
    // conta o total atualizado pra devolver pro front
    const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM curtidas_comentarios WHERE comentario_id = ?', [comentarioId]);
    res.json({ ok: true, curtido, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'interno' });
  }
});

// ============================================================
// AVALIACAO (artigo foi util?)
// ============================================================

app.post('/avaliar', async (req, res) => {
  if (!req.session.usuario) return res.redirect('/login');
  const { slug, util } = req.body;
  try {
    // se ja votou, atualiza o voto ao inves de duplicar
    await db.query(`INSERT INTO avaliacoes (usuario_id, artigo_slug, util) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE util = VALUES(util)`, [req.session.usuario.id, slug, util == '1' ? 1 : 0]);
    await db.query('UPDATE usuarios SET pontos = pontos + 2 WHERE id = ?', [req.session.usuario.id]);
  } catch (err) { console.error(err); }
  res.redirect('back');
});

// ============================================================
// FAVORITOS
// ============================================================

// favoritar / desfavoritar um personagem (o mesmo botao faz os dois)
app.post('/favoritar', async (req, res) => {
  if (!req.session.usuario) return res.redirect('/login');
  const { slug } = req.body;
  try {
    // ve se ja ta favoritado
    const [existe] = await db.query('SELECT id FROM favoritos WHERE usuario_id = ? AND artigo_slug = ?', [req.session.usuario.id, slug]);
    if (existe.length > 0) {
      // ja era favorito -> tira
      await db.query('DELETE FROM favoritos WHERE usuario_id = ? AND artigo_slug = ?', [req.session.usuario.id, slug]);
    } else {
      // nao era -> adiciona
      await db.query('INSERT INTO favoritos (usuario_id, artigo_slug) VALUES (?, ?)', [req.session.usuario.id, slug]);
    }
  } catch (err) { console.error(err); }
  res.redirect('back');
});

// pagina "Meus Favoritos"
app.get('/favoritos', async (req, res) => {
  if (!req.session.usuario) return res.redirect('/login');
  try {
    const [rows] = await db.query('SELECT artigo_slug FROM favoritos WHERE usuario_id = ? ORDER BY criado_em DESC', [req.session.usuario.id]);

    // cruza os slugs salvos no banco com os dados dos personagens (que ficam nos arquivos)
    const slugsFavoritos = rows.map(r => r.artigo_slug);
    const personagensFavoritos = personagens.filter(p => slugsFavoritos.includes(p.slug));

    res.render('favoritos', { titulo: 'Meus Favoritos — Naruto Wiki', pagina: '', personagens: personagensFavoritos });
  } catch (err) {
    console.error(err);
    res.render('favoritos', { titulo: 'Meus Favoritos — Naruto Wiki', pagina: '', personagens: [] });
  }
});

// sobe a patente do usuario conforme ele vai juntando pontos
async function atualizarPatente(userId) {
  try {
    const [rows] = await db.query('SELECT pontos FROM usuarios WHERE id = ?', [userId]);
    const pontos = rows[0].pontos;
    let patente = 'Estudante';
    if (pontos >= 5000) patente = 'Kage';
    else if (pontos >= 2500) patente = 'Sannin';
    else if (pontos >= 1000) patente = 'ANBU';
    else if (pontos >= 500) patente = 'Jounin';
    else if (pontos >= 200) patente = 'Chunin';
    else if (pontos >= 50) patente = 'Genin';
    await db.query('UPDATE usuarios SET patente = ? WHERE id = ?', [patente, userId]);
  } catch (err) { console.error(err); }
}

// ============================================================
// PERFIL
// ============================================================

app.get('/perfil', async (req, res) => {
  if (!req.session.usuario) return res.redirect('/login');
  try {
    const [rows] = await db.query('SELECT id, nome, email, bio, avatar, pontos, patente, verificado, criado_em FROM usuarios WHERE id = ?', [req.session.usuario.id]);
    if (rows.length === 0) return res.redirect('/logout');
    res.render('perfil', { titulo: 'Meu Perfil — Naruto Wiki', pagina: '', perfil: rows[0] });
  } catch (err) { console.error(err); res.redirect('/'); }
});

app.post('/perfil/editar', async (req, res) => {
  if (!req.session.usuario) return res.redirect('/login');
  const nome = limparTexto(req.body.nome || '');
  const bio  = limparTexto(req.body.bio || '');
  try {
    await db.query('UPDATE usuarios SET nome = ?, bio = ? WHERE id = ?', [nome, bio, req.session.usuario.id]);
    req.session.usuario.nome = nome;
    res.redirect('/perfil');
  } catch (err) { console.error(err); res.redirect('/perfil'); }
});

// ============================================================
// LOGIN DO ADMIN (separado do login normal)
// ============================================================

app.get('/admin/login', (req, res) => {
  if (req.session.adminLogado) return res.redirect('/admin');
  res.render('admin-login', { titulo: 'Admin Login — Naruto Wiki', erro: null });
});

app.post('/admin/login', loginLimiter, (req, res) => {
  const { email, senha } = req.body;
  // credenciais ficam no .env, nao no banco
  if (email === process.env.ADMIN_EMAIL && senha === process.env.ADMIN_SENHA) {
    req.session.adminLogado = true;
    return res.redirect('/admin');
  }
  res.render('admin-login', { titulo: 'Admin Login — Naruto Wiki', erro: 'Credenciais incorretas.' });
});

app.get('/admin/logout', (req, res) => {
  req.session.adminLogado = false;
  res.redirect('/');
});

// ============================================================
// PAINEL DO ADMIN
// ============================================================

app.get('/admin', requireAdmin, async (req, res) => {
  try {
    const [usuarios]    = await db.query('SELECT id, nome, email, pontos, patente, verificado, admin, banido, silenciado_ate FROM usuarios ORDER BY criado_em DESC');
    const [comentarios] = await db.query(`SELECT c.*, u.nome as usuario_nome FROM comentarios c JOIN usuarios u ON c.usuario_id = u.id ORDER BY c.criado_em DESC LIMIT 50`);
    const [artigosBD]   = await db.query('SELECT * FROM artigos ORDER BY criado_em DESC');
    const [[{ total: totalComentarios }]] = await db.query('SELECT COUNT(*) as total FROM comentarios');
    const [[{ total: totalAvaliacoes }]]  = await db.query('SELECT COUNT(*) as total FROM avaliacoes');
    const [[{ total: totalArtigos }]]     = await db.query('SELECT COUNT(*) as total FROM artigos');
    res.render('admin', { titulo: 'Admin — Naruto Wiki', pagina: '', usuarios, comentarios, artigosBD, totalComentarios, totalAvaliacoes, totalArtigos });
  } catch (err) { console.error(err); res.redirect('/'); }
});

app.post('/admin/verificar', requireAdmin, async (req, res) => {
  await db.query('UPDATE usuarios SET verificado = ? WHERE id = ?', [req.body.verificado == '1' ? 1 : 0, req.body.id]);
  res.redirect('/admin');
});

app.post('/admin/silenciar', requireAdmin, async (req, res) => {
  // calcula ate quando o cara fica silenciado
  const ate = new Date(Date.now() + req.body.horas * 60 * 60 * 1000);
  await db.query('UPDATE usuarios SET silenciado_ate = ? WHERE id = ?', [ate, req.body.id]);
  res.redirect('/admin');
});

app.post('/admin/banir', requireAdmin, async (req, res) => {
  await db.query('UPDATE usuarios SET banido = ? WHERE id = ?', [req.body.banido == '1' ? 1 : 0, req.body.id]);
  res.redirect('/admin');
});

app.post('/admin/deletar-comentario', requireAdmin, async (req, res) => {
  await db.query('DELETE FROM comentarios WHERE id = ?', [req.body.id]);
  res.redirect('/admin');
});

// publicar artigo novo (com upload de capa)
app.post('/admin/artigos/criar', requireAdmin, uploadArtigo.single('imagem'), async (req, res) => {
  const titulo   = limparTexto(req.body.titulo || '');
  const conteudo = limparTexto(req.body.conteudo || '');
  const categoria = req.body.categoria;
  const slug = slugify(titulo);
  const imagem = req.file ? '/assets/images/' + req.file.filename : null;
  try {
    await db.query('INSERT INTO artigos (titulo, slug, conteudo, imagem, categoria) VALUES (?, ?, ?, ?, ?)', [titulo, slug, conteudo, imagem, categoria]);
  } catch (err) { console.error(err); }
  res.redirect('/admin');
});

app.post('/admin/artigos/deletar', requireAdmin, async (req, res) => {
  await db.query('DELETE FROM artigos WHERE id = ?', [req.body.id]);
  res.redirect('/admin');
});

// troca uma imagem do site mantendo o mesmo nome de arquivo
app.post('/admin/imagens/upload', requireAdmin, uploadImagem.single('imagem'), (req, res) => {
  res.redirect('/admin');
});

// ============================================================
// LOGIN / REGISTRO / LOGOUT
// ============================================================

app.get('/login', (req, res) => {
  if (req.session.usuario) return res.redirect('/');
  res.render('login', { titulo: 'Entrar — Naruto Wiki', pagina: '', erro: null, sucesso: null });
});
app.post('/login', loginLimiter, async (req, res) => {
  const { email, senha } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (rows.length === 0) return res.render('login', { titulo: 'Entrar — Naruto Wiki', pagina: '', erro: 'E-mail ou senha incorretos.', sucesso: null });

    const usuario = rows[0];
    if (usuario.banido) return res.render('login', { titulo: 'Entrar — Naruto Wiki', pagina: '', erro: 'Esta conta foi banida.', sucesso: null });

    // compara a senha digitada com o hash salvo
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) return res.render('login', { titulo: 'Entrar — Naruto Wiki', pagina: '', erro: 'E-mail ou senha incorretos.', sucesso: null });

    req.session.usuario = { id: usuario.id, nome: usuario.nome, email: usuario.email, admin: usuario.admin, patente: usuario.patente, verificado: usuario.verificado };
    res.redirect('/');
  } catch (err) { console.error(err); res.render('login', { titulo: 'Entrar — Naruto Wiki', pagina: '', erro: 'Erro interno.', sucesso: null }); }
});

app.get('/registrar', (req, res) => {
  if (req.session.usuario) return res.redirect('/');
  res.render('registrar', { titulo: 'Criar Conta — Naruto Wiki', pagina: '', erro: null });
});

app.post('/registrar', async (req, res) => {
  const nome  = limparTexto(req.body.nome || '');
  const { email, senha, confirmar } = req.body;

  if (senha !== confirmar) return res.render('registrar', { titulo: 'Criar Conta — Naruto Wiki', pagina: '', erro: 'As senhas não coincidem.' });

  try {
    // nao deixa cadastrar email repetido
    const [existe] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (existe.length > 0) return res.render('registrar', { titulo: 'Criar Conta — Naruto Wiki', pagina: '', erro: 'Este e-mail já está cadastrado.' });

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    const [result] = await db.query('INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)', [nome, email, senhaCriptografada]);

    // ja loga o usuario direto apos cadastrar
    req.session.usuario = { id: result.insertId, nome, email, admin: false, patente: 'Estudante', verificado: false };
    res.redirect('/');
  } catch (err) { console.error(err); res.render('registrar', { titulo: 'Criar Conta — Naruto Wiki', pagina: '', erro: 'Erro interno.' }); }
});

app.get('/logout', (req, res) => { req.session.destroy(); res.redirect('/'); });

// qualquer rota que nao existe cai aqui
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'Não encontrado — Naruto Wiki', pagina: '' });
});

app.listen(PORT, () => console.log(`Naruto Wiki rodando em http://localhost:${PORT}`));