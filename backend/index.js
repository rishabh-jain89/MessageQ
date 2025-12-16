const express = require('express');
const cors = require('cors');
const http = require('http');
const {Server} = require('socket.io');
const mongoose  = require('mongoose');
const userRouter = require('./routes/userRoutes');
const chatRouter = require('./routes/chatRoutes');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB Connected")).catch((err) => console.log(err));

const server = http.createServer(app);

const io = new Server(server, {
   cors: {
       origin: "http://localhost:3000",
       methods: ["GET", "POST"]
   }
});

server.listen(process.env.PORT, console.log(`listening on port ${process.env.PORT}`));

io.on('connection', (socket) => {
    console.log(`A user connected: ${socket.id}`);
    socket.on('sendMessage', (data) => {
        console.log("Message Content:", data);
        const roomId = data.chatId;
        socket.to(roomId).emit('receiveMessage', data);
    });
    socket.on('disconnect', () => {
        console.log(`A user disconnected ${socket.id}`);
    });
    socket.on('joinChat', (chatId) => {
        socket.join(chatId);
        console.log(`User ${socket.id} has joined room: ${chatId}`);
    });
});

app.get('/', (req, res) => {
    res.send("Hello WOrld");
})

app.use('/users', userRouter);
app.use('/chat', chatRouter);
