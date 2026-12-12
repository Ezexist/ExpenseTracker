# ExpenseTracker API

A RESTful Web API for tracking personal income, expenses, and monthly budgets.

The project was built as a portfolio project to demonstrate backend development with **C#**, **ASP.NET Core**, **Entity Framework Core**, and **PostgreSQL**, using Clean Architecture principles.

## Features

- **Categories** — create, retrieve, update, and delete income and expense categories.
- **Transactions** — manage income and expense transactions.
- **Filtering** — filter transactions by type, category, and date range.
- **Pagination** — retrieve transactions using page-based pagination.
- **Monthly Summary** — calculate total income, expenses, and balance for a selected month.
- **Budgets** — create and manage monthly budgets for expense categories.
- **Budget Tracking** — calculate spent and remaining amounts for each budget.
- **Validation** — validate incoming requests and business rules.
- **Exception Handling** — centralized exception handling with consistent HTTP error responses.

## Tech Stack

- C#
- .NET 9
- ASP.NET Core Web API
- Entity Framework Core 9
- PostgreSQL
- Npgsql
- FluentValidation
- Swagger / OpenAPI

## Architecture

The solution follows Clean Architecture principles and is divided into four main projects:

```text
ExpenseTracker/
├── src/
│   ├── ExpenseTracker.Api/
│   ├── ExpenseTracker.Application/
│   ├── ExpenseTracker.Domain/
│   └── ExpenseTracker.Infrastructure/
└── tests/
    └── ExpenseTracker.Tests/
```

### Project responsibilities

- **Api** — HTTP endpoints, controllers, middleware, and request validation.
- **Application** — business logic, services, DTOs, interfaces, and validators.
- **Domain** — core entities and enums.
- **Infrastructure** — database context, Entity Framework configurations, migrations, and repository implementations.

The application uses the Repository Pattern to separate data access from business logic.

## Getting Started

### Prerequisites

- .NET 9 SDK
- PostgreSQL
- Entity Framework Core CLI tools

### 1. Clone the repository

```bash
git clone https://github.com/Ezexist/ExpenseTracker.git
cd ExpenseTracker
```

### 2. Configure the database

Create a PostgreSQL database named `ExpenseTracker` (or choose another name).

Configure the connection string using .NET User Secrets:

```bash
dotnet user-secrets init --project src/ExpenseTracker.Api
```

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=ExpenseTracker;Username=YOUR_USERNAME;Password=YOUR_PASSWORD" --project src/ExpenseTracker.Api
```

Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your PostgreSQL credentials.

### 3. Apply database migrations

```bash
dotnet ef database update --project src/ExpenseTracker.Infrastructure --startup-project src/ExpenseTracker.Api
```

If the EF Core CLI tool is not installed:

```bash
dotnet tool install --global dotnet-ef --version 9.0.17
```

### 4. Run the application

```bash
dotnet run --project src/ExpenseTracker.Api
```

### 5. Open Swagger

When running in the Development environment, Swagger UI is available at:

```text
https://localhost:<port>/swagger
```

Use the HTTPS URL displayed in the application console.

## API Endpoints

### Categories

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/{id}` | Get category by ID |
| POST | `/api/categories` | Create a category |
| PUT | `/api/categories/{id}` | Update a category |
| DELETE | `/api/categories/{id}` | Delete a category |

### Transactions

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Get transactions with filtering and pagination |
| GET | `/api/transactions/{id}` | Get transaction by ID |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/{id}` | Update a transaction |
| DELETE | `/api/transactions/{id}` | Delete a transaction |
| GET | `/api/transactions/summary` | Get monthly income and expense summary |

Supported transaction filters:

- `type`
- `categoryId`
- `fromDate`
- `toDate`
- `page`
- `pageSize`

Example:

```text
GET /api/transactions?type=Expense&categoryId=1&page=1&pageSize=10
```

Monthly summary example:

```text
GET /api/transactions/summary?month=12&year=2026
```

### Budgets

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/budgets` | Get all budgets |
| GET | `/api/budgets/{id}` | Get budget by ID |
| POST | `/api/budgets` | Create a budget |
| PUT | `/api/budgets/{id}` | Update a budget |
| DELETE | `/api/budgets/{id}` | Delete a budget |

Optional budget filters:

- `month`
- `year`

Example:

```text
GET /api/budgets?month=12&year=2026
```

## Business Rules

- Transaction amounts must be greater than zero.
- Budgets can only be assigned to expense categories.
- A transaction type must match its category type.
- A category cannot be deleted while it has associated transactions or budgets.
- Only one budget can exist for a specific category and month.
- Duplicate categories with the same name and type are not allowed.
- Pagination parameters and date ranges are validated.

## Scope

This project currently focuses on backend functionality.

- Authentication and authorization are intentionally not included in this MVP.
- A frontend application is not included yet.
- API requests can be tested through Swagger UI.

## License

This project is intended for educational and portfolio purposes.