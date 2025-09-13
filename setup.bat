@echo off
echo 🚀 Setting up HRMS Monorepo...

REM Check if pnpm is installed
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ pnpm is not installed. Please install pnpm first:
    echo npm install -g pnpm
    pause
    exit /b 1
)

REM Check if Docker is installed
where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Docker is not installed. You'll need Docker for containerized deployment.
)

REM Install dependencies
echo 📦 Installing dependencies...
pnpm install

REM Create environment files
echo ⚙️  Setting up environment files...

REM Auth Service
if not exist "services\auth-service\.env" (
    copy "services\auth-service\env.example" "services\auth-service\.env"
    echo ✅ Created services\auth-service\.env
)

REM HR Service
if not exist "services\hr-service\.env" (
    copy "services\hr-service\env.example" "services\hr-service\.env"
    echo ✅ Created services\hr-service\.env
)

REM Employee Service
if not exist "services\employee-service\.env" (
    copy "services\employee-service\env.example" "services\employee-service\.env"
    echo ✅ Created services\employee-service\.env
)

REM Build shared package
echo 🔨 Building shared package...
pnpm --filter shared build

echo ✅ Setup complete!
echo.
echo 📋 Next steps:
echo 1. Update the .env files in each service with your database credentials
echo 2. Start PostgreSQL and create the required databases:
echo    - hrms_auth
echo    - hrms_hr
echo    - hrms_employee
echo 3. Start the development servers:
echo    pnpm run dev
echo.
echo 🐳 Or start with Docker:
echo    pnpm run docker:up
echo.
echo 🌐 Access the application at http://localhost:3000
pause
