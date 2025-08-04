# Plant Sage Server - RESTful API for Plant Care & Management

## Introduction
This is the backend RESTful API for the Plant Sage application, built with Node.js, Express, and MongoDB. It provides endpoints for managing plant data, user collections, and supports all CRUD operations required by the Plant Sage client. The server is deployed on Vercel for fast and reliable access.

## Features
- RESTful API for all plant management operations (CRUD)
- MongoDB database integration for persistent storage
- CORS and JSON middleware for secure and modern API access
- Environment variable support for secure configuration
- Deployed on Vercel for serverless, scalable hosting
- Error handling and validation for all endpoints

## Main API Endpoints

| Method | Endpoint                | Description                        |
|--------|-------------------------|------------------------------------|
| GET    | /                       | Server status check                |
| POST   | /add-plant              | Add a new plant                    |
| GET    | /all-plants             | Get all plants (with sorting)      |
| GET    | /plant-detail/:id       | Get details for a single plant     |
| GET    | /my-plants/:email       | Get all plants for a user          |
| PUT    | /update-plant/:id       | Update a plant by ID               |
| DELETE | /delete-plant/:id       | Delete a plant by ID               |

## Packages Used

| Package    | Purpose/Description                |
|------------|-----------------------------------|
| express    | Web server framework               |
| cors       | Cross-Origin Resource Sharing      |
| dotenv     | Environment variable management    |
| mongodb    | MongoDB database driver            |
| nodemon    | Development auto-reload            |

## Detailed Description
The Plant Sage server provides a robust backend for the Plant Sage web application. It exposes a set of RESTful endpoints for plant CRUD operations, user-specific plant queries, and integrates with MongoDB for data persistence. The server uses Express for routing and middleware, CORS for secure cross-origin requests, and dotenv for environment configuration. All endpoints include error handling and validation. The server is optimized for deployment on Vercel, enabling serverless scaling and fast response times. This backend is designed to work seamlessly with the Plant Sage client, providing all necessary data and operations for a complete plant care management experience.

## Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Programming-Hero-Web-Course4/b11a10-server-side-yhsunny176.git
   cd b11a10-server-side-yhsunny176
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env` file in the root directory.
   - Add your MongoDB connection string:
     ```env
     MONGODB_URI=your_mongodb_connection_string
     ```

4. **Run the server:**
   ```bash
   npm run start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Server will be running at:**
   - `http://localhost:5000`


6. **Client Side link of the project:**
   - `https://github.com/yhsunny176/plant-sage-plant-management-client-side.git`
