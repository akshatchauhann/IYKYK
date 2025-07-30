import { useState } from "react";
import { motion } from "framer-motion";

const AdminSignup = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [error, setError] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);

  // Step 1: Send OTP
  const sendOtp = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/users/register/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setIsOtpSent(true);
    } catch (err) {
      setError(err.message || "Failed to send OTP");
    }
  };

  // Step 2: Verify OTP & Register Admin
  const verifyOtpAndRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/admin/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email, otp, name, password, role }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      console.log("Admin registered:", data);

      // Optional: store token or redirect
    } catch (err) {
      setError(err.message || "Registration failed");
    }
  };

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
          {isOtpSent
            ? "Verify OTP & Register as Admin"
            : "Admin Email Verification"}
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        {!isOtpSent ? (
          <form onSubmit={sendOtp} className="space-y-5">
            <div>
              <label className="block mb-1 text-sm text-white/80 font-medium">
                Admin Email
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
            <button
              type="submit"
              className="w-full bg-white text-black hover:bg-black hover:text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtpAndRegister} className="space-y-5">
            <div>
              <label className="block mb-1 text-sm text-white/80 font-medium">
                OTP
              </label>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
                placeholder="Enter OTP"
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-white/80 font-medium">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
                placeholder="Full name"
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
                placeholder="Create a password"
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
              Register Admin
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default AdminSignup;
