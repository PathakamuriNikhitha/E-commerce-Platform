# ShopEasy - E-Commerce Platform

React + Node.js + Express.js + PostgreSQL.

## Features
- 12 products stored in PostgreSQL
- Search and category filter
- Product details
- Shopping cart
- Quantity controls
- Simple checkout message
- REST API with GET/POST/PUT/DELETE product routes

## PostgreSQL setup
1. Install PostgreSQL and remember the password for the `postgres` user.
2. Open SQL Shell (psql) or pgAdmin.
3. Create the database:
```sql
CREATE DATABASE ecommerce_db;
```
4. Connect to it:
```sql
\c ecommerce_db
```
5. Run the complete contents of `backend/schema.sql`.
6. Copy `backend/.env.example` to `backend/.env`.
7. Put your PostgreSQL password in `.env`.

Example:
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=ecommerce_db
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_PORT=5432
```

## Run in VS Code

### Backend
Open Terminal 1:
```bash
cd backend
npm install
npm start
```
Expected:
`Connected to PostgreSQL`
`Server running on http://localhost:5000`

### Frontend
Open Terminal 2:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite localhost URL, normally `http://localhost:5173`.

## API
GET `/api/products`
GET `/api/products/:id`
GET `/api/categories`
POST `/api/products`
PUT `/api/products/:id`
DELETE `/api/products/:id`
