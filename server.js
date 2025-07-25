require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const http = require("http");
const rateLimit = require("express-rate-limit");
const socketio = require("socket.io");
const connectDB = require("./connection/mongodb");
const initSocket = require("./services/socketService");
const adminSocketService = require("./services/adminSocketService");

// 🚀 Connect to DB
connectDB();

// 🔥 App initialization
const app = express();

// 🔐 Rate Limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 mins
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// 🌐 CORS setup
app.use(
  cors({
    origin: process.env.CLIENT_URL || "https://gurguramartco.web.app",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // 🔥 Allow cookies to be sent
  })
);

app.options("*", cors());

// 🍪 Cookie parser (required for reading JWT from cookies)
app.use(cookieParser());

// 🧠 Other Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// 🔌 Create HTTP server & Socket.IO
const server = http.createServer(app);

const io = require("socket.io")(server, {
  cors: {
    origin:
      process.env.CLIENT_URL ||
      "https://gurugramartco-156182032376.asia-south2.run.app",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
});

// 🔥 Initialize sockets
initSocket(io);
const { notifyAdmins } = adminSocketService(io);

// 💼 Attach socket services to app
app.set("io", io);
app.set("notifyAdmins", notifyAdmins);

// ✅ Routes
app.use("/payments", require("./routes/paymentRoutes"));
app.use("/users", require("./routes/userRoutes"));
app.use("/admin", require("./routes/admin/adminRoutes"));
app.use("/addresses", require("./routes/addressRoutes"));
app.use("/cart", require("./routes/cartRoutes"));
app.use("/orders", require("./routes/orderRoutes"));
app.use("/products", require("./routes/productRoutes"));
app.use("/wishlist", require("./routes/wishlistRoutes"));

// ✅ Default route
app.get("/", (req, res) => {
  res.send("🚀 Kalaswati backend is running!");
});

// 🔥 Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server Error" });
});
// 🚀 Start server
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
