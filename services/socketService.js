const jwt = require("jsonwebtoken");
const cookie = require("cookie"); // <-- needed to parse cookie
const {
  setSocketId,
  getSocketId,
  removeSocketId,
} = require("./connectedUsers");

module.exports = function (io) {
  // ✅ Use cookie-based JWT auth
  io.use((socket, next) => {
    try {
      const cookies = cookie.parse(socket.request.headers.cookie || "");
      const token = cookies.accessToken;

      if (!token) return next(new Error("Authentication required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch (err) {
      console.error("❌ Socket auth failed:", err.message);
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user.id;

    setSocketId(userId, socket.id);

    console.log(`✅ User ${userId} connected via socket ${socket.id}`);

    socket.emit("receive-notification", {
      message: `Welcome ${
        socket.user.name || "User"
      }! Real-time notifications enabled.`,
    });

    socket.on("send-notification", ({ toUserId, message }) => {
      const targetSocketId = getSocketId(toUserId);
      if (targetSocketId) {
        io.to(targetSocketId).emit("receive-notification", { message });
      } else {
        console.log(`⚠️ User ${toUserId} not connected`);
      }
    });

    socket.on("disconnect", () => {
      removeSocketId(userId);
      console.log(`🔌 User ${userId} disconnected`);
    });
  });
};
