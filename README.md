# Grocery + Stationery Shop Management System

A complete REST API based management system for grocery and stationery stores.

## Tech Stack
- **Frontend:** HTML, CSS, Bootstrap
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose ORM
- **Authentication:** JWT

## Features
- Admin login with JWT authentication
- Product management (grocery + stationery)
- Billing system with automatic stock reduction
- Credit customer management and settlement
- Daily sales tracking and summaries
- Expense tracker
- Dashboard analytics
- Low stock and expiry alerts

## Project Structure

```text
.
├── public/
│   ├── css/style.css
│   ├── js/app.js
│   ├── js/dashboard.js
│   ├── index.html
│   └── pages/dashboard.html
├── src/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── alert.controller.js
│   │   ├── auth.controller.js
│   │   ├── billing.controller.js
│   │   ├── customer.controller.js
│   │   ├── dashboard.controller.js
│   │   ├── expense.controller.js
│   │   ├── product.controller.js
│   │   └── sales.controller.js
│   ├── middleware/auth.middleware.js
│   ├── models/
│   │   ├── Admin.js
│   │   ├── CreditCustomer.js
│   │   ├── Expense.js
│   │   ├── Product.js
│   │   └── Sale.js
│   ├── routes/
│   │   ├── alert.routes.js
│   │   ├── auth.routes.js
│   │   ├── billing.routes.js
│   │   ├── customer.routes.js
│   │   ├── dashboard.routes.js
│   │   ├── expense.routes.js
│   │   ├── product.routes.js
│   │   └── sales.routes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── seedAdmin.js
│   ├── app.js
│   └── server.js
├── docs/
│   └── database-schema.md
├── .env.example
├── package.json
└── README.md
```

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`.
3. Start MongoDB.
4. Run server:
   ```bash
   npm run dev
   ```

Default seeded admin:
- Email: `admin@shop.com`
- Password: `admin123`

## REST API Endpoints

### Auth
- `POST /api/auth/login`

### Products
- `POST /api/products`
- `GET /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Billing
- `POST /api/billing`

### Credit Customers
- `POST /api/customers`
- `GET /api/customers`
- `PATCH /api/customers/:id/settle`

### Sales
- `GET /api/sales`
- `GET /api/sales/daily-summary`

### Expenses
- `POST /api/expenses`
- `GET /api/expenses`

### Dashboard & Alerts
- `GET /api/dashboard`
- `GET /api/alerts`

All endpoints except `/api/auth/login` and `/api/health` require `Authorization: Bearer <token>`.
