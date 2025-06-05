const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const http = require("http");
const connectDB = require("./connection/mongodb");
const { initSocket } = require("./services/socketService");
const adminSocketService = require("./services/adminSocketService");

// Load .env variables
dotenv.config();

connectDB();

// Express app setup
const app = express();
const server = http.createServer(app);
const io = require("socket.io")(server, {
  cors: {
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Middlewares
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Routes
app.use("/users", require("./routes/userRoutes"));
app.use("/admin", require("./routes/admin/adminRoutes"));
app.use("/products", require("./routes/productRoutes"));
app.use("/orders", require("./routes/orderRoutes"));
// Add more route files as needed

// Socket services
initSocket(io); // For users
const { notifyAdmins } = adminSocketService(io); // For admin dashboard
app.set("notifyAdmins", notifyAdmins); // Make it accessible in controllers

// Default route
app.get("/", (req, res) => {
  res.send("Kalaswati backend is running!");
});

// Server start
const PORT = process.env.PORT || 5005;
server.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
