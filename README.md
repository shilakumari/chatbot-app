# Chatbot AI

a fully functional AI-powered chatbot that can communicate with users in real-time. 
It provides account registration and login, JWT-protected chat requests, AI-generated replies through Groq's OpenAI-compatible API, and MongoDB storage for users and conversations.

## Features

- **Authentication:** Register and log in with email and password.
- **Password security:** Passwords are hashed with BCrypt before being stored.
- **JWT authentication:** Successful registration and login return a signed access token.
- **AI chat:** Sends conversation messages to a configurable AI model through Groq's OpenAI-compatible Chat Completions API.
- **Conversation persistence:** Stores user and assistant messages in MongoDB.
- **Conversation ownership:** Conversations are associated with the authenticated user; continuing a conversation checks its owner.
- **Responsive chat UI:** Includes a chat input, message display, loading indicator, suggested prompts, collapsible sidebar, and profile email display.
- **Input validation:** The backend validates email, password, and chat message input.

## Tech stack

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons

### Backend
- Java 25
- Spring Boot 4
- Spring MVC
- Spring Security
- Spring Data MongoDB
- JJWT for JWT creation and validation
- Groq API using its OpenAI-compatible API format

### Database and AI
- MongoDB
- Groq-hosted language model

## Architecture

```text
chatbot-app/
├── backend/
│   ├── src/main/java/com/chatbot/backend/
│   │   ├── config/          # Security, CORS, and AI HTTP client configuration
│   │   ├── controllers/     # Authentication and chat REST endpoints
│   │   ├── dto/             # Request and response records
│   │   ├── models/          # User, conversation, and message models
│   │   ├── repositories/    # MongoDB repositories
│   │   ├── security/        # JWT authentication filter
│   │   └── services/        # Authentication, JWT, chat, and AI logic
│   └── src/main/resources/
│       └── application.properties
└── frontend/
    ├── app/
    │   ├── components/      # Chat, login, header, and sidebar components
    │   └── page.tsx         # Main chat and authentication state
    ├── services/            # Frontend API clients
    └── .env.local           # Local frontend configuration (not committed)
```

## Prerequisites

Install or provide:

- Java 25
- Node.js and npm
- MongoDB, either a local instance or MongoDB Atlas
- A Groq API key and a model available to your Groq account

## Configuration

### Backend environment

Create `backend/.env` with the following variables:

```env
MONGODB_URI=mongodb_connection_string
OPENAI_API_KEY=your_groq_api_key
OPENAI_MODEL=openai/gpt-oss-120b
JWT_SECRET=base64_encoded_random_secret_at_least_32_bytes
```

`OPENAI_API_KEY` is the environment variable name used by this project. 
When using Groq, its value must be a key created in your Groq account. 
`OPENAI_MODEL` must be an exact model ID available to that account; 
check the current model list in the Groq Console because availability can change.

`JWT_SECRET` must be Base64 encoded and decode to at least 32 bytes. 

The backend imports `./.env` from the process working directory. 
Start the backend with `backend/` as its working directory, or set these variables in the backend process environment instead.

**Keep secrets private.** Do not commit `backend/.env`, paste API keys into issues or chat, or include them in screenshots. 
Add `.env` to `backend/.gitignore` before committing this project.

### Frontend environment

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

The frontend `.gitignore` excludes environment files.
Restart the Next.js development server after changing frontend environment variables.

## Run locally

Open two terminals from the project directory.

### 1. Start the backend

In PowerShell:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The backend runs at `http://localhost:8080`.

### 2. Start the frontend

```powershell
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Register a new account through the app or log in with an existing account. After authentication, send a message from the chat screen.

## API

All request and response bodies use JSON.

### Register

`POST /api/auth/register`

Request:
  "email": "user@example.com",
  "password": "at-least-8-characters"

Success: `201 Created`

The response contains an access token:
  "accessToken": "JWT",
  "tokenType": "Bearer",
  "expiresIn": 86400

### Log in

`POST /api/auth/login`


Success: `200 OK`, with the same token response shape as registration.

### Send a chat message

`POST /api/chat`

Requires the JWT returned by registration or login:
	Authorization: Bearer <accessToken>
	Content-Type: application/json

Request for a new conversation:
  "message": "Hi"

Request to continue a conversation:
  "message": "Can you explain that?",
  "conversationId": "conversation-id-from-previous-response"

Success response:
  "reply": "AI-generated response",
  "conversationId": "conversation-id"

The backend validates chat messages to be non-blank and at most 1,000 characters.

## Data model

### User

Stored in the MongoDB `users` collection. A user document includes an email, BCrypt password hash, and creation timestamp. Email addresses are normalized to lowercase and indexed uniquely.

### Conversation

Stored in the MongoDB `conversations` collection. A conversation includes its owning `userId`, creation and update timestamps, and an ordered list of messages. Each message contains a role, content, and timestamp.

## Security notes

- The chat endpoint requires a valid JWT.
- The backend uses the authenticated JWT subject as the conversation owner; it does not trust a user ID sent by the frontend.
- Existing conversation IDs are looked up together with the authenticated user's ID.
- CORS currently allows the frontend origin `http://localhost:3000`.
- The JWT is currently held in React state. Refreshing the page clears the in-memory login state, so the user must log in again.
- Never expose the AI provider key to frontend code. It belongs only in the backend environment.

## Development checks

### Frontend lint

cd frontend
npm run lint

### Frontend production build

cd frontend
npm run build


### Deployment Instructions
For deployement, first push 'chatbot-app' on github

- Frontend on Vercel(chatbot-app/frontend)
	Create Vercel account, click Sign Up.
	Select Continue with GitHub.
	'Create New' project.
	Give Vercel permission to access your repository.
		Choose -> Only select repositories -> select and deploy.
		Before deploye -> set 'Environment Variable' 
			NEXT_PUBLIC_API_BASE_URL : https://chatbot-app-xg34.onrender.com
	https://chatbot-app-sage-sigma.vercel.app/

- Backend on Render(chatbot-app/backend)
	Create a Dockerfile.
	Go to Render and Sign in.
	  Dashboard -> Click New -> Connect to GitHub -> Select repository
	  Configure 'Environment Variables' on Render, choose .env file from local to configuration.
	  Then Deploye.
	https://chatbot-app-xg34.onrender.com

This project demonstrates a full-stack application flow: 
	a Next.js client authenticates with a Spring Boot API, receives a JWT, sends protected chat requests, 
	and persists user-owned conversations in MongoDB while obtaining AI responses from an external provider.