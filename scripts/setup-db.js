require('dotenv').config();

const fs = require('fs/promises');
const path = require('path');
const db = require('../db');

async function setupDatabase() {
  const schemaPath = path.join(__dirname, '..', 'sql', 'schema.sql');
  const schemaSql = await fs.readFile(schemaPath, 'utf8');

  await db.query(schemaSql);
  console.log('Database schema applied successfully.');
}

setupDatabase()
  .catch((error) => {
    console.error('Failed to apply database schema.');
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    db.pool.end();
  });
