# Stream XOR CRUD Application

A Financial Management Application with Stream XOR Cryptography for data protection. Built with FastAPI and React.js.

## Prerequisites

- Python 3.8+
- Node.js 16+
- MySQL Server

## Setup & Installation

### Database

1. Create a MySQL database named `financial_db`.
2. Import the schema (optional, app creates tables automatically):
   ```bash
   mysql -u root -p financial_db < schema.sql
   ```

### Backend

1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Create virtual environment and install dependencies:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
3. Configure `.env`:
   - Edit `.env` and set your MySQL credentials in `DATABASE_URL`.
   - Default: `mysql+pymysql://root:password@localhost/financial_db`
4. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   Server runs at `http://localhost:8000`.

### Frontend

1. Navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   App runs at `http://localhost:5173`.

## Features

- **CRUD Operations**: Create, Read, Update, Delete transactions.
- **Cryptography**: `amount`, `description`, and `category` are encrypted using Stream XOR before storage and decrypted upon retrieval.
- **Dashboard**: Visual summary of income, expenses, and balance.
- **Modern UI**: Built with React and Tailwind CSS.

## API Documentation

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
