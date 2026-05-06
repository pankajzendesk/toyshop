import { PrismaClient } from './node_modules/.prisma/client/index.js';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const user = await prisma.user.findUnique({
    where: { email: 'meta@gmail.com' }
  });
  
  console.log('User found:', user);
  
  if (!user) {
    console.log('\n❌ User meta@gmail.com does NOT exist in database');
  } else {
    console.log('\n✅ User details:');
    console.log('- Name:', user.name);
    console.log('- Email:', user.email);
    console.log('- Role:', user.role);
    console.log('- Password:', user.password);
    console.log('- Is Active:', user.isActive);
  }
}

main().catch(console.error).finally(() => prisma.$disconnect());
