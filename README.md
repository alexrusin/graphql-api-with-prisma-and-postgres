# GraphQL API with Prisma and PostgreSQL

A modern GraphQL API built with Apollo Server, Express, and Prisma ORM, backed by PostgreSQL. This project demonstrates how to build a scalable GraphQL backend with type-safe database access.

## 📋 Features

- **GraphQL API** - Built with Apollo Server 5
- **Prisma ORM** - Type-safe database client
- **PostgreSQL Database** - Persistent data storage with Docker
- **Express.js** - HTTP server integration
- **TypeScript** - Full type safety throughout
- **CORS Support** - Cross-origin request handling
- **Docker Compose** - Easy PostgreSQL setup

## 🏗️ Project Structure

```
.
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   └── migrations/            # Database migrations
├── src/
│   ├── index.ts              # Application entry point
│   ├── server.ts             # Express & Apollo Server setup
│   ├── schema.ts             # GraphQL type definitions and resolvers
│   ├── lib/
│   │   └── prisma.ts         # Prisma client initialization
│   └── generated/            # Auto-generated Prisma types
├── docker-compose.yml        # PostgreSQL container configuration
├── package.json              # Project dependencies
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## 📦 Tech Stack

### Dependencies
- **@apollo/server** ^5.4.0 - GraphQL server
- **@as-integrations/express5** ^1.1.2 - Apollo Express integration
- **@prisma/client** ^7.3.0 - ORM client
- **@prisma/adapter-pg** ^7.3.0 - PostgreSQL adapter
- **express** ^5.2.1 - Web framework
- **pg** ^8.18.0 - PostgreSQL driver
- **cors** ^2.8.6 - CORS middleware
- **dotenv** ^17.2.4 - Environment variables
- **graphql** ^16.12.0 - GraphQL core

### Dev Dependencies
- **typescript** ^5.9.3 - TypeScript compiler
- **tsx** ^4.21.0 - TypeScript executor
- **prisma** ^7.3.0 - ORM CLI
- **@types/\*** - TypeScript type definitions

## 🗄️ Database Schema

The project includes two main models:

### User Model
- `id` (Int) - Primary key, auto-increment
- `email` (String) - Unique identifier
- `name` (String) - User's name
- `posts` (Post[]) - One-to-many relationship

### Post Model
- `id` (Int) - Primary key, auto-increment
- `title` (String) - Post title
- `content` (String, optional) - Post content
- `published` (Boolean) - Publication status (default: false)
- `author` (User, optional) - Author relationship
- `authorId` (Int, optional) - Foreign key

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Docker and Docker Compose
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd graphql-api-with-prisma-and-postgres
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://postgres:secret@localhost:5432/postgres"
   PORT=4000
   ```

4. **Start PostgreSQL**
   ```bash
   docker-compose up -d
   ```

5. **Run migrations**
   ```bash
   npm run prisma:migrate
   ```

6. **Generate Prisma client**
   ```bash
   npm run prisma:generate
   ```

7. **Start the server**
   ```bash
   npm start
   ```

The GraphQL API will be available at `http://localhost:4000/graphql`

## 📝 Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start in development mode with watch
- `npm run prisma:generate` - Generate Prisma client types
- `npm run prisma:migrate` - Create and apply database migrations

## 🔌 GraphQL API

### Queries

**Get published posts feed:**
```graphql
query {
  feed {
    id
    title
    content
    published
    author {
      id
      name
      email
    }
  }
}
```

**Get a specific post:**
```graphql
query {
  post(id: "1") {
    id
    title
    content
    published
    author {
      id
      name
      email
    }
  }
}
```

### Mutations

**Create a new user:**
```graphql
mutation {
  createUser(data: {
    email: "user@example.com"
    name: "John Doe"
    posts: [
      { title: "First Post", content: "Hello World" }
    ]
  }) {
    id
    email
    name
    posts {
      id
      title
    }
  }
}
```

**Create a draft post:**
```graphql
mutation {
  createDraft(
    title: "My Draft"
    content: "Draft content"
    authorEmail: "user@example.com"
  ) {
    id
    title
    published
  }
}
```

**Publish a post:**
```graphql
mutation {
  publish(id: "1") {
    id
    title
    published
  }
}
```

## 🔐 Authentication

The API includes basic context handling for authorization tokens. The token is extracted from the `Authorization` header and passed to resolvers via the context object.

```typescript
context: async ({ req }) => ({ token: req.headers.authorization })
```

## 📚 Database Migrations

Migrations are stored in `prisma/migrations/`. To create a new migration after modifying `schema.prisma`:

```bash
npm run prisma:migrate
```

You'll be prompted to name the migration. Prisma will generate SQL and apply it to your database.

## 🐳 Docker Configuration

PostgreSQL is configured via `docker-compose.yml`:

- **Image**: PostgreSQL 18.1
- **User**: postgres
- **Password**: secret
- **Port**: 5432
- **Volume**: Named volume `postgres` for persistent storage

Start the database:
```bash
docker-compose up -d
```

Stop the database:
```bash
docker-compose down
```

## 📊 Prisma Studio

View and manage your database data visually:

```bash
npx prisma studio
```

This opens an interactive UI at `http://localhost:5555`

## 🔄 Development Workflow

1. **Modify schema** - Update `prisma/schema.prisma`
2. **Generate types** - Run `npm run prisma:generate`
3. **Create migration** - Run `npm run prisma:migrate`
4. **Update resolvers** - Modify `src/schema.ts` with new queries/mutations
5. **Test in Apollo Studio** - Use the GraphQL playground at `/graphql`

## 📖 Resources

- [Apollo Server Documentation](https://www.apollographql.com/docs/apollo-server/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [GraphQL Documentation](https://graphql.org/learn/)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 📝 License

ISC

## 👤 Author

Your Name

---

**Happy coding!** 🎉
