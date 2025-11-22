# 🚀 Full-Stack Task Management Application
<div align="center">
    <img src="Intern/fronted/src/assests/prime.jpg" alt="Project Logo - Prime Image" width="400"/>
</div>

---

# 🚀 Project Title (e.g., Full-Stack Task Management Application)

## ✨ Project Overview

This project is a full-stack web application designed to demonstrate proficiency in modern web development standards, focusing on a secure and scalable backend (Node.js/Express) and a responsive frontend (React.js). The core functionality revolves around user authentication and secure CRUD (Create, Read, Update, Delete) operations for a Task entity.

### 🎯 Core Functionality
The application provides a protected dashboard where authenticated users can manage their personal to-do lists. Key security features include **JWT-based authentication** and **Role-Based Access Control (RBAC)** to distinguish between standard users and administrators.

---

## 🛠️ Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Backend** | **Node.js, Express.js** | RESTful API server and application logic. |
| **Database** | **MongoDB** | NoSQL document database for scalable data storage. |
| **Frontend** | **React.js** | Responsive Single Page Application (SPA) UI. |
| **Authentication** | **JWT, bcrypt** | Secure token-based user identity and password hashing. |
| **API Client** | **Axios, Postman** | HTTP client for frontend API communication and testing. |



---

## ✅ Core Features Implemented

| Category | Feature Implemented |
| :--- | :--- |
| **Authentication** | User registration and login using secure **bcrypt** password hashing and **JWT** token-based authentication. |
| **Security** | **Role-Based Access Control (RBAC)** middleware for resource protection. |
| **Data Management** | Complete **CRUD APIs** for the Task entity, ensuring users can only manage their own tasks. |
| **API Standards** | Implemented **API versioning** (`/api/v1`), robust error handling, input validation, and **Server-side Rate Limiting**. |
| **Frontend UI** | Functional React UI with a protected dashboard, task CRUD forms, and **Toast Notifications** for feedback. |

---

## ⚙️ Setup and Running Locally

### Prerequisites

* **Node.js (v18+)**
* **MongoDB Instance** (Local or Cloud-hosted like MongoDB Atlas)

### Backend Setup (`/backend` directory)

1.  **Clone the repository and install dependencies:**
    ```bash
    git clone <repository_url>
    cd backend
    npm install
    ```

2.  **Configure Environment Variables:**
    Create a file named `.env` in the `/backend` directory with the following content:
    ```env
    PORT=5000
    MONGO_URI=<Your MongoDB Connection String>
    JWT_SECRET=your_super_secret_key
    ```

3.  **Start the server:**
    ```bash
    npm start
    ```
    The API will run on `http://localhost:5000`.

### Frontend Setup (`/frontend` directory)

1.  **Install dependencies:**
    ```bash
    cd ../frontend
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The frontend application will typically launch at **`http://localhost:5173`**.

---

## 📋 API Documentation & Postman Collection

The base URL for all endpoints is `http://localhost:5000`.

A comprehensive **Postman Collection** is included in the repository root for testing: `NotesApp_Postman_Collection.json`.

### 🔑 Authentication Endpoints

| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/v1/auth/register` | Creates a new user account. | `username`, `password` |
| **POST** | `/api/v1/auth/login` | Authenticates a user and returns a **JWT token**. | `username`, `password` |

> 📌 **Note:** The Login request in Postman is configured to **automatically save the received JWT token** to the `{{token}}` environment variable for use in subsequent requests.

### ✅ Task Management Endpoints (CRUD)

All endpoints below require the authorization header: `Authorization: Bearer {{token}}`.

| Method | Endpoint | Description | Authorization Check |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/v1/tasks` | **Create:** Creates a new task linked to the authenticated user. | Bearer `{{token}}` |
| **GET** | `/api/v1/tasks` | **Read All:** Retrieves tasks based on user role. Supports filtering and sorting. | Bearer `{{token}}` |
| **PUT** | `/api/v1/tasks/{{taskId}}` | **Update:** Modifies an existing task. Must be the owner or an admin. | Bearer `{{token}}` |
| **DELETE** | `/api/v1/tasks/{{taskId}}` | **Delete:** Permanently removes a task. Must be the owner or an admin. | Bearer `{{token}}` |

> 🤖 **Automation Detail:** The Create Task request in Postman is scripted to save the new task's ID to the `{{taskId}}` variable, making the Update and Delete requests immediately runnable.

---

## 📈 Scalability and Architectural Notes

The application is built on a **Monolithic Architecture** for rapid development, but incorporates key architectural decisions to support future growth and scalability.

### Scalability Strategies

| Strategy | Implementation / Benefit |
| :--- | :--- |
| **Horizontal Scaling** | The API is **stateless** (session data is in the JWT), allowing for deployment of multiple Node.js instances behind a Load Balancer (e.g., NGINX) to handle increased traffic. |
| **Future Caching** | Designed for integration with **Redis** to cache high-read data (e.g., user dashboards), reducing MongoDB load and improving read latency. |
| **Future Decoupling** | Logical separation (Auth vs. Task) facilitates extraction into independent **Microservices** for better fault isolation and independent scaling. |

### Security & Data Integrity

* **API Rate Limiting:** Global rate limiter protects the API from **Brute-Force** and **DoS** attacks.
* **JWT & RBAC:** Ensures strong identity validation and protection of tasks from unauthorized access or modification.
* **Indexing:** MongoDB schemas are optimized with indexes on frequently queried fields (`userId`, `createdAt`) for consistent performance.

---

