# ProfitGuard Backend

Spring Boot REST API for ProfitGuard application.

## Technologies

- Java 21
- Spring Boot 3.2.0
- Spring Data JPA / Hibernate
- PostgreSQL
- Gradle
- Lombok

## Prerequisites

- Java 21
- PostgreSQL database
- Gradle (or use wrapper)

## Setup

### 1. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE profitguard;
```

Update credentials in `src/main/resources/application.properties` if needed:

```properties
spring.datasource.username=postgres
spring.datasource.password=postgres
```

### 2. Build & Run

```bash
# Build the project
gradle build

# Run the application
gradle bootRun
```

The API will be available at `http://localhost:8080`

## API Endpoints

### Master Data

- `GET /api/masterdata` - Get latest master data
- `POST /api/masterdata` - Create new master data
- `PUT /api/masterdata` - Update master data

### Orders

- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/{id}` - Update order
- `DELETE /api/orders/{id}` - Delete order

## Project Structure

```
src/main/java/com/profitguard/
├── controller/          # REST Controllers
├── service/             # Business Logic
├── repository/          # Data Access Layer
├── entity/              # JPA Entities
├── dto/                 # Data Transfer Objects
└── config/              # Configuration (CORS, etc.)
```

## Database Schema

### master_data
- All cost and revenue fields
- Only one active version (latest)

### orders
- Order details with embedded input data and results
- References master_data for historical tracking

## Development

The application uses:
- Hibernate auto-DDL to create/update tables
- Lombok for reducing boilerplate code
- Bean Validation for input validation
- CORS enabled for frontend communication
