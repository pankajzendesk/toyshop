import { PrismaClient } from './node_modules/.prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function initializeStaff() {
  console.log('Initializing staff users...');

  const staffAccounts = [
    // Shipment managers
    {
      name: 'Packer',
      lastName: 'Simple',
      email: 'packer@toyshop.com',
      password: 'shipper simple',
      role: 'shipment',
      phone: '9876543210'
    },
    {
      name: 'Shipment',
      lastName: 'Manager',
      email: 'shipment@toyshop.com',
      password: 'password123',
      role: 'shipment',
      phone: '9876543211'
    },
    // Warehouse managers
    {
      name: 'Warehouse',
      lastName: 'Manager',
      email: 'warehouse@toyshop.com',
      password: 'password123',
      role: 'warehouse_manager',
      phone: '9876543212'
    },
    // Inventory manager
    {
      name: 'Inventory',
      lastName: 'Manager',
      email: 'inventory@toyshop.com',
      password: 'password123',
      role: 'inventory_manager',
      phone: '9876543213'
    },
    // Delivery champion
    {
      name: 'Delivery',
      lastName: 'Champion',
      email: 'delivery@toyshop.com',
      password: 'password123',
      role: 'delivery_champion',
      phone: '9876543214'
    },
    // Shopkeeper
    {
      name: 'Shop',
      lastName: 'Keeper',
      email: 'shopkeeper@toyshop.com',
      password: 'password123',
      role: 'shopkeeper',
      phone: '9876543215'
    }
  ];

  for (const account of staffAccounts) {
    try {
      const user = await prisma.user.upsert({
        where: { email: account.email },
        update: {
          name: account.name,
          lastName: account.lastName,
          password: account.password,
          role: account.role,
          phone: account.phone,
          isActive: true
        },
        create: {
          name: account.name,
          lastName: account.lastName,
          email: account.email,
          password: account.password,
          role: account.role,
          phone: account.phone,
          isActive: true
        }
      });
      console.log(`✅ ${account.role}: ${user.email}`);
    } catch (error) {
      console.error(`❌ Failed to create ${account.email}:`, error);
    }
  }

  console.log('\n📋 Staff Credentials:');
  console.log('Packer: packer@toyshop.com / shipper simple');
  console.log('Shipment: shipment@toyshop.com / password123');
  console.log('Warehouse: warehouse@toyshop.com / password123');
  console.log('Inventory: inventory@toyshop.com / password123');
  console.log('Delivery: delivery@toyshop.com / password123');
  console.log('Shopkeeper: shopkeeper@toyshop.com / password123');
}

initializeStaff()
  .catch((e) => {
    console.error('Init failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
