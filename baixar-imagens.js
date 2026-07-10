#!/usr/bin/env node
/**
 * baixar-imagens.js
 * Baixa imagens de personagens da Narutopedia (naruto.fandom.com)
 * e salva em public/assets/images/galeria/ como slug-1.jpg, slug-2.jpg, slug-3.jpg
 *
 * Uso: node baixar-imagens.js
 *
 * Estratégia:
 *  • Imagem 1  → prop=pageimages  (retrato principal do infobox — sempre a melhor)
 *  • Imagens 2‒3 → prop=images filtrado pelo nome do personagem
 *  • Fallback     → primeiras imagens úteis da página se não houver com o nome
 */

'use strict';

const https  = require('https');
const http   = require('http');
const fs     = require('fs');
const path   = require('path');
const { URL } = require('url');

// ─── Configurações ─────────────────────────────────────────────────────────────
const DEST_DIR             = path.join(__dirname, 'public', 'assets', 'images', 'galeria');
const WIKI_API             = 'https://naruto.fandom.com/api.php';
const IMG_LARGURA          = 500;    // largura das thumbnails (px)
const MAX_POR_CHAR         = 3;
const DELAY_ENTRE_IMGS     = 1000;   // ms entre cada download de imagem
const DELAY_ENTRE_CHARS    = 800;    // ms entre personagens
const PULAR_SE_EXISTE      = true;   // não re-baixa se slug-1.jpg já existir

// ─── Lista de slugs ─────────────────────────────────────────────────────────────
const SLUGS = [
  'naruto','sasuke','sakura','kakashi','itachi','gaara','jiraiya','tsunade',
  'minato','madara','hinata','rock-lee','neji','shikamaru','obito','orochimaru',
  'deidara','kabuto','konan','killer-bee','sasori','kisame','hidan','kakuzu',
  'nagato','might-guy','sai','yamato','zabuza','haku','temari','kankuro',
  'shino','ino','choji','kiba','kurenai','asuma','konohamaru','kushina',
  'hiruzen','danzo','iruka','hiashi','chiyo','anko','hanabi','shisui',
  'mei','suigetsu','karin','jugo','kimimaro','guren','zetsu','raikage',
  'onoki','kurotsuchi','chojuro','mifune','yugito','fuu','ao','yagura',
  'utakata','izuna','fugaku','mikoto','yahiko','akamaru','hagoromo',
  'hamura','kaguya','ashura','indra','toneri',
];

// ─── Slug → título da página na Narutopedia (inglês) ──────────────────────────
const TITULO = {
  'naruto':       'Naruto_Uzumaki',
  'sasuke':       'Sasuke_Uchiha',
  'sakura':       'Sakura_Haruno',
  'kakashi':      'Kakashi_Hatake',
  'itachi':       'Itachi_Uchiha',
  'gaara':        'Gaara',
  'jiraiya':      'Jiraiya',
  'tsunade':      'Tsunade',
  'minato':       'Minato_Namikaze',
  'madara':       'Madara_Uchiha',
  'hinata':       'Hinata_Hyūga',
  'rock-lee':     'Rock_Lee',
  'neji':         'Neji_Hyūga',
  'shikamaru':    'Shikamaru_Nara',
  'obito':        'Obito_Uchiha',
  'orochimaru':   'Orochimaru',
  'deidara':      'Deidara',
  'kabuto':       'Kabuto_Yakushi',
  'konan':        'Konan',
  'killer-bee':   'Killer_B',        // wiki usa "B", não "Bee"
  'sasori':       'Sasori',
  'kisame':       'Kisame_Hoshigaki',
  'hidan':        'Hidan',
  'kakuzu':       'Kakuzu',
  'nagato':       'Nagato',
  'might-guy':    'Might_Guy',
  'sai':          'Sai',
  'yamato':       'Yamato',
  'zabuza':       'Zabuza_Momochi',
  'haku':         'Haku',
  'temari':       'Temari',
  'kankuro':      'Kankurō',
  'shino':        'Shino_Aburame',
  'ino':          'Ino_Yamanaka',
  'choji':        'Chōji_Akimichi',
  'kiba':         'Kiba_Inuzuka',
  'kurenai':      'Kurenai_Yūhi',
  'asuma':        'Asuma_Sarutobi',
  'konohamaru':   'Konohamaru_Sarutobi',
  'kushina':      'Kushina_Uzumaki',
  'hiruzen':      'Hiruzen_Sarutobi',
  'danzo':        'Danzō_Shimura',
  'iruka':        'Iruka_Umino',
  'hiashi':       'Hiashi_Hyūga',
  'chiyo':        'Chiyo',
  'anko':         'Anko_Mitarashi',
  'hanabi':       'Hanabi_Hyūga',
  'shisui':       'Shisui_Uchiha',
  'mei':          'Mei_Terumī',
  'suigetsu':     'Suigetsu_Hōzuki',
  'karin':        'Karin',
  'jugo':         'Jūgo',
  'kimimaro':     'Kimimaro',
  'guren':        'Guren',
  'zetsu':        'Black_Zetsu',
  'raikage':      'A (Fourth Raikage)', // wiki usa "A (Fourth Raikage)", não só "A"
  'onoki':        'Ōnoki',             // macron necessário
  'kurotsuchi':   'Kurotsuchi',
  'chojuro':      'Chōjūrō',          // macrons necessários
  'mifune':       'Mifune',
  'yugito':       'Yugito_Nii',
  'fuu':          'Fū',               // macron necessário
  'ao':           'Ao',
  'yagura':       'Yagura_Karatachi',
  'utakata':      'Utakata',
  'izuna':        'Izuna_Uchiha',
  'fugaku':       'Fugaku_Uchiha',
  'mikoto':       'Mikoto_Uchiha',
  'yahiko':       'Yahiko',
  'akamaru':      'Akamaru',
  'hagoromo':     'Hagoromo_Ōtsutsuki',
  'hamura':       'Hamura_Ōtsutsuki',
  'kaguya':       'Kaguya_Ōtsutsuki',
  'ashura':       'Asura_Ōtsutsuki',  // wiki usa "Asura", não "Ashura"
  'indra':        'Indra_Ōtsutsuki',
  'toneri':       'Toneri_Ōtsutsuki',
};

