const { Server } = require ('socket.io');
const express = require('express');
const { createServer } = require('node:http');

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors:{
        origin: '*'
    }
});

const room = 'group';
io.on('connection', (socket) => {
  console.log('a user connected', socket.id);

  socket.on( 'joinRoom' , async(userName) =>{
    console.log(`${userName} is join the group`);

    await
         socket.join(room);
        //  broadcast
         socket.to(room).emit("roomNotice", userName)
  })

  socket.on("chatMessage" , (msg) =>{
    socket.to(room).emit("chatMessage", msg)
  })

  socket.on("typing" , (typerName) =>{
    socket.to(room).emit("typing", typerName)
  })

  socket.on("stopTyping", (typerName) => {
  socket.to(room).emit("stopTyping", typerName);
});
});

app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>');
});

const PORT = process.env.PORT || 3900;

server.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});