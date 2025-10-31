# ProfitGuard

Your intelligent tool for precise price calculation and profitability analysis.

## Project Structure

```
profitguard/
├── frontend/              # React frontend (Vite + React)
├── backend/               # Spring Boot REST API
├── compose.yaml          # Docker Compose configuration
└── .env.example          # Environment variables template
```

## Prerequisites

- Node.js 18+ (for frontend)
- Java 21 (for backend)
- Docker & Docker Compose (for PostgreSQL)
- Gradle (or use wrapper)

## Quick Start

### 1. Start PostgreSQL Database

```bash
# Start PostgreSQL in Docker
docker compose up -d

# Check if database is running
docker compose ps
```

The PostgreSQL database will be available at `localhost:5432`

### 2. Start Backend

```bash
cd backend
gradle bootRun
```

The backend API will be available at `http://localhost:8080`

**API Documentation**: Once the backend is running, you can access the interactive Swagger UI at:
- `http://localhost:8080/swagger-ui.html` - Interactive API documentation
- `http://localhost:8080/v3/api-docs` - OpenAPI JSON specification

### 3. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Docker Services

### PostgreSQL

The database runs in a Docker container with the following configuration:

- **Database Name**: `profitguard`
- **Username**: `postgres`
- **Password**: `postgres`
- **Port**: `5432`
- **Volume**: `postgres-data` (persistent storage)

#### Useful Docker Commands

```bash
# Start database
docker compose up -d

# Stop database
docker compose down

# View logs
docker compose logs -f postgres

# Stop and remove all data
docker compose down -v

# Access PostgreSQL shell
docker compose exec postgres psql -U postgres -d profitguard
```

## API Documentation

The API is fully documented using OpenAPI 3.0 (Swagger). Once the backend is running, access the interactive documentation:

**Swagger UI**: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

The Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas with examples
- Interactive API testing (try it out directly in the browser)
- Model definitions for all DTOs

### API Endpoints

#### Master Data
- `GET /api/masterdata` - Get latest master data
- `POST /api/masterdata` - Create new master data
- `PUT /api/masterdata` - Update master data

#### Orders
- `GET /api/orders` - Get all orders (sorted by creation date)
- `GET /api/orders/{id}` - Get order by ID
- `POST /api/orders` - Create new order (automatically calculates profitability)
- `PUT /api/orders/{id}` - Update order (recalculates profitability)
- `DELETE /api/orders/{id}` - Delete order

## Development

### Frontend
- React 18 with Vite
- React Router for navigation
- LocalStorage for temporary data (will be replaced with API calls)

### Backend
- Java 21
- Spring Boot 3.2.0
- Spring Data JPA / Hibernate
- PostgreSQL
- Gradle build system

## Features

- **Master Data Management** - Record operational data and cost structure
- **Order Calculation** - Calculate optimal prices for projects
- **Profitability Check** - Get break-even and profit recommendations
- **Order Management** - View and manage all calculated orders

## Environment Configuration

Copy `.env.example` to `.env` and adjust values if needed:

```bash
cp .env.example .env
```
