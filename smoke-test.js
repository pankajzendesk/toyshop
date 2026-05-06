import http from 'node:http';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const APPS = [
  { name: 'Buyer', port: 3000, pages: ['/', '/product-catalog', '/login', '/register', '/shopping-cart'] },
  { name: 'Admin', port: 3001, pages: ['/', '/login', '/products', '/orders'] },
  { name: 'Warehouse', port: 3002, pages: ['/'] },
  { name: 'Inventory', port: 3003, pages: ['/'] },
  { name: 'Shopkeeper', port: 3004, pages: ['/'] },
  { name: 'Delivery', port: 3005, pages: ['/'] }
];

async function checkDatabase() {
  console.log('--- Database Integrity Check ---');
  try {
    // Load DATABASE_URL from .env
    const envContent = readFileSync('.env', 'utf-8');
    const dbUrlMatch = envContent.match(/DATABASE_URL=["']?([^"'\n]+)["']?/);
    
    if (!dbUrlMatch) {
      console.error('[FAIL] DATABASE_URL not found in .env');
      return false;
    }

    // Check connection using the database package
    execSync('npm run generate -w packages/database', { stdio: 'pipe', env: { ...process.env, DATABASE_URL: dbUrlMatch[1] } });
    console.log('[OK] Connection - Established');

    // Use Prisma Client from the database package
    const productOutput = execSync(
      `cd packages/database && npx prisma db execute --stdin <<< "SELECT count(*) FROM \\"Product\\";"`,
      { encoding: 'utf8', env: { ...process.env, DATABASE_URL: dbUrlMatch[1] } }
    );
    const productCountStr = productOutput.match(/\d+/) ? productOutput.match(/\d+/)[0] : '0';
    console.log(`[OK] Product Table - Accessible (Count: ${productCountStr})`);

    const orderOutput = execSync(
      `cd packages/database && npx prisma db execute --stdin <<< "SELECT count(*) FROM \\"Order\\";"`,
      { encoding: 'utf8', env: { ...process.env, DATABASE_URL: dbUrlMatch[1] } }
    );
    const orderCountStr = orderOutput.match(/\d+/) ? orderOutput.match(/\d+/)[0] : '0';
    console.log(`[OK] Order Table - Accessible (Count: ${orderCountStr})\n`);
    
    return true;
  } catch (err) {
    console.error('[FAIL] Database Check - Failed:', err.message);
    return false;
  }
}

async function checkPage(url, path) {
  return new Promise((resolve) => {
    const req = http.get(`${url}${path}`, (res) => {
      const status = res.statusCode === 200 || res.statusCode === 307 || res.statusCode === 308;
      console.log(`[${status ? 'OK' : 'FAIL'}] ${path} - Status: ${res.statusCode}`);
      resolve(status);
    });
    
    req.on('error', (err) => {
      console.log(`[ERROR] ${path} - ${err.code}`);
      resolve(false);
    });

    req.setTimeout(10000, () => {
      console.log(`[TIMEOUT] ${path}`);
      req.destroy();
      resolve(false);
    });
  });
}

async function runTests() {
  console.log('Starting smoke tests for all applications...\n');
  let allPassed = true;

  // 1. Database Check
  try {
    const dbPassed = await checkDatabase();
    if (!dbPassed) allPassed = false;
  } catch (err) {
    console.error('Unexpected error during database check:', err);
    allPassed = false;
  }

  // 2. Check each app
  for (const app of APPS) {
    console.log(`--- ${app.name} App (Port ${app.port}) ---`);
    const baseUrl = `http://localhost:${app.port}`;
    
    for (const path of app.pages) {
      try {
        const passed = await checkPage(baseUrl, path);
        if (!passed) allPassed = false;
      } catch (err) {
        console.error(`Error checking page ${path}:`, err);
        allPassed = false;
      }
    }
    console.log('');
  }

  console.log('--- Result ---');
  if (allPassed) {
    console.log('✅ All applications and pages loaded successfully!');
    process.exit(0);
  } else {
    console.log('❌ Some checks failed. Please ensure:');
    console.log('   - Docker containers are running (docker compose up -d)');
    console.log('   - All apps are running (npm run dev:all)');
    console.log('   - Database is seeded (bash setup-db.sh)');
    process.exit(1);
  }
}

try {
  await runTests();
} catch (e) {
  console.error('Smoke test runner failed:', e);
  process.exit(1);
}
