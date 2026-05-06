import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/shop_data'
});

async function main() {
  const result = await pool.query('SELECT id, name, email, phone, role, "isActive" FROM "User" ORDER BY "createdAt" DESC;');
  console.log(result.rows);
  await pool.end();
}

main().catch(console.error);
