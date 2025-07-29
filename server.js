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
const path = require("path");

const PORT = process.env.PORT || 8080;

// 🚀 Connect to DB
connectDB();

// 🔥 App initialization
const app = express();

// 🔐 Rate Limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 mins
    max: 100, // limit each IP to 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// 🌐 CORS setup
const allowedOrigins = [
  "https://www.gurugramartco.com",
  "https://gurugramartco.com",
  "https://gurguramartco.web.app",
  "https://www.gurguramartco.web.app", // optional
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed from this origin"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Make sure to handle preflight requests (OPTIONS)
app.options(/^\/.*$/, cors());

// 🍪 Middleware
app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname, "dist")));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// 🔌 Create HTTP server & Socket.IO
const server = http.createServer(app);

const io = socketio(server, {
  cors: {
    origin: allowedOrigins,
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
app.use("/api/payments", require("./routes/paymentRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/admin/adminRoutes"));
app.use("/api/addresses", require("./routes/addressRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));

app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// ✅ Default route
app.get("/", (req, res) => {
  res.send("🚀 Kalaswati backend is running!");
});

// 🔥 Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Global Error:", err.message);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server Error" });
});

// 🚀 Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
