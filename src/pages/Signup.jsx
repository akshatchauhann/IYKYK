
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useMotionValue, useTransform } from "framer-motion";

const Signup = () => {
  // STATE
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const navigate = useNavigate();                      //Added for redirect like login

  // 3D Motion Setup (added from login)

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

  const navigate = useNavigate();

  const sendOtp = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5005/users/register/send-otp", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setIsOtpSent(true);
    } catch (err) {
      setError(err.message || "Failed to send OTP");
    }
  };

  const verifyOtpAndRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5005/users/register/verify", {
        method: "POST",
        credentials: "include", // 👈 sends the cookie
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp, name, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      // console.log("User registered:", data);
      navigate("/login");                        //Redirect like login.jsx
    } catch (err) {
      setError(err.message || "Registration failed");
    }
  };

  return (
    <>
      
      {/* <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative overflow-hidden"
        style={{ backgroundImage: `url('/images/bg-image-6.jpg')` }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md"> */}

      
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

                
                {/* <h2 className="text-3xl font-semibold text-center text-white mb-6 tracking-wide"> */}
                {/*   {isOtpSent ? "Verify OTP & Register" : "Register with Email"} */}
                {/* </h2> */}

                
                <div className="text-center space-y-2 mb-6">
                  <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="text-xl font-light text-white"
                  >
                    {isOtpSent ? "Verify OTP & Register" : "Register"}
                  </motion.h1>
                </div>

                
                {/* {error && (
                  <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
                )} */}

            
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm text-center"
                  >
                    {error}
                  </motion.div>
                )}

                <form
                  onSubmit={isOtpSent ? verifyOtpAndRegister : sendOtp}
                  className="space-y-4"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Email"
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 text-white rounded-md placeholder:text-white/40 focus:outline-none focus:border-white/40"
                  />

                  {isOtpSent && (
                    <>
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                        placeholder="OTP"
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-white rounded-md placeholder:text-white/40 focus:outline-none focus:border-white/40"
                      />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Name"
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-white rounded-md placeholder:text-white/40 focus:outline-none focus:border-white/40"
                      />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Password"
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-white rounded-md placeholder:text-white/40 focus:outline-none focus:border-white/40"
                      />
                    </>
                  )}

                  
                  {/* <button type="submit" className="...">Register</button> */}

                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full mt-4 bg-white text-black py-2 rounded-lg font-medium hover:bg-white/90"
                  >
                    {isOtpSent ? "Register" : "Send OTP"}
                  </motion.button>
                </form>

                
                {/* <Link to="/login"><button>Register</button></Link> */}

                
                <p className="text-center text-sm text-white/60 mt-6">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-white hover:text-white/80 font-medium underline"
                  >
                    Login
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default Signup;

