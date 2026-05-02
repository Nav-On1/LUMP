import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const API_BASE = import.meta.env.VITE_API_BASE;

function AuthPage({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message);
      }

      const data = await response.json();
      localStorage.setItem("access_token", data.token);
      onAuthSuccess(data.user);

    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-white">

      {/* LEFT SIDE */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="hidden md:flex flex-col justify-center p-12 
                   bg-gradient-to-br from-teal-50 to-emerald-100"
      >
        <div className="max-w-md space-y-6">

          <h1 className="text-4xl font-semibold text-slate-800">
            Manage Your Work Smarter
          </h1>

          <p className="text-slate-600">
            Track projects, monitor progress, and stay consistent without distraction.
          </p>

          <div className="space-y-3 text-slate-600 text-sm">
            <div>✔ Project tracking</div>
            <div>✔ Progress insights</div>
            <div>✔ Clean dashboard</div>
          </div>

          {/* SOCIAL LOGIN */}
          <div className="pt-6 space-y-3">

            <button className="w-full flex items-center justify-center gap-3 
                               border border-slate-300 py-2 rounded-lg 
                               hover:bg-slate-100 transition">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5 h-5"
              />
              Continue with Google
            </button>

            <button className="w-full flex items-center justify-center gap-3 
                               border border-slate-300 py-2 rounded-lg 
                               hover:bg-slate-100 transition">
              <img
                src="https://www.svgrepo.com/show/512317/github-142.svg"
                className="w-5 h-5"
              />
              Continue with GitHub
            </button>

          </div>
        </div>
      </motion.div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center px-6 bg-white">

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-slate-200 shadow-lg rounded-2xl p-8 w-full max-w-md"
        >
          <button
            onClick={() => onNavigate("landing")}
            className="mb-4 text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft />
          </button>

          <h2 className="text-2xl font-semibold text-slate-800 mb-6">
            Login
          </h2>

          {error && (
            <div className="mb-4 text-red-600 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-5">

            {/* Email */}
            <div>
              <label className="text-sm text-slate-600">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 mt-1 
                           focus:outline-none focus:ring-2 focus:ring-teal-400 
                           focus:border-teal-400"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="text-sm text-slate-600">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 pr-10 mt-1 
                           focus:outline-none focus:ring-2 focus:ring-teal-400 
                           focus:border-teal-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-slate-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* BUTTON */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-teal-600 text-white py-3 rounded-lg 
                         hover:bg-teal-700 transition flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="animate-spin" size={18} />}
              {loading ? "Signing in..." : "Login"}
            </motion.button>

          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AuthPage;