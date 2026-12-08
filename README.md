# Gen AI + Full-Stack Interview Preparation Platform

An ongoing full-stack web development project focused on building an AI-powered interview preparation platform using React.js, Node.js, Express.js, MongoDB and Google's Gemini API.

The platform aims to help candidates evaluate their profiles against job descriptions and generate personalized interview preparation reports using Generative AI.

## Project Overview

Preparing for technical interviews can be challenging, particularly when candidates need to identify skill gaps and understand how their profiles align with specific job opportunities.

This project aims to simplify the preparation process by combining full-stack web development with Generative AI capabilities.

Candidates will be able to provide their resumes, self-descriptions and target job descriptions to receive personalized interview preparation insights.

## Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- JSX
- HTML5
- SCSS
- React Router
- React Context API
- Axios
- Vite

### Backend
- Node.js
- Express.js
- REST API Development
- Mongoose

### Database
- MongoDB Atlas

### Authentication & Security
- JSON Web Tokens (JWT)
- bcrypt.js
- HttpOnly Cookie-Based Authentication
- Cookie Parser
- CORS

### Generative AI
- Google Gemini API
- Google GenAI SDK
- Zod
- JSON Schema
- Structured AI Response Generation
- AI Response Validation

### Development Tools
- Git and GitHub
- npm
- Postman
- Visual Studio Code
- ESLint

## Implemented Features

### User Authentication
- Developed user registration and login functionality.
- Implemented password hashing using bcrypt.js.
- Integrated JWT-based authentication using HTTP cookies.
- Configured HttpOnly cookies for improved token security.
- Implemented protected frontend routes using React Router.
- Centralized authentication state management using React Context API.
- Implemented session restoration through authenticated user retrieval.
- Integrated MongoDB Atlas using Mongoose for user data management.

### Frontend Development
- Built login and registration interfaces using React.js and SCSS.
- Implemented client-side routing and protected navigation.
- Integrated Axios for communication with backend APIs.
- Managed shared authentication state using React Context API.

### Backend Development
- Developed REST API endpoints using Node.js and Express.js.
- Organized backend functionality using routes, controllers, middleware, models and services.
- Integrated MongoDB Atlas for persistent data storage.
- Configured CORS and cookie parsing for frontend-backend communication.

### Generative AI Integration
- Integrated Google's Gemini SDK for AI-powered interview report generation.
- Designed structured interview report schemas using Zod.
- Converted Zod schemas into JSON Schema for structured AI responses.
- Implemented JSON parsing and schema validation using Zod's safeParse().
- Generated structured reports containing candidate-job match scores, technical questions, behavioral questions, skill gaps and day-wise preparation plans.

## Features Under Development

- End-to-end integration of AI-generated interview reports with the React frontend.
- Resume analysis and job description matching.
- Personalized technical and behavioral interview preparation.
- Further refinement of AI-generated responses and evaluation accuracy.
- Improvements to token revocation and authentication security.
- Additional application features and interface improvements.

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
│   │       ├── ai.service.js
│   │       └── temp.example.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── features/
│   │   ├── styles/
│   │   └── ...
│   ├── package.json
│   └── package-lock.json
│
├── .vscode/
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to clone and run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS version recommended)
- npm
- Git
- MongoDB Atlas account or an accessible MongoDB instance
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Pranaw-dev/Gen-AI-Fullstack-App.git

cd Gen-AI-Fullstack-App
```

### 2. Configure the Backend

Navigate to the Backend directory:

```bash
cd Backend
```

Install the backend dependencies:

```bash
npm install
```

Create your local environment file from the provided template.

**Windows CMD:**

```cmd
copy .env.example .env
```

**Linux / macOS:**

```bash
cp .env.example .env
```

Open the newly created `.env` file and configure your own environment variables:

```env
PORT=3000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your own credentials.

### Environment Configuration

The backend uses environment variables to manage application configuration and distinguish between development and production environments.

- `development`: Enables detailed AI report logging for local debugging.
- `production`: Disables detailed AI report logging to reduce unnecessary exposure of candidate information in backend logs.

