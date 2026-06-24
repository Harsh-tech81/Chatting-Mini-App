const express = require('express');
const app = express();
const { createServer } = require('node:http');
const server = createServer(app);
const { Server } = require('socket.io');
const io = new Server(server);

app.use(express.static('public'));

app.get('/', (req, res) => {
    return res.sendFile('index.html');
});
io.on('connection', (socket) => {
    console.log('A user connected : ' + socket.id);
    socket.on('message', (msg) => {
        console.log(msg);
        io.emit('message', msg);
    });
    socket.on('disconnect', () => {
        console.log('A user disconnected : ' + socket.id);
    });
});

server.listen(3000, () => {
    console.log(`Server is running at http://localhost:3000`);
});