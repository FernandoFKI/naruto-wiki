// ============================================================
// db.js — Conexão com MySQL
// Coloque em: naruto-wiki-node/db.js
// ============================================================

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:     process.env.DB_HOST,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port:     process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit:    10,
  ssl: { rejectUnauthorized: false }
});

// Testa a conexão ao iniciar
pool.getConnection()
  .then(conn => {
    console.log('MySQL conectado com sucesso!');
    conn.release();
  })
  .catch(err => {
    console.error('Erro ao conectar no MySQL:', err.message);
  });

module.exports = pool;
