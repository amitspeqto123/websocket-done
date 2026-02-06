import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Optional test route
app.get("/", (req, res) => {
  res.send("Socket.io WebSocket practice server running!");
});

// HTTP server + Socket.io
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", // React frontend URL
  },
});

// ⚡ WebSocket connection
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Client se message receive
  socket.on("chat", (msg) => {
    console.log("Message from client:", msg);

    // Broadcast to all clients including sender
    io.emit("message", msg);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 8080;
httpServer.listen(PORT, () =>
  console.log(`Socket.io server running on port ${PORT}`)
);
