import * as http from "http";
import express from "express";
import { Server } from "socket.io";
import cors from "cors";
import connectionController from "./controllers/connection.js";

const app = express();
const server = http.createServer(app);
const allowedOrigins = [
    "http://localhost:8081",
    "http://localhost:8082",
    "http://localhost:8083",
    "http://localhost:8084",
    "http://localhost:8080",
  ];
  
  // ✅ Dynamic CORS setup
  const corsOptions = {
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow non-browser clients (Postman etc.)
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log(`❌ Blocked by CORS: ${origin}`);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST"],
    credentials: true,
  };
const socketServer = new Server(server, {
    cors: corsOptions
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: ["*"],
    methods: ["*"],
    credentials: true
}));

app.get("/", (req, res) => {
    res.send("Socket.IO CORS Test Running ✅");
  });

const clientMap = new Map();

socketServer.on("connection", async (clientSocket) => {
    await connectionController(clientSocket, clientMap);
});

server.listen(3000,(err)=>{
    if (err) console.log(err);
    else{
        console.log('Server listening on port 3000');
    }
});