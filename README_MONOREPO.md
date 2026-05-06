# Toy Shop Monorepo

This project has been split into 6 separate applications that share a central PostgreSQL database.

## Applications & Ports

| Application | Port | Directory | Focus |
| :--- | :--- | :--- | :--- |
| **Buyer** | 3000 | `apps/buyer` | Customer Shop, Cart, Account |
| **Admin** | 3001 | `apps/admin` | Store Management Dashboard |
| **Warehouse** | 3002 | `apps/warehouse` | Packers, Shippers, Order Fulfillment |
| **Inventory** | 3003 | `apps/inventory` | Stock Levels & Log Management |
| **Shopkeeper** | 3004 | `apps/shopkeeper` | Shopkeeper / POS interface |
| **Delivery** | 3005 | `apps/delivery` | Delivery Champion interface |

## Shared Packages

- `packages/database`: Central Prisma schema and client.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Initialize Database**:
   ```bash
   npm run db:generate
   npm run db:push
   ```

3. **Run Applications**:
   - To run everything: `npm run dev:all`
   - To run specific apps:
     - `npm run dev:buyer`
     - `npm run dev:admin`
     - `npm run dev:warehouse`
     - `npm run dev:inventory`
     - `npm run dev:shopkeeper`
     - `npm run dev:delivery`

## Database Connection
All app connect to the same PostgreSQL database defined in the root `.env` file.
