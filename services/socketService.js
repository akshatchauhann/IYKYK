const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const connectedUsers = new Map();

module.exports = function (io) {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error("Authentication required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded; // Attach decoded user info (e.g., _id, role)
      return next();
    } catch (err) {
      return next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user._id;
    connectedUsers.set(userId, socket.id);

    console.log(` User ${userId} connected via socket ${socket.id}`);

    // Example: Send welcome message
    socket.emit("receive-notification", {
      message: `Welcome ${
        socket.user.name || "User"
      }! Real-time notifications enabled.`,
    });

    // Listen for notifications from admin
    socket.on("send-notification", ({ toUserId, message }) => {
      const targetSocket = connectedUsers.get(toUserId);
      if (targetSocket) {
        io.to(targetSocket).emit("receive-notification", { message });
      }
    });

    socket.on("disconnect", () => {
      connectedUsers.delete(userId);
      console.log(`🔌 User ${userId} disconnected`);
    });
  });
};