// Palavras-chave alternativas para filtrar imagens quando o título é curto/ambíguo
const KEYWORDS_EXTRA = {
  'raikage': ['raikage'],
  'fuu':     ['fu'],       // Fū tem só 2 chars — força busca por "fu"
  'ao':      ['ao'],
  'chojuro': ['chojuro'],  // Chōjūrō — evita problemas com acento no grep
  'onoki':   ['onoki'],    // Ōnoki — mesma razão
};

// ─── Padrões de exclusão — ícones e elementos de UI ───────────────────────────
const EXCLUIR = [
  /nature[_\s]icon/i,
  /classification[_\s]icon/i,
  /kekkei[_\s]icon/i,
  /rank[_\s]icon/i,
  /[_-]symbol\.(png|jpg|jpeg)$/i,
  /village[_\s]symbol/i,
  /hidden[_\s](leaf|sand|mist|cloud|rock|rain|sound|stone)/i,
  /wiki[_\s]wordmark/i,
  /narutopedia/i,
  /favicon/i,
  /chakra[_\s]icon/i,
  /blank[_\s]image/i,
  /placeholder/i,
  /logo\.(png|jpg|jpeg)$/i,
  /\bscroll\b/i,
  /edit[_\s]button/i,
];

// ─── Helpers ───────────────────────────────────────────────────────────────────

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function fetchJSON(url, saltos = 0) {
  return new Promise((resolve, reject) => {
    if (saltos > 5) return reject(new Error('Muitos redirects'));
    const opts = { headers: { 'User-Agent': 'NarutoWikiBot/1.0 (script educacional)' } };
    https.get(url, opts, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        res.resume();
        return fetchJSON(res.headers.location, saltos + 1).then(resolve).catch(reject);
      }
      let raw = '';
      res.on('data', d => raw += d);
      res.on('end', () => {
        try { resolve(JSON.parse(raw)); }
        catch(e) { reject(new Error('JSON inválido')); }
      });
    }).on('error', reject);
  });
}

function downloadArquivo(srcUrl, destPath, saltos = 0) {
  return new Promise((resolve, reject) => {
    if (saltos > 5) return reject(new Error('Muitos redirects'));
    let parsed;
    try { parsed = new URL(srcUrl); }
    catch(e) { return reject(new Error('URL inválida: ' + srcUrl)); }

    const proto = parsed.protocol === 'https:' ? https : http;
    const opts  = { headers: { 'User-Agent': 'NarutoWikiBot/1.0' } };

    proto.get(srcUrl, opts, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        res.resume();
        return downloadArquivo(res.headers.location, destPath, saltos + 1)
          .then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error('HTTP ' + res.statusCode));
      }
      const ws = fs.createWriteStream(destPath);
      res.pipe(ws);
      ws.on('finish', resolve);
      ws.on('error', err => {
        try { fs.unlinkSync(destPath); } catch(_) {}
        reject(err);
      });
    }).on('error', err => {
      try { fs.unlinkSync(destPath); } catch(_) {}
      reject(err);
    });
  });
}

