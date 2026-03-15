# Asset Management

A full-stack web application to manage company equipment (materials) and track their assignments to persons or locations.

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | Vue.js 3, Pinia, Vue Router, Axios |
| Backend  | Node.js, Express                  |
| Database | PostgreSQL + Sequelize ORM        |

---

## Project Structure

```
asset-management/
├── backend/
│   └── src/
│       ├── config/        # Database connection
│       ├── models/        # Sequelize models + associations
│       ├── routes/        # Express route handlers
│       ├── services/      # Business logic
│       └── middleware/    # Error handling
├── frontend/
│   └── src/
│       ├── api/           # Axios instance
│       ├── router/        # Vue Router config
│       ├── stores/        # Pinia stores
│       └── views/         # Page components
└── README.md
```

---

## Prerequisites

- Node.js >= 18
- PostgreSQL >= 14

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/Naomie25/asset-management.git
cd asset-management
```

### 2. Database

Create a PostgreSQL database:

```sql
CREATE DATABASE asset_management;
```

### 3. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=asset_management
DB_USER=postgres
DB_PASSWORD=yourpassword
```

Start the server:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.  
Tables are created automatically via Sequelize `sync`.

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## API Endpoints

### Materials
| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| GET    | /materials             | List all materials       |
| POST   | /materials             | Create a material        |
| GET    | /materials/:id         | Get material details     |
| PUT    | /materials/:id         | Update a material        |
| DELETE | /materials/:id         | Delete a material        |
| GET    | /materials/:id/assignments | Assignment history   |

### Entities
| Method | Endpoint       | Description           |
|--------|----------------|-----------------------|
| GET    | /entities      | List all entities     |
| POST   | /entities      | Create an entity      |
| GET    | /entities/:id  | Get entity details    |
| PUT    | /entities/:id  | Update an entity      |
| DELETE | /entities/:id  | Delete an entity      |

### Assignments
| Method | Endpoint                    | Description          |
|--------|-----------------------------|----------------------|
| POST   | /assignments                | Assign a material    |
| PUT    | /assignments/:id/unassign   | Unassign a material  |

---

## Features

- ✅ Full CRUD for materials and entities
- ✅ Assignment management (one active assignment at a time enforced)
- ✅ Assignment history per material
- ✅ Filter by status, category, entity type
- ✅ Search by name
- ✅ Automatic status update on assign/unassign

---

## Technical Choices

- **Sequelize** was chosen for its straightforward model definitions and automatic table sync
- **Pinia** is the official state management solution for Vue 3 — simpler and more TypeScript-friendly than Vuex
- **Vite** proxy handles CORS in development by forwarding `/api` requests to the backend

---

## Assumptions & Limitations

- A material can only have **one active assignment** at a time (enforced server-side)
- Unassigning a material sets its `end_date` to today and status back to `Available`
- No authentication is implemented (out of scope)
- The frontend assumes the backend runs on `localhost:3000`
