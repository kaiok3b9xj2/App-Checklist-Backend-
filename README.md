# Checklist API - Backend

API Backend desenvolvida com AdonisJS para o aplicativo de Checklist, com conexão ao banco de dados Oracle.

## 🚀 Tecnologias

- **AdonisJS 6** - Framework Node.js
- **Oracle Database** - Banco de dados
- **Lucid ORM** - ORM para interação com banco
- **TypeScript** - Linguagem de programação

## 📋 Funcionalidades

- ✅ Health check da API e banco de dados
- 👥 Consulta de usuários
- 🔍 Busca de usuários por filtros
- 📊 Métricas detalhadas do sistema

## 🛠️ Configuração

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Crie um arquivo `.env` baseado no exemplo abaixo:

```env
TZ=UTC
PORT=3333
HOST=localhost
LOG_LEVEL=info
APP_KEY=your-app-key-here
NODE_ENV=development

# Database Oracle Configuration
DB_CONNECTION=oracle
DB_HOST=localhost
DB_PORT=1521
DB_USER=your_oracle_user
DB_PASSWORD=your_oracle_password
DB_DATABASE=your_oracle_database
DB_CONNECT_STRING=localhost:1521/XE
DB_DEBUG=false

# Session Configuration
SESSION_DRIVER=cookie
```

### 3. Executar a aplicação

#### Desenvolvimento
```bash
npm run dev
```

#### Produção
```bash
npm run build
npm start
```

## 📚 Rotas da API

### Rota Principal
- `GET /` - Informações básicas da API

### Health Check
- `GET /health` - Status geral da API
- `GET /health/database` - Status da conexão com Oracle
- `GET /health/detailed` - Métricas detalhadas do sistema

### Usuários
- `GET /users` - Listar todos os usuários
- `GET /users/:id` - Buscar usuário por ID
- `GET /users/search?name=&email=&status=` - Buscar usuários por filtros

## 📖 Exemplos de Uso

### Health Check Básico
```bash
curl http://localhost:3333/health
```

**Resposta:**
```json
{
  "success": true,
  "message": "API funcionando corretamente",
  "data": {
    "status": "healthy",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "uptime": 123.456,
    "responseTime": "5ms",
    "environment": "development",
    "version": "1.0.0"
  }
}
```

### Health Check do Banco
```bash
curl http://localhost:3333/health/database
```

**Resposta:**
```json
{
  "success": true,
  "message": "Conexão com banco Oracle OK",
  "data": {
    "status": "connected",
    "responseTime": "15ms",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "serverTime": "2024-01-01 12:00:00",
    "database": {
      "instance": "XE",
      "version": "21.0.0.0.0",
      "status": "OPEN",
      "databaseStatus": "ACTIVE",
      "startupTime": "2024-01-01 10:00:00"
    }
  }
}
```

### Listar Usuários
```bash
curl http://localhost:3333/users
```

**Resposta:**
```json
{
  "success": true,
  "message": "Usuários listados com sucesso",
  "data": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "username": "joao.silva",
      "status": "active",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "total": 1
}
```

### Buscar Usuários
```bash
curl "http://localhost:3333/users/search?name=João&status=active"
```

**Resposta:**
```json
{
  "success": true,
  "message": "Busca realizada com sucesso",
  "data": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "username": "joao.silva",
      "status": "active",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "total": 1,
  "filters": {
    "name": "João",
    "status": "active"
  }
}
```

## 🗄️ Estrutura do Banco

### Tabela Users
```sql
CREATE TABLE users (
  id NUMBER PRIMARY KEY,
  name VARCHAR2(255) NOT NULL,
  email VARCHAR2(255) UNIQUE NOT NULL,
  username VARCHAR2(100) UNIQUE NOT NULL,
  status VARCHAR2(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Configuração do Oracle

### Requisitos
- Oracle Database 12c ou superior
- Oracle Instant Client (para desenvolvimento local)

### Configuração de Conexão
A API suporta duas formas de conexão:

1. **Parâmetros separados:**
   ```env
   DB_HOST=localhost
   DB_PORT=1521
   DB_USER=username
   DB_PASSWORD=password
   DB_DATABASE=database_name
   ```

2. **Connection String:**
   ```env
   DB_CONNECT_STRING=localhost:1521/XE
   ```

## 🚨 Tratamento de Erros

A API retorna respostas padronizadas para todos os endpoints:

### Sucesso
```json
{
  "success": true,
  "message": "Operação realizada com sucesso",
  "data": { ... }
}
```

### Erro
```json
{
  "success": false,
  "message": "Descrição do erro",
  "error": "Detalhes técnicos do erro"
}
```

## 📝 Logs

Os logs são configurados através da variável `LOG_LEVEL` e incluem:
- `fatal` - Erros críticos
- `error` - Erros gerais
- `warn` - Avisos
- `info` - Informações gerais
- `debug` - Informações de debug
- `trace` - Rastreamento detalhado

## 🔐 Segurança

- CORS configurado para desenvolvimento
- Validação de entrada com Vine
- Tratamento seguro de erros de banco
- Logs estruturados para auditoria

## 📊 Monitoramento

Use os endpoints de health check para monitoramento:
- `/health` - Status básico
- `/health/database` - Status do banco
- `/health/detailed` - Métricas completas

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.
