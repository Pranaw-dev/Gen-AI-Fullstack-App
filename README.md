# Gen AI + Full-Stack Interview Preparation Platform

An ongoing full-stack web development project aimed at building an AI-powered interview preparation platform using React.js, Node.js, Express.js, MongoDB and Google's Gemini API.

The application aims to help candidates evaluate their profiles against job descriptions and generate personalized interview preparation reports.

## Project Overview

The platform is being developed to simplify interview preparation by combining full-stack web development with Generative AI capabilities.

Candidates will be able to provide their resumes, self-descriptions and target job descriptions to receive tailored interview preparation insights.

## Tech Stack

**Frontend**
- React.js
- JavaScript (ES6+)
- JSX
- HTML5
- SCSS
- React Router
- Axios
- React Context API

**Backend**
- Node.js
- Express.js
- REST APIs
- Mongoose

**Database**
- MongoDB Atlas

**Authentication & Security**
- JSON Web Tokens (JWT)
- bcrypt.js
- Cookie-based authentication
- CORS
- Cookie Parser

**Generative AI**
- Google Gemini API
- Zod
- Structured JSON output validation (in progress)

**Development Tools**
- Git and GitHub
- npm
- Vite
- ESLint
- Postman
- Visual Studio Code

## Implemented Features

- User registration and login functionality.
- Password hashing using bcrypt.js.
- JWT-based authentication using cookies.
- Protected frontend routes using React Router.
- Centralized authentication state management using React Context API.
- Backend REST API development using Express.js.
- MongoDB Atlas integration using Mongoose.
- Session restoration through authenticated user retrieval.
- Frontend and backend separation within a single Git repository.

## Features Under Development

- Gemini API integration for AI-powered interview report generation.
- Resume and job description analysis.
- Candidate-job compatibility scoring.
- Personalized technical and behavioral interview questions.
- Identification of candidate skill gaps.
- Day-wise interview preparation plans.
- Structured AI response generation and validation using Zod.
- Further authentication and token revocation improvements.

## Project Structure

```text
Gen-Ai-Project/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Pranaw-dev/Gen-AI-Fullstack-App.git
cd Gen-AI-Fullstack-App
```

### 2. Configure the Backend

```bash
cd Backend
npm install
```

Create your local environment file by copying the example:

**Windows CMD:**
```cmd
copy .env.example .env
```

Configure the required environment variables in `.env`, including your MongoDB connection string, JWT secret, server port and Gemini API key.

### 3. Start the Backend

```bash
npm run dev
```

The backend runs on `http://localhost:3000` in the local development configuration.

### 4. Configure and start the Frontend

Open a separate terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL provided by Vite, typically `http://localhost:5173`.

## Development Status

**Project Status: Ongoing**

The frontend structure, backend architecture, database connectivity and core authentication flow have been developed.

The Generative AI functionality and structured interview report generation are currently being developed and tested.

Further improvements to authentication security, AI response validation and application functionality are also planned.

## Author

**Pranaw Juyal**

GitHub: [Pranaw-dev](https://github.com/Pranaw-dev)

---

This project is being developed as a personal learning initiative to strengthen full-stack development, backend engineering, database management, authentication and Generative AI integration skills.