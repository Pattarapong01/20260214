const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mydb',
  password: 'Admin123',
  port: 5432,
})

pool.on('connect', client => {
  client.query("SET search_path TO public");
});

module.exports = pool;