// ─── Extrai palavras-chave do título pra filtrar imagens adicionais ────────────
function palavrasChave(slug, titulo) {
  if (KEYWORDS_EXTRA[slug]) return KEYWORDS_EXTRA[slug];
  // palavras do título com mais de 1 char (evita "A", "B", etc.)
  return titulo.split('_').filter(w => w.length > 2).map(w => w.toLowerCase());
}

// Retorna true se o nome do arquivo contém alguma das palavras-chave
function contemKeyword(filename, kws) {
  if (kws.length === 0) return true; // sem filtro → aceita tudo
  const lower = filename.toLowerCase();
  return kws.some(k => lower.includes(k));
}

function eImagemUtil(filename) {
  if (!/\.(jpg|jpeg|png)$/i.test(filename)) return false;
  return !EXCLUIR.some(rx => rx.test(filename));
}

// ─── Consultas à API ───────────────────────────────────────────────────────────

// Retorna { thumb: url|null, imagens: ['File:...', ...] }
async function consultarPagina(titulo) {
  const url = WIKI_API +
    '?action=query' +
    '&titles=' + encodeURIComponent(titulo) +
    '&prop=pageimages|images' +
    '&pithumbsize=' + IMG_LARGURA +
    '&imlimit=50' +
    '&format=json';

  const data  = await fetchJSON(url);
  const pages = data.query?.pages;
  if (!pages) return { thumb: null, imagens: [] };

  const page = Object.values(pages)[0];
  if (!page || page.missing !== undefined) return { thumb: null, imagens: [] };

  const thumb   = page.thumbnail?.source || null;
  const imagens = (page.images || []).map(i => i.title).filter(eImagemUtil);

  return { thumb, imagens };
}

// Dado um array de 'File:...' retorna URLs diretas (thumbnails redimensionadas)
async function obterURLs(fileTitles) {
  if (fileTitles.length === 0) return [];
  const results = [];
  for (let i = 0; i < fileTitles.length; i += 10) {
    const batch = fileTitles.slice(i, i + 10).join('|');
    const url = WIKI_API +
      '?action=query' +
      '&titles=' + encodeURIComponent(batch) +
      '&prop=imageinfo&iiprop=url&iiurlwidth=' + IMG_LARGURA +
      '&format=json';
    const data  = await fetchJSON(url);
    const pages = data.query?.pages || {};
    for (const p of Object.values(pages)) {
      const info = p.imageinfo?.[0];
      if (info) results.push(info.thumburl || info.url);
    }
    if (i + 10 < fileTitles.length) await sleep(300);
  }
  return results;
}

// ─── Processamento de um personagem ───────────────────────────────────────────

async function processarPersonagem(slug) {
  const titulo = TITULO[slug] || slug;
  const kws    = palavrasChave(slug, titulo);
  const base   = path.join(DEST_DIR, slug);

  // Pula se slug-1.jpg já existir
  if (PULAR_SE_EXISTE && fs.existsSync(base + '-1.jpg')) {
    return { slug, baixadas: 0, pulado: true };
  }

  // 1. Consulta simultânea: imagem principal + lista de imagens da página
  const { thumb, imagens } = await consultarPagina(titulo);

  if (!thumb && imagens.length === 0) {
    return { slug, baixadas: 0, aviso: 'página não encontrada ou sem imagens' };
  }

  // 2. Monta lista de "File:..." adicionais filtradas pelo nome do personagem
  //    (exclui redundância se a thumb vier da mesma imagem)
  const adicionais = imagens
    .filter(f => contemKeyword(f, kws))
    .slice(0, MAX_POR_CHAR - 1); // reserva slot 1 pra thumb

  // Se não achou suficientes com keyword, completa com primeiras úteis
  let extras = adicionais.slice();
  if (extras.length < MAX_POR_CHAR - 1) {
    const restantes = imagens
      .filter(f => !extras.includes(f))
      .slice(0, MAX_POR_CHAR - 1 - extras.length);
    extras = extras.concat(restantes);
  }

  // 3. Obtém URLs dos extras
  const extrasURLs = extras.length > 0 ? await obterURLs(extras) : [];
  await sleep(400);

  // 4. Monta array final de URLs (thumb primeiro, extras depois)
  const todasURLs = [];
  if (thumb) todasURLs.push(thumb);
  for (const u of extrasURLs) {
    if (todasURLs.length >= MAX_POR_CHAR) break;
    if (u && u !== thumb) todasURLs.push(u);
  }

  // 5. Baixa
  let baixadas = 0;
  for (let i = 0; i < todasURLs.length; i++) {
    const dest = `${base}-${i + 1}.jpg`;
    // Ajusta URL pra thumbnail se vier sem parâmetro de tamanho
    let src = todasURLs[i];
    // Fandom CDN: garante escala pedida quando a URL é da revisão original
    if (src.includes('/revision/latest') && !src.includes('scale-to-width')) {
      src = src.replace(/\/revision\/latest.*/, `/revision/latest/scale-to-width-down/${IMG_LARGURA}`);
    }
    await downloadArquivo(src, dest);
    baixadas++;
    if (i + 1 < todasURLs.length) await sleep(DELAY_ENTRE_IMGS);
  }

  return { slug, titulo, baixadas, disponiveis: todasURLs.length };
}

