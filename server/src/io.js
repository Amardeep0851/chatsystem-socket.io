import { Server } from "socket.io";
let io;
export function initSocket(httpServer) {
  const connectedUsers = new Map();
  io = new Server(httpServer, {
    cors: {
      origin: process.env.WEBAPPCLIENTURL,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });
  io.on("connection", (socket) => {
    console.log(`⚡: ${socket.id} connected`);
    socket.on("register", (userId) => {
      connectedUsers.set(userId, socket.id);
      socket.join(userId);
      io.emit("active_users", Array.from(connectedUsers.keys()))
    })
    socket.on("disconnect", () => {
    // find and remove disconnected user
    for (const [userId, id] of connectedUsers.entries()) {
      if (id === socket.id) {
        connectedUsers.delete(userId);
        console.log(`🔥 ${userId} disconnected`);
        break;
      }
    }
    io.emit("active_users", Array.from(connectedUsers.keys())); // update everyone
  });
  });

  

  console.log("✅ Socket.IO initialized");
  return io;
}
export {io}

