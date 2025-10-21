const express = require("express");
const path = require("path");
const http = require("http");
const app = express();
const server = http.createServer(app);
const io = require("socket.io")(server);

app.use(express.static(path.join(__dirname, "public")));

let currentColor = "#ffffff";

io.on("connection", (socket) => {
  socket.emit("updateColor", currentColor);
  socket.on("changeColor", (color) => {
    currentColor = color;
    io.emit("updateColor", color);
  });
});

server.listen(8000, "127.0.0.1", () => {
  console.log("Server running cleanly on http://127.0.0.1:8000");
});
