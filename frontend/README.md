# Inventory & Orders Management System

## Overview

This project is a **full-stack web application** for managing products and customer orders for a small store. It includes **role-based access control** with three roles: **Admin**, **Staff**, and **Viewer**.

* **Admin:** Manage products, stock levels, and view all orders.
* **Staff:** Create orders and update order statuses.
* **Viewer:** View products, place orders, and track their own orders.

The frontend is built with **Next.js** (Pages Router) and the backend is built with **Node.js, Express, MongoDB**, with **JWT-based authentication**.

---

## Features

### Products

* List all products with **search and filter** options.
* View **product details**.
* Admin can **create, edit, and delete products**.
* Stock management with real-time updates.

### Orders

* Customers can **create orders**.
* Staff can **update order statuses**: Pending → Processing → Completed/Cancelled.
* Order list with **pagination** and filters.
* Customers can view their own order history.

### Authentication & Roles

* JWT-based login and signup.
* Role-based access:

  * Admin: Full access.
  * Staff: Orders management.
  * Customer/Viewer: View products and create orders.

### Frontend

* **Next.js pages** for Landing, Login, Signup, Dashboard, Products, and Orders.
* Proper handling of **loading, error, and empty states**.
* Sample “Saved” messages after successful actions.

### Backend

* **Node.js + Express** server.
* **MongoDB** database connection.
* **Environment variables** for DB connection and JWT secret.
* **ES Modules** setup (`import/export`).
* Basic routes for **auth, products, and orders** (expandable later).

---

## Tech Stack

* **Frontend:** Next.js
* **Backend:** Node.js, Express
* **Database:** MongoDB Atlas
* **Authentication:** JWT
* **Others:** bcryptjs for password hashing, cors for cross-origin requests

---

## Folder Structure

### Backend

```
backend/
├─ database/
│  └─ db.js                # MongoDB connection
├─ controllers/
│  └─ authController.js    # Signup/Login logic
├─ models/
│  └─ User.js              # User schema
├─ routes/
│  └─ auth.js              # Auth routes
├─ .env                    # Environment variables
├─ .gitignore              # Node ignores
├─ server.js               # Main server file
└─ package.json
```

### Frontend

```
frontend/
├─ pages/
│  ├─ index.js             # Landing page
│  ├─ login.js             # Login page
│  ├─ signup.js            # Signup page
│  ├─ dashboard.js         # Dashboard
│  ├─ products/
│  │  ├─ index.js          # Products list
│  │  └─ [id].js           # Product detail
│  └─ orders/
│     ├─ index.js          # Orders list
│     └─ create.js         # Create order page
├─ public/                 # Static assets
├─ styles/                 # CSS / Tailwind
└─ package.json
```

---

## Setup Instructions

### 1️⃣ Backend

1. Go to backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
```

> Replace `your_mongodb_connection_string` with your MongoDB URI.
> Use `encodeURIComponent` if your password has special characters (like `@`).

4. Start the server:

```bash
npm run dev
```

* Runs at `http://localhost:5000/`
* Auth routes: `/api/auth/signup` and `/api/auth/login`

---

### 2️⃣ Frontend

1. Go to frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

* Runs at `http://localhost:3000/`

4. Connect to backend API by updating **API base URL** in your frontend code (e.g., `http://localhost:5000/api`).

---

## Usage

1. **Signup/Login** as Admin, Staff, or Customer.
2. Admin can **add products** and manage stock.
3. Staff can **create orders** and update statuses.
4. Customers can **view products** and **place orders**.
5. View dashboards, product lists, and order history.

---

## Notes

* Add `.gitignore` to exclude `node_modules` and `.env`.
* JWT tokens are required to access protected routes.
* Pagination is implemented for product and order lists.
* Backend uses ES modules (`import/export`) — `"type": "module"` is in `package.json`.

---

This README can now serve as the **full project documentation** for your inventory & orders system.

---

If you want, I can **also make a short “Quick Start” section with Postman examples** for login/signup and orders so you can test API immediately.

Do you want me to do that?
