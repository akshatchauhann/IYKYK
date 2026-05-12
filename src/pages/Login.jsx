import { API_BASE_URL } from "../config/api";
import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function Input({ className = "", type = "text", ...props }) {
  const baseClasses =
    "flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base transition-colors outline-none placeholder:text-white/40 focus:border-white/30 focus:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <input type={type} className={`${baseClasses} ${className}`} {...props} />
  );
}

export default function LoginForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  const { login } = useAuth();

  // 3D Motion
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-200, 200], [12, -12]);
  const rotateY = useTransform(mouseX, [-200, 200], [-12, 12]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.8);
    mouseY.set((e.clientY - centerY) * 0.8);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(
        `${API_BASE_URL}/users/login`,
        {
          method: "POST",
          credentials: "include", // 👈 sends the cookie
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Login failed");

      // Save token to localStorage for API auth
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      login(data.user); // 👈 Set user in context
      navigate("/"); // ✅ Redirect to homepage/dashboard
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => navigate("/signup");

  return (
    <div
      className="min-h-screen w-screen relative overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage: `url('/images/bg-image-6.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[100vh] h-[50vh] rounded-b-full bg-white/5 blur-[60px]" />
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[70vh] h-[70vh] rounded-t-full bg-white/5 blur-[50px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-sm relative z-10"
        style={{ perspective: 1500 }}
      >
        <motion.div
          className="relative"
          style={{ rotateX, rotateY }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="relative group">
            {/* Outer light beams */}
            <div className="absolute -inset-[1px] rounded-2xl overflow-hidden">
              {["top", "right", "bottom", "left"].map((side, i) => (
                <motion.div
                  key={side}
                  className={`absolute ${
                    side === "top" || side === "bottom"
                      ? `${side}-0 h-[2px] w-[40%]`
                      : `${side}-0 w-[2px] h-[40%]`
                  } bg-gradient-to-${
                    side === "top" || side === "bottom" ? "r" : "b"
                  } from-transparent via-white to-transparent opacity-60`}
                  animate={{
                    [side === "top" || side === "bottom"
                      ? side === "top"
                        ? "left"
                        : "right"
                      : side === "right"
                      ? "top"
                      : "bottom"]: ["-40%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 2,
                    delay: i * 0.75,
                  }}
                />
              ))}
            </div>

            <div className="relative bg-black/50 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <div className="text-center space-y-2 mb-6">
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="text-xl font-light text-white"
                >
                  Welcome
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-white/60 text-sm"
                >
                  Sign in and continue to Gurugram Gallery of Art
                </motion.p>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm text-center"
                >
                  {error}
                </motion.div>
              )}

              <div className="space-y-4">
                {/* Email */}
                <div className="relative">
                  <Mail
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                      focusedInput === "email" ? "text-white" : "text-white/40"
                    }`}
                  />
                  <Input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedInput("email")}
                    onBlur={() => setFocusedInput(null)}
                    required
                    className="w-full bg-white/5 border-white/20 text-white pl-10 pr-3 focus:border-white/40"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                      focusedInput === "password"
                        ? "text-white"
                        : "text-white/40"
                    }`}
                  />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedInput("password")}
                    onBlur={() => setFocusedInput(null)}
                    required
                    className="w-full bg-white/5 border-white/20 text-white pl-10 pr-10 focus:border-white/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <Eye className="w-4 h-4 text-white/40 hover:text-white" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-white/40 hover:text-white" />
                    )}
                  </button>
                </div>

                {/* Login Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full relative group mt-6"
                >
                  <div className="bg-white text-black font-medium h-11 rounded-lg transition-all duration-200 flex items-center justify-center hover:bg-white/90">
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    ) : (
                      <span className="flex items-center gap-2">
                        Log In
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </div>
                </motion.button>

                {/* Sign up link */}
                <p className="text-center text-sm text-white/60 mt-6">
                  Not a user?{" "}
                  <button
                    type="button"
                    onClick={handleSignUp}
                    className="text-white hover:text-white/80 font-medium underline"
                  >
                    Register here
                  </button>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
