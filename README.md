# Professional Chat Backend — Step 1

Starter foundation for a chat backend using Node.js 20+, TypeScript strict mode, Express, MySQL 8, TypeORM, JWT and Firebase Admin SDK.

## Included in this step

- Strict TypeScript project setup
- Environment validation
- Express app and server bootstrap
- MySQL TypeORM data source
- Firebase Admin initialization
- Health endpoint
- Central error handler
- Request ID and security middleware
- Docker Compose for local MySQL

This is the foundation only. The user/chat/message modules and APIs are added in later implementation steps.

## Requirements

- Node.js 20 or newer
- npm
- MySQL 8.x (or Docker)
- A Firebase project with Firestore enabled
- Firebase service-account credentials

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment

```bash
cp .env.example .env
```

Update `.env` with your MySQL credentials, a strong JWT secret, and Firebase project credentials. Never commit `.env` or a service-account JSON file.

For a local Firebase service-account file, set:

```env
GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/service-account.json
```

If using `FIREBASE_PRIVATE_KEY`, keep it quoted and preserve `\\n` escaped newlines. The config converts them to real newlines.

## 3. Start MySQL using Docker

```bash
docker compose up -d mysql
```

Or create a MySQL database and user manually, then update `.env`.

## 4. Run the app

```bash
npm run dev
```

Health check:

```text
GET http://localhost:4000/api/v1/health
```

Expected response:

```json
{
  "success": true,
  "message": "Chat backend is healthy",
  "data": {
    "environment": "development",
    "database": "connected",
    "firebase": "initialized"
  }
}
```

## 5. Type-check and build

```bash
npm run typecheck
npm run build
npm start
```

## Architecture

- `config/`: validated environment, TypeORM and Firebase setup
- `database/`: TypeORM entities and migrations
- `middleware/`: request ID, error handling and not-found handling
- `modules/`: feature-based modules (user, chat, message)
- `common/`: shared errors and types
- `app.ts`: Express middleware and route registration
- `server.ts`: infrastructure startup and graceful shutdown

## Important production notes

1. TypeORM `synchronize` is disabled. Use migrations for schema changes.
2. Keep Firebase Admin credentials on the server only. Never expose them in a browser/mobile app.
3. Firestore client listeners (`onSnapshot`) should use Firebase client SDK in the client application. Admin SDK is for trusted backend writes and reads; it does not provide client `onSnapshot` subscriptions.
4. Enforce chat membership in every API before accessing Firestore.
5. JWT secrets and service-account credentials must come from a secret manager in production.
6. Add authentication, validation, authorization, rate limiting, tests, monitoring and backups before deployment.
