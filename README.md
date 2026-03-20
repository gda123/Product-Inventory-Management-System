# Product Inventory Management System (PIMS)

A production-ready Full Stack Product Inventory Management System built for a technical assessment. This application demonstrates a clean architecture, modern UI/UX, and robust API design.

## 🚀 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Axios, Lucide Icons, React Toastify.
- **Backend**: Node.js, Express.js, Joi (Validation).
- **Database**: MySQL.
- **Styling**: Modern, responsive dashboard design with glassmorphism and dark mode support.

## ✨ Key Features

- **Full CRUD**: Add, View, Edit, and Delete products.
- **Search & Filter**: Real-time debounced search by name and category filtering.
- **Advanced Listing**: Sortable table columns and server-side pagination.
- **Input Validation**: Comprehensive client-side and server-side validation using Joi.
- **Modern UI**: Toast notifications, interactive modals, and premium dashboard aesthetics.
- **Architecture**: Modular structure following Clean Architecture principles.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16+)
- MySQL Server

### 1. Database Setup
1. Open your MySQL client.
2. Run the SQL located in `backend/schema.sql` to create the database and `products` table.
   ```bash
   mysql -u root -p < backend/schema.sql
   ```
   *(Note: Default password in config is `foradian`)*

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create/Configure `.env` file (one is already provided):
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=demo-project
   PORT=5001
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔌 API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Fetch all products (with search/filter/sort) |
| GET | `/api/products/:id` | Fetch a single product |
| POST | `/api/products` | Create a new product |
| PUT | `/api/products/:id` | Update an existing product |
| DELETE| `/api/products/:id` | Delete a product |

## 🏗️ Architecture

```text
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Request handling logic
│   ├── middleware/     # Validation & Error handling
│   ├── models/         # Database queries
│   ├── routes/         # Express routes
│   └── server.js       # App entry point
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Dashboard pages
│   │   ├── services/   # API communication (Axios)
│   │   └── App.jsx     # Main entry
```

## 🔐 Security & Best Practices

- **SQL Injection Prevention**: Using parameterized queries via `mysql2/promise`.
- **Validation**: Strict schema validation with Joi on the backend.
- **Error Handling**: Centralized middleware for consistent API error responses.
- **UX**: Optimistic UI updates and clear user feedback via Toasts.
