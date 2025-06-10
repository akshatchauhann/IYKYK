import { useEffect, useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [isOtpSent, setIsOtpSent] = useState(false);

  useEffect(() => {
    const handleScroll = () => setParallaxY(window.scrollY * 0.2);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const setupRecaptcha = () => {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "invisible",
            callback: (response) => {
              console.log("Recaptcha solved", response);
            },
          }
        );

        window.recaptchaVerifier.render().then((widgetId) => {
          window.recaptchaWidgetId = widgetId;
        });
      }
    };

    if (auth) {
      try {
        console.log("auth object before RecaptchaVerifier:", auth);
        setupRecaptcha();
      } catch (err) {
        console.error("Recaptcha setup error:", err);
        setError("Recaptcha could not be initialized.");
      }
    }
  }, []);

  const sendOtp = async (e) => {
    e.preventDefault();
    setError("");

    const appVerifier = window.recaptchaVerifier;
    if (!appVerifier) {
      setError("Recaptcha not ready. Please refresh.");
      return;
    }

    try {
      const confirmation = await signInWithPhoneNumber(
        auth,
        "+91" + phone,
        appVerifier
      );
      setConfirmationResult(confirmation);
      setIsOtpSent(true);
    } catch (err) {
      setError("Failed to send OTP: " + err.message);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const result = await confirmationResult.confirm(otp);
      const idToken = await result.user.getIdToken();

      const res = await fetch("http://localhost:5005/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      console.log("User authenticated:", data);
    } catch (err) {
      setError(err.message || "OTP verification failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: `url('/images/bg-image-6.jpg')` }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div
        className="relative z-10 backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md"
        style={{ transform: `translateY(${parallaxY}px)` }}
      >
        <h2 className="text-3xl font-semibold text-center text-white mb-6 tracking-wide">
          {isOtpSent ? "Enter OTP" : "Welcome Back"}
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        {!isOtpSent ? (
          <form onSubmit={sendOtp} className="space-y-5">
            <div>
              <label className="block mb-1 text-sm text-white/80 font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
                placeholder="9876543210"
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
          <form onSubmit={verifyOtp} className="space-y-5">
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
                Name (if new user)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
                placeholder="Your Name"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white text-black hover:bg-black hover:text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
            >
              Verify OTP
            </button>
          </form>
        )}

        <div id="recaptcha-container"></div>

        <p className="mt-6 text-center text-sm text-white/70">
          By logging in, you agree to our{" "}
          <a href="/terms" className="underline hover:text-white">
            Terms & Conditions
          </a>{" "}
          and{" "}
          <a href="/privacy" className="underline hover:text-white">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default Login;
