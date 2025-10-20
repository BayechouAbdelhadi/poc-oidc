#!/bin/bash

echo "🚀 Starting NASIA OIDC POC Development Environment"
echo "=================================================="

# Start infrastructure services
echo "📦 Starting PostgreSQL..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for PostgreSQL to start..."
sleep 5

# Check if services are running
echo "🔍 Checking service status..."
docker-compose ps

echo ""
echo "✅ Infrastructure services started!"
echo ""
echo "🌐 Services available at:"
echo "   - PostgreSQL: localhost:5432"
echo "   - Backend: http://localhost:3000 (after starting)"
echo "   - Frontend: http://localhost:5174 (after starting)"
echo ""
echo "📋 Next steps:"
echo "   1. Start backend: cd backend && npm install && npm run start:dev"
echo "   2. Start frontend: cd frontend && npm install && npm run dev"
echo "   3. Access frontend: http://localhost:5174"
echo ""
echo "🛑 To stop services: docker-compose down"
