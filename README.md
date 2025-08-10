# Menu Tree Backend

A NestJS TypeScript application for managing hierarchical menu structures with REST API endpoints.

## Description

This backend application provides API endpoints to manage menu items with tree-like hierarchical relationships. Built with NestJS framework and PostgreSQL database.

## Prerequisites

- Node.js (v18+ recommended)
- PostgreSQL database
- npm or yarn

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd menu-tree-backend
```

2. Install dependencies
```bash
npm install
```

3. Environment Configuration

Create a `.env` file in the root directory with the following variables:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
PORT=5000
```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Debug Mode
```bash
npm run start:debug
```

## API Endpoints

Base URL: `http://localhost:${PORT}` (default: port 5000)

### Get All Menus
```http
GET /menus
```

**Response:**
Returns a list of all menu items.

### Create Menu
```http
POST /menus
Content-Type: application/json
```

**Request Body:**
```json
{
  "label": "User Management",
  "slug": null,
  "parent_id": null,
  "depth": 0,
  "is_leaf": false
}
```

**cURL Example:**
```bash
curl --location 'http://localhost:5000/menus' \
--header 'Content-Type: application/json' \
--data '{
  "label": "User Management",
  "slug": null,
  "parent_id": null,
  "depth": 0,
  "is_leaf": false
}'
```

### Update Menu
```http
PATCH /menus/{id}
Content-Type: application/json
```

**Request Body:**
```json
{
  "label": "Database Management New",
  "slug": null,
  "parent_id": null,
  "depth": 0,
  "is_leaf": false
}
```

**cURL Example:**
```bash
curl --location --request PATCH 'http://localhost:5000/menus/{menu-id}' \
--header 'Content-Type: application/json' \
--data '{
  "label": "Database Management New",
  "slug": null,
  "parent_id": null,
  "depth": 0,
  "is_leaf": false
}'
```

## Menu Data Structure

Each menu item contains:
- `label`: Display name of the menu item
- `slug`: URL-friendly identifier (optional)
- `parent_id`: ID of parent menu (null for root items)
- `depth`: Hierarchical depth level
- `is_leaf`: Boolean indicating if item has children

## Development Scripts

### Code Formatting
```bash
npm run format
```

### Linting
```bash
npm run lint
```

### Testing
```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## Technology Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Validation**: class-validator, class-transformer
- **Testing**: Jest
- **Linting**: ESLint + Prettier

## Project Structure

```
src/
├── main.ts          # Application entry point
├── app.module.ts    # Root module
└── ...              # Feature modules and components
```

## Contributing

1. Follow the existing code style
2. Run tests before submitting changes
3. Use meaningful commit messages
4. Update documentation as needed

## License

This project is licensed under UNLICENSED.