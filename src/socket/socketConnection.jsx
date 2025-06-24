// src/socket.js
import { io } from "socket.io-client";

let socket = null;

const socketService = {
  connect: (token) => {
    if (!socket) {
      socket = io(import.meta.env.VITE_BACKEND_URL, {
        auth: { token },
        withCredentials: true,
        autoConnect: false,
      });

      socket.connect();

      socket.on("connect", () => {
        console.log("🔌 Socket connected:", socket.id);
      });

      socket.on("disconnect", () => {
        console.log("🚪 Socket disconnected");
      });
    }
  },

  disconnect: () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },

  emit: (event, data) => {
    if (socket) {
      socket.emit(event, data);
    }
  },

  on: (event, callback) => {
    if (socket) {
      socket.on(event, callback);
    }
  },

  off: (event, callback) => {
    if (socket) {
      socket.off(event, callback);
    }
  },

  getSocket: () => socket,
};

export default socketService;
