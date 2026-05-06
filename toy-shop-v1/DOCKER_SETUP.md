# Docker Setup for Toy Shop App

This guide explains how to build and run the Toy Shop application using Docker.

## Prerequisites

- Docker (version 20.10+)
- Docker Compose (version 2.0+)

## Quick Start

### Option 1: Using External Database (Recommended)

```bash
# Copy environment file
cp .env.docker .env.local

# Edit .env.local with your external database credentials
# DATABASE_URL="postgresql://user:password@your-db-host:5432/dbname"

# Build and run app only (no local database)
docker-compose up -d app

# View logs
docker-compose logs -f app
```

### Option 2: Using Local PostgreSQL

```bash
# Copy environment file
cp .env.docker .env.local

# Build and run with local PostgreSQL
docker-compose up -d

# View logs
docker-compose logs -f app
docker-compose logs -f postgres
```

### Initialize Database

```bash
# Run Prisma migrations
docker-compose exec app npx prisma migrate deploy

# Seed database (optional)
docker-compose exec app npm run seed
```

The app will be available at `http://localhost:3000`

## Docker Services

### PostgreSQL Database
- **Container**: `toy-shop-postgres`
- **Port**: `5432`
- **Default Credentials**: 
  - User: `admin`
  - Password: `admin123`
  - Database: `shop_data`

### Next.js Application
- **Container**: `toy-shop-app`
- **Port**: `3000`
- **URL**: `http://localhost:3000`

## Common Commands

### Start App Only (with external database)
```bash
docker-compose up -d app
```

### Start App with Local Database
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### Stop and Remove Volumes
```bash
docker-compose down -v
```

### View Logs
```bash
# App only
docker-compose logs -f app

# All services
docker-compose logs -f

# Specific service
docker-compose logs -f postgres
```

### Access Local Database
```bash
# Only if using docker-compose postgres
docker-compose exec postgres psql -U admin -d shop_data
```

### Run Commands in App Container
```bash
# Install packages
docker-compose exec app npm install

# Run Prisma commands
docker-compose exec app npx prisma db push
docker-compose exec app npx prisma generate

# Run scripts
docker-compose exec app npm run seed
```

### Rebuild Image
```bash
docker-compose build --no-cache
```

## Environment Variables

### For External Database

Create a `.env.local` file with your external database:

```env
# External Database (AWS RDS, DigitalOcean, etc.)
DATABASE_URL="postgresql://user:password@db.example.com:5432/shop_data"

# Next.js
NODE_ENV=production
NEXT_PUBLIC_SHOP_NAME=Gadget Toy Shop

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key-here

# Port (optional)
PORT=3000
```

### For Local PostgreSQL

If using the included PostgreSQL service:

```env
# Database
DATABASE_URL="postgresql://admin:admin123@postgres:5432/shop_data"

# Next.js
NODE_ENV=production
NEXT_PUBLIC_SHOP_NAME=Gadget Toy Shop

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key-here

# Port (optional)
PORT=3000
```

## Production Deployment

### 1. Security Checklist

- [ ] Change `NEXTAUTH_SECRET` to a strong random value
- [ ] Change database credentials (`DB_USER`, `DB_PASSWORD`)
- [ ] Set `NODE_ENV=production`
- [ ] Use a reverse proxy (nginx) with SSL
- [ ] Configure proper backup strategy for database
- [ ] Set up monitoring and logging

### 2. Docker Registry Setup

```bash
# Login to Docker registry (e.g., Docker Hub)
docker login

# Tag image
docker tag toy-shop:latest your-registry/toy-shop:latest

# Push image
docker push your-registry/toy-shop:latest
```

### 3. Production Compose File

For production, use `docker-compose.prod.yml`:

```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## Troubleshooting

### App fails to start
```bash
# Check logs
docker-compose logs app

# Verify database connection
docker-compose exec app curl http://postgres:5432
```

### Database connection issues
```bash
# Check if postgres is running
docker-compose exec postgres pg_isready -U admin

# View postgres logs
docker-compose logs postgres
```

### Port already in use
```bash
# Change ports in docker-compose.yml or use environment variables
docker-compose up -d -p "3001:3000"
```

### Need to rebuild
```bash
docker-compose build --no-cache
docker-compose up -d
```

## Database Configuration

### External Database (Cloud Hosted)
**Best for**: Production, team environments, managed services
- AWS RDS, DigitalOcean, Google Cloud SQL, Azure Database, etc.
- No local database container needed
- Simplified docker-compose (app only)
- Set `DATABASE_URL` environment variable

### Local PostgreSQL Container
**Best for**: Development, testing, local environments
- Included PostgreSQL service in docker-compose
- Automatic setup and teardown
- Data persists in Docker volume
- Easy to reset: `docker-compose down -v`

## File Structure

```
.
├── Dockerfile              # Multi-stage build
├── docker-compose.yml      # Services definition
├── .dockerignore          # Files to exclude from build
├── .env.docker            # Example environment file
└── DOCKER_SETUP.md        # This file
```

## Performance Tips

1. **Use .dockerignore** - Reduces build context size
2. **Multi-stage build** - Smaller final image (~200MB)
3. **Alpine images** - Lightweight base images
4. **Volume mounts** - For database persistence
5. **Health checks** - Ensures service reliability

## Support

For issues or questions:
1. Check Docker Compose logs: `docker-compose logs -f`
2. Verify environment variables: `docker-compose config`
3. Review the Dockerfile for build steps
4. Check Prisma schema compatibility

---

**Last Updated**: May 5, 2026
