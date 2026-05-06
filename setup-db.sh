#!/bin/bash

# setup-db.sh - Automated script to initialize a fresh PostgreSQL database for GadgetToyShop

echo "🚀 Starting Database Initialization..."

# 1. Check if .env exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found. Please create one based on .env.example"
    exit 1
fi

# 2. Verify DATABASE_URL is set
if ! grep -q "DATABASE_URL" .env; then
    echo "❌ Error: DATABASE_URL not found in .env"
    exit 1
fi

echo "✅ Environment configured."

# 3. Push the schema to the new DB
echo "📦 Pushing Prisma schema to the database..."
npm run db:push

if [ $? -ne 0 ]; then
    echo "❌ Error: Failed to push schema. Check your DATABASE_URL and network."
    exit 1
fi
echo "✅ Schema pushed successfully."

# 4. Generate Prisma Client
echo "⚙️  Generating Prisma Client..."
npm run db:generate
echo "✅ Client generated."

# 5. Seed the database
echo "🌱 Seeding initial data (Products, Categories, Admin)..."
npm run seed -w packages/database

if [ $? -ne 0 ]; then
    echo "❌ Error: Seeding failed."
    exit 1
fi

echo ""
echo "🎉 SUCCESS! Your new database is ready to use."
echo "----------------------------------------------"
echo "You can now start the applications with:"
echo "All apps: npm run dev:all"
echo "Buyer only: npm run dev:buyer"
echo "Admin only: npm run dev:admin"
echo "----------------------------------------------"
echo "Admin Login: admin@toyshop.com"
echo "----------------------------------------------"
