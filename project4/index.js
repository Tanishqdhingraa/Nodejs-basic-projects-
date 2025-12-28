

const express = require("express");
const path = require("path");
const { Server } = require("socket.io");
const http = require("http");

const app = express();
const server = http.createServer(app);  // create server
const io = new Server(server);          // attach socket.io to server

const PORT = 9000;

// SOCKET.IO 
io.on("connection", (socket) => {
  console.log("A new user has connected:", socket.id);

  // when a client sends message
  socket.on("user-message", (message) => {
    console.log("User message:", message);
    io.emit("message", message); // broadcast to all clients
  });
});

// serve public folder
app.use(express.static(path.join(__dirname, "public")));

// route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// IMPORTANT: use server.listen instead of app.listen
server.listen(PORT, () => {
  console.log(`Server is running at PORT: ${PORT}`);
});