For local development, configure `NODE_ENV=development` in your `.env` file.

For production deployment, configure `NODE_ENV=production` through your hosting provider's environment variables.

**Important:** Never commit your actual `.env` file, API keys, database credentials or JWT secrets to version control. Use `.env.example` as a configuration template.

### 3. Configure Sample Data for AI Testing (Optional)

The repository includes a `temp.example.js` file containing fictional sample data for testing the Gemini AI interview report generation service.

The actual `temp.js` file is excluded from version control to prevent personal information and local test data from being uploaded to GitHub.

For the current local sample-data testing workflow, create a copy of the example file.

**From the project root, Windows CMD:**

```cmd
copy Backend\src\services\temp.example.js Backend\src\services\temp.js
```

**Linux / macOS:**

```bash
cp Backend/src/services/temp.example.js Backend/src/services/temp.js
```

The sample data contains the following exports:

- `resume`
- `selfDescription`
- `jobDescription`

You can modify the fictional sample information locally to experiment with different candidate profiles and job descriptions.

**Note:** The generated `temp.js` file is ignored by Git and should not be committed. Use fictional or appropriately sanitized information for testing.

### 4. Start the Backend

From the Backend directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:3000
```

Make sure your MongoDB connection and environment configuration are valid before starting the application.

### 5. Configure and Start the Frontend

Open a separate terminal and navigate to the Frontend directory:

```bash
cd Frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL provided by Vite, typically:

```text
http://localhost:5173
```

## AI Interview Report Structure

The Gemini-powered report generation service is designed to produce a structured JSON response containing:

| Field | Description |
|---|---|
| matchScore | Candidate-job compatibility score (0–100) |
| technicalQuestions | Technical questions with interviewer intentions and suggested answers |
| behavioralQuestions | Behavioral questions with intentions and suggested answers |
| skillGaps | Identified skill gaps with severity levels |
| preparationPlan | Day-wise preparation activities and learning tasks |

The generated response is parsed and validated against the expected Zod schema before being returned by the AI service.

AI-generated evaluations are intended as preparation guidance and should not be treated as objective hiring decisions.

## Data Handling and Privacy

The application processes candidate-provided resumes, self-descriptions and job descriptions to generate personalized interview preparation reports using Google's Gemini API.

- Candidate information is sent to the Gemini API for AI-powered analysis and report generation.
- Detailed AI-generated reports are logged only during development, when `NODE_ENV=development`.
- Detailed report logging is disabled in production to reduce unnecessary exposure of personal information in application logs.
- Other operational logs and error logs may still be generated by the backend.
- API credentials and database configuration are maintained through backend environment variables rather than being hardcoded into source code.
- Actual environment files and private test data are excluded from version control.

**Privacy Note:** Disabling detailed report logging does not mean that the application cannot access submitted information while processing it. Database access, data retention and third-party AI processing must be managed through appropriate security and privacy practices.

## Development Status

**Project Status: Ongoing**

The frontend structure, backend architecture, MongoDB connectivity, core authentication functionality and initial Gemini-powered structured report generation have been developed and tested locally.

Further work is focused on connecting AI-generated reports to the frontend, refining response quality, improving authentication security and expanding the application's functionality.

## Future Improvements

- Complete frontend integration of Gemini-generated interview reports.
- Improve resume parsing and candidate profile analysis.
- Enhance job description matching and skill-gap identification.
- Add report history and persistent interview preparation records.
- Strengthen token revocation and session security.
- Improve error handling, input validation and API rate limiting.
- Deploy the application for public access.

## Author

**Pranaw Juyal**

GitHub: [Pranaw-dev](https://github.com/Pranaw-dev)

Repository: [Gen AI + Full-Stack Interview Preparation Platform](https://github.com/Pranaw-dev/Gen-AI-Fullstack-App)

---

This project is being developed as a personal learning initiative to strengthen full-stack web development, backend engineering, database management, authentication, API integration and Generative AI development skills.