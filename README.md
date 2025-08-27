# Backend API

A RESTful API built with Node.js, Express.js, TypeScript, and MongoDB following a modular architecture.

## Features

- **TypeScript**: Full TypeScript support for type safety
- **Express.js**: Fast and minimal web framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **Modular Architecture**: Organized by features with controllers, routes, and services
- **Error Handling**: Comprehensive error handling middleware
- **Validation**: Input validation and sanitization
- **Security**: Helmet and CORS middleware

## Project Structure

```
src/
├── config/
│   └── database.ts          # MongoDB connection configuration
├── middleware/
│   └── errorHandler.ts      # Global error handling middleware
├── models/
│   ├── User.ts             # User MongoDB model
│   ├── Event.ts            # Event MongoDB model
│   └── Job.ts              # Job MongoDB model
├── modules/
│   ├── users/
│   │   ├── controllers/    # User controllers
│   │   ├── routes/         # User routes
│   │   └── services/       # User business logic
│   ├── events/
│   │   ├── controllers/    # Event controllers
│   │   ├── routes/         # Event routes
│   │   └── services/       # Event business logic
│   └── jobs/
│       ├── controllers/    # Job controllers
│       ├── routes/         # Job routes
│       └── services/       # Job business logic
├── types/
│   └── index.ts            # TypeScript interfaces
├── app.ts                  # Express app configuration
└── index.ts                # Server entry point
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `env.example`:
   ```bash
   cp env.example .env
   ```

4. Update the `.env` file with your MongoDB connection string:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/backend-api
   NODE_ENV=development
   ```

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## API Endpoints

### Users Module

- **POST /api/users** - Create a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "birthdate": "1990-01-01"
  }
  ```

- **GET /api/users/:id** - Get user by ID

- **GET /api/users** - Filter users by name, email, and birthdate
  - Query parameters: `name`, `email`, `birthdate`

### Events Module

- **POST /api/events** - Create an event
  ```json
  {
    "title": "Tech Conference",
    "description": "Annual technology conference",
    "date": "2024-06-15T10:00:00Z",
    "location": "San Francisco, CA"
  }
  ```

- **GET /api/events** - Get all events

- **DELETE /api/events/:id** - Delete an event

### Jobs Module

- **POST /api/jobs** - Create a job post
  ```json
  {
    "title": "Software Engineer",
    "description": "Full-stack developer position",
    "company": "Tech Corp",
    "tags": ["javascript", "react", "node.js"],
    "author": "HR Manager",
    "salary": 80000
  }
  ```

- **DELETE /api/jobs/:id** - Delete a job post

- **GET /api/jobs** - Filter job posts by name, tags, and author
  - Query parameters: `title`, `tags`, `author`

## Health Check

- **GET /health** - Server health check

## Error Handling

The API includes comprehensive error handling:
- Validation errors (400)
- Not found errors (404)
- Server errors (500)
- MongoDB-specific errors (duplicate keys, cast errors)

## Response Format

All API responses follow this format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": {}, // Response data (if applicable)
  "count": 0  // Item count (for list endpoints)
}
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
