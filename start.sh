#!/bin/bash

echo "🚀 Iniciando Sistema de Gestão Financeira..."

# Verifica se o Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Por favor, inicie o Docker primeiro."
    exit 1
fi

# Para containers existentes
echo "🛑 Parando containers existentes..."
docker-compose down

# Remove imagens antigas (opcional)
echo "🧹 Limpando imagens antigas..."
docker-compose down --rmi all 2>/dev/null || true

# Constrói e inicia os serviços
echo "🔨 Construindo e iniciando serviços..."
docker-compose up --build

echo "✅ Sistema iniciado!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8080/api"
echo "🗄️ PostgreSQL: localhost:5432"
