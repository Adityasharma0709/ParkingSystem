require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const connectDB = require("./config/db");
const parkingRoutes = require("./routes/parkingRoutes");
const fireRoutes = require("./routes/fireRoutes");
const app = express();
app.use(cors());
app.use(express.json());

// 🔌 Connect DB
connectDB();

// 🧠 Create HTTP + Socket server
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

// 🔥 Inject io into request
app.use((req, res, next) => {
  req.io = io;
  next();
});

// 📡 Routes
app.use("/api/parking", parkingRoutes);
app.use("/api/fire", fireRoutes);

// 🔌 Socket connection
io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected");
  });
});

// 🚀 Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});