// connectedUsers.js
const connectedUsers = new Map();

module.exports = {
  // Save or update user's socket ID
  setSocketId: (userId, socketId) => {
    connectedUsers.set(userId.toString(), socketId);
  },

  // Get socket ID of a specific user
  getSocketId: (userId) => {
    return connectedUsers.get(userId.toString());
  },

  // Remove user from the map (e.g., on disconnect)
  removeSocketId: (userId) => {
    connectedUsers.delete(userId.toString());
  },

  // Optionally: get all connected users (for debugging/admin use)
  getAllConnectedUsers: () => {
    return Array.from(connectedUsers.entries());
  },
};
