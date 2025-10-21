# NestJS GraphQL Apollo + JWT Authentication Starter

A complete NestJS project template with GraphQL Apollo Server, JWT authentication, role-based authorization, and rate limiting - ready for development!

## 🚀 Features

- **GraphQL Apollo Server** - Modern GraphQL implementation with Apollo
- **JWT Authentication** - Secure token-based authentication
- **Role-Based Authorization** - Flexible permission system with guards
- **Rate Limiting** - Built-in throttling for API protection
- **Input Validation** - Class-validator integration for request validation
- **Environment Configuration** - Configurable settings via environment variables
- **CORS Support** - Cross-origin resource sharing enabled
- **TypeScript** - Full TypeScript support with strict typing

## 📁 Project Structure

```
src/
├── auth/                    # Authentication module
│   ├── auth.entity.ts       # GraphQL entities
│   ├── auth.service.ts      # Auth business logic
│   ├── auth.resolver.ts     # GraphQL resolvers
│   ├── auth.middleware.ts   # JWT middleware
│   ├── auth.module.ts       # Auth module
│   └── dto/
│       └── auth.inputs.ts  # Input DTOs
├── authorization/           # Authorization system
│   └── permissions/
│       └── roles/
│           ├── role.enum.ts     # Role definitions
│           ├── roles.decorator.ts # Role decorator
│           └── roles.guard.ts   # Role guard
├── users/                   # User management
│   ├── user.entity.ts       # User GraphQL entity
│   ├── users.service.ts     # User business logic
│   ├── users.resolver.ts    # User GraphQL resolvers
│   ├── users.module.ts      # User module
│   └── dto/
│       └── user.inputs.ts   # User input DTOs
├── protected/               # Sample protected endpoints
│   ├── protected.entity.ts  # Protected data entity
│   ├── protected.resolver.ts # Protected resolvers
│   └── protected.module.ts  # Protected module
├── throttle-graphql/       # Rate limiting
│   └── throttle-graphql.guard.ts
├── app.module.ts           # Main application module
└── main.ts                # Application bootstrap
```

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Environment Setup:**
   Create a `.env` file in the root directory:
   ```env
   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=1d
   JWT_REFRESH_EXPIRES_IN=7d

   # GraphQL Configuration
   GRAPHQL_PATH=/graphql
   NODE_ENV=development

   # Rate Limiting
   THROTTLE_TTL=60
   THROTTLE_LIMIT=100

   # Server Configuration
   PORT=3000
   ```

3. **Start the application:**
   ```bash
   npm run start:dev
   # or
   yarn start:dev
   ```

4. **Access GraphQL Playground:**
   Open your browser and navigate to `http://localhost:3000/graphql`

## 🔐 Authentication Flow

### 1. Register a new user
```graphql
mutation {
  register(userInfo: {
    email: "user@example.com"
    password: "password123"
    firstName: "John"
    lastName: "Doe"
  }) {
    statusCode
    message
    access_token
    refresh_token
    user {
      userId
      email
      firstName
      lastName
    }
  }
}
```

### 2. Login
```graphql
query {
  login(userInfo: {
    email: "user@example.com"
    password: "password123"
  }) {
    statusCode
    message
    access_token
    refresh_token
    user {
      userId
      email
      firstName
      lastName
    }
  }
}
```

### 3. Use protected endpoints
Add the `Authorization` header to your requests:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## 🎯 Available Queries & Mutations

### Authentication
- `register(userInfo: CreateUserInput)` - Register new user
- `login(userInfo: LoginUserInput)` - User login
- `refreshToken(refreshToken: String)` - Refresh access token

### User Management (Admin/Moderator only)
- `users` - Get all users
- `user(userId: String)` - Get user by ID
- `createUser(createUserInput: CreateUserInput)` - Create new user
- `updateUser(userId: String, updateUserInput: UpdateUserInput)` - Update user
- `removeUser(userId: String)` - Delete user

### Protected Data
- `protectedData` - Get protected data (User+ roles)
- `adminOnlyData` - Get admin-only data (Admin role only)

## 🔒 Role-Based Access Control

The application includes a flexible role-based authorization system:

### Available Roles
- `USER` - Basic user access
- `ADMIN` - Full administrative access
- `MODERATOR` - Moderate administrative access
- `GUEST` - Limited access

### Using Role Guards
```typescript
@Query(() => SomeData)
@Roles(Role.ADMIN, Role.MODERATOR)
async getSomeData() {
  // This endpoint requires ADMIN or MODERATOR role
}
```

## 🚦 Rate Limiting

Built-in rate limiting protects your API:
- **Default:** 100 requests per 60 seconds
- **Configurable** via environment variables
- **GraphQL-aware** throttling

## 🧪 Testing the Setup

1. **Register a user:**
   ```graphql
   mutation {
     register(userInfo: {
       email: "admin@example.com"
       password: "admin123"
       firstName: "Admin"
       lastName: "User"
     }) {
       access_token
       user { userId email }
     }
   }
   ```

2. **Test protected endpoint:**
   ```graphql
   query {
     protectedData {
       message
       timestamp
       userId
     }
   }
   ```
   (Don't forget to add the Authorization header!)

3. **Test role-based access:**
   ```graphql
   query {
     adminOnlyData {
       message
       timestamp
       userId
     }
   }
   ```

## 🔧 Configuration

### Environment Variables
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRES_IN` - Access token expiration time
- `JWT_REFRESH_EXPIRES_IN` - Refresh token expiration time
- `GRAPHQL_PATH` - GraphQL endpoint path
- `NODE_ENV` - Environment (development/production)
- `THROTTLE_TTL` - Rate limit time window (seconds)
- `THROTTLE_LIMIT` - Maximum requests per window
- `PORT` - Server port

### GraphQL Configuration
- **Playground:** Enabled in development
- **Introspection:** Enabled in development
- **Schema:** Auto-generated at `src/schema.gql`

## 🚀 Production Considerations

1. **Security:**
   - Change `JWT_SECRET` to a strong, random value
   - Use HTTPS in production
   - Implement proper password policies
   - Add request logging and monitoring

2. **Database:**
   - Replace in-memory storage with a proper database
   - Add database migrations
   - Implement connection pooling

3. **Performance:**
   - Add caching layer (Redis)
   - Implement query complexity analysis
   - Add database indexing

4. **Monitoring:**
   - Add health checks
   - Implement metrics collection
   - Set up error tracking

## 📚 Next Steps

1. **Add Database Integration:**
   - Choose your preferred ORM (TypeORM, Prisma, etc.)
   - Set up database connection
   - Create proper entity models

2. **Enhance Authentication:**
   - Add email verification
   - Implement password reset
   - Add two-factor authentication

3. **Add More Features:**
   - File upload handling
   - Real-time subscriptions
   - API documentation
   - Unit and integration tests

## 🤝 Contributing

This is a starter template. Feel free to customize and extend it for your specific needs!

## 📄 License

This project is licensed under the MIT License.