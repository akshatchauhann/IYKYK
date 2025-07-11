const jwt = require("jsonwebtoken");
const {
  setAdminSocketId,
  getAdminSocketId,
  removeAdminSocketId,
  getAllAdminSocketIds,
} = require("./connectedAdmins");

module.exports = function (io) {
  const adminNamespace = io.of("/admin");

  // Middleware: Authenticate admin socket connection
  adminNamespace.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error("Admin auth required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.admin = decoded; // Attach decoded admin info to socket
      return next();
    } catch (err) {
      return next(new Error("Invalid token"));
    }
  });

  // Admin connected
  adminNamespace.on("connection", (socket) => {
    const adminId = socket.admin?.id;

    if (!adminId) {
      console.error("Admin ID is undefined on socket connection");
      socket.disconnect(true);
      return;
    }

    setAdminSocketId(adminId, socket.id);

    console.log(`🛡️ Admin ${adminId} connected on socket ${socket.id}`);

    socket.emit("receive-notification", {
      message: `Hello Admin! You are now receiving real-time updates.`,
    });

    // Optional: Handle admin-triggered notifications
    socket.on("send-notification", ({ toUserId, message }) => {
      // You can integrate with userNamespace or a global IO instance
      console.log(`Admin wants to notify user ${toUserId}: ${message}`);
    });

    // Admin disconnected
    socket.on("disconnect", () => {
      removeAdminSocketId(adminId);
      console.log(`🔌 Admin ${adminId} disconnected`);
    });
  });

  // Utility: Notify all connected admins
  const notifyAdmins = (data) => {
    console.log("🔔 notifyAdmins called with data:", data);
    adminNamespace.emit("admin-notification", data);
  };

  return {
    notifyAdmins,
  };
};
