# Secure Task Management API

A production-style backend API built using Node.js, Express, and MongoDB.  
This project demonstrates real-world backend development practices including authentication, authorization, secure data handling, and clean API design.

The focus of this project is not just functionality, but **security, scalability, and maintainability**.

---

##  Features

- User Registration & Login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected routes using middleware
- Role-Based Access Control (USER / ADMIN)
- Task Management (Create, Read, Update, Delete)
- User-specific task ownership
- Swagger API documentation for easy testing

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB** (Mongoose)
- **JWT (JSON Web Tokens)**
- **bcrypt**
- **Swagger (OpenAPI)**

---

##  Project Structure

```
src/
├── config/          # Database & Swagger configuration
├── controllers/     # Request handlers
├── middlewares/     # Authentication & authorization logic
├── models/          # Database schemas
├── routes/          # API routes
├── services/        # Business logic
├── app.js           # Express app setup
└── server.js        # Server entry point
```

This layered architecture keeps the codebase clean, modular, and scalable.

---

##  Setup Instructions

###  Clone the Repository
```bash
git clone <repository-url>
cd backend
```

### 2️ Install Dependencies
```bash
npm install
```

###  Environment Variables
Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

###  Start the Server
```bash
node src/server.js
```

Server will start at:
```
http://localhost:5000
```

---

##  Authentication Flow

1. Register using:
```
POST /api/v1/auth/register
```

2. Login using:
```
POST /api/v1/auth/login
```

3. Receive a JWT token

4. Access protected routes by sending the token in headers:
```
Authorization: Bearer <your_token>
```

---

##  Task Management APIs

All task routes are JWT-protected and enforce user ownership.

- Create Task  
  ```
  POST /api/v1/tasks
  ```

- Get My Tasks  
  ```
  GET /api/v1/tasks
  ```

- Update Task  
  ```
  PUT /api/v1/tasks/:id
  ```

- Delete Task  
  ```
  DELETE /api/v1/tasks/:id
  ```

---

##  Role-Based Access Control

- **USER**  
  - Can create and manage only their own tasks

- **ADMIN**  
  - Can access admin-only routes

Roles are enforced using middleware to ensure secure access.

---

##  API Documentation (Swagger)

Interactive Swagger documentation is available at:

```
http://localhost:5000/api-docs
```

This allows reviewers to test APIs directly from the browser.

---

##  Scalability & Design Considerations

- Modular architecture allows easy feature expansion
- Stateless JWT authentication supports horizontal scaling
- MongoDB indexing can improve performance at scale
- Can be extended with caching (Redis), rate limiting, and logging
- Suitable for cloud deployment (Render, Railway, AWS, etc.)

---

##  Testing

APIs can be tested using:
- Swagger UI
- Postman
- Any REST client

---

##  Author

**Shraddha Kadam**  
Computer Science Engineering Student  

---

