import { useEffect, useState } from "react";

const Signup = () => {
  const [parallaxY, setParallaxY] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleScroll = () => {
    setParallaxY(window.scrollY * 0.2);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");

      console.log("Signup successful:", data);
      // Redirect, toast, etc.
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      className="min-h-screen pt-20 pb-24 flex items-center justify-center bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: `url('/images/bg-image-2.jpg')` }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div
        className="relative z-10 backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md"
        style={{ transform: `translateY(${parallaxY}px)` }}
      >
        <h2 className="text-3xl font-semibold text-center text-white mb-6 tracking-wide">
          Create Account
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-white/80 font-medium">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              required
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/60"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black hover:bg-black hover:text-white font-semibold py-2 rounded-lg transition duration-300 shadow-md"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/70">
          Already have an account?{" "}
          <a href="/login" className="underline hover:text-white">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
