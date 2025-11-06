import { Server } from "socket.io";
let io;
export function initSocket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.WEBAPPCLIENTURL,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log(`⚡: ${socket.id} connected`);
    socket.on("disconnect", () => console.log("🔥: user disconnected"));
  });

  console.log("✅ Socket.IO initialized");
  return io;
}
export {io}