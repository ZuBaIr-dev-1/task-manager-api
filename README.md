# Task Manager

A full-stack Task Manager application built using Node.js, Express.js, MongoDB, and React.

Users can register, log in securely, and manage their personal tasks. It includes JWT authentication, password hashing, and password reset functionality.

## Features

- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Forgot password and reset password through email
- Create, read, update, and delete tasks
- User-specific task management
- Filter tasks by All, Active, and Completed
- Clear completed tasks
- Protected API routes
- MongoDB database integration
- Responsive React frontend

## Technologies Used

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, Nodemailer

**Frontend:** React.js, Vite, HTML, CSS, JavaScript

**Tools:** Git, GitHub, VS Code

## Prerequisites

- Node.js 24.x
- npm
- MongoDB (local installation or MongoDB Atlas)

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ZuBaIr-dev-1/task-manager-api.git
cd task-manager-api
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:5173
```

Replace the example values with your own configuration.

> **Email setup:** If using Gmail with Nodemailer, use a Google App Password for `EMAIL_PASS`, not your regular Gmail password.

Never upload your `.env` file to GitHub.

### 4. Start the backend server

```bash
node server.js
```

Backend: http://localhost:3000

### 5. Install frontend dependencies

In a new terminal, from the project root:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend: http://localhost:5173

## Author

Developed by [ZuBaIr-dev-1](https://github.com/ZuBaIr-dev-1)
