# Real-Time Collaborative To-Do List

A full-stack MERN (MongoDB, Express.js, React, Node.js) application that allows multiple users to collaborate on a shared to-do list in real-time using WebSockets (Socket.IO).

## Features

- **User Authentication**
  - Secure registration and login
  - JWT-based authentication
  - Protected routes

- **Real-Time Collaboration**
  - Instant updates across all connected clients
  - See when other users are online
  - Real-time task synchronization

- **Task Management**
  - Create, read, update, and delete tasks
  - Mark tasks as complete/incomplete
  - View task creator and creation time
  - Responsive design for all devices

## Tech Stack

### Frontend
- React.js with Hooks
- Material-UI for styling
- React Router for navigation
- Socket.IO Client for real-time updates
- Axios for API requests
- JWT for authentication

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- Socket.IO for real-time communication
- JWT for authentication
- Bcrypt for password hashing
- CORS for cross-origin requests

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd T10_realTime_TODO
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Configure frontend environment**
   The frontend is already configured to connect to `http://localhost:5000` by default. If your backend runs on a different port, update the `.env` file in the `frontend` directory.

## Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```

2. **Start the frontend development server**
   ```bash
   cd ../frontend
   npm start
   ```

3. **Access the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
T10_realTime_TODO/
├── backend/                  # Backend server
│   ├── config/              # Configuration files
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Custom middleware
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── server.js            # Express server
│   └── package.json         # Backend dependencies
│
└── frontend/                # Frontend React app
    ├── public/              # Static files
    └── src/
        ├── components/      # Reusable components
        ├── contexts/        # React contexts
        ├── pages/           # Page components
        ├── services/        # API services
        ├── App.js           # Main App component
        └── index.js         # Entry point
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Socket.IO Events

### Emitted by Server
- `taskAdded` - When a new task is created
- `taskUpdated` - When a task is updated
- `taskDeleted` - When a task is deleted
- `onlineUsers` - List of currently online users

### Emitted by Client
- `disconnect` - When a user disconnects

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature-branch`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin feature-branch`)
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Socket.IO](https://socket.io/) for real-time communication
- [Material-UI](https://mui.com/) for the UI components
- [MongoDB](https://www.mongodb.com/) for the database
- [Express.js](https://expressjs.com/) for the backend framework
- [React](https://reactjs.org/) for the frontend library