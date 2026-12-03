# Task Management API

## Live Demo

https://route-task-management-api-ytsd.vercel.app

This is an API with no front end. Try POST /api/auth/register and POST /api/auth/login. It runs on a demo-only database; data may be reset at any time.

This is a Node.js Express API for managing tasks, including user authentication and profile management.

## Features

*   User Authentication (Registration, Login)
*   Task Management (Create, Read, Update, Delete tasks)
*   User Profile Management

## Technologies Used

*   Node.js
*   Express.js
*   Mongoose (for MongoDB interaction)
*   bcrypt (for password hashing)
*   jsonwebtoken (for JWT authentication)
*   dotenv (for environment variables)

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd task-management-api
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Environment Variables:**
    Create a `.env` file in the root directory and add the following:
    ```
    PORT=5000
    MONGO_URI=<Your MongoDB Connection String>
    JWT_SECRET=<Your JWT Secret Key>
    ```
    Replace `<Your MongoDB Connection String>` with your MongoDB URI and `<Your JWT Secret Key>` with a strong, random string.

## Running the Application

*   **Development Mode (with Nodemon for auto-restarts):**
    ```bash
    npm run dev
    ```
*   **Production Mode:**
    ```bash
    npm start
    ```

The API will run on the port specified in your `.env` file (default: 5000).

## API Endpoints (Examples)

*(Note: Specific endpoints and request/response bodies would be detailed here after a full API review.)*

*   `POST /api/auth/register` - Register a new user
*   `POST /api/auth/login` - Log in a user
*   `GET /api/profile` - Get user profile (requires authentication)
*   `POST /api/tasks` - Create a new task (requires authentication)
*   `GET /api/tasks` - Get all tasks for the authenticated user

## Testing

Currently, there are no dedicated test scripts. It is highly recommended to add unit and integration tests for all API endpoints to ensure functionality and stability.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the ISC License.
