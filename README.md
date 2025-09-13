# HRMS (Human Resource Management System)

A modern HRMS built with React, Node.js, and PostgreSQL using microservices architecture.

## Features

- **Authentication**: User login/register with JWT tokens
- **Employee Management**: Add, edit, delete, and view employees
- **Department Management**: Manage organizational departments
- **Dashboard**: Real-time statistics and overview
- **Role-based Access**: Admin and HR roles with different permissions

## Architecture

- **Frontend**: React with TypeScript (Port 3000)
- **Auth Service**: Node.js/Express (Port 3001)
- **HR Service**: Node.js/Express (Port 3002)
- **Employee Service**: Node.js/Express (Port 3003)
- **Database**: PostgreSQL (Port 5432)

## Quick Start

### Option 1: Using Start Scripts

**Windows:**
```bash
start-all.bat
```

**Linux/Mac:**
```bash
chmod +x start-all.sh
./start-all.sh
```

### Option 2: Manual Start

1. **Start Database:**
   ```bash
   docker-compose up -d postgres
   ```

2. **Install Dependencies:**
   ```bash
   # Install shared dependencies
   cd shared && npm install
   
   # Install service dependencies
   cd ../services/auth-service && npm install
   cd ../hr-service && npm install
   cd ../employee-service && npm install
   
   # Install frontend dependencies
   cd ../../frontend && npm install
   ```

3. **Start Services:**
   ```bash
   # Terminal 1 - Auth Service
   cd services/auth-service && npm run dev
   
   # Terminal 2 - HR Service
   cd services/hr-service && npm run dev
   
   # Terminal 3 - Employee Service
   cd services/employee-service && npm run dev
   
   # Terminal 4 - Frontend
   cd frontend && npm run dev
   ```

## Access the Application

- **Frontend**: http://localhost:3000
- **Auth Service**: http://localhost:3001
- **HR Service**: http://localhost:3002
- **Employee Service**: http://localhost:3003

## Default Login

- **Admin**: Register a new account with role "admin"
- **HR**: Register a new account with role "hr"

## API Endpoints

### Auth Service (Port 3001)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### HR Service (Port 3002)
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Employee Service (Port 3003)
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Database Schema

The system uses PostgreSQL with the following main tables:
- `users` - User accounts and authentication
- `employees` - Employee records and details
- `departments` - Organizational departments
- `refresh_tokens` - JWT refresh tokens

## Troubleshooting

1. **Services not starting**: Make sure all dependencies are installed
2. **Database connection issues**: Ensure PostgreSQL is running via Docker
3. **API calls failing**: Check that all services are running on correct ports
4. **Login redirect issues**: Clear browser cache and localStorage

## Development

- Frontend uses React with TypeScript
- Backend services use Node.js with Express
- Database uses PostgreSQL with raw SQL queries
- Authentication uses JWT tokens
- CORS is enabled for cross-origin requests

## Next Steps

- Add leave management functionality
- Implement reporting features
- Add file upload capabilities
- Enhance UI/UX design
- Add unit and integration tests