#!/bin/bash

echo "Starting HRMS Services..."

echo ""
echo "Starting PostgreSQL database..."
docker-compose up -d postgres

echo ""
echo "Waiting for database to be ready..."
sleep 5

echo ""
echo "Starting Auth Service (Port 3001)..."
cd services/auth-service && npm run dev &
AUTH_PID=$!

echo ""
echo "Starting HR Service (Port 3002)..."
cd ../hr-service && npm run dev &
HR_PID=$!

echo ""
echo "Starting Employee Service (Port 3003)..."
cd ../employee-service && npm run dev &
EMPLOYEE_PID=$!

echo ""
echo "Starting Frontend (Port 3000)..."
cd ../../frontend && npm run dev &
FRONTEND_PID=$!

echo ""
echo "All services are starting..."
echo ""
echo "Services will be available at:"
echo "- Frontend: http://localhost:3000"
echo "- Auth Service: http://localhost:3001"
echo "- HR Service: http://localhost:3002"
echo "- Employee Service: http://localhost:3003"
echo ""
echo "Press Ctrl+C to stop all services"

# Function to cleanup processes
cleanup() {
    echo ""
    echo "Stopping all services..."
    kill $AUTH_PID $HR_PID $EMPLOYEE_PID $FRONTEND_PID 2>/dev/null
    docker-compose down
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Wait for all background processes
wait
