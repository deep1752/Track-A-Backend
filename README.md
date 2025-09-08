# Track-A Backend Project

This project is a backend API for managing profile information, built with Node.js and Express.js, and utilizing MongoDB for data storage.

## Architecture

The project follows a layered architectural pattern, separating concerns into distinct modules:

*   **Routes (`src/routes/`)**: Define API endpoints and handle request routing.
*   **Controllers (`src/controllers/`)**: Process incoming requests, interact with services, and format responses.
*   **Services (`src/services/`)**: Contain the core business logic and interact with data models.
*   **Models (`src/models/`)**: Define Mongoose schemas for data structures and database interactions.
*   **Configuration (`src/config/`)**: Manages application settings and environment variables.
*   **Middleware (`src/middleware/`)**: Handles cross-cutting concerns such as authentication, error handling, request validation, rate limiting, and security headers.
*   **Utilities (`src/utils/`)**: Provides helper functions, like logging.
*   **Seeding (`src/seed/`)**: Scripts to populate the database with initial data.

The application uses Express.js for the web framework and Mongoose for interacting with a MongoDB database.

## Setup

### Local Development

1.  **Clone the repository:**
    
    https://github.com/deep1752/Track-A-Backend
    
2.  **Install dependencies:**
    
    npm install
    
   
3.  **Seed the database (optional):**
    
    npm run seed

4.  **Start the development server:**
 
    npm run dev
    
    This command uses `nodemon` to automatically restart the server when file changes are detected.

### Production

1.  **Deploy the application** to your chosen hosting environment.
2.  **Configure environment variables** for the production environment (e.g., database connection string, port, API keys). Ensure your `.env` file is not committed to version control.
3.  **Install dependencies:**
    ```bash
    npm install --production
    ```
4.  **Start the production server:**
    ```bash
    npm start
    ```

## Schema

The primary data model is `Profile`, which represents a user's professional profile. It includes fields for:

*   `name` (String, required)
*   `email` (String, required)
*   `education` (Array of objects): Each object can contain `school`, `degree`, `from`, `to`.
*   `skills` (Array of Strings)
*   `projects` (Array of objects): Each object can contain `title` (required), `description`, `links` (with `github`, `live`, `other`), and `skills`.
*   `work` (Array of objects): Each object can contain `company`, `role`, `from`, `to`, `description`.
*   `links` (object): Contains `github`, `linkedin`, `portfolio` URLs.
*   `timestamps`: Automatically adds `createdAt` and `updatedAt` fields.

The schema also includes indexes for efficient text searching on profile name, project titles, project descriptions, and skills.




## Sample API Requests (Postman Collection)

You can find a Postman collection with sample API requests for this project at the following link:
[Postman Collection](https://drive.google.com/file/d/1DdZUsElfkgjGLw0TykcRvO-NNalziImG/view?usp=sharing)



## Resume

You can find my resume here:
[Resume](https://drive.google.com/file/d/1BMi31Xo2WUWjfuzL1hni18EMi0ktLbr4/view?usp=sharing)
