# Sistema de Gestão Financeira

Sistema completo de gestão financeira pessoal com backend Java/Spring Boot e frontend React.js.

## 🏗️ Arquitetura

- **Backend**: Java 17 + Spring Boot 3.x + PostgreSQL + JWT
- **Frontend**: React.js + TypeScript + Material-UI + Recharts
- **Banco**: PostgreSQL com Flyway migrations
- **Containerização**: Docker + Docker Compose

## 📁 Estrutura do Projeto

```
gestao_financeira/
├── backend/                 # Backend Spring Boot
│   ├── src/main/java/com/finance/gestaofinanceira/
│   │   ├── controller/      # Controllers REST
│   │   ├── model/          # Entidades JPA
│   │   ├── repository/     # Repositórios JPA
│   │   ├── service/        # Serviços de negócio
│   │   ├── dto/           # Data Transfer Objects
│   │   ├── security/      # Configurações de segurança JWT
│   │   └── GestaoFinanceiraApplication.java
│   ├── src/main/resources/
│   │   ├── db/migration/  # Migrations do Flyway
│   │   ├── application.yml
│   │   └── application-dev.yml
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                # Frontend React.js
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── contexts/      # Contextos React (Auth)
│   │   ├── services/      # Serviços de API
│   │   ├── types/         # Tipos TypeScript
│   │   └── utils/         # Utilitários
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml       # Orquestração dos serviços
└── README.md
```

## ✨ Funcionalidades

### 🔐 Autenticação e Segurança
- ✅ Autenticação JWT com refresh token
- ✅ Autorização baseada em roles
- ✅ Hash de senhas com BCrypt
- ✅ Validação de dados e sanitização
- ✅ Proteção contra SQL Injection e XSS

### 📊 Gestão Financeira
- ✅ CRUD completo de usuários, contas, transações e categorias
- ✅ Dashboard interativo com gráficos financeiros
- ✅ Relatórios de receitas e despesas
- ✅ Análise de gastos por categoria
- ✅ Histórico de transações com paginação
- ✅ Categorização automática de transações

### 🎨 Interface do Usuário
- ✅ Design responsivo com Material-UI
- ✅ Gráficos interativos com Recharts
- ✅ Formulários com validação em tempo real
- ✅ Navegação intuitiva e acessível
- ✅ Tema personalizado e consistente

### 🔧 Funcionalidades Técnicas
- ✅ API RESTful com documentação
- ✅ Validação de dados no backend e frontend
- ✅ Tratamento de erros e logs estruturados
- ✅ Migrations automáticas do banco de dados
- ✅ Containerização com Docker

## 🚀 Como Executar

### Pré-requisitos
- Java 17 ou superior
- Node.js 18 ou superior
- PostgreSQL 15 ou superior
- Docker e Docker Compose (opcional)

### 🐳 Execução com Docker (Recomendado)

1. **Clone o repositório**:
   ```bash
   git clone <repository-url>
   cd gestao_financeira
   ```

2. **Execute com Docker Compose**:
   ```bash
   # Opção 1: Script automatizado
   ./start.sh
   
   # Opção 2: Comando manual
   docker-compose up --build
   ```

3. **Acesse a aplicação**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080/api

### 💻 Desenvolvimento Local

#### 1. Script Automatizado (Recomendado)
```bash
# Executa tudo automaticamente
./start-local.sh
```

#### 2. Execução Manual

**Configurar Banco de Dados**:
```bash
# Criar banco PostgreSQL
createdb gestao_financeira

# Ou usando Docker
docker run --name postgres-gestao -e POSTGRES_DB=gestao_financeira -e POSTGRES_USER=finance_user -e POSTGRES_PASSWORD=finance_password -p 5432:5432 -d postgres:15-alpine
```

**Executar Backend**:
```bash
cd backend

# Instalar dependências e executar
./mvnw spring-boot:run

# Ou usando Maven
mvn spring-boot:run
```

**Executar Frontend**:
```bash
cd frontend

# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm start
```

## 🌐 URLs e Endpoints

### Aplicação
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **PostgreSQL**: localhost:5432

### Endpoints Principais
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Registro
- `GET /api/users/profile` - Perfil do usuário
- `GET /api/accounts` - Listar contas
- `GET /api/transactions` - Listar transações
- `GET /api/dashboard` - Dados do dashboard

## 🛠️ Tecnologias Utilizadas

### Backend
- **Java 17** - Linguagem principal
- **Spring Boot 3.2** - Framework principal
- **Spring Security** - Autenticação e autorização
- **Spring Data JPA** - Persistência de dados
- **PostgreSQL** - Banco de dados
- **Flyway** - Migrations de banco
- **JWT (Auth0)** - Tokens de autenticação
- **MapStruct** - Mapeamento de objetos
- **Validation API** - Validação de dados
- **Logback** - Sistema de logs

### Frontend
- **React 18** - Biblioteca principal
- **TypeScript** - Tipagem estática
- **Material-UI (MUI)** - Componentes de UI
- **Recharts** - Gráficos e visualizações
- **Axios** - Cliente HTTP
- **React Router** - Roteamento
- **React Hook Form** - Gerenciamento de formulários
- **Context API** - Gerenciamento de estado

### DevOps
- **Docker** - Containerização
- **Docker Compose** - Orquestração
- **Maven** - Gerenciamento de dependências (Backend)
- **NPM** - Gerenciamento de dependências (Frontend)

## 📝 Exemplos de Uso

### Criando uma Conta
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "123456",
    "phone": "+55 11 99999-9999"
  }'
```

### Fazendo Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "123456"
  }'
```

### Criando uma Transação
```bash
curl -X POST http://localhost:8080/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "description": "Salário",
    "amount": 5000.00,
    "transactionDate": "2024-01-15T10:00:00",
    "transactionType": "INCOME",
    "accountId": 1,
    "categoryId": 1
  }'
```

## 🔧 Configuração

### Variáveis de Ambiente

#### Backend (application.yml)
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/gestao_financeira
    username: finance_user
    password: finance_password

jwt:
  secret: your-secret-key-here
  expiration: 86400000
```

#### Frontend (.env)
```bash
REACT_APP_API_URL=http://localhost:8080/api
```

## 📊 Funcionalidades do Dashboard

- **Saldo Total**: Soma de todas as contas
- **Receitas vs Despesas**: Gráfico de linha dos últimos 12 meses
- **Gastos por Categoria**: Gráfico de pizza
- **Transações Recentes**: Lista das últimas movimentações
- **Métricas Financeiras**: Indicadores de saúde financeira

## 🚀 Deploy

### Produção com Docker
```bash
# Build das imagens
docker-compose -f docker-compose.prod.yml build

# Executar em produção
docker-compose -f docker-compose.prod.yml up -d
```

### Variáveis de Ambiente para Produção
```bash
# Backend
SPRING_PROFILES_ACTIVE=prod
SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/gestao_financeira
JWT_SECRET=your-production-secret-key

# Frontend
REACT_APP_API_URL=https://api.yourdomain.com/api
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Autores

- **Desenvolvedor** - [Seu Nome](https://github.com/seuusuario)

## 🙏 Agradecimentos

- Spring Boot Team
- React Team
- Material-UI Team
- Recharts Team
- PostgreSQL Team
