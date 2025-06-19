require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const http = require("http");
const rateLimit = require("express-rate-limit");
const connectDB = require("./connection/mongodb");
const initSocket = require("./services/socketService");
const adminSocketService = require("./services/adminSocketService");
require("./firebaseAdmin");

connectDB();
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

const server = http.createServer(app);
const io = require("socket.io")(server, {
  cors: {
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Routes
app.use("/users", require("./routes/userRoutes"));
app.use("/admin", require("./routes/admin/adminRoutes"));
app.use("/addresses", require("./routes/addressRoutes"));
// app.use("/products", require("./routes/productRoutes"));
// app.use("/orders", require("./routes/orderRoutes"));

// Sockets
initSocket(io);
const { notifyAdmins } = adminSocketService(io);
app.set("notifyAdmins", notifyAdmins);
app.set("io", io);

// Default route
app.get("/", (req, res) => {
  res.send("Kalaswati backend is running!");
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server Error" });
});

const PORT = process.env.PORT || 5005;
server.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
