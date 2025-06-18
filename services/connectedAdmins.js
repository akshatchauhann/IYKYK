// sockets/connectedAdmins.js

const connectedAdmins = new Map();

module.exports = {
  setAdminSocketId: (adminId, socketId) =>
    connectedAdmins.set(adminId.toString(), socketId),

  getAdminSocketId: (adminId) => connectedAdmins.get(adminId.toString()),

  removeAdminSocketId: (adminId) => connectedAdmins.delete(adminId.toString()),

  getAllAdminSocketIds: () => Array.from(connectedAdmins.values()),
};
