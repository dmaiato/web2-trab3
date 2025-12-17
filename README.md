# Polls API

This is a backend API for a real-time polling application. It allows users to create polls, vote on options, and view results. The API supports user authentication, category management, and real-time updates for poll results.

## Technologies Used

- Node.js
- TypeScript
- Fastify
- Prisma ORM (with SQLite for development)
- Zod (for schema validation)
- JWT (for authentication)
- pnpm (package manager)

## Features

- User authentication (registration, login)
- Poll creation with multiple options
- Voting on poll options
- Real-time poll result updates
- Poll management (close, extend)
- QR code generation for polls
- Category management for polls
- Listing user-created and user-voted polls

## Setup

### Prerequisites

- Node.js (v18 or higher)
- pnpm (or npm/yarn, but pnpm is recommended as per `pnpm-lock.yaml`)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd trab3
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Database Setup:**
    This project uses Prisma with SQLite. The development database file `dev.db` will be created automatically.

    -   **Generate Prisma client and run migrations:**
        ```bash
        pnpm prisma migrate dev --name init
        ```
        This command will create the `dev.db` file and apply the initial schema migration.

    -   **Seed the database (optional):**
        ```bash
        pnpm prisma db seed
        ```
        (If a `seed.ts` file exists and you want to populate initial data).

## Running the Application

### Development

To run the application in development mode (with hot-reloading):

```bash
pnpm dev
```

The API will typically run on `http://localhost:3000` (or another port specified in environment variables).

### Production Build

To build the application for production:

```bash
pnpm build
```

This will compile TypeScript files to JavaScript in the `build/` directory.

### Production Run

To run the compiled production application:

```bash
pnpm start
```

## API Endpoints

The API follows a RESTful design. Key endpoints include:

-   `POST /auth/register`: Register a new user
-   `POST /auth/login`: Log in a user
-   `POST /polls`: Create a new poll
-   `GET /polls`: List all polls
-   `GET /polls/:pollId`: Get details of a specific poll
-   `POST /polls/:pollId/vote`: Vote on a poll option
-   `GET /polls/:pollId/result`: Get real-time results for a poll
-   `GET /categories`: List all categories
-   `GET /me/polls/created`: Get polls created by the authenticated user
-   `GET /me/polls/voted`: Get polls voted on by the authenticated user

Detailed request/response schemas can be found in the `src/interface/http/zod-schemas` directory.

## Folder Structure

The project follows a clean architecture pattern:

```
src/
├── application/         # Application-specific business rules (use cases)
│   └── use-cases/
├── domain/              # Enterprise-wide business rules (entities, repositories, services)
│   ├── entities/
│   ├── repositories/
│   └── services/
├── infra/               # Infrastructure concerns (database, external services, auth)
│   ├── auth/
│   ├── database/
│   └── repositories/
├── interface/           # UI/API layer (controllers, routes, middlewares, schemas)
│   └── http/
├── main/                # Application entry point and dependency injection setup
└── server.ts            # Main application server setup
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)