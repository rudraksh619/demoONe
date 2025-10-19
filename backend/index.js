import express from "express";
import authRouter from "./routes/authRoutes.js";
import cors from "cors";
import mongoose from "mongoose";
import http from "http";
import { Server } from "socket.io";
import SearchRouter from "./routes/searchRouter.js";
import { MessageRouter } from "./routes/messageRoutes.js";

const app = express();
const port = 8000;

// Database
mongoose
  .connect("mongodb://127.0.0.1:27017/authdata")
  .then(() => console.log("Database connected"))
  .catch((err) => console.log(err));

// Middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE" , "PATCH"],
  credentials: true
}));

app.get("/", (req, res) => res.send("hi from the server"));
app.use("/user", authRouter);
app.use("/search", SearchRouter);
app.use("/store", MessageRouter )

// Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

const map = new Map();

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  socket.on("mapped-user", (data) => {
    const { email_id } = data;
    map.set(email_id, socket.id);
    console.log(`Mapped ${email_id} to ${socket.id}`);
  });

  socket.on("send-message", (data) => {
    const { user_message, receiver_mail } = data;
    const receiver_socket = map.get(receiver_mail);
    console.log("Receiver email:", receiver_mail);
    console.log("Receiver socket:", receiver_socket);
    console.log("Message:", user_message);

    if (receiver_socket) {
      io.to(receiver_socket).emit("received-message", user_message);
    } else {
      console.log("Receiver not connected.");
    }
  });

  
});

server.listen(port, () => console.log(`Server is listening at ${port}`));
