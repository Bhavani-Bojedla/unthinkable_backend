# Unthinkable Backend

## Project Overview
The backend of **Unthinkable**, a smart task manager application, built using **Node.js** and **Express.js**. It handles task storage, history tracking, and AI integration for smart task suggestions.

## Features
- REST API for task CRUD operations.
- Store and retrieve task history.
- Integration with AI service for task suggestions.
- CORS enabled for frontend communication.
- Error handling and input validation.

## Tech Stack
- Node.js
- Express.js
- MongoDB (or any database you use)
- Cors
- dotenv
- Hosted on Render

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Nagachaitanyababusiga/Unthinkablebackend.git
   ```
2. Navigate to the project folder:
   ```bash
   cd Unthinkablebackend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file and add necessary environment variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   GROQ_API_KEY=your_api_key
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints
- **POST /api/generate-plan** - Generate a plan using LLM
- **POST /api/insert-task** - Insert a task
- **DELETE /api/delete-task/:id** - Delete a task
- **GET /api/history** - Retrieve task history

## Deployed Backend
[Backend URL](https://unthinkablebackend.onrender.com)

## Video Demo
[Watch Demo](https://drive.google.com/file/d/1RmTzrIvbpvWmHJWJmUTeFvNyXnc_jmLU/view?usp=sharing)

## Contributing
Contributions are welcome! Fork the repo and submit pull requests.

## License
This project is open source and available under the MIT License.
