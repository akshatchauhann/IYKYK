const jwt = require("jsonwebtoken");
const {
  setSocketId,
  getSocketId,
  removeSocketId,
} = require("./connectedUsers");

module.exports = function (io) {
  // Middleware for authenticating socket connection using JWT
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error("Authentication required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded; // Attach user data to socket
      return next();
    } catch (err) {
      return next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user._id;

    setSocketId(userId, socket.id);

    console.log(`✅ User ${userId} connected via socket ${socket.id}`);

    // Optional welcome notification
    socket.emit("receive-notification", {
      message: `Welcome ${
        socket.user.name || "User"
      }! Real-time notifications enabled.`,
    });
    console.log(
      "🔔 Sent welcome notification to",
      socket.user.name || socket.user._id
    );

    // Server listens for send-notification events (e.g. from admin panel)
    socket.on("send-notification", ({ toUserId, message }) => {
      const targetSocketId = getSocketId(toUserId);
      if (targetSocketId) {
        io.to(targetSocketId).emit("receive-notification", { message });
      } else {
        console.log(`⚠️ User ${toUserId} not connected`);
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      removeSocketId(userId);
      console.log(`🔌 User ${userId} disconnected`);
    });
  });
};
