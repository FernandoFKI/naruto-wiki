// ============================================================
// migrar-aldeias.js — roda UMA vez pra jogar as aldeias do arquivo pro banco
// Como usar: na raiz do projeto, rode no terminal:  node migrar-aldeias.js
// Pode apagar esse arquivo depois que rodar com sucesso.
// ============================================================

require('dotenv').config();
const db      = require('./db');
const aldeias = require('./data/aldeias');

async function migrar() {
  console.log(`Migrando ${aldeias.length} aldeias...`);

  for (const a of aldeias) {
    try {
      await db.query(
        'INSERT INTO aldeias (slug, nome, apelido, pais, lider, lider_atual, img, descricao) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [a.slug, a.nome, a.apelido, a.pais, a.lider, a.liderAtual, a.img, a.desc]
      );
      console.log(`  ok: ${a.nome}`);
    } catch (err) {
      console.error(`  ERRO na aldeia ${a.nome}:`, err.message);
    }
  }

  console.log('Migracao finalizada!');
  process.exit(0);
}

migrar();
