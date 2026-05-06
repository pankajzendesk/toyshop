import prisma from './src/lib/prisma';

async function main() {
  const categories = await prisma.navCategory.findMany();
  console.log('NavCategories:');
  console.log(JSON.stringify(categories, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
