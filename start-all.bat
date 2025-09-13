@echo off
echo Starting HRMS Services...

echo.
echo Starting PostgreSQL database...
start "PostgreSQL" docker-compose up -d postgres

echo.
echo Waiting for database to be ready...
timeout /t 5 /nobreak > nul

echo.
echo Starting Auth Service (Port 3001)...
start "Auth Service" cmd /k "cd services\auth-service && npm run dev"

echo.
echo Starting HR Service (Port 3002)...
start "HR Service" cmd /k "cd services\hr-service && npm run dev"

echo.
echo Starting Employee Service (Port 3003)...
start "Employee Service" cmd /k "cd services\employee-service && npm run dev"

echo.
echo Starting Frontend (Port 3000)...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo All services are starting...
echo.
echo Services will be available at:
echo - Frontend: http://localhost:3000
echo - Auth Service: http://localhost:3001
echo - HR Service: http://localhost:3002
echo - Employee Service: http://localhost:3003
echo.
echo Press any key to exit...
pause > nul
