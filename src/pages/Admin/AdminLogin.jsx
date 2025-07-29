/* eslint-disable no-unused-vars */
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react"; // ✅ Added useEffect
import { motion } from "framer-motion";
import { useAuth } from "../../context/authContext";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin"); // default role
  const [error, setError] = useState("");
  const { login, user } = useAuth(); // ✅ Destructure user

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      // Optional: store token for other reasons (not needed for cookie auth)
      if (data.token) {
        localStorage.setItem("accessToken", data.token);
      }

      login(data.token); // ✅ Triggers AuthContext to refetch user
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  // ✅ Reactively navigate when user becomes available
  useEffect(() => {
    if (user?.role === "admin" || user?.role === "superadmin") {
      navigate("/admin/dashboard");
    }
  }, [user, navigate]);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: `url('/images/bg-image-6.jpg')` }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-semibold text-center text-white mb-6 tracking-wide">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
              placeholder="Admin password"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              <option value="admin">Admin</option>
              <option value="superadmin">Super Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black hover:bg-black hover:text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
          >
            Log In
          </button>
        </form>

        <p className="text-center text-white/80 text-sm mt-4">
          Not an admin?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-white underline hover:text-gray-300 transition"
          >
            Go to User Login
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
