// ============================================================
// migrar-jutsus.js — roda UMA vez pra jogar os jutsus do arquivo pro banco
// Como usar: na raiz do projeto, rode no terminal:  node migrar-jutsus.js
// Pode apagar esse arquivo depois que rodar com sucesso.
// ============================================================

require('dotenv').config();
const db     = require('./db');
const jutsus = require('./data/jutsus');

async function migrar() {
  console.log(`Migrando ${jutsus.length} jutsus...`);

  for (const j of jutsus) {
    try {
      // insere o jutsu na tabela principal
      const [resultado] = await db.query(
        'INSERT INTO jutsus (slug, nome, tipo, elemento, rank_letra, criador, img, descricao) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [j.slug, j.nome, j.tipo, j.elemento, j.rank, j.criador, j.img, j.desc]
      );

      const jutsuId = resultado.insertId;   // o id que o banco deu pra esse jutsu

      // insere cada usuario do jutsu na tabela de ligacao
      for (const usuario of j.usuarios) {
        await db.query(
          'INSERT INTO jutsu_usuarios (jutsu_id, usuario) VALUES (?, ?)',
          [jutsuId, usuario]
        );
      }

      console.log(`  ok: ${j.nome} (${j.usuarios.length} usuarios)`);
    } catch (err) {
      console.error(`  ERRO no jutsu ${j.nome}:`, err.message);
    }
  }

  console.log('Migracao finalizada!');
  process.exit(0);   // encerra o script
}

migrar();
