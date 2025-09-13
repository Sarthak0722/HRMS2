#!/bin/bash

echo "🚀 Setting up HRMS Monorepo..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Please install pnpm first:"
    echo "npm install -g pnpm"
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker is not installed. You'll need Docker for containerized deployment."
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Create environment files
echo "⚙️  Setting up environment files..."

# Auth Service
if [ ! -f "services/auth-service/.env" ]; then
    cp services/auth-service/env.example services/auth-service/.env
    echo "✅ Created services/auth-service/.env"
fi

# HR Service
if [ ! -f "services/hr-service/.env" ]; then
    cp services/hr-service/env.example services/hr-service/.env
    echo "✅ Created services/hr-service/.env"
fi

# Employee Service
if [ ! -f "services/employee-service/.env" ]; then
    cp services/employee-service/env.example services/employee-service/.env
    echo "✅ Created services/employee-service/.env"
fi

# Build shared package
echo "🔨 Building shared package..."
pnpm --filter shared build

echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update the .env files in each service with your database credentials"
echo "2. Start PostgreSQL and create the required databases:"
echo "   - hrms_auth"
echo "   - hrms_hr" 
echo "   - hrms_employee"
echo "3. Start the development servers:"
echo "   pnpm run dev"
echo ""
echo "🐳 Or start with Docker:"
echo "   pnpm run docker:up"
echo ""
echo "🌐 Access the application at http://localhost:3000"
