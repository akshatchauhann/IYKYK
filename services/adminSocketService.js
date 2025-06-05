const jwt = require("jsonwebtoken");
const Admin = require("../models/adminModel");

const connectedAdmins = new Map();

module.exports = function (io) {
  const adminNamespace = io.of("/admin"); // use separate namespace

  adminNamespace.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error("Admin auth required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.admin = decoded;
      return next();
    } catch (err) {
      return next(new Error("Invalid token"));
    }
  });

  adminNamespace.on("connection", (socket) => {
    const adminId = socket.admin._id;
    connectedAdmins.set(adminId, socket.id);

    console.log(`🛡️ Admin ${adminId} connected on socket ${socket.id}`);

    socket.emit("receive-notification", {
      message: `Hello Admin! You are now receiving real-time updates.`,
    });

    socket.on("send-notification", ({ toUserId, message }) => {
      // Optional: send notification to users
    });

    socket.on("disconnect", () => {
      connectedAdmins.delete(adminId);
      console.log(`❌ Admin ${adminId} disconnected`);
    });
  });

  // Utility function to notify all connected admins
  const notifyAdmins = (data) => {
    for (const socketId of connectedAdmins.values()) {
      adminNamespace.to(socketId).emit("receive-notification", data);
    }
  };

  return {
    notifyAdmins,
  };
};
