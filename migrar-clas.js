// ============================================================
// migrar-clas.js — roda UMA vez pra jogar os clas do arquivo pro banco
// Como usar: na raiz do projeto, rode no terminal:  node migrar-clas.js
// Pode apagar esse arquivo depois que rodar com sucesso.
// ============================================================

require('dotenv').config();
const db   = require('./db');
const clas = require('./data/clas');

async function migrar() {
  console.log(`Migrando ${clas.length} clas...`);

  for (const c of clas) {
    try {
      // insere o cla na tabela principal
      const [resultado] = await db.query(
        'INSERT INTO clas (slug, nome, aldeia, img, kekkei, descricao) VALUES (?, ?, ?, ?, ?, ?)',
        [c.slug, c.nome, c.aldeia, c.img, c.kekkei, c.desc]
      );

      const claId = resultado.insertId;   // o id que o banco deu pra esse cla

      // insere cada membro do cla na tabela de ligacao
      for (const membro of c.membros) {
        await db.query(
          'INSERT INTO cla_membros (cla_id, membro) VALUES (?, ?)',
          [claId, membro]
        );
      }

      console.log(`  ok: ${c.nome} (${c.membros.length} membros)`);
    } catch (err) {
      console.error(`  ERRO no cla ${c.nome}:`, err.message);
    }
  }

  console.log('Migracao finalizada!');
  process.exit(0);
}

migrar();
