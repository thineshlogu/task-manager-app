# Task Manager App

A full-stack Task Manager application developed using the MERN Stack. This application allows users to register, log in, and manage their daily tasks easily.

## Live Demo

- **Frontend:** https://task-manager-app-emzn-8buz0ilap-thineshlogu.vercel.app
- **Backend API:** https://task-manager-app-orpin-beta.vercel.app
- **GitHub Repository:** https://github.com/thineshlogu/task-manager-app

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Deployment
- Vercel
- MongoDB Atlas
- GitHub

## Features

- User Registration
- User Login
- JWT Authentication
- Add New Tasks
- View All Tasks
- Edit Existing Tasks
- Delete Tasks
- Mark Tasks as Completed
- Search Tasks
- Secure Password Hashing

## Project Structure

```text
task-manager-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/thineshlogu/task-manager-app.git
```

### 2. Backend Setup

```bash
cd task-manager-app/backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd task-manager-app/frontend
npm install
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | User login |
| GET | /api/auth/me | Get logged-in user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get user tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Database

MongoDB Atlas is used to store user information and task details.

Passwords are hashed using bcryptjs, and JWT is used for authentication.

## Deployment

The frontend and backend are deployed separately using Vercel.

MongoDB Atlas is used as the cloud database.

## Author

**Juliuos Thinesh Logu**

GitHub: https://github.com/thineshlogu