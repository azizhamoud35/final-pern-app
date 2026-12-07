// Final PERN App — PostgreSQL connection pool
// Docker: postgres:16 on port 5433 (host) → 5432 (container)
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT || 5433,
  database: process.env.PGDATABASE || 'pernapp',
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'pernapp123',
});

module.exports = pool;
