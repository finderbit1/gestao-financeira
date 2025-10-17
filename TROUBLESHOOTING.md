# 🔧 Troubleshooting - Sistema de Gestão Financeira

Este documento contém soluções para problemas comuns encontrados durante a execução do sistema.

## 🐳 Problemas com Docker

### Erro: "PostCSS config: Failed to load PostCSS config"
**Problema**: O frontend não consegue carregar a configuração do PostCSS.

**Solução**:
```bash
# Pare os containers
docker-compose down

# Reconstrua as imagens
docker-compose up --build
```

### Erro: "Port already in use"
**Problema**: As portas 3000, 8080 ou 5432 já estão em uso.

**Solução**:
```bash
# Verifique quais processos estão usando as portas
lsof -i :3000
lsof -i :8080
lsof -i :5432

# Pare os processos ou use portas diferentes no docker-compose.yml
```

### Erro: "Cannot connect to database"
**Problema**: O backend não consegue conectar ao PostgreSQL.

**Solução**:
```bash
# Verifique se o PostgreSQL está rodando
docker ps | grep postgres

# Reinicie o PostgreSQL
docker-compose restart postgres

# Verifique os logs
docker-compose logs postgres
```

## 💻 Problemas de Desenvolvimento Local

### Erro: "Java not found"
**Problema**: Java não está instalado ou não está no PATH.

**Solução**:
```bash
# Instale Java 17
sudo apt update
sudo apt install openjdk-17-jdk

# Verifique a instalação
java -version
```

### Erro: "Node.js not found"
**Problema**: Node.js não está instalado ou versão incompatível.

**Solução**:
```bash
# Instale Node.js 18 usando nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 18
nvm use 18

# Verifique a instalação
node --version
npm --version
```

### Erro: "Maven not found"
**Problema**: Maven não está instalado ou o wrapper não tem permissão.

**Solução**:
```bash
# Dê permissão ao wrapper
chmod +x backend/mvnw

# Ou instale Maven
sudo apt install maven
```

### Erro: "npm install failed"
**Problema**: Falha na instalação das dependências do frontend.

**Solução**:
```bash
# Limpe o cache do npm
npm cache clean --force

# Delete node_modules e reinstale
rm -rf frontend/node_modules
rm frontend/package-lock.json
cd frontend
npm install
```

## 🔐 Problemas de Autenticação

### Erro: "Invalid JWT token"
**Problema**: Token JWT inválido ou expirado.

**Solução**:
```bash
# Limpe o localStorage do navegador
# Ou faça logout e login novamente

# Verifique se o JWT_SECRET está configurado corretamente
```

### Erro: "User not found"
**Problema**: Usuário não existe ou está inativo.

**Solução**:
```bash
# Crie um novo usuário via API
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "123456"
  }'
```

## 🗄️ Problemas de Banco de Dados

### Erro: "Database does not exist"
**Problema**: O banco de dados PostgreSQL não existe.

**Solução**:
```bash
# Crie o banco manualmente
createdb gestao_financeira

# Ou use Docker
docker run --name postgres-gestao \
  -e POSTGRES_DB=gestao_financeira \
  -e POSTGRES_USER=finance_user \
  -e POSTGRES_PASSWORD=finance_password \
  -p 5432:5432 -d postgres:15-alpine
```

### Erro: "Migration failed"
**Problema**: Falha na execução das migrations do Flyway.

**Solução**:
```bash
# Verifique os logs do backend
docker-compose logs backend

# Limpe o banco e reinicie
docker-compose down
docker volume rm gestao_financeira_postgres_data
docker-compose up --build
```

## 🌐 Problemas de Rede

### Erro: "CORS error"
**Problema**: Erro de CORS entre frontend e backend.

**Solução**:
```bash
# Verifique se o backend está rodando na porta 8080
# Verifique se o frontend está configurado para a URL correta

# Para desenvolvimento, use o proxy configurado no package.json
```

### Erro: "Connection refused"
**Problema**: Frontend não consegue conectar ao backend.

**Solução**:
```bash
# Verifique se o backend está rodando
curl http://localhost:8080/api/auth/health

# Verifique se as portas estão corretas no docker-compose.yml
```

## 📱 Problemas de Interface

### Erro: "Material-UI components not found"
**Problema**: Componentes do Material-UI não estão sendo carregados.

**Solução**:
```bash
# Reinstale as dependências do frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Erro: "Charts not rendering"
**Problema**: Gráficos do Recharts não estão sendo exibidos.

**Solução**:
```bash
# Verifique se o Recharts está instalado
npm list recharts

# Se não estiver, instale
npm install recharts
```

## 🔍 Logs e Debug

### Verificar logs do Docker
```bash
# Logs de todos os serviços
docker-compose logs

# Logs de um serviço específico
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres

# Logs em tempo real
docker-compose logs -f backend
```

### Verificar status dos containers
```bash
# Listar containers rodando
docker ps

# Verificar recursos utilizados
docker stats
```

### Limpar recursos Docker
```bash
# Parar e remover containers
docker-compose down

# Remover volumes (CUIDADO: apaga dados do banco)
docker-compose down -v

# Limpar imagens não utilizadas
docker image prune -f

# Limpeza completa (CUIDADO: remove tudo)
docker system prune -a
```

## 📞 Suporte

Se você ainda está enfrentando problemas:

1. Verifique se seguiu todas as instruções do README
2. Confirme que tem todas as dependências instaladas
3. Verifique os logs para mensagens de erro específicas
4. Tente executar os scripts de inicialização fornecidos

Para problemas específicos, consulte a documentação das tecnologias utilizadas:
- [Spring Boot](https://spring.io/projects/spring-boot)
- [React](https://reactjs.org/)
- [Material-UI](https://mui.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Docker](https://docs.docker.com/)
