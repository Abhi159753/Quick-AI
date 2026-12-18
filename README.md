# Quick-AI – AI-Powered SaaS App

Quick-AI is a full-stack web application that provides AI-powered tools for content generation, image editing, and productivity. It offers users a collection of AI features through a simple and user-friendly interface.

## Features

- **AI Article Writing:** Generate articles using AI.
- **Blog Title Generation:** Generate creative blog titles.
- **AI Image Generation:** Create images using AI.
- **Background Removal:** Remove image backgrounds.
- **Object Removal:** Remove unwanted objects from images.
- **Resume Review:** Review resumes using AI.
- **Community:** Access the community section.
- **Authentication:** User authentication using Clerk.

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Clerk

### Backend
- Node.js
- Express.js
- JavaScript
- Google Gemini / Vertex AI integrations
- Cloudinary

### Database
- Neon PostgreSQL

## Project Structure

```text
Quick-AI/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Abhi159753/Quick-AI.git
cd Quick-AI
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Configure frontend environment variables

Create a `.env` file inside the `client` folder and add the environment variables required by your frontend application.

### 4. Start the frontend

```bash
npm run dev
```

### 5. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 6. Configure backend environment variables

Create a `.env` file inside the `server` folder and add the required credentials and configuration for your application, including database, authentication, AI services, and image storage where applicable.

Do not upload your actual `.env` files or API keys to GitHub.

### 7. Start the backend

```bash
npm run server
```

## Screenshots

Add screenshots of your working application here.

Examples:
- Home page
- Dashboard
- Article generation
- AI image generation
- Image editing
- Resume review

## Environment Variables

The application requires environment variables for the services configured in the frontend and backend.

Refer to the source code for the exact variable names. Create `.env.example` files containing placeholder values to help other developers configure the application.

Never publish API keys, passwords, or private credentials.

## Testing

The application should be tested for:

- Frontend loading and navigation.
- User authentication.
- AI content generation.
- Image generation and editing.
- Backend API responses.
- Database connectivity.
- Invalid input and error handling.

## AI-Assisted Development

AI coding assistance was used during development for selected coding, debugging, and improvement tasks.

Document the actual Code0 VS Code extension activities performed during development, including:
- Task performed using Code0.
- How Code0 assisted.
- What was independently reviewed or tested.
- Final outcome.

## Future Improvements

- Improve user experience and responsive design.
- Add more AI-powered productivity tools.
- Improve error handling and validation.
- Expand testing coverage.

## Author

**Abhijeet Gaikar**

GitHub: https://github.com/Abhi159753

## License

This project is developed as part of a software development internship assessment.
