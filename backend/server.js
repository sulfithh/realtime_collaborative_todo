require('dotenv').config() //we can access env file's variables anywhere using process.env  
const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const http = require('http');
const { Server } = require('socket.io');
const User = require('./models/User'); // Import User model

const app=express()
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: 'http://localhost:3000', credentials: true }
});

//middleware
app.use(express.json())
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

//connect to mongoDB
mongoose.connect(process.env.MONGO_URI).then(()=>console.log("mongoDB connected")).catch((error)=>console.error("error:",error))

// Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Tasks routes need access to io
const taskRoutesFactory = require('./routes/tasks');
app.use('/api/tasks', taskRoutesFactory(io));

// Socket auth via handshake (JWT)
// Socket.IO Authentication Middleware
const jwt = require('jsonwebtoken');
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication error'));
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = payload.id;
    next();
  } catch (err) { next(new Error('Authentication error')); }
});

const onlineUsers = new Map(); // Stores { userId -> { user, count } }

io.on('connection', async (socket) => {
  // User connects
  const existingEntry = onlineUsers.get(socket.userId);

  if (existingEntry) {
    existingEntry.count++;
  } else {
    const user = await User.findById(socket.userId).select('name email');
    if (user) {
      onlineUsers.set(socket.userId, { user, count: 1 });
    }
  }

  // Broadcast updated list of online users
  const usersList = Array.from(onlineUsers.values()).map(entry => entry.user);
  io.emit('onlineUsers', usersList);

  // User disconnects
  socket.on('disconnect', () => {
    const entry = onlineUsers.get(socket.userId);
    if (entry) {
      entry.count--;
      if (entry.count <= 0) {
        onlineUsers.delete(socket.userId);
      }
    }
    // Broadcast updated list
    const updatedUsersList = Array.from(onlineUsers.values()).map(entry => entry.user);
    io.emit('onlineUsers', updatedUsersList);
  });
});

//start server
const PORT=process.env.PORT || 5000
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));