// ─── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  if (!fs.existsSync(DEST_DIR)) {
    fs.mkdirSync(DEST_DIR, { recursive: true });
    console.log('Pasta criada: ' + DEST_DIR);
  }

  const resumo = [];
  const total  = SLUGS.length;

  console.log('Narutopedia Image Downloader');
  console.log('━'.repeat(56));
  console.log(`Destino  : ${DEST_DIR}`);
  console.log(`Tamanho  : ${IMG_LARGURA}px  |  Máx por personagem: ${MAX_POR_CHAR}`);
  console.log(`Delays   : ${DELAY_ENTRE_IMGS}ms (entre imgs), ${DELAY_ENTRE_CHARS}ms (entre personagens)`);
  console.log('━'.repeat(56) + '\n');

  for (let idx = 0; idx < total; idx++) {
    const slug   = SLUGS[idx];
    const titulo = TITULO[slug] || slug;
    const pfx    = `[${String(idx + 1).padStart(2)}/${total}]`;
    process.stdout.write(`${pfx} ${slug.padEnd(16)} (${titulo.padEnd(24)})  `);

    try {
      const r = await processarPersonagem(slug);

      if (r.pulado) {
        console.log('⏭  pulado (slug-1.jpg já existe)');
      } else if (r.baixadas === 0) {
        console.log('⚠  ' + (r.aviso || 'nenhuma imagem'));
      } else {
        console.log(`✓  ${r.baixadas}/${r.disponiveis} baixada(s)`);
      }
      resumo.push(r);
    } catch(err) {
      console.log('✗  ERRO: ' + err.message.slice(0, 70));
      resumo.push({ slug, baixadas: 0, erro: err.message });
    }

    await sleep(DELAY_ENTRE_CHARS);
  }

  // ─── Resumo final ────────────────────────────────────────────────────────────
  let totalBaixadas = 0, pulados = 0, semImg = 0, erros = 0;

  console.log('\n' + '═'.repeat(56));
  console.log('  RESUMO POR PERSONAGEM');
  console.log('═'.repeat(56));

  for (const r of resumo) {
    const n = r.baixadas || 0;
    totalBaixadas += n;
    if (r.pulado)       pulados++;
    else if (r.erro)    erros++;
    else if (n === 0)   semImg++;

    const status = r.pulado         ? '⏭  já existia'
                 : r.erro           ? '✗  ' + r.erro.slice(0, 50)
                 : n === 0          ? '⚠  ' + (r.aviso || 'sem imagens')
                 :                    `✓  ${n} imagem(ns)`;

    console.log(`  ${r.slug.padEnd(18)} ${status}`);
  }

  console.log('─'.repeat(56));
  console.log(`  Total baixadas  : ${totalBaixadas}`);
  console.log(`  Pulados         : ${pulados}`);
  console.log(`  Sem imagens     : ${semImg}`);
  console.log(`  Erros           : ${erros}`);
  console.log('═'.repeat(56));

  if (erros > 0 || semImg > 0) {
    console.log('\n  Dica: erros geralmente indicam título de página errado.');
    console.log('  Verifique em naruto.fandom.com/wiki/<TITULO> e ajuste');
    console.log('  o objeto TITULO no topo do arquivo.');
    console.log('  Ex.: "raikage" → tente "A" ou "Fourth_Raikage".');
  }
}

main().catch(err => {
  console.error('\nErro fatal:', err.message);
  process.exit(1);
});
