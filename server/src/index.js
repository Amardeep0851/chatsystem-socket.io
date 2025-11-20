import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { initSocket, io } from "./io.js"; // ✅ Import init function, not direct io

dotenv.config({ path: ".env" });

const app = express();
const httpServer = http.createServer(app);

app.use(cors({
  origin: process.env.WEBAPPCLIENTURL,
  methods: ["GET", "POST"],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded())

// ✅ Initialize socket.io here
initSocket(httpServer);

app.get("/app", (req, res) => {
  res.json({ message: "Hello world" });
});

app.post("/message", (req, res) => {
  const {data} = req.body;
  io.to(data.otherId).emit("message", data)
  console.log(data);
  res.json({ message: "Hello world" });
});


httpServer.listen(process.env.PORT, () => {
  console.log("✅ Server is listening at:", process.env.PORT);
});
