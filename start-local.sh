#!/bin/bash

echo "🚀 Iniciando Sistema de Gestão Financeira em modo desenvolvimento..."

# Verifica se Java está instalado
if ! command -v java &> /dev/null; then
    echo "❌ Java não está instalado. Por favor, instale Java 17 ou superior."
    exit 1
fi

# Verifica se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale Node.js 18 ou superior."
    exit 1
fi

# Inicia PostgreSQL com Docker (se não estiver rodando)
echo "🗄️ Iniciando PostgreSQL..."
docker run --name postgres-gestao -e POSTGRES_DB=gestao_financeira -e POSTGRES_USER=finance_user -e POSTGRES_PASSWORD=finance_password -p 5432:5432 -d postgres:15-alpine 2>/dev/null || echo "PostgreSQL já está rodando."

# Aguarda PostgreSQL inicializar
echo "⏳ Aguardando PostgreSQL inicializar..."
sleep 5

# Inicia o backend
echo "🔧 Iniciando backend..."
cd backend
./mvnw spring-boot:run &
BACKEND_PID=$!

# Aguarda backend inicializar
sleep 10

# Inicia o frontend
echo "📱 Iniciando frontend..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo "✅ Sistema iniciado em modo desenvolvimento!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8080/api"
echo "🗄️ PostgreSQL: localhost:5432"
echo ""
echo "Para parar os serviços, pressione Ctrl+C"

# Aguarda interrupção
wait $BACKEND_PID $FRONTEND_PID
